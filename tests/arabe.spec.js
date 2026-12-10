// Tests de la langue arabe (interface traduite + écriture de droite à gauche).
// Ici on ne vide pas le stockage à chaque chargement : le choix de la langue doit survivre au rechargement.
const { test, expect } = require("@playwright/test");

async function demarrerAvecExemples(page) {
  await page.goto("/");
  await expect(page.locator("#start")).toBeVisible();
  await page.locator("#start").click();
  await page.locator("#o_name").fill("Salon Test");
  await page.locator("#next").click();
  await page.locator("#c_demo").click();
  await expect(page.locator("#nav [data-nav]").first()).toBeVisible();
}

test("arabe : choix de la langue dès le premier écran", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#start")).toContainText("Commencer");
  await page.locator('#onbLang [data-l="ar"]').click();           // recharge en arabe
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("#start")).toContainText("ابدأ");
  await page.locator("#start").click();
  await page.locator("#o_name").fill("صالون التجربة");
  await page.locator("#next").click();
  await page.locator("#c_demo").click();
  await expect(page.locator('#nav [data-nav="clients"]')).toContainText("الزبائن");
  await expect(page.locator("#nav [data-nav]")).toHaveCount(3);
});

test("arabe : toute l'interface passe en arabe, de droite à gauche, et revient en français", async ({ page }) => {
  await demarrerAvecExemples(page);
  await page.locator("#btnLang").click();                          // bascule → arabe (recharge l'app)
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator(".page-h .h")).toContainText("مرحبا");
  await expect(page.locator('#nav [data-nav="pos"]')).toContainText("الصندوق");
  await expect(page.locator("#content .kpi").first()).toContainText("دج");
  // chaque écran : plus aucun mot français (hors noms propres et données saisies)
  for (const r of ["dash", "rdv", "pos", "clients", "fin", "services", "coupe", "settings"]) {
    await page.evaluate((r) => { location.hash = r; }, r);
    await expect(page.locator("#nav")).toBeVisible();
    await page.waitForTimeout(250);
    const reste = await page.evaluate(() => {
      const ok = /^(Coiffeur City|Salon Test|Alger|Supabase|FR|Français|[A-Z]{2}|gt_barber_birkhadem)$/;
      const out = [];
      const w = document.createTreeWalker(document.querySelector("#content"), NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        const t = n.nodeValue.trim();
        if (!t || ok.test(t) || n.parentElement.closest(".notr, script, style")) continue;
        if (DB.clients.some((c) => t.includes(c.name))) continue;                         // noms des clients
        if (/[A-Za-zÀ-ÿ]{3}/.test(t.replace(/Coiffeur City|Supabase|Project URL|anon public|{(client|salon|date|heure)}|High fade|Fade|Buzz|v[0-9]+/g, ""))) out.push(t);
      }
      return out;
    });
    expect(reste, "écran " + r).toEqual([]);
  }
  // vente en arabe : la donnée enregistrée reste propre (mode de paiement d'origine)
  await page.evaluate(() => { location.hash = "pos"; });
  await page.locator("#content .svc-tile").first().click();
  await page.locator("#checkout").click();
  await page.locator("#sheet-root [data-pay]").click();
  const mode = await page.evaluate(() => DB.sales.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0))[0].mode);
  expect(["Espèces", "Carte", "Virement", "Crédit"]).toContain(mode);
  await page.evaluate(() => { try { closeSheet(); } catch (e) {} location.hash = "dash"; });
  // retour au français
  await page.locator("#btnLang").click();
  await expect(page.locator("html")).not.toHaveAttribute("dir", "rtl");
  await expect(page.locator(".page-h .h")).toContainText("Bonjour");
  await expect(page.locator('#nav [data-nav="pos"]')).toContainText("Caisse");
});
