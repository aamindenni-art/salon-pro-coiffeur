/* =====================================================================
   Coiffeur City — langue de l'interface (français / arabe)
   Principe : le code de l'app reste écrit en français. Quand l'arabe est
   choisi, ce fichier traduit à l'affichage chaque texte de la page
   (dictionnaire + quelques règles pour les textes avec chiffres) et passe
   la page en écriture droite → gauche. Changer de langue recharge l'app.
   Pour corriger une traduction : modifier la ligne correspondante dans D.
   ===================================================================== */
"use strict";
(function () {
  const KEY = "salonpro_lang";
  let lang = "fr";
  try { lang = localStorage.getItem(KEY) === "ar" ? "ar" : "fr"; } catch (e) {}
  const miss = new Set();
  const api = window.I18N = {
    lang, miss,
    set(l) { try { localStorage.setItem(KEY, l === "ar" ? "ar" : "fr"); } catch (e) {} location.reload(); },
    t(s) { return s; },
    exact(s) { return s; },
  };
  if (lang !== "ar") return;

  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";

  /* ---------------- dictionnaire français → arabe ---------------- */
  const D = {
    /* navigation & titres */
    "Accueil": "الرئيسية", "Agenda": "المواعيد", "Caisse": "الصندوق", "Clients": "الزبائن", "Finances": "المالية",
    "Réglages": "الإعدادات", "Gestion de salon": "تسيير الصالون", "Navigation principale": "القائمة الرئيسية",
    "Installer l'application": "تثبيت التطبيق", "Verrouiller l'application": "قفل التطبيق", "Thème": "المظهر",
    "Bonjour 👋": "مرحبا 👋", "Plus": "المزيد", "Tout voir": "عرض الكل", "Retour": "رجوع", "Fermer": "إغلاق",

    /* accueil */
    "Aujourd'hui": "اليوم", "Ce mois": "هذا الشهر", "Rendez-vous du jour": "مواعيد اليوم",
    "Journée libre": "يوم بلا مواعيد", "Aucun rendez-vous aujourd'hui.": "لا توجد مواعيد اليوم.",
    "Réservations en ligne": "الحجوزات عبر الإنترنت", "Appuyez pour charger": "اضغط للتحميل",
    "Aucune en attente": "لا يوجد حجز في الانتظار", "À activer dans Réglages": "تُفعَّل من الإعدادات",
    "Revenus, charges et bénéfice": "المداخيل والمصاريف والربح", "Encaisser une vente": "تسجيل بيع",

    /* agenda */
    "Vos rendez-vous": "مواعيدك", "À venir": "القادمة", "Passés": "السابقة", "Nouveau rendez-vous": "موعد جديد",
    "Modifier le rendez-vous": "تعديل الموعد", "Historique des rappels": "سجل التذكيرات", "Rappeler": "تذكير",
    "Encaisser": "تحصيل", "Modifier": "تعديل", "Rappelé": "تم التذكير", "Aucun rendez-vous": "لا توجد مواعيد",
    "Appuyez sur + pour en planifier un.": "اضغط على + لإضافة موعد.",
    "planifié": "مبرمج", "confirmé": "مؤكد", "terminé": "منتهٍ", "annulé": "ملغى",
    "Client *": "الزبون *", "Date *": "التاريخ *", "Heure *": "الساعة *", "Date": "التاريخ", "Statut": "الحالة",
    "Prestations": "الخدمات", "— Choisir un client —": "— اختر زبونًا —", "➕ Nouveau client": "➕ زبون جديد",
    "Nom du client *": "اسم الزبون *", "Choisissez un client": "اختر زبونًا", "Indiquez le nom du client": "اكتب اسم الزبون",
    "Rendez-vous créé": "تم إنشاء الموعد", "Rendez-vous modifié": "تم تعديل الموعد", "Rendez-vous supprimé": "تم حذف الموعد",
    "Prestations chargées — validez": "تم تحميل الخدمات — أكّد العملية",
    "Aucune prestation — ajoutez-en dans Réglages → Services.": "لا توجد خدمات — أضفها من الإعدادات ← الخدمات.",
    "Supprimer": "حذف", "Supprimer ce rendez-vous ?": "حذف هذا الموعد؟", "Notes": "ملاحظات", "Note": "ملاحظة",
    "Aucun rappel envoyé": "لم يُرسل أي تذكير", "Les rappels envoyés apparaîtront ici.": "التذكيرات المرسلة ستظهر هنا.",
    "Aucun contact": "لا توجد وسيلة اتصال", "Ajoutez un numéro ou un email dans la fiche du client.": "أضف رقم هاتف أو بريدًا إلكترونيًا في بطاقة الزبون.",
    "Choisissez un canal : l'app s'ouvre avec le message déjà écrit, vous n'avez plus qu'à appuyer sur Envoyer.": "اختر وسيلة الإرسال: يفتح التطبيق والرسالة مكتوبة مسبقًا، يكفي أن تضغط على « إرسال ».",
    "Message": "الرسالة", "Envoyer par WhatsApp": "إرسال عبر واتساب", "Envoyer par SMS": "إرسال برسالة نصية",
    "Envoyer par Email": "إرسال بالبريد الإلكتروني", "Appeler": "اتصال", "WhatsApp": "واتساب", "SMS": "رسالة نصية",
    "Email": "البريد الإلكتروني", "Téléphone": "الهاتف", "Copié": "تم النسخ",

    /* caisse */
    "Encaisser une prestation": "تحصيل ثمن خدمة", "Gérer les services": "إدارة الخدمات",
    "Rechercher une prestation…": "ابحث عن خدمة…", "Article libre (prix au choix)": "مادة حرة (سعر حسب الاختيار)",
    "Article libre": "مادة حرة", "Aucune prestation": "لا توجد خدمات",
    "Ajoutez vos services et tarifs pour encaisser.": "أضف خدماتك وأسعارها لتتمكن من التحصيل.",
    "Ajouter une prestation": "إضافة خدمة", "Aucune prestation trouvée": "لم يُعثر على أي خدمة",
    "Essayez un autre mot, ou utilisez « Article libre ».": "جرّب كلمة أخرى، أو استعمل « مادة حرة ».",
    "Ajouté au panier ✓": "أُضيف إلى السلة ✓", "Ajouter au panier": "إضافة إلى السلة", "Désignation": "التسمية",
    "Ex : Coupe enfant, Soin…": "مثال: حلاقة أطفال، عناية…", "Client": "الزبون", "Client de passage": "زبون عابر",
    "Mode de paiement": "طريقة الدفع", "Espèces": "نقدًا", "Carte": "بطاقة", "Virement": "تحويل", "Crédit": "دَين",
    "Remise": "تخفيض", "Pourboire": "إكرامية", "Montant reçu": "المبلغ المستلم", "À rendre": "الباقي للزبون", "Manque": "ينقص",
    "Sous-total": "المجموع الجزئي", "TOTAL": "المجموع", "Total": "المجموع", "Valider": "تأكيد",
    "Vente encaissée ✓": "تم تسجيل البيع ✓", "Reçu": "الوصل", "Reçu copié": "تم نسخ الوصل", "Partager": "مشاركة",
    "Impossible de partager ici": "المشاركة غير ممكنة هنا", "Payé par": "طريقة الدفع:", "Panier": "السلة",
    "Compris": "فهمت", "Ajouter": "إضافة", "Annuler": "إلغاء", "Confirmer": "تأكيد", "Continuer": "متابعة",
    "Enregistrer": "حفظ", "Enregistré": "تم الحفظ", "Effacer": "مسح", "(optionnel)": "(اختياري)",

    /* clients */
    "Nouveau": "جديد", "Rechercher un nom, un numéro…": "ابحث باسم أو رقم…", "Nouveau client": "زبون جديد",
    "Modifier le client": "تعديل الزبون", "Nom complet *": "الاسم الكامل *", "Nom *": "الاسم *", "Ex : Karim Benali": "مثال: كريم بن علي",
    "Ex : Karim": "مثال: كريم", "Notes / préférences": "ملاحظات / تفضيلات", "Ex : dégradé bas, allergies…": "مثال: تدريج منخفض، حساسية…",
    "Préférences": "التفضيلات", "Client ajouté": "تمت إضافة الزبون", "Client modifié": "تم تعديل الزبون", "Client supprimé": "تم حذف الزبون",
    "Le nom est requis": "الاسم مطلوب", "Supprimer ce client ?": "حذف هذا الزبون؟", "Son historique de ventes sera conservé.": "سيُحتفظ بسجل مبيعاته.",
    "Aucune visite": "لا توجد زيارات", "Visites": "الزيارات", "Prochain RDV": "الموعد القادم", "fidèle": "وفيّ", "Fidèle": "وفيّ",
    "Pas de numéro": "بلا رقم", "Aucun client": "لا يوجد زبائن", "Ajoutez votre premier client.": "أضف زبونك الأول.",
    "Aucun résultat": "لا توجد نتائج",

    /* finances */
    "Revenus, charges & bénéfice": "المداخيل والمصاريف والربح", "Charge": "مصروف", "Revenus (mois)": "المداخيل (الشهر)",
    "Charges (mois)": "المصاريف (الشهر)", "Bénéfice net": "الربح الصافي", "Revenus − charges": "المداخيل − المصاريف",
    "Marge": "الهامش", "En perte": "خسارة", "Rentable": "مربح", "Revenus vs charges": "المداخيل مقابل المصاريف", "6 mois": "6 أشهر",
    "Revenus": "المداخيل", "Charges": "المصاريف", "Charges & dépenses": "المصاريف والنفقات", "Aucune charge": "لا توجد مصاريف",
    "Ajoutez vos dépenses (loyer, produits…).": "أضف مصاريفك (الكراء، المواد…).", "Nouvelle charge": "مصروف جديد",
    "Modifier la charge": "تعديل المصروف", "Libellé *": "البيان *", "Ex : Loyer du local": "مثال: كراء المحل", "Catégorie": "الصنف",
    "Charge ajoutée": "تمت إضافة المصروف", "Charge modifiée": "تم تعديل المصروف", "Charge supprimée": "تم حذف المصروف",
    "Libellé et montant requis": "البيان والمبلغ مطلوبان", "Supprimer cette charge ?": "حذف هذا المصروف؟", "Action définitive.": "لا يمكن التراجع عن هذا الإجراء.",
    "Aucune donnée": "لا توجد بيانات", "dépenses": "مصاريف", "Par catégorie": "حسب الصنف", "Répartition des charges": "توزيع المصاريف",
    "Loyer": "الكراء", "Produits": "المواد", "Salaires": "الأجور", "Matériel": "العتاد", "Marketing": "التسويق", "Taxes": "الضرائب", "Autres": "أخرى",
    "Loyer du local": "كراء المحل", "Électricité": "الكهرباء", "Produits (gel, cire, lames)": "مواد (جل، شمع، شفرات)",
    "Serviettes & consommables": "مناشف ومواد استهلاكية", "Publicité réseaux": "إشهار على الشبكات",

    /* services */
    "Services & tarifs": "الخدمات والأسعار", "Vos prestations et leurs prix": "خدماتك وأسعارها", "Nouvelle prestation": "خدمة جديدة",
    "Modifier la prestation": "تعديل الخدمة", "Ex : Coupe + barbe": "مثال: حلاقة + لحية", "Durée (min)": "المدة (دقيقة)",
    "Prestation ajoutée": "تمت إضافة الخدمة", "Prestation modifiée": "تم تعديل الخدمة", "Prestation supprimée": "تم حذف الخدمة",
    "Supprimer cette prestation ?": "حذف هذه الخدمة؟", "Les ventes passées ne changent pas.": "المبيعات السابقة لا تتغير.",
    "Créez votre catalogue : coupe, barbe, couleur…": "أنشئ قائمتك: حلاقة، لحية، صبغة…",
    "Coupe": "حلاقة", "Barbe": "لحية", "Soin": "عناية", "Couleur": "صبغة", "Autre": "أخرى",
    "Coupe homme": "حلاقة رجال", "Coupe + barbe": "حلاقة + لحية", "Dégradé": "تدريج", "Coupe enfant": "حلاقة أطفال",
    "Taille de barbe": "تهذيب اللحية", "Rasage traditionnel": "حلاقة تقليدية بالموس", "Shampoing + coiffage": "غسل + تصفيف",
    "Soin du visage": "عناية بالوجه", "Coloration": "صبغة", "Soin barbe": "عناية باللحية", "Masque": "قناع", "Brushing": "تصفيف",

    /* coupe idéale */
    "Coupe idéale": "الحلاقة المثالية", "La coupe qui met le client en valeur": "الحلاقة التي تُبرز جمال الزبون",
    "Photo du client → la coupe qui lui va": "صورة الزبون ← الحلاقة التي تناسبه", "Photo du client, de face, cheveux dégagés": "صورة الزبون من الأمام، والشعر بعيد عن الوجه",
    "Prendre / importer une photo": "التقاط / استيراد صورة", "Changer la photo": "تغيير الصورة", "Retirer la photo": "حذف الصورة",
    "Analyser le visage (auto)": "تحليل الوجه (تلقائي)", "Relancer l'analyse": "إعادة التحليل", "Analyse en cours…": "التحليل جارٍ…",
    "Analyse indisponible — vérifiez votre connexion": "التحليل غير متاح — تحقق من الاتصال",
    "Visage non détecté — choisissez la forme à la main": "لم يُكتشف الوجه — اختر الشكل يدويًا", "Détecté": "تم الاكتشاف",
    "Estimation automatique — ajustez la forme si besoin.": "تقدير تلقائي — عدّل الشكل عند الحاجة.", "Forme du visage": "شكل الوجه",
    "Comment trouver la forme ?": "كيف أعرف الشكل؟", "Trouver la forme du visage": "معرفة شكل الوجه",
    "Choisissez la forme du visage (ou lancez l'analyse auto) pour voir les coupes conseillées.": "اختر شكل الوجه (أو شغّل التحليل التلقائي) لترى الحلاقات المنصوح بها.",
    "Coupes qui lui vont": "حلاقات تناسبه", "À éviter": "يُتجنَّب", "Le conseil :": "النصيحة:", "Partager les conseils": "مشاركة النصائح",
    "Regardez le client": "انظر إلى الزبون", "de face": "من الأمام", ", cheveux dégagés du visage. Comparez :": "، والشعر بعيد عن الوجه. قارن:",
    "Astuce : la largeur du front, des pommettes et de la mâchoire + la longueur du visage donnent la forme.": "ملاحظة: عرض الجبهة والوجنتين والفك مع طول الوجه يحدد الشكل.",
    "J'ai compris": "فهمت",
    "Ovale": "بيضوي", "Rond": "مستدير", "Carré": "مربع", "Allongé": "طويل", "Cœur": "قلب", "Triangle": "مثلث", "Losange": "معيّن",
    "Visage équilibré, un peu plus long que large, mâchoire douce. La forme la plus polyvalente.": "وجه متوازن، أطول قليلًا من عرضه، بفك ناعم. الشكل الذي يناسبه كل شيء تقريبًا.",
    "Largeur ≈ longueur, joues pleines, menton arrondi. Objectif : allonger le visage.": "العرض ≈ الطول، خدود ممتلئة وذقن مستدير. الهدف: إطالة الوجه.",
    "Mâchoire marquée et anguleuse, front large. Visage viril et structuré.": "فك بارز وزوايا واضحة، جبهة عريضة. وجه رجولي محدد الملامح.",
    "Visage long et étroit (rectangle). Objectif : ne pas l'allonger davantage.": "وجه طويل وضيق (مستطيل). الهدف: عدم إطالته أكثر.",
    "Front large, pommettes hautes, menton fin et pointu. Objectif : équilibrer le bas.": "جبهة عريضة ووجنتان مرتفعتان وذقن رفيع. الهدف: موازنة أسفل الوجه.",
    "Mâchoire large, front plus étroit. Objectif : élargir le haut pour équilibrer.": "فك عريض وجبهة أضيق. الهدف: توسيع الأعلى لتحقيق التوازن.",
    "Presque tout lui va — garde juste l'équilibre et ne cache pas ce beau visage.": "كل شيء يناسبه تقريبًا — حافظ فقط على التوازن ولا تُخفِ هذا الوجه.",
    "Du volume et de la hauteur sur le dessus, côtés courts : ça étire le visage.": "حجم وارتفاع في الأعلى مع جوانب قصيرة: هذا يطيل الوجه.",
    "Adoucis le front avec une frange ou de la texture, et évite d'alourdir le dessus.": "ليّن الجبهة بغُرّة أو بملمس خفيف، وتجنّب تثقيل الأعلى.",
    "Garde un peu de matière sur les côtés et évite trop de hauteur : ça raccourcit visuellement.": "اترك قليلًا من الشعر على الجوانب وتجنّب الارتفاع الزائد: هذا يقصّر الوجه بصريًا.",
    "Mets du volume en haut pour rééquilibrer une mâchoire large.": "أضف حجمًا في الأعلى لموازنة الفك العريض.",
    "Buzz cut": "حلاقة قصيرة جدًا (Buzz)", "Crop français": "كروب فرنسي", "Crop texturé": "كروب بملمس", "Dégradé (fade)": "تدريج (Fade)",
    "Fade haut (high fade)": "تدريج عالٍ (High fade)", "Faux hawk": "فو هوك", "Frange (fringe)": "غُرّة", "Frange légère / texturée": "غُرّة خفيفة / بملمس",
    "Raie sur le côté": "فرق جانبي", "Undercut avec volume": "أندركت مع حجم", "Longueur moyenne": "طول متوسط",
    "Volume et hauteur sur le dessus": "حجم وارتفاع في الأعلى", "Un peu de volume en bas": "قليل من الحجم في الأسفل",
    "Un peu de volume sur les côtés": "قليل من الحجم على الجوانب", "Côtés plus fournis en haut": "جوانب أكثر كثافة في الأعلى",
    "Coupe courte uniforme arrondie": "حلاقة قصيرة موحدة ومستديرة", "Coupes très carrées qui durcissent encore la mâchoire": "حلاقات مربعة جدًا تزيد الفك حدّة",
    "Côtés longs / volume sur les côtés": "جوانب طويلة / حجم على الجوانب", "Côtés totalement rasés": "جوانب محلوقة تمامًا",
    "Côtés très rasés en bas (élargit la mâchoire)": "جوانب محلوقة جدًا في الأسفل (توسّع الفك)", "Dessus très plaqué": "أعلى ملتصق جدًا",
    "Franges droites": "غُرّة مستقيمة", "Franges qui couvrent tout le front": "غُرّة تغطي كل الجبهة",
    "Trop de hauteur (pompadour très haut)": "ارتفاع زائد (بومبادور عالٍ جدًا)", "Trop de volume déséquilibré": "حجم زائد غير متوازن",
    "Trop de volume en haut": "حجم زائد في الأعلى", "Undercut extrême": "أندركت مبالغ فيه",
    "Undercut": "أندركت", "Pompadour": "بومبادور", "Quiff": "كويف",
    "Assume le côté viril ; un peu de texture sur le dessus adoucit juste ce qu'il faut.": "أبرز الطابع الرجولي؛ قليل من الملمس في الأعلى يليّن الملامح بالقدر المناسب.",
    "Encaissement": "تحصيل المبلغ", "Article": "مادة", "Messages": "الرسائل", "Prestation": "خدمة", "Rappel": "تذكير",

    /* réservations en ligne (écran) */
    "Actualiser": "تحديث", "Chargement…": "جارٍ التحميل…", "Accepter": "قبول", "Refuser": "رفض", "Confirmé": "مؤكد",
    "Tout est traité": "تمت معالجة الكل", "Aucune réservation en attente.": "لا يوجد حجز في الانتظار.",
    "Connexion impossible": "تعذّر الاتصال", "Vérifiez internet ou les clés Supabase, puis Actualisez.": "تحقق من الإنترنت أو من مفاتيح Supabase ثم حدّث.",
    "Pas encore activé": "غير مفعّل بعد", "Non activé": "غير مفعّل", "En ligne": "متصل", "Hors ligne": "غير متصل",
    "Collez vos clés Supabase (url, anonKey, secret) en haut de app.js : les réservations des clients arriveront ici toutes seules.": "أدخل رمزك السري في الإعدادات: حجوزات الزبائن ستصل إلى هنا تلقائيًا.",
    "Refuser cette réservation ?": "رفض هذا الحجز؟", "Le créneau sera libéré pour d'autres clients.": "سيصبح الموعد متاحًا لزبائن آخرين.",
    "Rendez-vous confirmé ✓": "تم تأكيد الموعد ✓", "Réservation refusée — créneau libéré": "تم رفض الحجز — الموعد صار متاحًا",
    "RDV ajouté à l'agenda (synchro en ligne à refaire)": "أُضيف الموعد (المزامنة عبر الإنترنت تحتاج إعادة)",
    "Activer les réservations en ligne": "تفعيل الحجوزات عبر الإنترنت", "Bibliothèque de réservation introuvable": "تعذّر تحميل مكتبة الحجز",
    "À domicile": "في المنزل", "Au salon": "في الصالون", "Domicile": "المنزل",

    /* réglages */
    "Votre salon & l'application": "صالونك والتطبيق", "Mon salon": "صالوني", "Nom du salon": "اسم الصالون", "Adresse": "العنوان",
    "Instagram": "إنستغرام", "pseudo (sans @)": "اسم الحساب (بدون @)", "Plus de détails": "تفاصيل أكثر", "Slogan": "الشعار",
    "Ex : L'art de la coupe & de la barbe": "مثال: فن الحلاقة واللحية", "Lieu (court)": "المكان (مختصر)", "Ex : Birkhadem · Alger": "مثال: بئر خادم · الجزائر",
    "Devise": "العملة", "Téléphone (interne)": "الهاتف (داخلي)",
    "Saisissez votre code secret : les réservations de vos clients arrivent toutes seules dans l'app.": "أدخل رمزك السري: حجوزات زبائنك تصل تلقائيًا إلى التطبيق.",
    "Collez vos 3 valeurs Supabase : les réservations des clients arriveront toutes seules dans l'app.": "ألصق قيم Supabase الثلاث: حجوزات الزبائن ستصل تلقائيًا إلى التطبيق.",
    "Aide": "مساعدة", "Code secret": "الرمز السري", "votre code secret": "رمزك السري", "Réglages techniques": "إعدادات تقنية",
    "Clé « anon public »": "المفتاح « anon public »", "Tester": "اختبار", "Activé": "مفعّل", "Désactivé": "معطّل",
    "Mes données": "بياناتي", "Tout est stocké sur ce téléphone. Faites une sauvegarde de temps en temps.": "كل شيء محفوظ على هذا الهاتف. قم بنسخة احتياطية من حين لآخر.",
    "Sauvegarder": "نسخة احتياطية", "Restaurer": "استرجاع", "Plus d'options": "خيارات أخرى", "Outils": "أدوات",
    "Sécurité": "الأمان", "Verrouiller par code": "القفل برمز", "Un code à 4 chiffres sera demandé à chaque ouverture de l'application.": "سيُطلب رمز من 4 أرقام عند كل فتح للتطبيق.",
    "Changer le code": "تغيير الرمز", "Verrouiller": "قفل", "Apparence": "المظهر", "Système": "حسب الهاتف", "Clair": "فاتح", "Sombre": "داكن",
    "Rappels & reçus": "التذكيرات والوصولات", "Message de rappel": "رسالة التذكير", "Variables : {client}, {salon}, {date}, {heure}.": "المتغيرات: {client}، {salon}، {date}، {heure}.",
    "Bas de page du reçu": "نص أسفل الوصل", "Durée par défaut (min)": "المدة الافتراضية (دقيقة)",
    "Réservation à domicile": "الحجز في المنزل", "Proposer le domicile aux clients": "اقتراح الخدمة في المنزل على الزبائن",
    "Données avancées": "بيانات متقدمة", "Copier la sauvegarde": "نسخ النسخة الاحتياطية", "Mettre à jour l'application": "تحديث التطبيق",
    "Tout réinitialiser": "مسح كل شيء", "Tout réinitialiser ?": "مسح كل شيء؟",
    "Clients, ventes, rendez-vous et charges seront effacés. Faites une sauvegarde avant si besoin.": "سيُمسح الزبائن والمبيعات والمواعيد والمصاريف. قم بنسخة احتياطية قبل ذلك إن لزم.",
    "Données réinitialisées": "تم مسح البيانات", "Mise à jour en cours…": "التحديث جارٍ…", "Sauvegarde copiée": "تم نسخ النسخة الاحتياطية",
    "Sauvegarde téléchargée": "تم تنزيل النسخة الاحتياطية", "Restaurer des données": "استرجاع البيانات",
    "Choisissez un fichier de sauvegarde, ou collez son contenu.": "اختر ملف النسخة الاحتياطية، أو ألصق محتواه.", "…ou coller le texte": "…أو ألصق النص",
    "Collez la sauvegarde ici": "ألصق النسخة الاحتياطية هنا", "Choisissez un fichier ou collez le texte": "اختر ملفًا أو ألصق النص",
    "Données restaurées ✓": "تم استرجاع البيانات ✓", "Fichier invalide": "ملف غير صالح", "Stockage plein — faites une sauvegarde": "التخزين ممتلئ — قم بنسخة احتياطية",
    "Enregistré (activez les réservations en ligne pour que vos clients le voient)": "تم الحفظ (فعّل الحجوزات عبر الإنترنت ليراه زبائنك)",
    "Enregistré en local (synchro en ligne échouée)": "تم الحفظ على الهاتف (فشلت المزامنة عبر الإنترنت)",
    "Enregistré ✓ — visible sur la page de réservation": "تم الحفظ ✓ — ظاهر في صفحة الحجز",
    "Réservations en ligne activées ✓": "تم تفعيل الحجوزات عبر الإنترنت ✓", "Remplissez les 3 champs": "املأ الخانات الثلاث", "Test en cours…": "الاختبار جارٍ…",
    "Désactiver le verrouillage ?": "تعطيل القفل؟", "L'application s'ouvrira sans code.": "سيُفتح التطبيق بدون رمز.", "Désactiver": "تعطيل",
    "Verrouillage désactivé": "تم تعطيل القفل", "Verrouillage activé ✓": "تم تفعيل القفل ✓",
    "Installer": "تثبيت", "Ajoutez-la à votre écran d'accueil.": "أضفه إلى شاشتك الرئيسية.", "Nouvelle version disponible": "نسخة جديدة متوفرة", "Mettre à jour": "تحديث",

    /* code PIN */
    "Code de verrouillage": "رمز القفل", "Choisissez un code à 4 chiffres. Il sera demandé à chaque ouverture de l'application.": "اختر رمزًا من 4 أرقام. سيُطلب عند كل فتح للتطبيق.",
    "Nouveau code": "الرمز الجديد", "Confirmer le code": "تأكيد الرمز", "Question secrète": "السؤال السري", "Réponse": "الجواب", "Votre réponse": "جوابك",
    "Si vous oubliez le code, cette réponse permettra d'en définir un nouveau.": "إذا نسيت الرمز، هذا الجواب يسمح لك بتحديد رمز جديد.",
    "Ex : Ville de naissance ?": "مثال: مدينة الميلاد؟", "Ville de naissance ?": "مدينة الميلاد؟", "Nom de votre premier animal ?": "اسم أول حيوان ربّيته؟",
    "Nom de jeune fille de votre mère ?": "لقب والدتك قبل الزواج؟", "Nom de votre quartier d'enfance ?": "اسم حيّ طفولتك؟", "Prénom de votre meilleur(e) ami(e) ?": "اسم أعزّ صديق لك؟",
    "Entrez 4 chiffres": "أدخل 4 أرقام", "Les codes ne correspondent pas": "الرمزان غير متطابقين", "Ajoutez une question et sa réponse": "أضف سؤالًا وجوابه",
    "Entrez votre code": "أدخل رمزك", "Code oublié ?": "نسيت الرمز؟", "Code oublié": "نسيت الرمز", "Récupération": "الاسترجاع", "Réponse incorrecte": "جواب خاطئ",
    "Récupéré — choisissez un nouveau code": "تم الاسترجاع — اختر رمزًا جديدًا",
    "Aucune question de récupération n'a été configurée pour ce code. Vous pouvez restaurer une sauvegarde depuis un autre appareil.": "لم يُحدَّد سؤال استرجاع لهذا الرمز. يمكنك استرجاع نسخة احتياطية من جهاز آخر.",

    /* aide réservations en ligne */
    "Une seule fois, dans votre compte": "مرة واحدة فقط، في حسابك", "(gratuit) :": "(مجاني):", "Allez dans": "اذهب إلى", "et copiez :": "وانسخ:",
    "• la clé": "• المفتاح", "Ouvrez le fichier": "افتح الملف", "(dossier reservation), remplacez le code secret, puis collez-le dans Supabase →": "(مجلد reservation)، غيّر الرمز السري ثم ألصقه في Supabase ←",
    "Collez l'URL, la clé et votre": "ألصق الرابط والمفتاح و", "code secret": "الرمز السري", "dans les 3 champs, puis": "في الخانات الثلاث، ثم",
    "pour vérifier la connexion. Mettez aussi l'URL et la clé anon dans la page publique": "للتحقق من الاتصال. ضع أيضًا الرابط والمفتاح في الصفحة العمومية",
    "pour que les créneaux pris se bloquent.": "حتى تُحجب المواعيد المحجوزة.", "Astuce : appuyez sur": "ملاحظة: اضغط على",

    /* démarrage */
    "Bienvenue sur Coiffeur City": "مرحبًا بك في Coiffeur City",
    "L'application pour gérer votre salon : clients, rendez-vous, caisse, finances et rappels — même sans internet, tout reste sur votre téléphone.": "تطبيق لتسيير صالونك: الزبائن، المواعيد، الصندوق، المالية والتذكيرات — حتى بدون إنترنت، كل شيء يبقى على هاتفك.",
    "Commencer": "ابدأ", "Votre salon": "صالونك", "Deux infos pour commencer (modifiable plus tard).": "معلومتان للبدء (يمكن تعديلهما لاحقًا).",
    "Ex : Salon Karim": "مثال: صالون كريم", "Comment démarrer ?": "كيف تريد أن تبدأ؟", "Vous pourrez tout modifier ensuite.": "يمكنك تعديل كل شيء لاحقًا.",
    "Démarrer à vide": "البدء من الصفر", "Je saisis mes vrais clients et services.": "أُدخل زبائني وخدماتي الحقيقية.",
    "Charger des exemples": "تحميل أمثلة", "Voir l'app remplie pour la découvrir, puis effacer.": "شاهد التطبيق ممتلئًا لاكتشافه، ثم امسح.",
    "C'est parti 💈": "هيا نبدأ 💈", "L'art de la coupe": "فن الحلاقة",
    "Bonjour {client}, nous vous rappelons votre rendez-vous {date} à {heure} chez {salon}. En cas d'empêchement, merci de nous prévenir.": "مرحبا {client}، نذكّرك بموعدك يوم {date} على الساعة {heure} عند {salon}. إذا تعذّر عليك الحضور، يرجى إعلامنا.", "Mon salon ": "صالوني",
    "Merci de votre visite — à bientôt !": "شكرًا على زيارتكم — إلى اللقاء!", "Merci ! N'hésitez pas à nous recommander à vos proches.": "شكرًا! لا تترددوا في التعريف بنا لدى معارفكم.",
  };

  /* ---------------- règles pour les textes avec chiffres ou variables ---------------- */
  const SHAPE = { ovale: "بيضوي", rond: "مستدير", "carré": "مربع", "allongé": "طويل", "cœur": "قلب", triangle: "مثلث", losange: "معيّن" };
  const RX = [
    [/^(\d+) RDV prévus?$/, "عدد المواعيد: $1"],
    [/^(\d+) ventes?$/, "عدد المبيعات: $1"],
    [/^(\d+) clients? · (\d+) ventes?$/, "الزبائن: $1 · المبيعات: $2"],
    [/^(\d+) en attente de confirmation$/, "$1 في انتظار التأكيد"],
    [/^Aujourd'hui · (.+)$/, "اليوم · $1"],
    [/^(\d+|—) min$/, "$1 د"],
    [/^Confirmées à venir \((\d+)\)$/, "مؤكدة قادمة ($1)"],
    [/^En attente \((\d+)\)$/, "في الانتظار ($1)"],
    [/^Historique \((\d+)\)$/, "السجل ($1)"],
    [/^Montant \((.+)\) \*$/, "المبلغ ($1) *"],
    [/^Prix \((.+)\)( \*)?$/, "السعر ($1)$2"],
    [/^Frais de déplacement \(DA\)$/, "مصاريف التنقل (دج)"],
    [/^Payé par (.+)$/, (m) => "طريقة الدفع: " + tr(m[1])],
    [/^Visage (.+)$/, (m) => "وجه " + (SHAPE[m[1]] || m[1])],
    [/^Coiffeur City · (v\d+) · 100% sur votre téléphone$/, "Coiffeur City · $1 · كل شيء على هاتفك"],
    [/^Remise (\d+%)$/, "تخفيض $1"],
    [/^(.+) · libre$/, (m) => tr(m[1]) + " · حر"],
    [/^(\d+) fiches?$/, "عدد البطاقات: $1"],
    [/^(\d+) prestations?$/, "عدد الخدمات: $1"],
    [/^(\d+) dépenses?$/, "عدد المصاريف: $1"],
    [/^(\d+) articles?$/, "عدد المواد: $1"],
    [/^(\d+) visites?$/, "الزيارات: $1"],
    [/^(\d+) visites? · (.+)$/, "الزيارات: $1 · $2"],
    [/^Charges : (.+)$/, "المصاريف: $1"],
    [/^Échec : (.+)$/, "فشل: $1"],
    [/^OK — (\d+) réservation\(s\) lue\(s\)$/, "تم — عدد الحجوزات المقروءة: $1"],
    [/^Rappel ouvert dans (.+)$/, (m) => "فُتح التذكير في " + tr(m[1])],
    [/^(.+) · RDV (.+)$/, "$1 · موعد $2"],
    [/^Réservations en ligne : (.+)$/, (m) => "الحجوزات عبر الإنترنت: " + tr(m[1])],
    [/^Reçu — (.+)$/, "وصل — $1"],
    [/^Rappeler (.+)$/, "تذكير $1"],
    [/^Encaisser (.+)$/, "تحصيل $1"],
    [/^À domicile — (.*)$/, "في المنزل — $1"],
    [/^Rappel rendez-vous — (.+)$/, "تذكير بالموعد — $1"],
    [/^(\d+) × (.+)$/, (m) => m[1] + " × " + tr(m[2])],
    [/^(.+) ×(\d+)$/, (m) => tr(m[1]) + " ×" + m[2]],
  ];

  /* ---------------- moteur ---------------- */
  // espaces insécables entre les chiffres (« 4 500 » ne doit pas s'inverser), DA → دج,
  // et nombres négatifs gardés « signe à gauche » dans une page écrite de droite à gauche
  const fix = (s) => s.replace(/(\d) (?=\d)/g, "$1\u00A0").replace(/(\d)[ \u00A0]DA\b/g, "$1\u00A0دج")
    .replace(/(^|[^\d\u2066])([-−+]\d[\d\u00A0]*(?:[.,]\d+)?%?)/g, "$1\u2066$2\u2069");
  function core(n) {
    if (Object.prototype.hasOwnProperty.call(D, n)) return D[n];
    for (let i = 0; i < RX.length; i++) {
      const m = n.match(RX[i][0]);
      if (m) return typeof RX[i][1] === "function" ? RX[i][1](m) : n.replace(RX[i][0], RX[i][1]);
    }
    return null;
  }
  function tr(str) {
    if (typeof str !== "string" || !str) return str;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(str);
    const n = m[2].replace(/[ \t\r\n\f]+/g, " ");
    if (!n) return str;
    let r = core(n);
    if (r == null && / · |, /.test(n)) {
      const sep = n.indexOf(" · ") >= 0 ? " · " : ", ";
      const parts = n.split(sep), out = parts.map((x) => { const y = core(x.trim()); return y == null ? x : y; });
      if (out.some((x, i) => x !== parts[i])) r = out.join(sep === ", " ? "، " : sep);
    }
    if (r == null) {
      r = fix(n);
      if (r === n) { if (/[A-Za-zÀ-ÿ]{2}/.test(n)) miss.add(n); return str; }
    } else r = fix(r);
    return m[1] + r + m[3];
  }
  api.t = tr;
  api.exact = (s) => (typeof s === "string" && Object.prototype.hasOwnProperty.call(D, s) ? D[s] : s);

  const ATTRS = ["placeholder", "title", "aria-label"];
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CANVAS: 1 };
  function walk(node) {
    if (node.nodeType === 3) {
      const p = node.parentNode;
      if (!p || SKIP[p.nodeName] || (p.closest && p.closest(".notr"))) return;
      const v = node.nodeValue, r = tr(v);
      if (r !== v) node.nodeValue = r;
      return;
    }
    if (node.nodeType !== 1 || node.nodeName === "SCRIPT" || node.nodeName === "STYLE") return;
    if (node.classList && node.classList.contains("notr")) return;
    for (let i = 0; i < ATTRS.length; i++) {
      const a = node.getAttribute(ATTRS[i]);
      if (a) { const r = tr(a); if (r !== a) node.setAttribute(ATTRS[i], r); }
    }
    if (SKIP[node.nodeName]) return;
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }
  function start() {
    walk(document.body);
    new MutationObserver((muts) => {
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") walk(m.target);
        else if (m.type === "attributes") { const a = m.target.getAttribute(m.attributeName); if (a) { const r = tr(a); if (r !== a) m.target.setAttribute(m.attributeName, r); } }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
