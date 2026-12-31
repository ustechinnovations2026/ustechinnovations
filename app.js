// Clean index.html from URL for clean address bar (wrapped in try-catch to prevent file:// protocol security errors)
try {
    if (window.location.protocol.startsWith('http') && (window.location.pathname.endsWith('/index.html') || window.location.pathname === '/index.html')) {
        const cleanPath = window.location.pathname.replace(/\/index\.html$/, '/');
        window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
    }
} catch (e) {
    console.warn("Could not clean URL path:", e);
}

// =====================================================================
//  TEMPORARILY HIDDEN ELEMENTS — Remove this block to re-enable all
//  To restore: simply delete or comment out this entire IIFE block.
// =====================================================================
(function() {
    document.addEventListener('DOMContentLoaded', function() {

        // 1-2. Portal ve Kalibrasyon Modelleri 29.12.2026 kullanici karariyla acildi (menu, alt bilgi, products.html sutunlari).

        // 3. Hide "Download ... Brochure/Guide" buttons on industry pages
        document.querySelectorAll('a.btn').forEach(function(btn) {
            var text = btn.textContent.trim().toLowerCase();
            if (btn.classList.contains('ya-sektor-brosur')) return; // 13.11.2026: sektor brosuru dugmesi (gercek PDF) gizlenmez
            if (text.indexOf('download') === 0 && (
                text.indexOf('brochure') !== -1 ||
                text.indexOf('guide') !== -1 ||
                text.indexOf('application note') !== -1
            )) {
                btn.style.display = 'none';
            }
        });

        // 4. Hide ROI Calculator sections on index.html and contact.html
        document.querySelectorAll('section.roi-section').forEach(function(section) {
            section.style.display = 'none';
        });

        // 5. Hide SamplePrep product on products-devices.html (StarchQC now visible)
        var samplePrep = document.getElementById('nano-sample-prep');
        if (samplePrep) {
            samplePrep.style.display = 'none';
            var prevHr = samplePrep.previousElementSibling;
            if (prevHr && prevHr.tagName === 'HR') {
                prevHr.style.display = 'none';
            }
        }

        // 6. Hide SamplePrep card from the homepage slider
        document.querySelectorAll('a[href="product-n-sens-sampleprep.html"]').forEach(function(el) {
            if (el.classList.contains('blog-slider-card')) {
                el.style.display = 'none';
            }
        });

        // 8. Language Switcher — now visible (subdirectory-based i18n)

        // 9. Bloglar 30.10.2026'da kullanici karariyla yeniden gorunur (gizleme kaldirildi).

        // 10. (08.12.2026 gizlenmisti; 16.12.2026 kullanici karariyla "ProChem for MasterLine 17 ES" karti tekrar gorunur,
        //     gizleme kurali kaldirildi. Son kart yine alt satirda ortali.)

    });
})();

// =====================================================================
// LANGUAGE SWITCHER — Robust Relative Path & Subdirectory i18n
// Works identically on file:// (local test), localhost, and production.
// =====================================================================

var SUPPORTED_LANGS = ['en', 'tr', 'fr', 'de', 'es', 'ar', 'zh'];

// =====================================================================
// UI I18N (USTECH_UI_I18N_v1) -- app.js tek dosya 5 dile servis edilir; icindeki
// sabit metinler bu sozlukten gelir. Sayfa dili <html lang> / URL'den.
// (18.08.2026 denetimi O2/Y3/Y4. Uretici/yama: i18n/duzelt_faz2_appjs.py)
// =====================================================================
var UI_I18N = {
  en: {
    gal_prev: 'Previous photo', gal_next: 'Next photo', gal_close: 'Close gallery',
    skip_link: 'Skip to main content', lang_select: 'Select language', main_nav: 'Main navigation',
    search_ph: 'Search pages, products, blogs...', search_ph_short: 'Search website...',
    close_search: 'Close Search', popular: 'Popular Searches', popular_badge: 'Popular',
    suggested_for: 'Suggested Results for', suggested_badge: 'Suggested',
    no_suggestions: 'No suggestions found for', no_results: 'No results found matching your query.',
    cat_Products: 'Products', cat_Industries: 'Industries', cat_Knowledge: 'Knowledge', cat_General: 'General',
    cookie_settings: 'Cookie Settings', cookie_title: 'Cookie Preferences',
    cookie_text: "With your permission, we use Google Analytics to see how our website is used. It stays off unless you accept. You can change your choice at any time with the cookie button at the bottom of the page.",
    cookie_ess: 'Essential Cookies', cookie_ess_d: 'Necessary for the website to function properly. Cannot be disabled.',
    cookie_ana: 'Analytical Cookies', cookie_ana_d: "Google Analytics: pages viewed, approximate location and device type. Google may process this data in the United States. Cookies last up to 13 months.",
    load_more: "Load more", show_more: "Show more",
    cookie_reject: "Reject All", cookie_rejected: "Analytical cookies rejected.", cookie_close: "Close without accepting", cookie_policy: "Privacy Policy",
    cookie_save: 'Save Settings', cookie_accept: 'Accept All', back_top: 'Back to Top',
    spec_tab: 'Talk to a Specialist', spec_close: 'Close',
    spec_text: 'Our NIR spectroscopy experts are ready to help you find the right solution for your process. Reach out through any channel below.',
    spec_call: 'Call Us', spec_email: 'Email', spec_cta: 'Request a Consultation',
    cookie_saved: 'Cookie preferences saved.', cookie_all: 'All cookies accepted.',
    cta_badge: 'Application Consultation',
    cta_title: 'Optimize Your Process with Real-Time NIR',
    cta_desc: 'Tell us about your product and process; our application team will get back to you with a suitable solution and a quote.',
    cta_btn: 'Discuss Your Application',
    form_sales_lbl: "Application Details / Message",
    form_sales_ph: "Tell us about your parameters of interest, samples, or process requirements...",
    form_support_lbl: "Describe the Technical Issue",
    form_support_ph: "Please describe the symptoms, error messages, or calibration behavior in detail...",
    form_general_lbl: "Your Inquiry / Message",
    form_general_ph: "Please type your general question or partnership proposal details here...",
    form_sending: "Sending...",
    form_failed: "Submission failed:",
    form_error: "An error occurred during submission. Please try again later or email us at info@ustechinnovations.com.",
    form_err_field: "Please check the highlighted field and try again.",
    form_err_link: "Please enter this field without links or web addresses.",
    form_err_rate: "Too many submissions from your connection. Please try again in an hour or email us at info@ustechinnovations.com.",
    open_search: "Open Search",
    locale: "en-US"
  },
  tr: {
    gal_prev: 'Önceki fotoğraf', gal_next: 'Sonraki fotoğraf', gal_close: 'Galeriyi kapat',
    skip_link: 'İçeriğe atla', lang_select: 'Dil seçin', main_nav: 'Ana menü',
    search_ph: 'Sayfa, ürün, blog ara...', search_ph_short: 'Sitede ara...',
    close_search: 'Aramayı kapat', popular: 'Popüler Aramalar', popular_badge: 'Popüler',
    suggested_for: 'Önerilen sonuçlar:', suggested_badge: 'Önerilen',
    no_suggestions: 'Öneri bulunamadı:', no_results: 'Aramanızla eşleşen sonuç bulunamadı.',
    cat_Products: 'Ürünler', cat_Industries: 'Sektörler', cat_Knowledge: 'Bilgi Bankası', cat_General: 'Genel',
    cookie_settings: 'Çerez Ayarları', cookie_title: 'Çerez Tercihleri',
    cookie_text: "İzin verirseniz sitemizin nasıl kullanıldığını görmek için Google Analytics kullanırız. Kabul etmediğiniz sürece kapalıdır. Tercihinizi sayfanın altındaki çerez düğmesiyle istediğiniz zaman değiştirebilirsiniz.",
    cookie_ess: 'Zorunlu Çerezler', cookie_ess_d: 'Sitenin düzgün çalışması için gereklidir. Kapatılamaz.',
    cookie_ana: 'Analitik Çerezler', cookie_ana_d: "Google Analytics: görüntülenen sayfalar, yaklaşık konum ve cihaz türü. Google bu verileri ABD'de işleyebilir. Çerezlerin süresi en fazla 13 aydır.",
    load_more: "Daha fazla yükle", show_more: "Devamını göster",
    cookie_reject: "Tümünü Reddet", cookie_rejected: "Analitik çerezler reddedildi.", cookie_close: "Kabul etmeden kapat", cookie_policy: "Gizlilik Politikası",
    cookie_save: 'Ayarları Kaydet', cookie_accept: 'Tümünü Kabul Et', back_top: 'Başa Dön',
    spec_tab: 'Bir Uzmanla Görüşün', spec_close: 'Kapat',
    spec_text: 'NIR spektroskopi uzmanlarımız prosesiniz için doğru çözümü bulmanıza yardımcı olmaya hazır. Aşağıdaki kanallardan bize ulaşın.',
    spec_call: 'Bizi Arayın', spec_email: 'E-posta', spec_cta: 'Danışmanlık Talep Edin',
    cookie_saved: 'Çerez tercihleri kaydedildi.', cookie_all: 'Tüm çerezler kabul edildi.',
    cta_badge: 'Uygulama Görüşmesi',
    cta_title: 'Üretiminizi Gerçek Zamanlı NIR ile Güçlendirin',
    cta_desc: 'Ürününüzü ve prosesinizi anlatın; uygulama ekibimiz size uygun çözüm ve teklifle dönüş yapsın.',
    cta_btn: 'Uygulamanızı Görüşelim',
    form_sales_lbl: "Uygulama Detayları / Mesaj",
    form_sales_ph: "İlgilendiğiniz parametreleri, numunelerinizi veya proses gereksinimlerinizi anlatın...",
    form_support_lbl: "Teknik Sorunu Açıklayın",
    form_support_ph: "Belirtileri, hata mesajlarını veya kalibrasyon davranışını ayrıntılı olarak açıklayın...",
    form_general_lbl: "Talebiniz / Mesajınız",
    form_general_ph: "Genel sorunuzu veya iş birliği önerinizin ayrıntılarını buraya yazın...",
    form_sending: "Gönderiliyor...",
    form_failed: "Gönderim başarısız oldu:",
    form_error: "Gönderim sırasında bir hata oluştu. Lütfen daha sonra tekrar deneyin ya da info@ustechinnovations.com adresine e-posta gönderin.",
    form_err_field: "Lütfen işaretlenen alanı kontrol edip tekrar deneyin.",
    form_err_link: "Lütfen bu alana bağlantı veya web adresi yazmayın.",
    form_err_rate: "Bağlantınızdan çok fazla gönderim yapıldı. Lütfen bir saat sonra tekrar deneyin ya da info@ustechinnovations.com adresine yazın.",
    open_search: "Aramayı aç",
    locale: "tr-TR"
  },
  fr: {
    gal_prev: 'Photo précédente', gal_next: 'Photo suivante', gal_close: 'Fermer la galerie',
    skip_link: 'Aller au contenu principal', lang_select: 'Choisir la langue', main_nav: 'Navigation principale',
    search_ph: 'Rechercher pages, produits, blogs...', search_ph_short: 'Rechercher sur le site...',
    close_search: 'Fermer la recherche', popular: 'Recherches populaires', popular_badge: 'Populaire',
    suggested_for: 'Résultats suggérés pour', suggested_badge: 'Suggéré',
    no_suggestions: 'Aucune suggestion pour', no_results: 'Aucun résultat ne correspond à votre recherche.',
    cat_Products: 'Produits', cat_Industries: 'Secteurs', cat_Knowledge: 'Connaissances', cat_General: 'Général',
    cookie_settings: 'Paramètres des cookies', cookie_title: 'Préférences de cookies',
    cookie_text: "Avec votre accord, nous utilisons Google Analytics pour comprendre comment notre site est utilisé. Il reste désactivé tant que vous n'acceptez pas. Vous pouvez modifier votre choix à tout moment avec le bouton cookies en bas de la page.",
    cookie_ess: 'Cookies essentiels', cookie_ess_d: 'Nécessaires au bon fonctionnement du site. Ne peuvent pas être désactivés.',
    cookie_ana: 'Cookies analytiques', cookie_ana_d: "Google Analytics : pages consultées, localisation approximative et type d'appareil. Google peut traiter ces données aux États-Unis. Les cookies durent 13 mois au maximum.",
    load_more: "Charger plus", show_more: "Afficher la suite",
    cookie_reject: "Tout refuser", cookie_rejected: "Cookies analytiques refusés.", cookie_close: "Fermer sans accepter", cookie_policy: "Politique de confidentialité",
    cookie_save: 'Enregistrer', cookie_accept: 'Tout accepter', back_top: 'Retour en haut',
    spec_tab: 'Parler à un spécialiste', spec_close: 'Fermer',
    spec_text: 'Nos experts en spectroscopie NIR sont prêts à vous aider à trouver la solution adaptée à votre procédé. Contactez-nous par le canal de votre choix.',
    spec_call: 'Appelez-nous', spec_email: 'E-mail', spec_cta: 'Demander une consultation',
    cookie_saved: 'Préférences de cookies enregistrées.', cookie_all: 'Tous les cookies acceptés.',
    cta_badge: 'Échange sur votre application',
    cta_title: 'Optimisez votre production avec le NIR',
    cta_desc: 'Présentez-nous votre produit et votre procédé : notre équipe applications vous proposera une solution adaptée et un devis.',
    cta_btn: 'Parlons de votre application',
    form_sales_lbl: "Votre application de mesure / Message",
    form_sales_ph: "Parlez-nous de vos paramètres d'intérêt, de vos échantillons ou des exigences de votre procédé...",
    form_support_lbl: "Décrivez le problème technique",
    form_support_ph: "Décrivez en détail les symptômes, les messages d'erreur ou le comportement de l'étalonnage...",
    form_general_lbl: "Votre demande / Message",
    form_general_ph: "Saisissez ici votre question générale ou les détails de votre proposition de partenariat...",
    form_sending: "Envoi en cours...",
    form_failed: "Échec de l'envoi :",
    form_error: "Une erreur s'est produite lors de l'envoi. Veuillez réessayer plus tard ou nous écrire à info@ustechinnovations.com.",
    form_err_field: "Veuillez vérifier le champ indiqué et réessayer.",
    form_err_link: "Veuillez remplir ce champ sans lien ni adresse web.",
    form_err_rate: "Trop d'envois depuis votre connexion. Veuillez réessayer dans une heure ou nous écrire à info@ustechinnovations.com.",
    open_search: "Ouvrir la recherche",
    locale: "fr-FR"
  },
  de: {
    gal_prev: 'Vorheriges Foto', gal_next: 'Nächstes Foto', gal_close: 'Galerie schließen',
    skip_link: 'Zum Hauptinhalt springen', lang_select: 'Sprache wählen', main_nav: 'Hauptnavigation',
    search_ph: 'Seiten, Produkte, Blogs durchsuchen...', search_ph_short: 'Website durchsuchen...',
    close_search: 'Suche schließen', popular: 'Beliebte Suchanfragen', popular_badge: 'Beliebt',
    suggested_for: 'Vorgeschlagene Ergebnisse für', suggested_badge: 'Vorschlag',
    no_suggestions: 'Keine Vorschläge für', no_results: 'Keine Ergebnisse für Ihre Suche gefunden.',
    cat_Products: 'Produkte', cat_Industries: 'Branchen', cat_Knowledge: 'Wissen', cat_General: 'Allgemein',
    cookie_settings: 'Cookie-Einstellungen', cookie_title: 'Cookie-Einstellungen',
    cookie_text: "Mit Ihrer Einwilligung nutzen wir Google Analytics, um zu sehen, wie unsere Website verwendet wird. Ohne Ihre Zustimmung bleibt es ausgeschaltet. Sie können Ihre Auswahl jederzeit über die Cookie-Schaltfläche unten auf der Seite ändern.",
    cookie_ess: 'Notwendige Cookies', cookie_ess_d: 'Für die Funktion der Website erforderlich. Können nicht deaktiviert werden.',
    cookie_ana: 'Analyse-Cookies', cookie_ana_d: "Google Analytics: aufgerufene Seiten, ungefährer Standort und Gerätetyp. Google kann diese Daten in den USA verarbeiten. Die Cookies werden höchstens 13 Monate gespeichert.",
    load_more: "Mehr laden", show_more: "Mehr anzeigen",
    cookie_reject: "Alle ablehnen", cookie_rejected: "Analyse-Cookies abgelehnt.", cookie_close: "Schließen ohne Zustimmung", cookie_policy: "Datenschutzerklärung",
    cookie_save: 'Einstellungen speichern', cookie_accept: 'Alle akzeptieren', back_top: 'Nach oben',
    spec_tab: 'Mit einem Experten sprechen', spec_close: 'Schließen',
    spec_text: 'Unsere NIR-Spektroskopie-Experten helfen Ihnen gern, die passende Lösung für Ihren Prozess zu finden. Kontaktieren Sie uns über einen der folgenden Kanäle.',
    spec_call: 'Rufen Sie uns an', spec_email: 'E-Mail', spec_cta: 'Beratung anfordern',
    cookie_saved: 'Cookie-Einstellungen gespeichert.', cookie_all: 'Alle Cookies akzeptiert.',
    cta_badge: 'Anwendungsberatung',
    cta_title: 'Optimieren Sie Ihre Produktion mit NIR',
    cta_desc: 'Beschreiben Sie uns Ihr Produkt und Ihren Prozess – unser Anwendungsteam meldet sich mit einer passenden Lösung und einem Angebot.',
    cta_btn: 'Ihre Anwendung besprechen',
    form_sales_lbl: "Ihre Messaufgabe / Nachricht",
    form_sales_ph: "Erzählen Sie uns von den gewünschten Parametern, Ihren Proben oder Ihren Prozessanforderungen ...",
    form_support_lbl: "Beschreiben Sie das technische Problem",
    form_support_ph: "Bitte beschreiben Sie Symptome, Fehlermeldungen oder das Kalibrierverhalten im Detail ...",
    form_general_lbl: "Ihre Anfrage / Nachricht",
    form_general_ph: "Bitte geben Sie hier Ihre allgemeine Frage oder die Details Ihres Partnerschaftsvorschlags ein ...",
    form_sending: "Wird gesendet ...",
    form_failed: "Senden fehlgeschlagen:",
    form_error: "Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder schreiben Sie uns an info@ustechinnovations.com.",
    form_err_field: "Bitte prüfen Sie das markierte Feld und versuchen Sie es erneut.",
    form_err_link: "Bitte geben Sie in diesem Feld keine Links oder Webadressen ein.",
    form_err_rate: "Zu viele Anfragen über Ihre Verbindung. Bitte versuchen Sie es in einer Stunde erneut oder schreiben Sie uns an info@ustechinnovations.com.",
    open_search: "Suche öffnen",
    locale: "de-DE"
  },
  es: {
    gal_prev: 'Foto anterior', gal_next: 'Foto siguiente', gal_close: 'Cerrar galería',
    skip_link: 'Saltar al contenido principal', lang_select: 'Seleccionar idioma', main_nav: 'Navegación principal',
    search_ph: 'Buscar páginas, productos, blogs...', search_ph_short: 'Buscar en el sitio...',
    close_search: 'Cerrar búsqueda', popular: 'Búsquedas populares', popular_badge: 'Popular',
    suggested_for: 'Resultados sugeridos para', suggested_badge: 'Sugerido',
    no_suggestions: 'No hay sugerencias para', no_results: 'No se encontraron resultados para su búsqueda.',
    cat_Products: 'Productos', cat_Industries: 'Sectores', cat_Knowledge: 'Conocimiento', cat_General: 'General',
    cookie_settings: 'Configuración de cookies', cookie_title: 'Preferencias de cookies',
    cookie_text: "Con su permiso, utilizamos Google Analytics para saber cómo se usa nuestro sitio web. Permanece desactivado si no lo acepta. Puede cambiar su elección en cualquier momento con el botón de cookies de la parte inferior de la página.",
    cookie_ess: 'Cookies esenciales', cookie_ess_d: 'Necesarias para el funcionamiento del sitio. No se pueden desactivar.',
    cookie_ana: 'Cookies analíticas', cookie_ana_d: "Google Analytics: páginas vistas, ubicación aproximada y tipo de dispositivo. Google puede tratar estos datos en Estados Unidos. Las cookies duran 13 meses como máximo.",
    load_more: "Cargar más", show_more: "Mostrar más",
    cookie_reject: "Rechazar todo", cookie_rejected: "Cookies analíticas rechazadas.", cookie_close: "Cerrar sin aceptar", cookie_policy: "Política de privacidad",
    cookie_save: 'Guardar configuración', cookie_accept: 'Aceptar todo', back_top: 'Volver arriba',
    spec_tab: 'Hable con un especialista', spec_close: 'Cerrar',
    spec_text: 'Nuestros expertos en espectroscopía NIR están listos para ayudarle a encontrar la solución adecuada para su proceso. Contáctenos por cualquiera de estos canales.',
    spec_call: 'Llámenos', spec_email: 'Correo', spec_cta: 'Solicitar consulta',
    cookie_saved: 'Preferencias de cookies guardadas.', cookie_all: 'Todas las cookies aceptadas.',
    cta_badge: 'Consulta de aplicación',
    cta_title: 'Optimice su producción con NIR',
    cta_desc: 'Cuéntenos sobre su producto y su proceso; nuestro equipo de aplicaciones le responderá con una solución adecuada y un presupuesto.',
    cta_btn: 'Hablemos de su aplicación',
    form_sales_lbl: "Su aplicación de medición / Mensaje",
    form_sales_ph: "Cuéntenos qué parámetros le interesan, sus muestras o los requisitos de su proceso...",
    form_support_lbl: "Describa el problema técnico",
    form_support_ph: "Describa con detalle los síntomas, los mensajes de error o el comportamiento de la calibración...",
    form_general_lbl: "Su consulta / Mensaje",
    form_general_ph: "Escriba aquí su consulta general o los detalles de su propuesta de colaboración...",
    form_sending: "Enviando...",
    form_failed: "Error en el envío:",
    form_error: "Se produjo un error durante el envío. Inténtelo de nuevo más tarde o escríbanos a info@ustechinnovations.com.",
    form_err_field: "Revise el campo indicado e inténtelo de nuevo.",
    form_err_link: "Rellene este campo sin enlaces ni direcciones web.",
    form_err_rate: "Demasiados envíos desde su conexión. Inténtelo de nuevo en una hora o escríbanos a info@ustechinnovations.com.",
    open_search: "Abrir búsqueda",
    locale: "es-ES"
  },
  ar: {
    gal_prev: 'الصورة السابقة', gal_next: 'الصورة التالية', gal_close: 'إغلاق المعرض',
    skip_link: 'تخطَّ إلى المحتوى الرئيسي', lang_select: 'اختر اللغة', main_nav: 'التنقل الرئيسي',
    search_ph: 'البحث في الصفحات والمنتجات...', search_ph_short: 'البحث في الموقع...',
    close_search: 'إغلاق البحث', popular: 'عمليات البحث الشائعة', popular_badge: 'شائع',
    suggested_for: 'النتائج المقترحة لـ', suggested_badge: 'مقترح',
    no_suggestions: 'لم يتم العثور على اقتراحات لـ', no_results: 'لم يتم العثور على نتائج تطابق استفسارك.',
    cat_Products: 'المنتجات', cat_Industries: 'الصناعات', cat_Knowledge: 'المعرفة', cat_General: 'عام',
    cookie_settings: 'إعدادات ملفات تعريف الارتباط', cookie_title: 'تفضيلات ملفات تعريف الارتباط',
    cookie_text: "بعد موافقتك، نستخدم Google Analytics لمعرفة كيفية استخدام موقعنا. وتبقى الخدمة متوقفة ما لم توافق. يمكنك تغيير اختيارك في أي وقت من خلال زر ملفات تعريف الارتباط أسفل الصفحة.",
    cookie_ess: 'ملفات تعريف الارتباط الأساسية', cookie_ess_d: 'ضرورية لعمل الموقع بشكل صحيح. لا يمكن تعطيلها.',
    cookie_ana: 'ملفات تعريف الارتباط التحليلية', cookie_ana_d: "Google Analytics: الصفحات التي تمت زيارتها والموقع التقريبي ونوع الجهاز. قد تعالج Google هذه البيانات في الولايات المتحدة. مدة ملفات تعريف الارتباط 13 شهرًا كحد أقصى.",
    load_more: "تحميل المزيد", show_more: "عرض المزيد",
    cookie_reject: "رفض الكل", cookie_rejected: "تم رفض ملفات تعريف الارتباط التحليلية.", cookie_close: "إغلاق دون موافقة", cookie_policy: "سياسة الخصوصية",
    cookie_save: 'حفظ الإعدادات', cookie_accept: 'قبول الكل', back_top: 'العودة إلى الأعلى',
    spec_tab: 'تحدث مع خبير متخصص', spec_close: 'إغلاق',
    spec_text: 'خبراء التحليل الطيفي NIR لدينا مستعدون لمساعدتك في العثور على الحل المناسب لعمليتك. تواصل معنا عبر أي قناة أدناه.',
    spec_call: 'اتصل بنا', spec_email: 'البريد الإلكتروني', spec_cta: 'طلب استشارة',
    cookie_saved: 'تم حفظ تفضيلات ملفات تعريف الارتباط.', cookie_all: 'تم قبول جميع ملفات تعريف الارتباط.',
    cta_badge: 'استشارة التطبيق',
    cta_title: 'عزز كفاءة إنتاجك مع تقنية NIR في الوقت الفعلي',
    cta_desc: 'أخبرونا عن منتجكم وعمليتكم، وسيعود إليكم فريق التطبيقات لدينا بحل مناسب وعرض سعر.',
    cta_btn: 'لنناقش تطبيقكم',
    form_sales_lbl: "تفاصيل تطبيق القياس / الرسالة",
    form_sales_ph: "أخبرنا عن المعلمات التي تهمك أو العينات أو متطلبات العملية...",
    form_support_lbl: "صف المشكلة التقنية",
    form_support_ph: "يرجى وصف الأعراض أو رسائل الخطأ أو سلوك المعايرة بالتفصيل...",
    form_general_lbl: "استفسارك / رسالتك",
    form_general_ph: "يرجى كتابة سؤالك العام أو تفاصيل اقتراح الشراكة هنا...",
    form_sending: "جارٍ الإرسال...",
    form_failed: "تعذّر الإرسال:",
    form_error: "حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقًا أو مراسلتنا على info@ustechinnovations.com.",
    form_err_field: "يرجى مراجعة الحقل المحدد والمحاولة مرة أخرى.",
    form_err_link: "يرجى ملء هذا الحقل دون روابط أو عناوين مواقع.",
    form_err_rate: "تم إرسال عدد كبير من الطلبات من اتصالك. يرجى المحاولة بعد ساعة أو مراسلتنا على info@ustechinnovations.com.",
    open_search: "فتح البحث",
    locale: "ar-u-nu-latn"
  },
  zh: {
    gal_prev: '上一张照片', gal_next: '下一张照片', gal_close: '关闭图片库',
    skip_link: '跳到主要内容', lang_select: '选择语言', main_nav: '主导航',
    search_ph: '搜索页面、产品、技术博客...', search_ph_short: '搜索网站...',
    close_search: '关闭搜索', popular: '热门搜索', popular_badge: '热门',
    suggested_for: '推荐结果：', suggested_badge: '推荐',
    no_suggestions: '未找到相关建议：', no_results: '未找到符合您查询条件的结果。',
    cat_Products: '产品中心', cat_Industries: '行业应用', cat_Knowledge: '知识中心', cat_General: '常规页面',
    cookie_settings: 'Cookie 设置', cookie_title: 'Cookie 偏好设置',
    cookie_text: "经您同意后，我们使用 Google Analytics 了解网站的使用情况。未经您接受，该功能保持关闭。您可以随时通过页面底部的 Cookie 按钮更改选择。",
    cookie_ess: '必要 Cookie', cookie_ess_d: '网站正常运行所必需的 Cookie，无法禁用。',
    cookie_ana: '分析 Cookie', cookie_ana_d: "Google Analytics：浏览的页面、大致位置和设备类型。Google 可能在美国处理这些数据。Cookie 最长保留 13 个月。",
    load_more: "加载更多", show_more: "显示更多",
    cookie_reject: "全部拒绝", cookie_rejected: "已拒绝分析 Cookie。", cookie_close: "关闭且不接受", cookie_policy: "隐私政策",
    cookie_save: '保存设置', cookie_accept: '接受全部', back_top: '返回顶部',
    spec_tab: '咨询技术专家', spec_close: '关闭',
    spec_text: '我们的近红外（NIR）光谱专家随时为您提供量身定制的工艺解决方案。请通过以下方式与我们联系。',
    spec_call: '致电我们', spec_email: '发送邮件', spec_cta: '预约技术咨询',
    cookie_saved: 'Cookie 偏好已保存。', cookie_all: '已接受所有 Cookie。',
    cta_badge: '应用咨询',
    cta_title: '借助实时近红外光谱赋能生产工艺',
    cta_desc: '请告诉我们您的产品和工艺，我们的应用团队将为您提供合适的解决方案和报价。',
    cta_btn: '探讨您的应用需求',
    form_sales_lbl: "测量应用详情 / 留言",
    form_sales_ph: "告诉我们您感兴趣的参数、样品或工艺要求……",
    form_support_lbl: "请描述技术问题",
    form_support_ph: "请详细描述故障现象、错误信息或校准表现……",
    form_general_lbl: "您的咨询 / 留言",
    form_general_ph: "请在此输入您的一般问题或合作提案详情……",
    form_sending: "正在发送……",
    form_failed: "提交失败：",
    form_error: "提交时出错。请稍后重试，或发送邮件至 info@ustechinnovations.com。",
    form_err_field: "请检查标出的字段后重试。",
    form_err_link: "请勿在此字段中填写链接或网址。",
    form_err_rate: "您的网络提交次数过多。请一小时后重试，或发送邮件至 info@ustechinnovations.com。",
    open_search: "打开搜索",
    locale: "zh-CN"
  }
};
function ui(key) {
    var lang = (typeof detectCurrentLang === 'function') ? detectCurrentLang() : 'en';
    var d = UI_I18N[lang] || UI_I18N.en;
    return (d[key] !== undefined) ? d[key] : (UI_I18N.en[key] !== undefined ? UI_I18N.en[key] : key);
}
// Aksan / Turkce harf katlamali kucuk harf: "İlaç"->"ilac", "gıda"->"gida", "étalonnage"->"etalonnage"
function fold(str) {
    return String(str || '').replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/ı/g, 'i').replace(/I/g, 'i').toLowerCase();
}

// Dil klasorlerinde (tr/ fr/ de/ es/) karsiligi OLAN sayfalar. Bunlarin disindaki
// hedefler (bloglar, eski urun URL'leri, dogrulama dosyalari) yalnizca kokte var.
// SamplePrep yayinlanirsa buraya eklenmeli (product-sampleprep.html). StarchQC 07.09.2026'da eklendi.
var TRANSLATED_PAGES = {};
[
 'index.html',
 'about.html',
 'contact.html',
 'faq.html',
 'privacy-policy.html',
 'terms-of-service.html',
 'industries.html',
 'industry-dairy.html',
 'industry-food-feed.html',
 'industry-chemical-pharma.html',
 'products.html',
 'products-devices.html',
 'products-software.html',
 'products-portal.html',
 'products-calibration-models.html',
 'product-calix.html',
 'product-masterline.html',
 'product-prochem.html',
 'product-proline.html',
 'product-proline-17ec.html',
 'product-proline-17ecs.html',
 'product-trueline-17ec.html',
 'product-starchqc.html',
 // 'product-proline-17es.html',  // Temporarily Hidden
 'product-proline-2550.html',
 'product-tornado.html',
 'knowledge.html',
 'knowledge-technology.html',
 'knowledge-blogs.html',
 'blog-5-questions-buying-ftnir.html',
 'blog-bioreactor-cell-culture.html',
 'blog-blend-uniformity-pharma.html',
 'blog-business-case-inline-nir.html',
 'blog-butter-fat-moisture.html',
 'blog-calibration-transfer.html',
 'blog-cattle-feed-waste.html',
 'blog-cheese-moisture-milling.html',
 'blog-cheese-yield-prediction.html',
 'blog-chemical-alkyd-resin.html',
 'blog-corn-gluten-dryer.html',
 'blog-dairy-receiving-total-solids.html',
 'blog-feed-fiber-ash.html',
 'blog-oilseed-oil-content.html',
 'blog-grain-intake-wheat-protein.html',
 'blog-fiber-interface-reactors.html',
 'blog-flour-ash-milling.html',
 'blog-ground-beef-fat.html',
 'blog-hidden-costs-lab-qc.html',
 'blog-hydroxyl-value-polyol.html',
 'blog-inline-atline-offline.html',
 'blog-inline-ftnir-paradigm.html',
 'blog-liquid-milk-standardization.html',
 'blog-mems-durability-industrial.html',
 'blog-milk-adulteration-receiving.html',
 'blog-milk-powder-analysis.html',
 'blog-whey-protein-infant-powders.html',
 'blog-moisture-milk-powder.html',
 'blog-msc-snv-preprocessing.html',
 'blog-nir-vs-ftnir.html',
 'blog-olive-oil-acidity.html',
 'blog-opc-ua-dosing-valves.html',
 'blog-outlier-detection-mahalanobis.html',
 'blog-packaging-polymer-density.html',
 'blog-pca-classification-models.html',
 'blog-petfood-extrusion-moisture.html',
 'blog-pharma-granulation-moisture.html',
 'blog-pharma-raw-material-id.html',
 'blog-tablet-content-uniformity-nir.html',
 'blog-plastic-recycling-polymer-id.html',
 'blog-plc-scada-integration.html',
 'blog-pls-calibration-explained.html',
 'blog-nir-method-validation-sep-rpd.html',
 'blog-pls-regression-calix.html',
 'blog-polymerization-hydroxyl.html',
 'blog-prochem-measurement-control.html',
 'blog-savitzky-golay-filtering.html',
 'blog-semolina-starch-gluten.html',
 'blog-solvent-distillation-purity.html',
 'blog-soybean-crush-yield.html',
 'blog-spectral-range-advantage.html',
 'blog-spectrometer-reference-bg.html',
 'blog-starch-extraction-milling.html',
 'blog-wavelength-selection-ipls.html',
 'blog-what-is-ftnir.html',
 'blog-what-is-nir-spectroscopy.html',
 'blog-whey-permeate-evaporator.html',
 'blog-yogurt-fermentation-lactic.html'
].forEach(function(p) { TRANSLATED_PAGES[p] = true; });

// Eski URL -> guncel sayfa (eski .htaccess yonlendirmeleri; GitHub Pages .htaccess okumaz)
var LEGACY_PAGE_MAP = {
    'product-n-sens-feed.html': 'product-masterline.html',
    'product-n-sens-online.html': 'product-proline-17ec.html',   // 17ES emekli -> 17EC (07.09.2026)
    'product-n-sens-tornado.html': 'product-tornado.html',
    'product-proline-17es.html': 'product-proline-17ec.html',   // emekli urun -> halefi (07.09.2026)
    'product-n-sens-sampleprep.html': 'products-devices.html',   // SamplePrep bekletiliyor
    'product-i-sens-starch.html': 'product-starchqc.html',        // StarchQC yayinda (07.09.2026)
    'about-us.html': 'about.html',
    'technology.html': 'knowledge-technology.html',
    'our-technology.html': 'knowledge-technology.html'
};

// Sayfa ici goreli bir hedefi (searchDb, oneriler) mevcut sayfanin diline gore cozer:
// dil sayfasinda cevirisi olmayan hedef koke ("../") gider.
function resolveSiteUrl(url) {
    if (!url || /^(https?:|mailto:|tel:|#|\/)/.test(url)) return url;
    var base = url.split('#')[0].split('?')[0];
    if (detectCurrentLang() !== 'en' && !TRANSLATED_PAGES[base]) return '../' + url;
    return url;
}
// SEARCH_I18N: arama_dizini_uret.py doldurur (sayfa -> dil -> {t: baslik, s: aciklama, k: anahtar})
/* SEARCH_I18N_BEGIN */
// Uretici: i18n/arama_dizini_uret.py -- ELLE DUZENLEME, ceviri JSON'larini duzelt.
var SEARCH_I18N = {
  "index.html": {
    "tr": {
      "t": "Hat İçi NIR ve FT-NIR Proses Analizörleri",
      "s": "Gıda, yem, süt ve kimya tesisleri için hat içi ve hat başı NIR ve FT-NIR analizörleri; caliX kemometri ve ProChem yazılımıyla gerçek zamanlı kalite kontrolü.",
      "k": "hat i çi nir ve ft-nir proses analizörleri gıda yem süt ve kimya tesisleri için hat içi ve hat başı nir ve ft-nir analizörleri calix kemometri ve prochem yazılımıyla gerçek zamanlı kalite kontrolü ana sayfa anasayfa ustech"
    },
    "fr": {
      "t": "Analyseurs de procédés NIR et FT-NIR en ligne",
      "s": "Analyseurs NIR et FT-NIR en ligne et at-line, chimiométrie caliX et logiciel ProChem : le contrôle qualité en temps réel pour l'agroalimentaire et la chimie.",
      "k": "analyseurs de procédés nir et ft-nir en ligne analyseurs nir et ft-nir en ligne et at-line chimiométrie calix et logiciel prochem le contrôle qualité en temps réel pour l agroalimentaire et la chimie accueil"
    },
    "de": {
      "t": "Inline-NIR- und FT-NIR-Prozessanalysatoren",
      "s": "USTECH entwickelt Inline- und At-Line-NIR- und FT-NIR-Analysatoren, caliX-Chemometrie und ProChem für die Echtzeit-QK in Lebensmittel, Futter und Chemie.",
      "k": "inline-nir- und ft-nir-prozessanalysatoren ustech entwickelt inline- und at-line-nir- und ft-nir-analysatoren calix-chemometrie und prochem für die echtzeit-qk in lebensmittel futter und chemie startseite"
    },
    "es": {
      "t": "Analizadores de procesos NIR y FT-NIR en línea",
      "s": "USTECH fabrica analizadores NIR y FT-NIR en línea y at-line, la quimiometría caliX y ProChem para el control de calidad en alimentos, piensos y química.",
      "k": "analizadores de procesos nir y ft-nir en línea ustech fabrica analizadores nir y ft-nir en línea y at-line la quimiometría calix y prochem para el control de calidad en alimentos piensos y química inicio"
    },
    "ar": {
      "t": "أجهزة تحليل العمليات المضمنة NIR وFT-NIR",
      "s": "تصنع USTECH أجهزة تحليل NIR وFT-NIR المضمنة وعلى الخط، وبرنامج القياسات الكيميائية caliX وبرنامج ProChem لمراقبة الجودة الفورية في الأغذية والأعلاف والكيماويات.",
      "k": "أجهزة تحليل العمليات المضمنة nir وft-nir تصنع ustech أجهزة تحليل nir وft-nir المضمنة وعلى الخط، وبرنامج القياسات الكيميائية calix وبرنامج prochem لمراقبة الجودة الفورية في الأغذية والأعلاف والكيماويات الرئيسية"
    },
    "zh": {
      "t": "在线 NIR 和 FT-NIR 过程分析仪",
      "s": "USTECH 提供在线和线旁 NIR 与 FT-NIR 分析仪、caliX 化学计量学软件和 ProChem 软件，用于食品、饲料和化工行业的实时质量控制。",
      "k": "在线 nir 和 ft-nir 过程分析仪 ustech 提供在线和线旁 nir 与 ft-nir 分析仪 calix 化学计量学软件和 prochem 软件 用于食品 饲料和化工行业的实时质量控制 首页 官网 ustech"
    }
  },
  "about.html": {
    "tr": {
      "t": "Hakkımızda: NIR ve FT-NIR Analizörleri, Kemometri",
      "s": "2023'te Durham, NC'de kurulan USTECH Innovations LLC; NIR ve FT-NIR proses analizörleri, caliX kemometri yazılımı ve ProChem otomasyonu geliştirir.",
      "k": "hakkımızda nir ve ft-nir analizörleri kemometri 2023 te durham nc de kurulan ustech innovations llc nir ve ft-nir proses analizörleri calix kemometri yazılımı ve prochem otomasyonu geliştirir hakkımızda hakkinda şirket ekip misyon"
    },
    "fr": {
      "t": "À propos : analyseurs NIR et FT-NIR, chimiométrie",
      "s": "Fondée en 2023 à Durham (Caroline du Nord), USTECH Innovations LLC développe des analyseurs de procédé NIR et FT-NIR, le logiciel caliX et ProChem.",
      "k": "à propos analyseurs nir et ft-nir chimiométrie fondée en 2023 à durham caroline du nord ustech innovations llc développe des analyseurs de procédé nir et ft-nir le logiciel calix et prochem à propos entreprise équipe"
    },
    "de": {
      "t": "Über uns: NIR- und FT-NIR-Analysatoren, Chemometrie",
      "s": "Die 2023 in Durham, NC, gegründete USTECH Innovations LLC entwickelt NIR- und FT-NIR-Prozessanalysatoren, die Chemometrie-Software caliX und ProChem.",
      "k": "über uns nir- und ft-nir-analysatoren chemometrie die 2023 in durham nc gegründete ustech innovations llc entwickelt nir- und ft-nir-prozessanalysatoren die chemometrie-software calix und prochem über uns unternehmen team"
    },
    "es": {
      "t": "Nosotros: analizadores NIR y FT-NIR, quimiometría",
      "s": "USTECH Innovations LLC, fundada en 2023 en Durham (Carolina del Norte), desarrolla analizadores de proceso NIR y FT-NIR, el software caliX y ProChem.",
      "k": "nosotros analizadores nir y ft-nir quimiometría ustech innovations llc fundada en 2023 en durham carolina del norte desarrolla analizadores de proceso nir y ft-nir el software calix y prochem sobre nosotros empresa equipo"
    },
    "ar": {
      "t": "من نحن: أجهزة تحليل NIR وFT-NIR والقياسات الكيميائية",
      "s": "تأسست USTECH Innovations LLC عام 2023 في دورهام بولاية كارولاينا الشمالية، وتطوّر أجهزة تحليل العمليات NIR وFT-NIR وبرنامج caliX وأتمتة ProChem.",
      "k": "من نحن أجهزة تحليل nir وft-nir والقياسات الكيميائية تأسست ustech innovations llc عام 2023 في دورهام بولاية كارولاينا الشمالية، وتطوّر أجهزة تحليل العمليات nir وft-nir وبرنامج calix وأتمتة prochem من نحن الشركة الفريق"
    },
    "zh": {
      "t": "关于我们：NIR 与 FT-NIR 分析仪及化学计量学",
      "s": "USTECH Innovations LLC 于 2023 年在北卡罗来纳州达勒姆成立，开发 NIR 与 FT-NIR 过程分析仪、caliX 化学计量学软件和 ProChem 自动化软件。",
      "k": "关于我们 nir 与 ft-nir 分析仪及化学计量学 ustech innovations llc 于 2023 年在北卡罗来纳州达勒姆成立 开发 nir 与 ft-nir 过程分析仪 calix 化学计量学软件和 prochem 自动化软件 关于我们 公司 团队 愿景"
    }
  },
  "contact.html": {
    "tr": {
      "t": "İletişim: NIR Analizörü Teklifi ve Teknik Destek",
      "s": "NIR analizörleri, kemometri yazılımı ve kalibrasyonlarla ilgili teklif, teknik destek veya iş ortaklığı talepleriniz için USTECH uygulama uzmanlarına ulaşın.",
      "k": "i letişim nir analizörü teklifi ve teknik destek nir analizörleri kemometri yazılımı ve kalibrasyonlarla ilgili teklif teknik destek veya iş ortaklığı talepleriniz için ustech uygulama uzmanlarına ulaşın iletişim iletisim teklif fiyat destek adres telefon"
    },
    "fr": {
      "t": "Contact : devis d'analyseurs NIR et support",
      "s": "Contactez les spécialistes applications d'USTECH pour un devis, un support technique ou un partenariat concernant nos analyseurs NIR, logiciels de chimiométrie et calibrations.",
      "k": "contact devis d analyseurs nir et support contactez les spécialistes applications d ustech pour un devis un support technique ou un partenariat concernant nos analyseurs nir logiciels de chimiométrie et calibrations contact devis prix support"
    },
    "de": {
      "t": "Kontakt: Angebote für NIR-Analysatoren & Support",
      "s": "Kontaktieren Sie die Anwendungsspezialisten von USTECH für Angebote, technischen Support oder Partnerschaften zu NIR-Analysatoren, Chemometrie-Software und Kalibrierungen.",
      "k": "kontakt angebote für nir-analysatoren support kontaktieren sie die anwendungsspezialisten von ustech für angebote technischen support oder partnerschaften zu nir-analysatoren chemometrie-software und kalibrierungen kontakt angebot preis support"
    },
    "es": {
      "t": "Contacto: presupuestos de analizadores NIR y soporte",
      "s": "Contacte con los especialistas en aplicaciones de USTECH para presupuestos, soporte técnico o colaboraciones sobre analizadores NIR, software quimiométrico y calibraciones.",
      "k": "contacto presupuestos de analizadores nir y soporte contacte con los especialistas en aplicaciones de ustech para presupuestos soporte técnico o colaboraciones sobre analizadores nir software quimiométrico y calibraciones contacto cotización precio soporte"
    },
    "ar": {
      "t": "اتصل بنا: عروض أسعار محللات NIR والدعم الفني",
      "s": "تواصلوا مع أخصائيي التطبيقات في USTECH للحصول على عرض سعر أو دعم فني أو شراكة بشأن محللات NIR وبرامج القياسات الكيميائية والمعايرات.",
      "k": "اتصل بنا عروض أسعار محللات nir والدعم الفني تواصلوا مع أخصائيي التطبيقات في ustech للحصول على عرض سعر أو دعم فني أو شراكة بشأن محللات nir وبرامج القياسات الكيميائية والمعايرات اتصل بنا عرض سعر هاتف بريد دعم"
    },
    "zh": {
      "t": "联系我们：NIR 分析仪报价与技术支持",
      "s": "联系 USTECH 应用专家，获取 NIR 分析仪、化学计量学软件和校准模型的报价、技术支持或合作洽谈。",
      "k": "联系我们 nir 分析仪报价与技术支持 联系 ustech 应用专家 获取 nir 分析仪 化学计量学软件和校准模型的报价 技术支持或合作洽谈 联系我们 报价 支持 电话 邮箱 地址"
    }
  },
  "faq.html": {
    "tr": {
      "t": "NIR ve FT-NIR SSS: Cihaz, Yazılım, Kalibrasyon",
      "s": "NIR doğruluğu, cihaz donanımı, PLC/SCADA entegrasyonu, kalibrasyon aktarımı, bakım ve yatırım getirisi üzerine USTECH uygulama ekibinden 31 soru-yanıt.",
      "k": "nir ve ft-nir sss cihaz yazılım kalibrasyon nir doğruluğu cihaz donanımı plc scada entegrasyonu kalibrasyon aktarımı bakım ve yatırım getirisi üzerine ustech uygulama ekibinden 31 soru-yanıt sss sık sorulan sorular soru cevap garanti bakım"
    },
    "fr": {
      "t": "FAQ NIR et FT-NIR : appareils, logiciel, étalonnage",
      "s": "31 réponses de l'équipe applications USTECH sur la précision NIR, le matériel, l'intégration PLC/SCADA, le transfert d'étalonnage, la maintenance et le ROI.",
      "k": "faq nir et ft-nir appareils logiciel étalonnage 31 réponses de l équipe applications ustech sur la précision nir le matériel l intégration plc scada le transfert d étalonnage la maintenance et le roi faq questions fréquentes garantie entretien"
    },
    "de": {
      "t": "NIR- und FT-NIR-FAQ: Geräte, Software, Kalibrierung",
      "s": "31 Antworten des USTECH-Anwendungsteams zu NIR-Genauigkeit, Hardware, SPS/SCADA-Integration, Kalibrierungsübertragung, Wartung und ROI.",
      "k": "nir- und ft-nir-faq geräte software kalibrierung 31 antworten des ustech-anwendungsteams zu nir-genauigkeit hardware sps scada-integration kalibrierungsübertragung wartung und roi faq häufige fragen garantie wartung"
    },
    "es": {
      "t": "Preguntas frecuentes sobre NIR y FT-NIR",
      "s": "31 respuestas del equipo de aplicaciones de USTECH sobre precisión NIR, hardware, integración PLC/SCADA, transferencia de calibración, mantenimiento y ROI.",
      "k": "preguntas frecuentes sobre nir y ft-nir 31 respuestas del equipo de aplicaciones de ustech sobre precisión nir hardware integración plc scada transferencia de calibración mantenimiento y roi preguntas frecuentes garantía mantenimiento"
    },
    "ar": {
      "t": "أسئلة شائعة حول NIR وFT-NIR: الأجهزة والبرامج والمعايرة",
      "s": "31 إجابة من فريق تطبيقات USTECH حول دقة NIR وعتاد أجهزة التحليل وتكامل PLC/SCADA ونقل المعايرة والصيانة وعائد الاستثمار.",
      "k": "أسئلة شائعة حول nir وft-nir الأجهزة والبرامج والمعايرة 31 إجابة من فريق تطبيقات ustech حول دقة nir وعتاد أجهزة التحليل وتكامل plc scada ونقل المعايرة والصيانة وعائد الاستثمار الأسئلة الشائعة ضمان صيانة"
    },
    "zh": {
      "t": "NIR 与 FT-NIR 常见问题：设备、软件与定标",
      "s": "USTECH 应用团队关于 NIR 精度、分析仪硬件、PLC/SCADA 集成、定标转移、维护和投资回报的 31 个解答。",
      "k": "nir 与 ft-nir 常见问题 设备 软件与定标 ustech 应用团队关于 nir 精度 分析仪硬件 plc scada 集成 定标转移 维护和投资回报的 31 个解答 常见问题 问答 质保 维护"
    }
  },
  "industries.html": {
    "tr": {
      "t": "Sektörel NIR ve FT-NIR: Gıda, Yem, Süt, Kimya",
      "s": "Hat içi NIR analizinin gıda ve yem üretiminde, süt işlemede ve kimya-ilaç üretiminde nasıl kullanıldığını görün. Sektörünüze uygun USTECH çözümleri.",
      "k": "sektörel nir ve ft-nir gıda yem süt kimya hat içi nir analizinin gıda ve yem üretiminde süt işlemede ve kimya-ilaç üretiminde nasıl kullanıldığını görün sektörünüze uygun ustech çözümleri sektörler sektor endüstri uygulama"
    },
    "fr": {
      "t": "Solutions NIR et FT-NIR par secteur : alimentation, produits laitiers, produits chimiques",
      "s": "L'analyse NIR en ligne au service de la meunerie et de l'alimentation animale, de la transformation laitière et de la production chimique et pharmaceutique.",
      "k": "solutions nir et ft-nir par secteur alimentation produits laitiers produits chimiques l analyse nir en ligne au service de la meunerie et de l alimentation animale de la transformation laitière et de la production chimique et pharmaceutique secteurs industries applications"
    },
    "de": {
      "t": "NIR- und FT-NIR-Lösungen nach Branche: Lebensmittel, Milchprodukte, Chemie",
      "s": "Wie Inline-NIR-Analytik Mühlen und Futtermittelwerke, Molkereien sowie die Chemie- und Pharmaproduktion unterstützt. Entdecken Sie die USTECH-Branchenlösungen.",
      "k": "nir- und ft-nir-lösungen nach branche lebensmittel milchprodukte chemie wie inline-nir-analytik mühlen und futtermittelwerke molkereien sowie die chemie- und pharmaproduktion unterstützt entdecken sie die ustech-branchenlösungen branchen industrien anwendungen"
    },
    "es": {
      "t": "Soluciones NIR y FT-NIR por industria: alimentaria, láctea, química",
      "s": "Descubra cómo el análisis NIR en línea apoya la molienda de alimentos y piensos, el procesado lácteo y la producción química o farmacéutica. Soluciones USTECH.",
      "k": "soluciones nir y ft-nir por industria alimentaria láctea química descubra cómo el análisis nir en línea apoya la molienda de alimentos y piensos el procesado lácteo y la producción química o farmacéutica soluciones ustech sectores industrias aplicaciones"
    },
    "ar": {
      "t": "حلول NIR وFT-NIR حسب الصناعة: الأغذية، الألبان، الكيماويات",
      "s": "اكتشف كيف يدعم التحليل المضمن بتقنية NIR طحن الأغذية والأعلاف ومعالجة الألبان والإنتاج الكيميائي والدوائي. استكشف حلول USTECH القطاعية.",
      "k": "حلول nir وft-nir حسب الصناعة الأغذية، الألبان، الكيماويات اكتشف كيف يدعم التحليل المضمن بتقنية nir طحن الأغذية والأعلاف ومعالجة الألبان والإنتاج الكيميائي والدوائي استكشف حلول ustech القطاعية الصناعات التطبيقات"
    },
    "zh": {
      "t": "按行业分类的 NIR 和 FT-NIR 解决方案：食品、乳制品、化工",
      "s": "了解在线 NIR 分析如何支持食品与饲料加工、乳品加工以及化工和制药生产。探索 USTECH 行业解决方案。",
      "k": "按行业分类的 nir 和 ft-nir 解决方案 食品 乳制品 化工 了解在线 nir 分析如何支持食品与饲料加工 乳品加工以及化工和制药生产 探索 ustech 行业解决方案 行业应用 工业 解决方案"
    }
  },
  "industry-food-feed.html": {
    "tr": {
      "t": "Yem Fabrikaları İçin NIR: Protein Fazlasını Azaltın",
      "s": "Hammadde kabulünden bitmiş yeme kadar protein, nem ve yağın gerçek zamanlı NIR analizi. Formülü hedefe göre kurun, her partiyi USTECH ile kayıt altına alın.",
      "k": "yem fabrikaları i çin nir protein fazlasını azaltın hammadde kabulünden bitmiş yeme kadar protein nem ve yağın gerçek zamanlı nir analizi formülü hedefe göre kurun her partiyi ustech ile kayıt altına alın gıda gida yem tahıl un protein nem yağ kül lif nişasta değirmen"
    },
    "fr": {
      "t": "NIR en ligne pour l'alimentation animale : moins de surplus protéique",
      "s": "Analyse NIR en temps réel des protéines, de l'humidité et des lipides, de la réception à l'aliment fini. Formulez à la cible et documentez chaque lot.",
      "k": "nir en ligne pour l alimentation animale moins de surplus protéique analyse nir en temps réel des protéines de l humidité et des lipides de la réception à l aliment fini formulez à la cible et documentez chaque lot alimentation aliments animaux céréales farine protéine humidité"
    },
    "de": {
      "t": "Inline-NIR für Futtermühlen: Proteinüberschuss reduzieren",
      "s": "Echtzeit-NIR-Analyse von Protein, Feuchte und Fett vom Rohstoffeingang bis zum Fertigfutter. Zielgenau formulieren und jede Charge mit USTECH dokumentieren.",
      "k": "inline-nir für futtermühlen proteinüberschuss reduzieren echtzeit-nir-analyse von protein feuchte und fett vom rohstoffeingang bis zum fertigfutter zielgenau formulieren und jede charge mit ustech dokumentieren lebensmittel futtermittel getreide mehl protein feuchte"
    },
    "es": {
      "t": "NIR para fábricas de piensos: menos exceso de proteína",
      "s": "Análisis NIR en tiempo real de proteína, humedad y grasa desde la recepción hasta el pienso terminado. Formule al objetivo y documente cada lote con USTECH.",
      "k": "nir para fábricas de piensos menos exceso de proteína análisis nir en tiempo real de proteína humedad y grasa desde la recepción hasta el pienso terminado formule al objetivo y documente cada lote con ustech alimentos piensos granos harina proteína humedad"
    },
    "ar": {
      "t": "NIR مضمن لمصانع الأعلاف: قلّل هدر البروتين",
      "s": "تحليل NIR في الوقت الفعلي للبروتين والرطوبة والدهون من استلام المواد الخام حتى العلف النهائي. ركّب الخلطات وفق الهدف ووثّق كل دفعة مع USTECH.",
      "k": "nir مضمن لمصانع الأعلاف قلّل هدر البروتين تحليل nir في الوقت الفعلي للبروتين والرطوبة والدهون من استلام المواد الخام حتى العلف النهائي ركّب الخلطات وفق الهدف ووثّق كل دفعة مع ustech الأغذية والأعلاف الحبوب الدقيق البروتين الرطوبة"
    },
    "zh": {
      "t": "饲料厂在线 NIR：减少蛋白质过量",
      "s": "从原料接收到成品饲料，实时 NIR 分析蛋白质、水分和脂肪。按目标配方生产，并借助 USTECH 记录每一批次。",
      "k": "饲料厂在线 nir 减少蛋白质过量 从原料接收到成品饲料 实时 nir 分析蛋白质 水分和脂肪 按目标配方生产 并借助 ustech 记录每一批次 食品与饲料 谷物 面粉 蛋白质 水分 脂肪 灰分 纤维 淀粉 磨粉"
    }
  },
  "industry-dairy.html": {
    "tr": {
      "t": "Süt ve Süt Ürünleri İçin NIR Bileşim Analizi",
      "s": "Süt tesisleri için NIR ve FT-NIR bileşim analizi: çiğ süt kabulünden üretim sırasında izlemeye, süt tozuna ve nihai ürünlere kadar yağ, protein, laktoz ve toplam kuru madde.",
      "k": "süt ve süt ürünleri i çin nir bileşim analizi süt tesisleri için nir ve ft-nir bileşim analizi çiğ süt kabulünden üretim sırasında izlemeye süt tozuna ve nihai ürünlere kadar yağ protein laktoz ve toplam kuru madde süt sut peynir tereyağı krema yoğurt süt tozu yağ protein"
    },
    "fr": {
      "t": "Analyse de composition NIR pour l'industrie laitière",
      "s": "Analyse NIR et FT-NIR en laiterie : matière grasse, protéines, lactose et matières solides totales, du lait cru au suivi en cours de procédé et aux poudres.",
      "k": "analyse de composition nir pour l industrie laitière analyse nir et ft-nir en laiterie matière grasse protéines lactose et matières solides totales du lait cru au suivi en cours de procédé et aux poudres produits laitiers lait fromage beurre crème yaourt"
    },
    "de": {
      "t": "NIR-Analyse der Zusammensetzung in Molkereien",
      "s": "NIR- und FT-NIR-Analyse für Molkereien: Fett, Protein, Laktose und Gesamttrockenmasse von der Rohmilchannahme bis zu Prozess, Milchpulver und Endprodukt.",
      "k": "nir-analyse der zusammensetzung in molkereien nir- und ft-nir-analyse für molkereien fett protein laktose und gesamttrockenmasse von der rohmilchannahme bis zu prozess milchpulver und endprodukt molkerei milch käse butter sahne joghurt"
    },
    "es": {
      "t": "Análisis NIR de composición para la industria láctea",
      "s": "Análisis de composición NIR y FT-NIR para plantas lácteas: grasa, proteína, lactosa y sólidos totales, de la recepción de leche cruda al producto terminado.",
      "k": "análisis nir de composición para la industria láctea análisis de composición nir y ft-nir para plantas lácteas grasa proteína lactosa y sólidos totales de la recepción de leche cruda al producto terminado lácteos leche queso mantequilla crema yogur"
    },
    "ar": {
      "t": "تحليل تركيب الألبان باستخدام NIR",
      "s": "تحليل التركيب بتقنيتي NIR وFT-NIR لمصانع الألبان: الدهون والبروتين واللاكتوز والمواد الصلبة الكلية، من استقبال الحليب الخام إلى المسحوق والمنتج النهائي.",
      "k": "تحليل تركيب الألبان باستخدام nir تحليل التركيب بتقنيتي nir وft-nir لمصانع الألبان الدهون والبروتين واللاكتوز والمواد الصلبة الكلية، من استقبال الحليب الخام إلى المسحوق والمنتج النهائي الألبان الحليب الجبن الزبدة الزبادي مسحوق الحليب"
    },
    "zh": {
      "t": "乳制品加工 NIR 成分分析",
      "s": "面向乳品厂的 NIR 和 FT-NIR 成分分析：从原奶接收到过程监测、乳粉和成品，测定脂肪、蛋白质、乳糖和总固体。",
      "k": "乳制品加工 nir 成分分析 面向乳品厂的 nir 和 ft-nir 成分分析 从原奶接收到过程监测 乳粉和成品 测定脂肪 蛋白质 乳糖和总固体 乳制品 牛奶 奶酪 黄油 稀奶油 酸奶 乳粉 脂肪 蛋白质"
    }
  },
  "industry-chemical-pharma.html": {
    "tr": {
      "t": "İlaç ve Kimya Üretimi İçin NIR Analiz Çözümleri (PAT)",
      "s": "İlaç ve kimya üretimi için NIR ve FT-NIR analiz çözümleri: hammadde tanımlama, karışım homojenliği, nem ve kurutma ile reaksiyon takibi (PAT).",
      "k": "i laç ve kimya üretimi i çin nir analiz çözümleri pat i laç ve kimya üretimi için nir ve ft-nir analiz çözümleri hammadde tanımlama karışım homojenliği nem ve kurutma ile reaksiyon takibi pat kimya ilaç ilac farma polimer reçine hidroksil karışım"
    },
    "fr": {
      "t": "NIR pour la fabrication pharmaceutique et chimique (PAT)",
      "s": "NIR et FT-NIR pour la pharmacie et la chimie : identification des matières premières, uniformité du mélange, humidité, séchage, suivi de réaction (PAT).",
      "k": "nir pour la fabrication pharmaceutique et chimique pat nir et ft-nir pour la pharmacie et la chimie identification des matières premières uniformité du mélange humidité séchage suivi de réaction pat chimie pharmacie pharma polymère résine"
    },
    "de": {
      "t": "NIR für Pharma- und Chemieproduktion (PAT)",
      "s": "NIR- und FT-NIR-Lösungen für Pharma und Chemie: Rohstoffidentifizierung, Mischungsgleichmäßigkeit, Feuchte und Trocknung sowie Reaktionsüberwachung (PAT).",
      "k": "nir für pharma- und chemieproduktion pat nir- und ft-nir-lösungen für pharma und chemie rohstoffidentifizierung mischungsgleichmäßigkeit feuchte und trocknung sowie reaktionsüberwachung pat chemie pharma polymer harz"
    },
    "es": {
      "t": "NIR para fabricación farmacéutica y química (PAT)",
      "s": "Soluciones NIR y FT-NIR para la industria farmacéutica y química: identificación de materias primas, uniformidad de mezcla, humedad, secado y reacciones (PAT).",
      "k": "nir para fabricación farmacéutica y química pat soluciones nir y ft-nir para la industria farmacéutica y química identificación de materias primas uniformidad de mezcla humedad secado y reacciones pat química farmacéutica farma polímero resina"
    },
    "ar": {
      "t": "NIR لتصنيع الأدوية والكيماويات (PAT)",
      "s": "حلول تحليلية بتقنيتي NIR وFT-NIR لتصنيع الأدوية والكيماويات: تحديد المواد الخام، وتجانس المزيج، والرطوبة والتجفيف، ومراقبة التفاعلات (PAT).",
      "k": "nir لتصنيع الأدوية والكيماويات pat حلول تحليلية بتقنيتي nir وft-nir لتصنيع الأدوية والكيماويات تحديد المواد الخام، وتجانس المزيج، والرطوبة والتجفيف، ومراقبة التفاعلات pat الكيمياء والصيدلة الأدوية البوليمر الراتنج"
    },
    "zh": {
      "t": "面向制药与化工生产的 NIR (PAT)",
      "s": "面向制药和化工生产的 NIR 和 FT-NIR 分析解决方案：原材料识别、混合均匀度、水分与干燥以及反应监测 (PAT)。",
      "k": "面向制药与化工生产的 nir pat 面向制药和化工生产的 nir 和 ft-nir 分析解决方案 原材料识别 混合均匀度 水分与干燥以及反应监测 pat 化工与制药 聚合物 树脂 羟基值 反应监测 结晶 干燥"
    }
  },
  "products.html": {
    "tr": {
      "t": "NIR ve FT-NIR Analizörleri, Cihazlar ve Yazılım",
      "s": "USTECH cihaz ve yazılımlarını keşfedin: hat içi ve hat başı NIR ve FT-NIR analizörleri, nişasta hasarı analizörü, laboratuvar değirmeni, caliX ve ProChem.",
      "k": "nir ve ft-nir analizörleri cihazlar ve yazılım ustech cihaz ve yazılımlarını keşfedin hat içi ve hat başı nir ve ft-nir analizörleri nişasta hasarı analizörü laboratuvar değirmeni calix ve prochem ürünler urunler cihaz yazılım kalibrasyon"
    },
    "fr": {
      "t": "Analyseurs NIR et FT-NIR, labo et logiciels",
      "s": "Appareils et logiciels USTECH : analyseurs NIR et FT-NIR en ligne et at-line, analyseur d'amidon endommagé, broyeur de laboratoire, caliX et ProChem.",
      "k": "analyseurs nir et ft-nir labo et logiciels appareils et logiciels ustech analyseurs nir et ft-nir en ligne et at-line analyseur d amidon endommagé broyeur de laboratoire calix et prochem produits appareils logiciels étalonnage"
    },
    "de": {
      "t": "NIR- und FT-NIR-Analysatoren, Laborgeräte, Software",
      "s": "USTECH-Geräte und -Software: Inline- und At-Line-NIR- und FT-NIR-Analysatoren, Stärkeschädigungs-Analysator, Labormühle, caliX und ProChem.",
      "k": "nir- und ft-nir-analysatoren laborgeräte software ustech-geräte und -software inline- und at-line-nir- und ft-nir-analysatoren stärkeschädigungs-analysator labormühle calix und prochem produkte geräte software kalibrierung"
    },
    "es": {
      "t": "Analizadores NIR/FT-NIR, equipos de lab y software",
      "s": "Equipos y software de USTECH: analizadores NIR y FT-NIR en línea y at-line, analizador de almidón dañado, molino de laboratorio, caliX y ProChem.",
      "k": "analizadores nir ft-nir equipos de lab y software equipos y software de ustech analizadores nir y ft-nir en línea y at-line analizador de almidón dañado molino de laboratorio calix y prochem productos dispositivos software calibración"
    },
    "ar": {
      "t": "أجهزة تحليل NIR وFT-NIR وأجهزة المختبر والبرامج",
      "s": "اكتشف أجهزة وبرامج USTECH: أجهزة تحليل NIR وFT-NIR المضمنة وعلى الخط، ومحلل تلف النشا، وطاحونة مختبرية، وcaliX وProChem.",
      "k": "أجهزة تحليل nir وft-nir وأجهزة المختبر والبرامج اكتشف أجهزة وبرامج ustech أجهزة تحليل nir وft-nir المضمنة وعلى الخط، ومحلل تلف النشا، وطاحونة مختبرية، وcalix وprochem المنتجات الأجهزة البرمجيات المعايرة"
    },
    "zh": {
      "t": "NIR 与 FT-NIR 分析仪、实验室仪器与软件",
      "s": "探索 USTECH 设备与软件：在线和线旁 NIR 与 FT-NIR 分析仪、破损淀粉分析仪、实验室磨粉机、caliX 和 ProChem。",
      "k": "nir 与 ft-nir 分析仪 实验室仪器与软件 探索 ustech 设备与软件 在线和线旁 nir 与 ft-nir 分析仪 破损淀粉分析仪 实验室磨粉机 calix 和 prochem 产品中心 硬件设备 软件系统 校准模型"
    }
  },
  "products-devices.html": {
    "tr": {
      "t": "NIR ve FT-NIR Analizörleri ve Laboratuvar Cihazları",
      "s": "USTECH cihazlarını karşılaştırın: ProLine17EC/17ECS hat içi NIR, ProLine2550 FT-NIR, MasterLine17EC hat başı NIR, StarchQC nişasta analizörü, Tornado+ değirmen.",
      "k": "nir ve ft-nir analizörleri ve laboratuvar cihazları ustech cihazlarını karşılaştırın proline17ec 17ecs hat içi nir proline2550 ft-nir masterline17ec hat başı nir starchqc nişasta analizörü tornado değirmen cihazlar cihaz analizör spektrometre sensör donanım hat içi hat başı"
    },
    "fr": {
      "t": "Analyseurs NIR et FT-NIR et appareils de labo",
      "s": "Comparez les appareils USTECH : ProLine17EC et 17ECS NIR en ligne, ProLine2550 FT-NIR, MasterLine17EC NIR at-line, analyseur StarchQC, broyeur Tornado+.",
      "k": "analyseurs nir et ft-nir et appareils de labo comparez les appareils ustech proline17ec et 17ecs nir en ligne proline2550 ft-nir masterline17ec nir at-line analyseur starchqc broyeur tornado appareils analyseur spectromètre capteur matériel"
    },
    "de": {
      "t": "NIR- und FT-NIR-Analysatoren und Laborgeräte",
      "s": "USTECH-Geräte im Vergleich: ProLine17EC und 17ECS Inline-NIR, ProLine2550 FT-NIR, MasterLine17EC At-Line-NIR, StarchQC-Stärkeanalysator, Tornado+-Mühle.",
      "k": "nir- und ft-nir-analysatoren und laborgeräte ustech-geräte im vergleich proline17ec und 17ecs inline-nir proline2550 ft-nir masterline17ec at-line-nir starchqc-stärkeanalysator tornado -mühle geräte analysator spektrometer sensor hardware"
    },
    "es": {
      "t": "Analizadores NIR y FT-NIR y equipos de laboratorio",
      "s": "Compare los equipos USTECH: ProLine17EC y 17ECS NIR en línea, ProLine2550 FT-NIR, MasterLine17EC NIR at-line, analizador StarchQC y molino Tornado+.",
      "k": "analizadores nir y ft-nir y equipos de laboratorio compare los equipos ustech proline17ec y 17ecs nir en línea proline2550 ft-nir masterline17ec nir at-line analizador starchqc y molino tornado dispositivos analizador espectrómetro sensor hardware"
    },
    "ar": {
      "t": "أجهزة تحليل NIR وFT-NIR وأجهزة المختبر",
      "s": "قارن أجهزة USTECH: ProLine17EC و17ECS بتقنية NIR المضمنة، وProLine2550 بتقنية FT-NIR، وMasterLine17EC على الخط، ومحلل النشا StarchQC، وطاحونة Tornado+.",
      "k": "أجهزة تحليل nir وft-nir وأجهزة المختبر قارن أجهزة ustech proline17ec و17ecs بتقنية nir المضمنة، وproline2550 بتقنية ft-nir، وmasterline17ec على الخط، ومحلل النشا starchqc، وطاحونة tornado الأجهزة المحللات أجهزة الطيف المستشعرات"
    },
    "zh": {
      "t": "NIR 与 FT-NIR 分析仪及实验室设备",
      "s": "比较 USTECH 设备：ProLine17EC 和 17ECS 在线 NIR、ProLine2550 FT-NIR、MasterLine17EC 线旁 NIR、StarchQC 破损淀粉分析仪和 Tornado+ 磨粉机。",
      "k": "nir 与 ft-nir 分析仪及实验室设备 比较 ustech 设备 proline17ec 和 17ecs 在线 nir proline2550 ft-nir masterline17ec 线旁 nir starchqc 破损淀粉分析仪和 tornado 磨粉机 硬件设备 光谱仪 分析仪 在线近红外 传感器 线旁"
    }
  },
  "products-software.html": {
    "tr": {
      "t": "caliX ve ProChem: Kemometri ve Proses Yazılımı",
      "s": "caliX AutoML ile NIR kalibrasyon modelleri kurun, ProChem ile hatta çalıştırın: canlı sonuçlar, raporlar ve PLC bağlantısı.",
      "k": "calix ve prochem kemometri ve proses yazılımı calix automl ile nir kalibrasyon modelleri kurun prochem ile hatta çalıştırın canlı sonuçlar raporlar ve plc bağlantısı yazılım yazilim kemometri otomasyon"
    },
    "fr": {
      "t": "caliX & ProChem : Logiciels de chimiométrie et PAT",
      "s": "Créez vos étalonnages NIR avec la chimiométrie AutoML de caliX, puis exploitez-les en ligne avec ProChem : résultats en direct, rapports et liaison PLC.",
      "k": "calix prochem logiciels de chimiométrie et pat créez vos étalonnages nir avec la chimiométrie automl de calix puis exploitez-les en ligne avec prochem résultats en direct rapports et liaison plc logiciels chimiométrie automatisatıon"
    },
    "de": {
      "t": "caliX & ProChem: Chemometrie- und PAT-Software",
      "s": "NIR-Kalibrierungen mit caliX-AutoML erstellen und mit ProChem an der Linie betreiben: Live-Ergebnisse, Berichte und SPS-Anbindung.",
      "k": "calix prochem chemometrie- und pat-software nir-kalibrierungen mit calix-automl erstellen und mit prochem an der linie betreiben live-ergebnisse berichte und sps-anbindung software chemometrie automatisierung"
    },
    "es": {
      "t": "caliX y ProChem: Software de Quimiometría y PAT",
      "s": "Cree calibraciones NIR con la quimiometría AutoML de caliX y ejecútelas en la línea con ProChem: resultados en vivo, informes y enlace PLC.",
      "k": "calix y prochem software de quimiometría y pat cree calibraciones nir con la quimiometría automl de calix y ejecútelas en la línea con prochem resultados en vivo informes y enlace plc software quimiometría automatización"
    },
    "ar": {
      "t": "caliX و ProChem: القياسات الكيميائية وبرمجيات PAT",
      "s": "أنشئ معايرات NIR باستخدام AutoML في caliX، ثم شغّلها على خط الإنتاج مع ProChem: نتائج مباشرة وتقارير وربط PLC.",
      "k": "calix و prochem القياسات الكيميائية وبرمجيات pat أنشئ معايرات nir باستخدام automl في calix، ثم شغّلها على خط الإنتاج مع prochem نتائج مباشرة وتقارير وربط plc البرمجيات الكيموميتريكس الأتمتة"
    },
    "zh": {
      "t": "caliX 与 ProChem：化学计量学与 PAT 软件",
      "s": "使用 caliX AutoML 化学计量学建立 NIR 定标，再通过 ProChem 在产线上运行：实时结果、报告和 PLC 连接。",
      "k": "calix 与 prochem 化学计量学与 pat 软件 使用 calix automl 化学计量学建立 nir 定标 再通过 prochem 在产线上运行 实时结果 报告和 plc 连接 软件系统 化学计量学 自动化 过程控制"
    }
  },
  "products-portal.html": {
    "tr": {
      "t": "USTECH Portalı: Ölçüm, Metot ve Lisans Yönetimi",
      "s": "NIR analizörlerinizin ölçümlerini, kalibrasyon metotlarını, lisanslarını ve kullanıcılarını USTECH Portalı ile tarayıcınızdan yönetin.",
      "k": "ustech portalı ölçüm metot ve lisans yönetimi nir analizörlerinizin ölçümlerini kalibrasyon metotlarını lisanslarını ve kullanıcılarını ustech portalı ile tarayıcınızdan yönetin portal bulut platformu ölçüm olcum spektrum metot lisans kullanıcı api rapor"
    },
    "fr": {
      "t": "Portail USTECH : mesures, méthodes et licences",
      "s": "Gérez les mesures, méthodes d’étalonnage, licences et utilisateurs de vos analyseurs NIR dans votre navigateur avec le portail USTECH.",
      "k": "portail ustech mesures méthodes et licences gérez les mesures méthodes d étalonnage licences et utilisateurs de vos analyseurs nir dans votre navigateur avec le portail ustech portail cloud mesures spectres méthodes licences utilisateurs api rapports"
    },
    "de": {
      "t": "USTECH Portal: Messungen, Methoden und Lizenzen",
      "s": "Verwalten Sie Messungen, Kalibriermethoden, Lizenzen und Benutzer Ihrer NIR-Analysatoren im Browser mit dem USTECH Portal.",
      "k": "ustech portal messungen methoden und lizenzen verwalten sie messungen kalibriermethoden lizenzen und benutzer ihrer nir-analysatoren im browser mit dem ustech portal portal cloud messungen spektren methoden lizenzen benutzer api berichte"
    },
    "es": {
      "t": "Portal USTECH: mediciones, métodos y licencias",
      "s": "Gestione en el navegador las mediciones, los métodos de calibración, las licencias y los usuarios de sus analizadores NIR con el Portal USTECH.",
      "k": "portal ustech mediciones métodos y licencias gestione en el navegador las mediciones los métodos de calibración las licencias y los usuarios de sus analizadores nir con el portal ustech portal nube mediciones espectros métodos licencias usuarios api informes"
    },
    "ar": {
      "t": "بوابة USTECH: إدارة القياسات والطرق والتراخيص",
      "s": "أدر قياسات أجهزة تحليل NIR وطرق المعايرة والتراخيص والمستخدمين من المتصفح عبر بوابة USTECH.",
      "k": "بوابة ustech إدارة القياسات والطرق والتراخيص أدر قياسات أجهزة تحليل nir وطرق المعايرة والتراخيص والمستخدمين من المتصفح عبر بوابة ustech بوابة سحابة قياسات أطياف طرق تراخيص مستخدمون api تقارير portal"
    },
    "zh": {
      "t": "USTECH 门户：测量、方法与许可证管理",
      "s": "使用 USTECH 门户，在浏览器中管理 NIR 分析仪的测量记录、校准方法、许可证和用户。",
      "k": "ustech 门户 测量 方法与许可证管理 使用 ustech 门户 在浏览器中管理 nir 分析仪的测量记录 校准方法 许可证和用户 门户 云端 测量 光谱 方法 许可证 用户 报告 api portal"
    }
  },
  "products-calibration-models.html": {
    "tr": {
      "t": "Ürüne ve Parametreye Göre NIR Kalibrasyon Modelleri",
      "s": "Tahıl, yem hammaddesi, küspe, karma yem, silaj, süt, maya ve melas için NIR kalibrasyon modelleri ve her modelin kapsadığı parametreler.",
      "k": "ürüne ve parametreye göre nir kalibrasyon modelleri tahıl yem hammaddesi küspe karma yem silaj süt maya ve melas için nir kalibrasyon modelleri ve her modelin kapsadığı parametreler kalibrasyon modelleri nir tahıl tahil yem küspe kuspe silaj süt sut maya melas mısır misir buğday bugday arpa soya protein nem yağ"
    },
    "fr": {
      "t": "Modèles d'étalonnage NIR par produit et par paramètre",
      "s": "Modèles d'étalonnage NIR pour céréales, matières premières, tourteaux, aliments composés, ensilage, lait, levure et mélasse, avec les paramètres couverts.",
      "k": "modèles d étalonnage nir par produit et par paramètre modèles d étalonnage nir pour céréales matières premières tourteaux aliments composés ensilage lait levure et mélasse avec les paramètres couverts modèles d étalonnage nir céréales aliments tourteaux ensilage lait levure mélasse maïs blé orge soja protéines humidité"
    },
    "de": {
      "t": "NIR-Kalibriermodelle nach Produkt und Parameter",
      "s": "NIR-Kalibriermodelle für Getreide, Futterrohstoffe, Extraktionsschrote, Mischfutter, Silage, Milch, Hefe und Melasse mit den jeweils erfassten Parametern.",
      "k": "nir-kalibriermodelle nach produkt und parameter nir-kalibriermodelle für getreide futterrohstoffe extraktionsschrote mischfutter silage milch hefe und melasse mit den jeweils erfassten parametern kalibriermodelle kalibrierung nir getreide futter schrot silage milch hefe melasse mais weizen gerste soja protein feuchte"
    },
    "es": {
      "t": "Modelos de calibración NIR por producto y parámetro",
      "s": "Modelos de calibración NIR para cereales, materias primas, harinas oleaginosas, piensos, ensilado, leche, levadura y melaza, con los parámetros que cubren.",
      "k": "modelos de calibración nir por producto y parámetro modelos de calibración nir para cereales materias primas harinas oleaginosas piensos ensilado leche levadura y melaza con los parámetros que cubren modelos de calibración nir cereales piensos harinas ensilado leche levadura melaza maíz trigo cebada soja proteína humedad"
    },
    "ar": {
      "t": "نماذج معايرة NIR حسب المنتج والمعلمة",
      "s": "نماذج معايرة NIR للحبوب وخامات الأعلاف وكسب البذور الزيتية والأعلاف المركبة والسيلاج والحليب والخميرة والمولاس، مع المعلمات التي يغطيها كل نموذج.",
      "k": "نماذج معايرة nir حسب المنتج والمعلمة نماذج معايرة nir للحبوب وخامات الأعلاف وكسب البذور الزيتية والأعلاف المركبة والسيلاج والحليب والخميرة والمولاس، مع المعلمات التي يغطيها كل نموذج نماذج معايرة nir حبوب أعلاف كسب سيلاج حليب خميرة مولاس ذرة قمح شعير صويا بروتين رطوبة"
    },
    "zh": {
      "t": "按产品和参数分类的 NIR 定标模型",
      "s": "适用于谷物、饲料原料、油籽粕、配合饲料、青贮、牛奶、酵母和糖蜜的 NIR 定标模型，并列出每个模型涵盖的参数。",
      "k": "按产品和参数分类的 nir 定标模型 适用于谷物 饲料原料 油籽粕 配合饲料 青贮 牛奶 酵母和糖蜜的 nir 定标模型 并列出每个模型涵盖的参数 定标模型 校准 nir 谷物 饲料 粕 青贮 牛奶 酵母 糖蜜 玉米 小麦 大麦 大豆 蛋白质 水分"
    }
  },
  "product-calix.html": {
    "tr": {
      "t": "caliX: AutoML Kemometri ve Kalibrasyon Yazılımı",
      "s": "NIR kalibrasyon modellerini dakikalar içinde kurun, doğrulayın ve devreye alın. caliX; PLS, PCA ve AutoML'i NIR, FTIR ve Raman verisi için 8 modülde sunar.",
      "k": "calix automl kemometri ve kalibrasyon yazılımı nir kalibrasyon modellerini dakikalar içinde kurun doğrulayın ve devreye alın calix pls pca ve automl i nir ftir ve raman verisi için 8 modülde sunar calix kalibrasyon modeli kemometri makine öğrenimi pls pca automl"
    },
    "fr": {
      "t": "caliX : AutoML Logiciel de chimiométrie et d'étalonnage",
      "s": "Créez, validez et déployez des modèles d'étalonnage NIR en quelques minutes. caliX réunit PLS, PCA et AutoML dans un espace de travail à huit modules.",
      "k": "calix automl logiciel de chimiométrie et d étalonnage créez validez et déployez des modèles d étalonnage nir en quelques minutes calix réunit pls pca et automl dans un espace de travail à huit modules calix étalonnage chimiométrie apprentissage automatique"
    },
    "de": {
      "t": "caliX: AutoML Chemometrie- & Kalibrierungssoftware",
      "s": "NIR-Kalibriermodelle in Minuten erstellen, validieren und ausrollen. caliX vereint PLS, PCA und AutoML in einem Arbeitsbereich mit acht Modulen.",
      "k": "calix automl chemometrie- kalibrierungssoftware nir-kalibriermodelle in minuten erstellen validieren und ausrollen calix vereint pls pca und automl in einem arbeitsbereich mit acht modulen calix kalibrierung chemometrie maschinelles lernen"
    },
    "es": {
      "t": "caliX: Software de Quimiometría y Calibración AutoML",
      "s": "Cree, valide e implemente modelos de calibración NIR en minutos. caliX reúne PLS, PCA y AutoML en un espacio de trabajo de ocho módulos.",
      "k": "calix software de quimiometría y calibración automl cree valide e implemente modelos de calibración nir en minutos calix reúne pls pca y automl en un espacio de trabajo de ocho módulos calix calibración quimiometría aprendizaje automático"
    },
    "ar": {
      "t": "caliX :  AutoML  القياسات الكيميائية وبرامج المعايرة",
      "s": "بناء نماذج معايرة NIR والتحقق من صحتها ونشرها في دقائق.  يجمع  caliX  بين  PLS و  PCA  و  AutoML  في مساحة عمل مكونة من ثماني وحدات لبيانات NIR و FTIR و Raman.",
      "k": "calix automl القياسات الكيميائية وبرامج المعايرة بناء نماذج معايرة nir والتحقق من صحتها ونشرها في دقائق يجمع calix بين pls و pca و automl في مساحة عمل مكونة من ثماني وحدات لبيانات nir و ftir و raman calix معايرة كيموميتريكس تعلم آلي automl pls pca"
    },
    "zh": {
      "t": "caliX：AutoML 化学计量学与校准软件",
      "s": "在几分钟内建立、验证和部署 NIR 定标模型。caliX 在支持 NIR、FTIR 和 Raman 数据的一个八模块工作区中结合了 PLS、PCA 和 AutoML。",
      "k": "calix automl 化学计量学与校准软件 在几分钟内建立 验证和部署 nir 定标模型 calix 在支持 nir ftir 和 raman 数据的一个八模块工作区中结合了 pls pca 和 automl calix 校准模型 化学计量学 机器学习 automl pls pca"
    }
  },
  "product-prochem.html": {
    "tr": {
      "t": "ProChem: Gerçek Zamanlı PAT ve Kapalı Döngü Kontrol",
      "s": "ProChem, USTECH analizörlerinin sonuçlarını gerçek zamanlı gösterir, rapor olarak dışa aktarır ve Ethernet tabanlı bir arayüz üzerinden tesis PLC'nize iletir.",
      "k": "prochem gerçek zamanlı pat ve kapalı döngü kontrol prochem ustech analizörlerinin sonuçlarını gerçek zamanlı gösterir rapor olarak dışa aktarır ve ethernet tabanlı bir arayüz üzerinden tesis plc nize iletir prochem proses kontrol plc scada gerçek zamanlı pat"
    },
    "fr": {
      "t": "ProChem : PAT en temps réel et contrôle en boucle fermée",
      "s": "ProChem affiche en temps réel les résultats des analyseurs USTECH, exporte des rapports et transmet les résultats au PLC de votre usine via une interface Ethernet.",
      "k": "prochem pat en temps réel et contrôle en boucle fermée prochem affiche en temps réel les résultats des analyseurs ustech exporte des rapports et transmet les résultats au plc de votre usine via une interface ethernet prochem contrôle de processus plc scada temps réel"
    },
    "de": {
      "t": "ProChem: Echtzeit-PAT & Closed-Loop-Regelung",
      "s": "ProChem zeigt die Ergebnisse der USTECH-Analysatoren in Echtzeit an, exportiert Berichte und übergibt die Ergebnisse über eine Ethernet-basierte Schnittstelle an die SPS Ihrer Anlage.",
      "k": "prochem echtzeit-pat closed-loop-regelung prochem zeigt die ergebnisse der ustech-analysatoren in echtzeit an exportiert berichte und übergibt die ergebnisse über eine ethernet-basierte schnittstelle an die sps ihrer anlage prochem prozesssteuerung sps scada echtzeit"
    },
    "es": {
      "t": "ProChem: PAT en Tiempo Real y Control en Circuito Cerrado",
      "s": "ProChem muestra en tiempo real los resultados de los analizadores USTECH, exporta informes y envía los resultados al PLC de su planta mediante una interfaz Ethernet.",
      "k": "prochem pat en tiempo real y control en circuito cerrado prochem muestra en tiempo real los resultados de los analizadores ustech exporta informes y envía los resultados al plc de su planta mediante una interfaz ethernet prochem control de procesos plc scada tiempo real"
    },
    "ar": {
      "t": "ProChem : PAT في الوقت الفعلي والتحكم في الحلقة المغلقة",
      "s": "يعرض ProChem نتائج أجهزة تحليل USTECH في الوقت الفعلي، ويصدّر التقارير، ويرسل النتائج إلى PLC المصنع لديكم عبر واجهة قائمة على Ethernet.",
      "k": "prochem pat في الوقت الفعلي والتحكم في الحلقة المغلقة يعرض prochem نتائج أجهزة تحليل ustech في الوقت الفعلي، ويصدّر التقارير، ويرسل النتائج إلى plc المصنع لديكم عبر واجهة قائمة على ethernet prochem التحكم في العمليات plc scada pat"
    },
    "zh": {
      "t": "ProChem：实时 PAT 与闭环过程控制",
      "s": "ProChem 实时显示 USTECH 分析仪的结果，导出报告，并通过基于以太网的接口将结果传送至您工厂的 PLC。",
      "k": "prochem 实时 pat 与闭环过程控制 prochem 实时显示 ustech 分析仪的结果 导出报告 并通过基于以太网的接口将结果传送至您工厂的 plc prochem 过程控制 plc scada 实时监测 pat"
    }
  },
  "product-masterline.html": {
    "tr": {
      "t": "MasterLine17EC Masaüstü NIR Analizörü: Tahıl ve Yem",
      "s": "MasterLine17EC masaüstü NIR analizörü: tahıl, yem hammaddesi ve kaba yemin hızlı, numuneye zarar vermeden kalite kontrolü; döner numune kabı ve motorlu kapak.",
      "k": "masterline17ec masaüstü nir analizörü tahıl ve yem masterline17ec masaüstü nir analizörü tahıl yem hammaddesi ve kaba yemin hızlı numuneye zarar vermeden kalite kontrolü döner numune kabı ve motorlu kapak masterline masaüstü analizör tahıl yem laboratuvar"
    },
    "fr": {
      "t": "MasterLine17EC : NIR de paillasse pour grains",
      "s": "MasterLine17EC, NIR de paillasse : contrôle at-line rapide et non destructif des grains, matières premières et fourrages ; coupelle rotative, capot motorisé.",
      "k": "masterline17ec nir de paillasse pour grains masterline17ec nir de paillasse contrôle at-line rapide et non destructif des grains matières premières et fourrages coupelle rotative capot motorisé masterline paillasse analyseur céréales"
    },
    "de": {
      "t": "MasterLine17EC Tisch-NIR für Getreide und Futter",
      "s": "MasterLine17EC Tisch-NIR: schnelle, zerstörungsfreie At-Line-QK von Getreide, Futterrohstoffen und Grundfutter, mit Drehprobenbecher und Motordeckel.",
      "k": "masterline17ec tisch-nir für getreide und futter masterline17ec tisch-nir schnelle zerstörungsfreie at-line-qk von getreide futterrohstoffen und grundfutter mit drehprobenbecher und motordeckel masterline tischgerät analysator getreide"
    },
    "es": {
      "t": "MasterLine17EC NIR de sobremesa: grano y pienso",
      "s": "MasterLine17EC, NIR de sobremesa: control at-line rápido y no destructivo de grano, materias primas y forraje, con copa giratoria y tapa motorizada.",
      "k": "masterline17ec nir de sobremesa grano y pienso masterline17ec nir de sobremesa control at-line rápido y no destructivo de grano materias primas y forraje con copa giratoria y tapa motorizada masterline sobremesa analizador granos"
    },
    "ar": {
      "t": "MasterLine17EC محلل NIR مكتبي: الحبوب والأعلاف",
      "s": "محلل NIR المكتبي MasterLine17EC: مراقبة جودة سريعة وغير إتلافية على الخط للحبوب ومكونات الأعلاف والأعلاف الخشنة، مع كوب عينة دوّار وغطاء آلي.",
      "k": "masterline17ec محلل nir مكتبي الحبوب والأعلاف محلل nir المكتبي masterline17ec مراقبة جودة سريعة وغير إتلافية على الخط للحبوب ومكونات الأعلاف والأعلاف الخشنة، مع كوب عينة دوّار وغطاء آلي masterline محلل مكتبي الحبوب الأعلاف"
    },
    "zh": {
      "t": "MasterLine17EC 台式 NIR 分析仪：谷物与饲料质检",
      "s": "MasterLine17EC 台式 NIR 分析仪：对谷物、饲料原料和牧草进行快速、无损的线旁质量控制，配有旋转样品杯和电动盖。",
      "k": "masterline17ec 台式 nir 分析仪 谷物与饲料质检 masterline17ec 台式 nir 分析仪 对谷物 饲料原料和牧草进行快速 无损的线旁质量控制 配有旋转样品杯和电动盖 masterline 台式近红外分析仪 谷物 饲料 实验室"
    }
  },
  "product-proline-17ec.html": {
    "tr": {
      "t": "ProLine17EC Hat İçi NIR Analizörü: Proses Kontrolü",
      "s": "ProLine17EC hat içi NIR analizörü: 908-1676 nm InGaAs dizi, safir pencere ve IP65 316 paslanmaz gövde; 2-20 saniyede bir gerçek zamanlı sonuç verir.",
      "k": "proline17ec hat i çi nir analizörü proses kontrolü proline17ec hat içi nir analizörü 908-1676 nm ingaas dizi safir pencere ve ip65 316 paslanmaz gövde 2-20 saniyede bir gerçek zamanlı sonuç verir proline 17ec hat ici nir analizor sensor boru oluk konveyor safir ip65 paslanmaz celik ingaas surekli olcum kompakt"
    },
    "fr": {
      "t": "ProLine17EC, analyseur NIR en ligne de procédé",
      "s": "Analyseur NIR en ligne ProLine17EC : barrette InGaAs 908-1676 nm, fenêtre saphir, boîtier inox 316 IP65 et résultats en temps réel toutes les 2 à 20 secondes.",
      "k": "proline17ec analyseur nir en ligne de procédé analyseur nir en ligne proline17ec barrette ingaas 908-1676 nm fenêtre saphir boîtier inox 316 ip65 et résultats en temps réel toutes les 2 à 20 secondes proline 17ec analyseur nir en ligne capteur conduite goulotte convoyeur saphir ip65 acier inoxydable ingaas mesure continue compact"
    },
    "de": {
      "t": "ProLine17EC Inline-NIR-Analysator für Prozesse",
      "s": "ProLine17EC Inline-NIR-Analysator: InGaAs-Array 908-1676 nm, Saphirfenster, IP65-Gehäuse aus Edelstahl 316 und Echtzeitergebnisse alle 2 bis 20 Sekunden.",
      "k": "proline17ec inline-nir-analysator für prozesse proline17ec inline-nir-analysator ingaas-array 908-1676 nm saphirfenster ip65-gehäuse aus edelstahl 316 und echtzeitergebnisse alle 2 bis 20 sekunden proline 17ec inline-nir-analysator sensor rohr rutsche foerderband saphir ip65 edelstahl ingaas kontinuierliche messung kompakt"
    },
    "es": {
      "t": "ProLine17EC analizador NIR en línea para procesos",
      "s": "Analizador NIR en línea ProLine17EC: matriz InGaAs de 908-1676 nm, ventana de zafiro, carcasa inoxidable 316 IP65 y resultados en tiempo real cada 2 a 20 s.",
      "k": "proline17ec analizador nir en línea para procesos analizador nir en línea proline17ec matriz ingaas de 908-1676 nm ventana de zafiro carcasa inoxidable 316 ip65 y resultados en tiempo real cada 2 a 20 s proline 17ec analizador nir en linea sensor tuberia canaleta cinta transportadora zafiro ip65 acero inoxidable ingaas medicion continua compacto"
    },
    "ar": {
      "t": "ProLine17EC محلل NIR مضمن لمراقبة العمليات",
      "s": "محلل NIR المضمن ProLine17EC: مصفوفة InGaAs بنطاق 908-1676 نانومتر، ونافذة من الياقوت، وهيكل من الفولاذ 316 بتصنيف IP65، ونتائج فورية كل 2 إلى 20 ثانية.",
      "k": "proline17ec محلل nir مضمن لمراقبة العمليات محلل nir المضمن proline17ec مصفوفة ingaas بنطاق 908-1676 نانومتر، ونافذة من الياقوت، وهيكل من الفولاذ 316 بتصنيف ip65، ونتائج فورية كل 2 إلى 20 ثانية proline 17ec محلل مضمن مستشعر أنبوب حزام ناقل قياس مستمر مدمج"
    },
    "zh": {
      "t": "ProLine17EC 在线 NIR 过程分析仪",
      "s": "ProLine17EC 在线 NIR 分析仪：908-1676 nm InGaAs 阵列、蓝宝石窗口、IP65 316 不锈钢外壳，每 2 至 20 秒提供实时结果。",
      "k": "proline17ec 在线 nir 过程分析仪 proline17ec 在线 nir 分析仪 908-1676 nm ingaas 阵列 蓝宝石窗口 ip65 316 不锈钢外壳 每 2 至 20 秒提供实时结果 proline 17ec 在线近红外分析仪 传感器 管道 输送带 蓝宝石 不锈钢 连续测量 紧凑"
    }
  },
  "product-proline-17ecs.html": {
    "tr": {
      "t": "ProLine17ECS Ayrık Gövdeli Hat İçi NIR Analizörü",
      "s": "ProLine17ECS hat içi NIR analizörü: ayrık prob ve kontrol ünitesi, 23.000:1 sinyal/gürültü, numune başına 2.000 spektrum, safir pencere, IP65 paslanmaz.",
      "k": "proline17ecs ayrık gövdeli hat i çi nir analizörü proline17ecs hat içi nir analizörü ayrık prob ve kontrol ünitesi 23 000 1 sinyal gürültü numune başına 2 000 spektrum safir pencere ip65 paslanmaz proline 17ecs bolunmus mimari cift govde ayrik prob kafasi kontrol kutusu yuksek hassasiyet hat ici nir analizor safir ip65 paslanmaz celik"
    },
    "fr": {
      "t": "ProLine17ECS, NIR en ligne à deux boîtiers",
      "s": "Analyseur NIR en ligne ProLine17ECS à sonde et contrôleur séparés : SNR 23 000:1, 2 000 spectres par échantillon, fenêtre saphir et tête inox 316 IP65.",
      "k": "proline17ecs nir en ligne à deux boîtiers analyseur nir en ligne proline17ecs à sonde et contrôleur séparés snr 23 000 1 2 000 spectres par échantillon fenêtre saphir et tête inox 316 ip65 proline 17ecs architecture divisee double boitier sonde deportee boitier de commande haute sensibilite analyseur nir en ligne saphir ip65 acier inoxydable"
    },
    "de": {
      "t": "ProLine17ECS Inline-NIR in Split-Bauweise",
      "s": "ProLine17ECS Inline-NIR-Analysator mit getrennter Sonde und Steuereinheit: SNR 23.000:1, 2.000 Spektren pro Probe, Saphirfenster, IP65-Kopf aus Edelstahl 316.",
      "k": "proline17ecs inline-nir in split-bauweise proline17ecs inline-nir-analysator mit getrennter sonde und steuereinheit snr 23 000 1 2 000 spektren pro probe saphirfenster ip65-kopf aus edelstahl 316 proline 17ecs geteilte architektur zwei gehaeuse abgesetzter messkopf steuergeraet hohe empfindlichkeit inline-nir-analysator saphir ip65 edelstahl"
    },
    "es": {
      "t": "ProLine17ECS NIR en línea de diseño dividido",
      "s": "Analizador NIR en línea ProLine17ECS con sonda y controlador separados: SNR 23.000:1, 2.000 espectros por muestra, ventana de zafiro y cabezal inox 316 IP65.",
      "k": "proline17ecs nir en línea de diseño dividido analizador nir en línea proline17ecs con sonda y controlador separados snr 23 000 1 2 000 espectros por muestra ventana de zafiro y cabezal inox 316 ip65 proline 17ecs arquitectura dividida doble chasis cabezal de sonda separado caja de control alta sensibilidad analizador nir en linea zafiro ip65 acero inoxidable"
    },
    "ar": {
      "t": "ProLine17ECS محلل NIR مضمن بتصميم منفصل",
      "s": "محلل NIR المضمن ProLine17ECS بمسبار ووحدة تحكم منفصلين: نسبة إشارة إلى ضوضاء 23,000:1، و2,000 طيف لكل عينة، ونافذة من الياقوت، ورأس من الفولاذ 316 بتصنيف IP65.",
      "k": "proline17ecs محلل nir مضمن بتصميم منفصل محلل nir المضمن proline17ecs بمسبار ووحدة تحكم منفصلين نسبة إشارة إلى ضوضاء 23 000 1، و2 000 طيف لكل عينة، ونافذة من الياقوت، ورأس من الفولاذ 316 بتصنيف ip65 proline 17ecs بنية منفصلة رأس مسبار وحدة تحكم حساسية عالية محلل مضمن"
    },
    "zh": {
      "t": "ProLine17ECS 分体式在线 NIR 分析仪",
      "s": "ProLine17ECS 分体式在线 NIR 分析仪，探头与控制器分离：信噪比 23,000:1，每个样品 2,000 条光谱，蓝宝石窗口，IP65 316 不锈钢测量头。",
      "k": "proline17ecs 分体式在线 nir 分析仪 proline17ecs 分体式在线 nir 分析仪 探头与控制器分离 信噪比 23 000 1 每个样品 2 000 条光谱 蓝宝石窗口 ip65 316 不锈钢测量头 proline 17ecs 分体式结构 双机箱 分离式探头 控制器 高灵敏度 在线近红外分析仪 蓝宝石 不锈钢"
    }
  },
  "product-proline-2550.html": {
    "tr": {
      "t": "ProLine2550 Hat İçi FT-NIR Proses Analizörü",
      "s": "Boru, oluk ve konveyörler için Essential ve Advanced modelli hat içi FT-NIR proses analizörü: 1.350–2.550 nm, IP65, Ethernet TCP/IP, ProChem uyumu.",
      "k": "proline2550 hat i çi ft-nir proses analizörü boru oluk ve konveyörler için essential ve advanced modelli hat içi ft-nir proses analizörü 1 350 2 550 nm ip65 ethernet tcp ip prochem uyumu proline 2550 boru reaktör sıvı toz hat içi analizör"
    },
    "fr": {
      "t": "ProLine2550, analyseur de procédé FT-NIR en ligne",
      "s": "Analyseur de procédé FT-NIR en ligne ProLine2550, version Essential ou Advanced, pour canalisations, goulottes et convoyeurs : 1 350–2 550 nm, IP65 et Ethernet TCP/IP.",
      "k": "proline2550 analyseur de procédé ft-nir en ligne analyseur de procédé ft-nir en ligne proline2550 version essential ou advanced pour canalisations goulottes et convoyeurs 1 350 2 550 nm ip65 et ethernet tcp ip proline 2550 conduite réacteur liquide"
    },
    "de": {
      "t": "ProLine2550 Inline-FT-NIR-Prozessanalysator",
      "s": "ProLine2550 Inline-FT-NIR-Prozessanalysator, Essential oder Advanced, für Rohrleitungen, Schurren und Förderbänder: 1.350–2.550 nm, IP65 und Ethernet TCP/IP.",
      "k": "proline2550 inline-ft-nir-prozessanalysator proline2550 inline-ft-nir-prozessanalysator essential oder advanced für rohrleitungen schurren und förderbänder 1 350 2 550 nm ip65 und ethernet tcp ip proline 2550 rohr reaktor flüssigkeit"
    },
    "es": {
      "t": "ProLine2550 analizador de procesos FT-NIR en línea",
      "s": "Analizador de procesos FT-NIR en línea ProLine2550, versión Essential o Advanced, para tuberías, rampas y transportadores: 1350–2550 nm, IP65 y Ethernet TCP/IP.",
      "k": "proline2550 analizador de procesos ft-nir en línea analizador de procesos ft-nir en línea proline2550 versión essential o advanced para tuberías rampas y transportadores 1350 2550 nm ip65 y ethernet tcp ip proline 2550 tubería reactor líquido"
    },
    "ar": {
      "t": "ProLine2550 محلل عمليات FT-NIR مضمن",
      "s": "محلل العمليات ProLine2550 المضمّن بتقنية FT-NIR، بطرازي Essential وAdvanced، للأنابيب والمزالق والسيور الناقلة: 1,350–2,550 نانومتر، IP65 وEthernet TCP/IP.",
      "k": "proline2550 محلل عمليات ft-nir مضمن محلل العمليات proline2550 المضمّن بتقنية ft-nir، بطرازي essential وadvanced، للأنابيب والمزالق والسيور الناقلة 1 350 2 550 نانومتر، ip65 وethernet tcp ip proline 2550 أنبوب مفاعل سائل مسحوق خط الإنتاج"
    },
    "zh": {
      "t": "ProLine2550 在线 FT-NIR 过程分析仪",
      "s": "ProLine2550 在线 FT-NIR 过程分析仪，提供 Essential 和 Advanced 两种型号，适用于管道、溜槽和输送带：1,350–2,550 nm，IP65，以太网 TCP/IP。",
      "k": "proline2550 在线 ft-nir 过程分析仪 proline2550 在线 ft-nir 过程分析仪 提供 essential 和 advanced 两种型号 适用于管道 溜槽和输送带 1 350 2 550 nm ip65 以太网 tcp ip proline 2550 在线过程分析仪 管道 反应釜 液体 粉体"
    }
  },
  "product-tornado.html": {
    "tr": {
      "t": "Tornado+ Su Soğutmalı Laboratuvar Değirmeni",
      "s": "Tornado+ su soğutmalı laboratuvar değirmeni: 9.000 dev/dk rotor ve değiştirilebilir halka eleklerle tahıl, tohum ve yem numunelerini homojen öğütür.",
      "k": "tornado su soğutmalı laboratuvar değirmeni tornado su soğutmalı laboratuvar değirmeni 9 000 dev dk rotor ve değiştirilebilir halka eleklerle tahıl tohum ve yem numunelerini homojen öğütür tornado değirmen öğütme numune hazırlama su soğutmalı"
    },
    "fr": {
      "t": "Tornado+, broyeur de laboratoire refroidi par eau",
      "s": "Broyeur de laboratoire Tornado+ refroidi par eau, rotor à 9 000 tr/min et tamis annulaires, pour un broyage rapide et homogène des grains, graines et aliments.",
      "k": "tornado broyeur de laboratoire refroidi par eau broyeur de laboratoire tornado refroidi par eau rotor à 9 000 tr min et tamis annulaires pour un broyage rapide et homogène des grains graines et aliments tornado broyeur broyage préparation échantillon"
    },
    "de": {
      "t": "Tornado+ wassergekühlte Labormühle für Getreide",
      "s": "Wassergekühlte Labormühle Tornado+ mit 9.000-U/min-Rotor und Ringsieben für schnelles, gleichmäßiges Mahlen von Getreide-, Saat- und Futterproben.",
      "k": "tornado wassergekühlte labormühle für getreide wassergekühlte labormühle tornado mit 9 000-u min-rotor und ringsieben für schnelles gleichmäßiges mahlen von getreide- saat- und futterproben tornado mühle mahlen probenvorbereitung"
    },
    "es": {
      "t": "Tornado+ molino de laboratorio refrigerado por agua",
      "s": "Molino de laboratorio Tornado+ refrigerado por agua, con rotor de 9.000 rpm y tamices anulares, para moler rápido y de forma uniforme grano, semillas y pienso.",
      "k": "tornado molino de laboratorio refrigerado por agua molino de laboratorio tornado refrigerado por agua con rotor de 9 000 rpm y tamices anulares para moler rápido y de forma uniforme grano semillas y pienso tornado molino molienda preparación de muestras"
    },
    "ar": {
      "t": "Tornado+ طاحونة مختبرية مبردة بالماء",
      "s": "طاحونة Tornado+ المختبرية المبردة بالماء بدوّار 9,000 دورة/دقيقة ومناخل حلقية لطحن سريع ومتجانس لعينات الحبوب والبذور والأعلاف قبل التحليل.",
      "k": "tornado طاحونة مختبرية مبردة بالماء طاحونة tornado المختبرية المبردة بالماء بدوّار 9 000 دورة دقيقة ومناخل حلقية لطحن سريع ومتجانس لعينات الحبوب والبذور والأعلاف قبل التحليل tornado مطحنة تحضير العينات تبريد مائي"
    },
    "zh": {
      "t": "Tornado+ 水冷实验室磨粉机",
      "s": "Tornado+ 水冷实验室磨粉机，配备 9,000 rpm 转子和环形筛，可在分析前快速、均匀地研磨谷物、种子和饲料样品。",
      "k": "tornado 水冷实验室磨粉机 tornado 水冷实验室磨粉机 配备 9 000 rpm 转子和环形筛 可在分析前快速 均匀地研磨谷物 种子和饲料样品 tornado 旋风磨 样品制备 水冷 研磨"
    }
  },
  "product-starchqc.html": {
    "tr": {
      "t": "StarchQC Un Nişasta Hasarı Analizörü: 8 Dakikada",
      "s": "StarchQC undaki hasarlı nişastayı amperometrik iyot absorpsiyonu yöntemiyle 8 dakikada ölçer; sonucu AI %, NDS, UCDc, AACC ve Farrand birimlerinde yazdırır.",
      "k": "starchqc un nişasta hasarı analizörü 8 dakikada starchqc undaki hasarlı nişastayı amperometrik iyot absorpsiyonu yöntemiyle 8 dakikada ölçer sonucu ai nds ucdc aacc ve farrand birimlerinde yazdırır starchqc nişasta hasarı hasarlı nişasta un değirmen amperometrik iyot"
    },
    "fr": {
      "t": "StarchQC, analyseur d'amidon endommagé des farines",
      "s": "StarchQC mesure l'amidon endommagé des farines par absorption ampérométrique d'iode en 8 minutes et imprime les résultats en AI %, NDS, UCDc, AACC et Farrand.",
      "k": "starchqc analyseur d amidon endommagé des farines starchqc mesure l amidon endommagé des farines par absorption ampérométrique d iode en 8 minutes et imprime les résultats en ai nds ucdc aacc et farrand starchqc amidon endommagé farine meunerie ampérométrique iode"
    },
    "de": {
      "t": "StarchQC Analysator für Stärkeschädigung im Mehl",
      "s": "StarchQC misst die Stärkeschädigung im Mehl per amperometrischer Iodabsorption in 8 Minuten und druckt die Werte in AI %, NDS, UCDc, AACC und Farrand aus.",
      "k": "starchqc analysator für stärkeschädigung im mehl starchqc misst die stärkeschädigung im mehl per amperometrischer iodabsorption in 8 minuten und druckt die werte in ai nds ucdc aacc und farrand aus starchqc stärkeschädigung beschädigte stärke mehl mühle amperometrisch iod"
    },
    "es": {
      "t": "StarchQC analizador de almidón dañado en harina",
      "s": "StarchQC mide el almidón dañado en la harina por absorción amperométrica de yodo en 8 minutos e imprime los resultados en AI %, NDS, UCDc, AACC y Farrand.",
      "k": "starchqc analizador de almidón dañado en harina starchqc mide el almidón dañado en la harina por absorción amperométrica de yodo en 8 minutos e imprime los resultados en ai nds ucdc aacc y farrand starchqc almidón dañado harina molino amperométrico yodo"
    },
    "ar": {
      "t": "StarchQC محلل تلف النشا في الدقيق: اختبار 8 دقائق",
      "s": "يقيس StarchQC النشا التالف في الدقيق بطريقة امتصاص اليود الأمبيرومترية خلال 8 دقائق، ويطبع النتائج بوحدات AI % وNDS وUCDc وAACC وFarrand.",
      "k": "starchqc محلل تلف النشا في الدقيق اختبار 8 دقائق يقيس starchqc النشا التالف في الدقيق بطريقة امتصاص اليود الأمبيرومترية خلال 8 دقائق، ويطبع النتائج بوحدات ai وnds وucdc وaacc وfarrand starchqc النشا التالف الدقيق المطاحن اليود"
    },
    "zh": {
      "t": "StarchQC 面粉破损淀粉分析仪：8 分钟测试",
      "s": "StarchQC 采用电流法碘吸收原理，8 分钟内测定面粉中的破损淀粉，并以 AI %、NDS、UCDc、AACC 和 Farrand 单位打印结果。",
      "k": "starchqc 面粉破损淀粉分析仪 8 分钟测试 starchqc 采用电流法碘吸收原理 8 分钟内测定面粉中的破损淀粉 并以 ai nds ucdc aacc 和 farrand 单位打印结果 starchqc 破损淀粉 面粉 磨粉 电流法 碘"
    }
  },
  "product-trueline-17ec.html": {
    "tr": {
      "t": "USTECH TrueLine 17EC El Tipi NIR Analizörü",
      "s": "USTECH TrueLine 17EC, hızlı ve güvenilir el tipi NIR analizini sahaya taşır: 908–1676 nm, 1,4 kg, Bluetooth ve bulut tabanlı portalla çalışan ProChem Mobile uygulaması.",
      "k": "ustech trueline 17ec el tipi nir analizörü ustech trueline 17ec hızlı ve güvenilir el tipi nir analizini sahaya taşır 908 1676 nm 1 4 kg bluetooth ve bulut tabanlı portalla çalışan prochem mobile uygulaması trueline 17ec el tipi taşınabilir portatif saha nir analizör mobil uygulama bluetooth polimer plastik tekstil yem"
    },
    "fr": {
      "t": "USTECH TrueLine 17EC Analyseur portable NIR",
      "s": "Le USTECH TrueLine 17EC apporte une analyse NIR portable rapide et fiable sur le terrain : 908–1676 nm, 1,4 kg, Bluetooth et application ProChem Mobile avec portail cloud.",
      "k": "ustech trueline 17ec analyseur portable nir le ustech trueline 17ec apporte une analyse nir portable rapide et fiable sur le terrain 908 1676 nm 1 4 kg bluetooth et application prochem mobile avec portail cloud trueline 17ec portable terrain analyseur nir application mobile bluetooth polymère plastique textile aliment"
    },
    "de": {
      "t": "USTECH TrueLine 17EC Handheld NIR Analysator",
      "s": "Der USTECH TrueLine 17EC bringt schnelle, zuverlässige NIR-Analyse als Handgerät ins Feld: 908–1676 nm, 1,4 kg, Bluetooth und ProChem Mobile App mit cloudbasiertem Portal.",
      "k": "ustech trueline 17ec handheld nir analysator der ustech trueline 17ec bringt schnelle zuverlässige nir-analyse als handgerät ins feld 908 1676 nm 1 4 kg bluetooth und prochem mobile app mit cloudbasiertem portal trueline 17ec handgerät tragbar feld nir analysator mobile app bluetooth polymer kunststoff textil futter"
    },
    "es": {
      "t": "USTECH TrueLine 17EC Analizador portátil NIR",
      "s": "El USTECH TrueLine 17EC lleva al campo un análisis NIR portátil rápido y fiable: 908–1676 nm, 1,4 kg, Bluetooth y la aplicación ProChem Mobile con portal en la nube.",
      "k": "ustech trueline 17ec analizador portátil nir el ustech trueline 17ec lleva al campo un análisis nir portátil rápido y fiable 908 1676 nm 1 4 kg bluetooth y la aplicación prochem mobile con portal en la nube trueline 17ec portátil de mano campo analizador nir aplicación móvil bluetooth polímero plástico textil pienso"
    },
    "ar": {
      "t": "USTECH TrueLine 17EC محلل محمول NIR",
      "s": "يوفر USTECH TrueLine 17EC تحليلاً سريعاً وموثوقاً بالأشعة تحت الحمراء القريبة في الموقع بجهاز محمول باليد: 908–1676 نانومتر، 1.4 كغ، Bluetooth وتطبيق ProChem Mobile مع بوابة سحابية.",
      "k": "ustech trueline 17ec محلل محمول nir يوفر ustech trueline 17ec تحليلاً سريعاً وموثوقاً بالأشعة تحت الحمراء القريبة في الموقع بجهاز محمول باليد 908 1676 نانومتر، 1 4 كغ، bluetooth وتطبيق prochem mobile مع بوابة سحابية trueline 17ec محمول باليد ميداني محلل تطبيق الهاتف bluetooth بوليمر بلاستيك منسوجات أعلاف"
    },
    "zh": {
      "t": "USTECH TrueLine 17EC 手持式 NIR 分析仪",
      "s": "USTECH TrueLine 17EC 将快速、可靠的手持式近红外分析带到现场：908–1676 nm，1.4 kg，蓝牙连接，配合 ProChem Mobile 应用和云端门户使用。",
      "k": "ustech trueline 17ec 手持式 nir 分析仪 ustech trueline 17ec 将快速 可靠的手持式近红外分析带到现场 908 1676 nm 1 4 kg 蓝牙连接 配合 prochem mobile 应用和云端门户使用 trueline 17ec 手持式 便携式 现场 近红外分析仪 移动应用 蓝牙 聚合物 塑料 纺织 饲料"
    }
  },
  "knowledge.html": {
    "tr": {
      "t": "NIR Bilgi Merkezi: Teknoloji Rehberi ve Blog",
      "s": "NIR spektroskopisini temelden öğrenin: teknolojinin çalışma ilkesi, kalibrasyon bilimi ve proses kontrolü ile yatırım getirisi üzerine kaynaklı makaleler.",
      "k": "nir bilgi merkezi teknoloji rehberi ve blog nir spektroskopisini temelden öğrenin teknolojinin çalışma ilkesi kalibrasyon bilimi ve proses kontrolü ile yatırım getirisi üzerine kaynaklı makaleler bilgi bankası bilgi teknoloji rehber"
    },
    "fr": {
      "t": "Centre de ressources NIR : guide technique et blog",
      "s": "Apprenez la spectroscopie NIR depuis les bases : principe de la technologie, science de l'étalonnage et articles sourcés sur le contrôle de procédé et le ROI.",
      "k": "centre de ressources nir guide technique et blog apprenez la spectroscopie nir depuis les bases principe de la technologie science de l étalonnage et articles sourcés sur le contrôle de procédé et le roi connaissances technologie guides"
    },
    "de": {
      "t": "NIR-Wissensportal: Technologieleitfaden und Blog",
      "s": "NIR-Spektroskopie von Grund auf: wie die Technologie funktioniert, die Wissenschaft der Kalibrierung und belegte Fachartikel zu Prozesskontrolle und ROI.",
      "k": "nir-wissensportal technologieleitfaden und blog nir-spektroskopie von grund auf wie die technologie funktioniert die wissenschaft der kalibrierung und belegte fachartikel zu prozesskontrolle und roi wissen technologie leitfäden"
    },
    "es": {
      "t": "Centro de conocimiento NIR: guía tecnológica y blog",
      "s": "Aprenda espectroscopia NIR desde cero: cómo funciona la tecnología, la ciencia de la calibración y artículos con referencias sobre control de procesos y ROI.",
      "k": "centro de conocimiento nir guía tecnológica y blog aprenda espectroscopia nir desde cero cómo funciona la tecnología la ciencia de la calibración y artículos con referencias sobre control de procesos y roi conocimiento tecnología guías"
    },
    "ar": {
      "t": "مركز معرفة NIR: دليل التقنية والمدونة",
      "s": "تعلّم مطيافية NIR من الأساس: كيف تعمل التقنية، وعلم المعايرة، ومقالات موثّقة بالمراجع حول التحكم في العمليات وعائد الاستثمار.",
      "k": "مركز معرفة nir دليل التقنية والمدونة تعلّم مطيافية nir من الأساس كيف تعمل التقنية، وعلم المعايرة، ومقالات موثّقة بالمراجع حول التحكم في العمليات وعائد الاستثمار المعرفة التكنولوجيا الأدلة"
    },
    "zh": {
      "t": "NIR 知识中心：技术指南与博客",
      "s": "从基础学习 NIR 光谱：技术原理、定标科学，以及有文献依据的过程控制与投资回报文章。",
      "k": "nir 知识中心 技术指南与博客 从基础学习 nir 光谱 技术原理 定标科学 以及有文献依据的过程控制与投资回报文章 知识中心 技术文章 应用指南"
    }
  },
  "knowledge-technology.html": {
    "tr": {
      "t": "NIR Spektroskopisi Nasıl Çalışır? Kalibrasyon",
      "s": "Işıktan sonuca NIR spektroskopisi: ölçüm yolu, kalibrasyon bilimi ve caliX ile ProChem'in USTECH analizörleriyle birlikte nasıl çalıştığı, sade bir anlatımla.",
      "k": "nir spektroskopisi nasıl çalışır kalibrasyon işıktan sonuca nir spektroskopisi ölçüm yolu kalibrasyon bilimi ve calix ile prochem in ustech analizörleriyle birlikte nasıl çalıştığı sade bir anlatımla teknoloji nir ft-nir spektroskopi teori kalibrasyon bilimi"
    },
    "fr": {
      "t": "Comment fonctionne la spectroscopie NIR ?",
      "s": "La spectroscopie NIR, de la lumière à la prédiction : chemin de mesure, science de l'étalonnage et rôle de caliX et ProChem avec les analyseurs USTECH.",
      "k": "comment fonctionne la spectroscopie nir la spectroscopie nir de la lumière à la prédiction chemin de mesure science de l étalonnage et rôle de calix et prochem avec les analyseurs ustech technologie spectroscopie théorie"
    },
    "de": {
      "t": "Wie NIR-Spektroskopie funktioniert: Kalibrierung",
      "s": "Wie NIR-Spektroskopie funktioniert, vom Licht zur Vorhersage: Messweg, Kalibrierung und das Zusammenspiel von caliX und ProChem mit USTECH-Analysatoren.",
      "k": "wie nir-spektroskopie funktioniert kalibrierung wie nir-spektroskopie funktioniert vom licht zur vorhersage messweg kalibrierung und das zusammenspiel von calix und prochem mit ustech-analysatoren technologie spektroskopie theorie"
    },
    "es": {
      "t": "Cómo funciona la espectroscopia NIR: calibración",
      "s": "Cómo funciona la espectroscopia NIR, de la luz a la predicción: trayectoria de medida, calibración y cómo caliX y ProChem trabajan con los analizadores USTECH.",
      "k": "cómo funciona la espectroscopia nir calibración cómo funciona la espectroscopia nir de la luz a la predicción trayectoria de medida calibración y cómo calix y prochem trabajan con los analizadores ustech tecnología espectroscopía teoría"
    },
    "ar": {
      "t": "كيف تعمل مطيافية NIR: علم المعايرة",
      "s": "كيف تعمل مطيافية NIR من الضوء إلى التنبؤ: مسار القياس، وعلم المعايرة، وكيف يعمل caliX وProChem مع أجهزة تحليل USTECH.",
      "k": "كيف تعمل مطيافية nir علم المعايرة كيف تعمل مطيافية nir من الضوء إلى التنبؤ مسار القياس، وعلم المعايرة، وكيف يعمل calix وprochem مع أجهزة تحليل ustech التكنولوجيا ft-nir التحليل الطيفي mems المعايرة"
    },
    "zh": {
      "t": "NIR 光谱如何工作：定标科学",
      "s": "NIR 光谱从光到预测的工作原理：测量路径、定标科学，以及 caliX 和 ProChem 如何与 USTECH 分析仪协同工作。",
      "k": "nir 光谱如何工作 定标科学 nir 光谱从光到预测的工作原理 测量路径 定标科学 以及 calix 和 prochem 如何与 ustech 分析仪协同工作 核心技术 ft-nir 近红外光谱原理 mems 定标科学"
    }
  },
  "knowledge-blogs.html": {
    "tr": {
      "t": "NIR Spektroskopisi Blogu ve Teknik Makaleler",
      "s": "NIR kalibrasyonu, PLS modelleme, hat içi proses kontrolü ve yatırım getirisi üzerine teknik makaleler: kalite kontrol ve proses mühendisleri için.",
      "k": "nir spektroskopisi blogu ve teknik makaleler nir kalibrasyonu pls modelleme hat içi proses kontrolü ve yatırım getirisi üzerine teknik makaleler kalite kontrol ve proses mühendisleri için blog makale uygulama notu teknik yazı"
    },
    "fr": {
      "t": "Blog de spectroscopie NIR et articles techniques",
      "s": "Articles techniques sur l'étalonnage NIR, la modélisation PLS, le contrôle de procédé en ligne et le ROI : lecture pratique pour ingénieurs qualité et procédé.",
      "k": "blog de spectroscopie nir et articles techniques articles techniques sur l étalonnage nir la modélisation pls le contrôle de procédé en ligne et le roi lecture pratique pour ingénieurs qualité et procédé blog articles notes d application"
    },
    "de": {
      "t": "NIR-Spektroskopie-Blog und Fachartikel",
      "s": "Fachartikel zu NIR-Kalibrierung, PLS-Modellierung, Inline-Prozesskontrolle und ROI: praxisnahe Lektüre für QK- und Verfahrensingenieure.",
      "k": "nir-spektroskopie-blog und fachartikel fachartikel zu nir-kalibrierung pls-modellierung inline-prozesskontrolle und roi praxisnahe lektüre für qk- und verfahrensingenieure blog artikel anwendungshinweise"
    },
    "es": {
      "t": "Blog de espectroscopia NIR y artículos técnicos",
      "s": "Artículos técnicos sobre calibración NIR, modelado PLS, control de procesos en línea y ROI: lectura práctica para ingenieros de calidad y de procesos.",
      "k": "blog de espectroscopia nir y artículos técnicos artículos técnicos sobre calibración nir modelado pls control de procesos en línea y roi lectura práctica para ingenieros de calidad y de procesos blog articles notes de aplicación"
    },
    "ar": {
      "t": "مدونة مطيافية NIR ومقالات تقنية",
      "s": "مقالات وأوراق تقنية حول معايرة NIR ونمذجة PLS والتحكم المضمن في العمليات وعائد الاستثمار: قراءة عملية لمهندسي الجودة والعمليات.",
      "k": "مدونة مطيافية nir ومقالات تقنية مقالات وأوراق تقنية حول معايرة nir ونمذجة pls والتحكم المضمن في العمليات وعائد الاستثمار قراءة عملية لمهندسي الجودة والعمليات المدونات المقالات الملاحظات الفنية"
    },
    "zh": {
      "t": "NIR 光谱博客与技术文章",
      "s": "关于 NIR 定标、PLS 建模、在线过程控制和投资回报的技术文章：面向质量控制和工艺工程师的实用读物。",
      "k": "nir 光谱博客与技术文章 关于 nir 定标 pls 建模 在线过程控制和投资回报的技术文章 面向质量控制和工艺工程师的实用读物 技术博客 文章 应用说明 案例研究"
    }
  }
};
/* SEARCH_I18N_END */

// =====================================================================
// ANALYTICS -- onaya bagli (18.08.2026 denetimi O5).
// ANALYTICS.ga4 bos oldugu surece HICBIR olcum kodu yuklenmez. GA4 kimligi
// ('G-XXXXXXXXXX') girildiginde bile yukleme yalnizca ziyaretci "Analitik
// Cerezler"e onay verdikten sonra olur; onay oncesi disariya istek yok.
// =====================================================================
// 04.11.2026: GA4 mulku "ustechinnovations.com", web akisi "USTECH Web Sitesi".
var ANALYTICS = { ga4: 'G-0KL91MW58P' };

// 22.12.2026: secim 6 ay gecerli; CEREZ_SURUM artarsa (amac/metin degisirse) herkese yeniden sorulur.
var CEREZ_SURUM = 2, CEREZ_OMUR = 182 * 24 * 60 * 60 * 1000;
function getCookiePrefs() {
    try {
        var p = JSON.parse(localStorage.getItem('ustech_cookie_prefs') || 'null');
        if (p && p.v === CEREZ_SURUM && p.t && Date.now() - p.t < CEREZ_OMUR) return p;
    } catch (e) {}
    return null;
}
function setCookiePrefs(prefs) {
    try {
        localStorage.setItem('ustech_cookie_prefs', JSON.stringify({ v: CEREZ_SURUM, t: Date.now(), analytical: !!prefs.analytical }));
        localStorage.removeItem('ustech_cookie_consent'); // eski kayit
    } catch (e) {}
    if (prefs && prefs.analytical) loadAnalytics();
    else stopAnalytics();
}
// 04.11.2026: onay geri alininca olcum ayni sayfada da durur (GA opt-out bayragi) ve
// _ga cerezleri silinir; sonraki sayfalarda kod hic yuklenmez (getCookiePrefs).
function stopAnalytics() {
    if (!ANALYTICS.ga4) return;
    window['ga-disable-' + ANALYTICS.ga4] = true;
    var kok = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
        var ad = c.split('=')[0].trim();
        if (!/^_ga/.test(ad)) return;
        ['', '; domain=' + location.hostname, '; domain=.' + kok].forEach(function (d) {
            document.cookie = ad + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
    });
}
function trackEvent(name, params) {
    if (window.__ustechGaLoaded && typeof window.gtag === 'function') window.gtag('event', name, params || {});
}
function loadAnalytics() {
    if (!ANALYTICS.ga4) return;
    window['ga-disable-' + ANALYTICS.ga4] = false;
    if (window.__ustechGaLoaded) return;
    window.__ustechGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.gtag('config', ANALYTICS.ga4, { anonymize_ip: true, page_language: detectCurrentLang(), allow_google_signals: false,
        allow_ad_personalization_signals: false, cookie_expires: 395 * 24 * 60 * 60, cookie_update: false });
    var sc = document.createElement('script');
    sc.async = true;
    sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ANALYTICS.ga4);
    document.head.appendChild(sc);
}
document.addEventListener('DOMContentLoaded', function () {
    var p = getCookiePrefs();
    if (p && p.analytical) loadAnalytics();
    else stopAnalytics(); // onay yok, bitmis ya da eski: kalan _ga cerezleri silinir
});
// Yazilim indirmeleri portal.ustechinnovations.com uzerinden, uzantisiz adresle gider;
// GA4'un otomatik dosya indirme olcumu bunlari yakalamaz -> elle olay.
document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="portal.ustechinnovations.com/api/update/download"]') : null;
    if (!a) return;
    var m = /softwareCode=([^&]+)(?:&distributionCode=([^&]+))?/.exec(a.href);
    trackEvent('file_download', {
        file_name: m ? m[1] + (m[2] ? '-' + m[2] : '') : a.href,
        file_extension: 'exe',
        link_url: a.href
    });
});
// =====================================================================
// 18. USTECH Asistani -- 10.11.2026 canliya alindi (kullanici e-posta denemesini onayladi).
// assistant.js/.css degisince ASISTAN_SURUM'u artir (onbellek). Yerelde talepler gonderilmez;
// gercek gonderim denemesi icin adrese ?asistan_gercek=1 eklenir (assistant.js GERCEK_GONDER).
// =====================================================================
(function () {
    var s = document.currentScript || document.querySelector('script[src*="app.js"]');
    var kok = (s && s.src) ? s.src.replace(/[^\/]*(\?.*)?$/, '') : '/';
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    var surum = '1.0.8'; // ASISTAN_SURUM
    css.href = kok + 'assistant.css?v=' + surum;
    document.head.appendChild(css);
    var js = document.createElement('script');
    js.src = kok + 'assistant.js?v=' + surum;
    js.defer = true;
    document.head.appendChild(js);
})();

function searchLoc(item) {
    var lang = detectCurrentLang();
    if (lang === 'en' || !item || !item.url) return null;
    var base = item.url.split('#')[0];
    return (SEARCH_I18N[base] && SEARCH_I18N[base][lang]) || null;
}

// Detect current language from HTML lang attribute or pathname
function detectCurrentLang() {
    if (document.documentElement && document.documentElement.lang) {
        var htmlLang = document.documentElement.lang.toLowerCase().substring(0, 2);
        if (SUPPORTED_LANGS.indexOf(htmlLang) !== -1) {
            return htmlLang;
        }
    }
    var path = (window.location.pathname || '').replace(/\\/g, '/');
    var match = path.match(/\/(tr|fr|de|es|ar|zh)(\/|$)/i);
    return match ? match[1].toLowerCase() : 'en';
}

// Detect current page filename
function detectCurrentPage() {
    var path = (window.location.pathname || '').replace(/\\/g, '/');
    var filename = path.split('/').pop();
    if (!filename || filename === '' || filename.indexOf('.html') === -1) {
        filename = 'index.html';
    }
    return filename;
}

// Build relative URL for any target language
function getLangUrl(targetLang) {
    var currentPage = detectCurrentPage();
    var currentLang = detectCurrentLang();

    // Target is same as current language
    if (targetLang === currentLang) {
        return currentPage;
    }

    // 18.08.2026 (Y4): cevirisi olmayan sayfada (blog, eski urun URL'si) hedef dilde
    // 404 yerine en yakin mevcut sayfa: eski URL -> guncel sayfa; blog -> bilgi bankasi.
    var targetPage = LEGACY_PAGE_MAP[currentPage] || currentPage;
    if (targetLang !== 'en' && !TRANSLATED_PAGES[targetPage]) {
        targetPage = /^blog-/.test(targetPage) ? 'knowledge.html' : 'index.html';
    }

    // Currently in English root
    if (currentLang === 'en') {
        return targetLang + '/' + targetPage;
    }

    // Currently in a language subfolder (tr, fr, de, es, ar)
    if (targetLang === 'en') {
        return '../' + targetPage;
    }
    return '../' + targetLang + '/' + targetPage;
}

// Language switcher click handler
function selectLang(el) {
    var lang = el.getAttribute('data-lang');
    if (!lang) return;
    try {
        localStorage.setItem('ustech-lang', lang);
    } catch(e) {}
    var url = getLangUrl(lang);
    window.location.href = url;
}

// On page load: update the flag circle and ensure option hrefs are correct
(function() {
    document.addEventListener('DOMContentLoaded', function() {
        var currentLang = detectCurrentLang();
        var currentPage = detectCurrentPage();
        
        // Update the flag circle only if it does not match current language
        var firstCircle = document.querySelector('.lang-flag-circle');
        if (firstCircle && firstCircle.getAttribute('data-lang') !== currentLang) {
            var currentOption = document.querySelector('.lang-option[data-lang="' + currentLang + '"]');
            if (currentOption) {
                var svg = currentOption.querySelector('svg');
                if (svg) {
                    var clone = svg.cloneNode(true);
                    clone.setAttribute('width', '100%');
                    clone.setAttribute('height', '100%');
                    clone.setAttribute('preserveAspectRatio', 'xMidYMid slice');
                    clone.removeAttribute('style');
                    document.querySelectorAll('.lang-flag-circle').forEach(function(circle) {
                        circle.setAttribute('data-lang', currentLang);
                        circle.innerHTML = '';
                        circle.appendChild(clone.cloneNode(true));
                    });
                }
            }
        }
        
        // Mobil menude bayragin yaninda dilin adi (masaustunde CSS gizler)
        var aktifDil = document.querySelector('.lang-option[data-lang="' + currentLang + '"]');
        document.querySelectorAll('.lang-toggle').forEach(function(tg) {
            if (!aktifDil || tg.querySelector('.lang-ad')) return;
            var ad = document.createElement('span');
            ad.className = 'lang-ad';
            ad.textContent = Array.prototype.filter.call(aktifDil.childNodes, function(n) { return n.nodeType === 3; }).map(function(n) { return n.textContent; }).join('').trim();
            tg.appendChild(ad);
        });

        // Set dynamic relative hrefs on all language options
        document.querySelectorAll('.lang-option').forEach(function(opt) {
            var lang = opt.getAttribute('data-lang');
            if (lang) {
                var targetUrl = getLangUrl(lang);
                opt.setAttribute('href', targetUrl);
                opt.addEventListener('click', function(e) {
                    try {
                        localStorage.setItem('ustech-lang', lang);
                    } catch(err) {}
                });
            }
        });
        
        // Auto-detect browser language on first visit (only on live web server, not file://)
        if (window.location.protocol.indexOf('http') === 0) {
            var savedLang = null;
            try {
                savedLang = localStorage.getItem('ustech-lang');
            } catch(e) {}
            
            if (!savedLang && currentLang === 'en' && currentPage === 'index.html') {
                var browserLang = (navigator.language || navigator.userLanguage || 'en').substring(0, 2).toLowerCase();
                if (SUPPORTED_LANGS.indexOf(browserLang) !== -1 && browserLang !== 'en') {
                    try {
                        localStorage.setItem('ustech-lang', browserLang);
                    } catch(e) {}
                    window.location.href = getLangUrl(browserLang);
                }
            }
        }
    });
})();

document.addEventListener('DOMContentLoaded', () => {
    // Food & Feed Video Hover Playback Control
    const foodFeedCard = document.getElementById('food-feed-card');
    const foodFeedVideo = document.getElementById('food-feed-video');
    if (foodFeedCard && foodFeedVideo) {
        foodFeedCard.addEventListener('mouseenter', () => {
            foodFeedVideo.play().catch(error => {
                console.log("Video playback failed or interrupted: ", error);
            });
        });
        foodFeedCard.addEventListener('mouseleave', () => {
            foodFeedVideo.pause();
        });
    }

    // Dairy Video Hover Playback Control (Enforces starting at 2nd second)
    const dairyCard = document.getElementById('dairy-card');
    const dairyVideo = document.getElementById('dairy-video');
    if (dairyCard && dairyVideo) {
        // Enforce starting from 2nd second when metadata is loaded
        dairyVideo.addEventListener('loadedmetadata', () => {
            dairyVideo.currentTime = 2;
        });

        // If metadata is already loaded at code execution time
        if (dairyVideo.readyState >= 1) {
            dairyVideo.currentTime = 2;
        }

        dairyCard.addEventListener('mouseenter', () => {
            if (dairyVideo.currentTime < 2) {
                dairyVideo.currentTime = 2;
            }
            dairyVideo.play().catch(error => {
                console.log("Video playback failed or interrupted: ", error);
            });
        });

        dairyCard.addEventListener('mouseleave', () => {
            dairyVideo.pause();
        });

        // Enforce loop back to 2 seconds instead of 0 seconds
        dairyVideo.addEventListener('timeupdate', () => {
            if (dairyVideo.ended || (dairyVideo.currentTime > 0 && dairyVideo.currentTime < 2)) {
                dairyVideo.currentTime = 2;
            }
        });
    }

    // Chemical & Pharma Video Hover Playback Control (Enforces starting at 7th second)
    const chemPharmaCard = document.getElementById('chemical-pharma-card');
    const chemPharmaVideo = document.getElementById('chemical-pharma-video');
    if (chemPharmaCard && chemPharmaVideo) {
        // Enforce starting from 7th second when metadata is loaded
        chemPharmaVideo.addEventListener('loadedmetadata', () => {
            chemPharmaVideo.currentTime = 7;
        });

        // If metadata is already loaded at code execution time
        if (chemPharmaVideo.readyState >= 1) {
            chemPharmaVideo.currentTime = 7;
        }

        chemPharmaCard.addEventListener('mouseenter', () => {
            if (chemPharmaVideo.currentTime < 7) {
                chemPharmaVideo.currentTime = 7;
            }
            chemPharmaVideo.play().catch(error => {
                console.log("Video playback failed or interrupted: ", error);
            });
        });

        chemPharmaCard.addEventListener('mouseleave', () => {
            chemPharmaVideo.pause();
        });

        // Enforce loop back to 7 seconds instead of 0 seconds
        chemPharmaVideo.addEventListener('timeupdate', () => {
            if (chemPharmaVideo.ended || (chemPharmaVideo.currentTime > 0 && chemPharmaVideo.currentTime < 7)) {
                chemPharmaVideo.currentTime = 7;
            }
        });
    }

    // 1. Header Scroll Effect
    const header = document.querySelector('header');

    // Force scroll to top on fresh page load to prevent stale scroll position
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    // Adreste #hedef varsa (orn. product-prochem.html#software-portal) en uste degil hedefe git;
    // tembel yuklenen gorseller duzeni kaydirdigi icin konum 'load'dan sonra hesaplanir.
    let hashTarget = null;
    try { hashTarget = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
    if (hashTarget) {
        const goToHash = () => window.scrollTo({ top: hashTarget.getBoundingClientRect().top + window.scrollY - 80, behavior: 'instant' });
        if (document.readyState === 'complete') goToHash(); else window.addEventListener('load', goToHash);
    } else {
        window.scrollTo(0, 0);
    }

    // Initial check on page load
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('open');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                navToggle.classList.remove('open');
            }
        });
    }

    // 3. Dropdowns for Mobile (check width at click time, not bind time)
    const dropdownItems = document.querySelectorAll('.nav-item');
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        const menu = item.querySelector('.dropdown-menu');
        
        if (link && menu) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768 && item.classList.contains('has-dropdown')) {
                    e.preventDefault();
                    // Close other open dropdowns
                    dropdownItems.forEach(other => {
                        if (other !== item) other.classList.remove('active');
                    });
                    item.classList.toggle('active');
                }
            });
        }
    });

    // 4. FAQ Accordion (Universal)
    const faqQuestions = document.querySelectorAll('.faq-question, .faq-q');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items in the same container
            const list = item.parentElement;
            list.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 4b. Mobile Card Accordion — Convert all cards to tap-to-expand on mobile
    if (window.innerWidth <= 768) {
        const allCards = document.querySelectorAll('.card');
        allCards.forEach(card => {
            // Only convert cards that have a heading AND paragraph content
            const heading = card.querySelector('h3, h4');
            const paragraphs = card.querySelectorAll(':scope > p');
            
            if (heading && paragraphs.length > 0) {
                card.classList.add('mobile-accordion');
                
                card.addEventListener('click', (e) => {
                    // Don't toggle if user clicked a link inside the card
                    if (e.target.tagName === 'A' || e.target.closest('a')) return;
                    
                    const isExpanded = card.classList.contains('expanded');
                    
                    // Close all sibling cards in the same parent
                    const parent = card.parentElement;
                    parent.querySelectorAll('.card.mobile-accordion.expanded').forEach(other => {
                        other.classList.remove('expanded');
                    });
                    
                    // Toggle current (open if it was closed)
                    if (!isExpanded) {
                        card.classList.add('expanded');
                    }
                });
            }
        });
    }

    // 5. Product/Software Tab Switcher (Backup for main products page if needed)
    const tabButtons = document.querySelectorAll('.product-tab-btn');
    const tabPanels = document.querySelectorAll('.product-panel');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.tab;
                
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                tabPanels.forEach(panel => {
                    if (panel.id === target) {
                        panel.style.display = 'block';
                    } else {
                        panel.style.display = 'none';
                    }
                });
            });
        });
    }

    // 6. Interactive B2B ROI Calculator
    const roiForm = document.getElementById('roi-form');
    if (roiForm) {
        const throughputInput = document.getElementById('throughput');
        const valInput = document.getElementById('val');
        const wasteInput = document.getElementById('waste-red');
        const failsInput = document.getElementById('batch-fails');
        
        const processSavingsEl = document.getElementById('res-process');
        const failSavingsEl = document.getElementById('res-fails');
        const totalSavingsEl = document.getElementById('res-total');
        
        function calculateROI() {
            const throughput = parseFloat(throughputInput.value) || 0;
            const val = parseFloat(valInput.value) || 0;
            const wasteRed = (parseFloat(wasteInput.value) || 0) / 100;
            const batchFails = (parseFloat(failsInput.value) || 0) / 100;
            
            // Process Savings (Daily yield enhancement * 300 working days)
            const dailyProcessSavings = throughput * val * wasteRed;
            const annualProcessSavings = dailyProcessSavings * 300;
            
            // Batch Fail Savings (Assuming NIR inspection saves 50% of failed batches)
            const annualFailSavings = (batchFails * 0.5) * throughput * 300 * val;
            
            const totalAnnualSavings = annualProcessSavings + annualFailSavings;
            
            // Update UI with currency formatting (USD/EUR)
            processSavingsEl.textContent = formatCurrency(annualProcessSavings);
            failSavingsEl.textContent = formatCurrency(annualFailSavings);
            totalSavingsEl.textContent = formatCurrency(totalAnnualSavings);
        }
        
        function formatCurrency(num) {
            return new Intl.NumberFormat(ui('locale'), { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.round(num));
        }
        
        [throughputInput, valInput, wasteInput, failsInput].forEach(input => {
            input.addEventListener('input', calculateROI);
        });
        
        // Run initial calculation
        calculateROI();
    }

    // 8. Interactive NIR Spectroscopy Simulator
    const canvas = document.getElementById('spectroscopy-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const moistureSlider = document.getElementById('sim-moisture');
        const fatSlider = document.getElementById('sim-fat');
        const proteinSlider = document.getElementById('sim-protein');
        const starchSlider = document.getElementById('sim-starch');
        
        const valMoisture = document.getElementById('val-moisture');
        const valFat = document.getElementById('val-fat');
        const valProtein = document.getElementById('val-protein');
        const valStarch = document.getElementById('val-starch');
        
        let scanX = 0;
        let animationFrameId;
        
        function drawSpectrum() {
            const width = canvas.width = canvas.parentElement.clientWidth;
            const height = canvas.height = 300;
            
            ctx.clearRect(0, 0, width, height);
            
            const moisture = parseFloat(moistureSlider.value);
            const fat = parseFloat(fatSlider.value);
            const protein = parseFloat(proteinSlider.value);
            const starch = parseFloat(starchSlider.value);
            
            // Update labels
            if(valMoisture) valMoisture.textContent = moisture + '%';
            if(valFat) valFat.textContent = fat + '%';
            if(valProtein) valProtein.textContent = protein + '%';
            if(valStarch) valStarch.textContent = starch + '%';
            
            // Grid Lines & Background Grid
            ctx.strokeStyle = '#f1f3f5';
            ctx.lineWidth = 1;
            const gridCols = 10;
            const gridRows = 5;
            
            for (let i = 1; i < gridCols; i++) {
                const x = (width / gridCols) * i;
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height - 30);
                ctx.stroke();
            }
            for (let i = 1; i < gridRows; i++) {
                const y = ((height - 30) / gridRows) * i;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
            
            // Draw axis line
            ctx.strokeStyle = '#dee2e6';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, height - 30);
            ctx.lineTo(width, height - 30);
            ctx.stroke();
            
            // Draw constituent curves
            ctx.strokeStyle = '#12141d';
            ctx.lineWidth = 3;
            ctx.beginPath();
            
            for (let x = 0; x < width; x++) {
                // Map x position to wavelength (1350nm to 2550nm)
                const wavelength = 1350 + (x / width) * 1200;
                
                // Base curve (smooth arc representing reference reflection)
                let yVal = 80 + Math.sin((x / width) * Math.PI) * 40;
                
                // Moisture absorption peaks: 1450nm (sharp) and 1940nm (wide)
                const mPeak1 = Math.exp(-Math.pow((wavelength - 1450) / 40, 2)) * moisture * 2.2;
                const mPeak2 = Math.exp(-Math.pow((wavelength - 1940) / 70, 2)) * moisture * 3.5;
                
                // Fat absorption peaks: 1720nm and 2300nm
                const fPeak1 = Math.exp(-Math.pow((wavelength - 1720) / 30, 2)) * fat * 2.8;
                const fPeak2 = Math.exp(-Math.pow((wavelength - 2300) / 50, 2)) * fat * 3.2;
                
                // Protein absorption peak: 2180nm
                const pPeak = Math.exp(-Math.pow((wavelength - 2180) / 45, 2)) * protein * 4.0;
                
                // Starch absorption peak: 2280nm
                const sPeak = Math.exp(-Math.pow((wavelength - 2280) / 35, 2)) * starch * 3.0;
                
                // Apply peaks (subtracting from reflectance Y value means drawing lower on screen)
                yVal += (mPeak1 + mPeak2 + fPeak1 + fPeak2 + pPeak + sPeak);
                
                // Bound Y value
                const yScreen = Math.min(height - 40, Math.max(10, yVal));
                
                if (x === 0) {
                    ctx.moveTo(x, yScreen);
                } else {
                    ctx.lineTo(x, yScreen);
                }
            }
            ctx.stroke();
            
            // Draw axis labels
            ctx.fillStyle = '#6c757d';
            ctx.font = '10px Inter';
            ctx.textAlign = 'center';
            
            const labelInterval = 5;
            for (let i = 0; i <= labelInterval; i++) {
                const x = (width / labelInterval) * i;
                const wlValue = Math.round(1350 + (i / labelInterval) * 1200);
                ctx.fillText(wlValue + ' nm', x, height - 12);
            }
            
            // Draw Y-axis label (Reflectance)
            ctx.save();
            ctx.translate(15, height / 2 - 15);
            ctx.rotate(-Math.PI / 2);
            ctx.fillText('Reflectance (R)', 0, 0);
            ctx.restore();
            
            // Drawing scanning indicator
            scanX = (scanX + 1.5) % width;
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
            ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(scanX, 0);
            ctx.lineTo(scanX, height - 30);
            ctx.stroke();
            ctx.fillRect(scanX - 15, 0, 30, height - 30);
            
            // Show scanning text info
            ctx.fillStyle = '#12141d';
            ctx.font = '11px Inter';
            ctx.textAlign = 'right';
            const curWavelength = Math.round(1350 + (scanX / width) * 1200);
            ctx.fillText('Scanning: ' + curWavelength + ' nm', width - 20, 20);
            
            animationFrameId = requestAnimationFrame(drawSpectrum);
        }
        
        // Listen to sliders
        [moistureSlider, fatSlider, proteinSlider, starchSlider].forEach(slider => {
            slider.addEventListener('input', () => {
                cancelAnimationFrame(animationFrameId);
                drawSpectrum();
            });
        });
        
        // Handle window resizing
        window.addEventListener('resize', () => {
            cancelAnimationFrame(animationFrameId);
            drawSpectrum();
        });
        
        // Initialize
        drawSpectrum();
    }

    // 22.12.2026: telefonda uzun sayfalar (mobil denetim md. 10). Icerik HTML'de durur, yalniz gorunum kisalir.
    mobilUzunSayfalar();
    function mobilUzunSayfalar() {
        const dar = window.matchMedia('(max-width: 768px)');
        const dugme = (metin) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'btn btn-secondary devam-btn'; b.textContent = metin;
            return b;
        };
        // a) blog listesi: 9'ar 9'ar
        const izgara = document.getElementById('blog-grid');
        if (izgara) {
            const ADIM = 9;
            let sinir = ADIM, bekle = 0;
            const b = dugme(ui('load_more'));
            izgara.after(b);
            const uygula = () => {
                bekle = 0;
                const uygun = [...izgara.querySelectorAll('.blog-card')].filter((k) => k.style.display !== 'none');
                uygun.forEach((k, i) => k.classList.toggle('devam-gizli', dar.matches && i >= sinir));
                b.hidden = !dar.matches || uygun.length <= sinir;
            };
            b.addEventListener('click', () => {
                const ilk = izgara.querySelector('.devam-gizli');
                sinir += ADIM; uygula();
                const bag = ilk && ilk.querySelector('a[href]');
                if (bag) bag.focus({ preventScroll: true });
            });
            // filtre ve siralama kartlarin stilini/sirasini degistirir
            new MutationObserver(() => { if (!bekle) bekle = requestAnimationFrame(uygula); })
                .observe(izgara, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
            dar.addEventListener('change', uygula);
            uygula();
        }
        // b) urun ve teknoloji sayfalari: cok uzun bolumler kisaltilir, dugmeyle acilir. Ilk bolum, teknik ozellikler ve indirmeler hep acik.
        if (!dar.matches || !/\/(product-|knowledge-technology)[^/]*$/.test(location.pathname)) return;
        const kisalt = () => {
            [...document.querySelectorAll('main > section')].slice(1).forEach((s) => {
                if (s.matches('#specifications, #software-portal') || s.querySelector('.comparison-table') && !/knowledge-technology/.test(location.pathname) || s.querySelector('h1') || s.offsetHeight < 1000 || s.getBoundingClientRect().top + 660 < window.innerHeight) return;
                const b = dugme(ui('show_more'));
                const kap = document.createElement('div');
                kap.className = 'devam-perde'; kap.appendChild(b);
                s.classList.add('devam-kapali'); s.appendChild(kap);
                const ac = () => { s.classList.remove('devam-kapali'); kap.remove(); };
                b.addEventListener('click', ac);
                s.addEventListener('focusin', (e) => { if (!kap.contains(e.target)) ac(); });
                s.devamAc = ac;
            });
        };
        const hedef = () => {
            try { return location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return null; }
        };
        const hedefAc = () => {
            const h = hedef(), s = h && h.closest('.devam-kapali');
            if (s) { s.devamAc(); h.scrollIntoView(); }
        };
        // Belirli bir bolume (or. #software-portal) gelen ziyaretcide kisaltma yapilmaz, yoksa sayfa altindan kayar.
        const basla = () => { if (!hedef()) kisalt(); };
        if (document.readyState === 'complete') basla(); else window.addEventListener('load', basla);
        window.addEventListener('hashchange', hedefAc);
    }

    // 9. Floating Cookie Settings & Back-to-Top Widget injection
    injectFloatingWidgets();

    function injectFloatingWidgets() {
        const container = document.createElement('div');
        container.id = 'ustech-floating-widgets';
        
        const cookieSvg = `<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5z"></path><path d="M8.5 8.5v.01"></path><path d="M16 15.5v.01"></path><path d="M12 12v.01"></path><path d="M11 17v.01"></path><path d="M7 14v.01"></path></svg>`;

        container.innerHTML = `
            <!-- Cookie Preferences Floating Button -->
            <button id="cookie-settings-btn" class="cookie-settings-btn" aria-label="${ui('cookie_settings')}">
                ${cookieSvg}
            </button>

            <!-- Cookie Preferences Modal -->
            <div id="cookie-modal" class="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title">
                <div class="cookie-modal-content">
                    <button type="button" id="close-cookies-btn" class="cookie-modal-close" aria-label="${ui('cookie_close')}" title="${ui('cookie_close')}">&times;</button>
                    <h3 class="cookie-modal-title" id="cookie-modal-title">${ui('cookie_title')}</h3>
                    <p class="cookie-modal-text">${ui('cookie_text')} <a href="privacy-policy.html">${ui('cookie_policy')}</a></p>
                    <div class="cookie-options">
                        <div class="cookie-option">
                            <div class="cookie-option-info">
                                <strong>${ui('cookie_ess')}</strong>
                                <span>${ui('cookie_ess_d')}</span>
                            </div>
                            <label class="switch">
                                <input type="checkbox" checked disabled>
                                <span class="slider round"></span>
                            </label>
                        </div>
                        <div class="cookie-option">
                            <div class="cookie-option-info">
                                <strong>${ui('cookie_ana')}</strong>
                                <span>${ui('cookie_ana_d')}</span>
                            </div>
                            <label class="switch">
                                <input type="checkbox" id="cookie-analytical">
                                <span class="slider round"></span>
                            </label>
                        </div>
                    </div>
                    <div class="cookie-modal-buttons">
                        <button type="button" id="reject-all-cookies-btn" class="btn btn-primary">${ui('cookie_reject')}</button>
                        <button type="button" id="accept-all-cookies-btn" class="btn btn-primary">${ui('cookie_accept')}</button>
                        <button type="button" id="save-cookies-btn" class="btn btn-primary">${ui('cookie_save')}</button>
                    </div>
                </div>
            </div>

            <!-- Back to Top Button -->
            <button id="back-to-top-btn" class="back-to-top-btn" aria-label="${ui('back_top')}">
                ↑
            </button>
        `;

        document.body.appendChild(container);

        const cookieBtn = document.getElementById('cookie-settings-btn');
        const cookieModal = document.getElementById('cookie-modal');
        const saveBtn = document.getElementById('save-cookies-btn');
        const acceptAllBtn = document.getElementById('accept-all-cookies-btn');
        const backToTopBtn = document.getElementById('back-to-top-btn');

        const analitik = document.getElementById('cookie-analytical');
        let oncekiOdak = null;
        // 04.11.2026: ayar dugmesi secimden sonra da gorunur kalir -- ziyaretci onayini
        // verdigi kadar kolay geri alabilmeli (GDPR md. 7/3).
        function cerezAc() {
            const p = getCookiePrefs();
            analitik.checked = !!(p && p.analytical); // on-isaretli kutu yok
            oncekiOdak = document.activeElement;
            cookieModal.classList.add('open');
            const x = document.getElementById('close-cookies-btn');
            if (x) setTimeout(() => x.focus({ preventScroll: true }), 60); // gorunur olmadan odaklanamaz
        }
        function cerezBitir(acik, mesaj) {
            if (acik !== null) setCookiePrefs({ analytical: acik });
            cookieModal.classList.remove('open');
            if (oncekiOdak && oncekiOdak.focus) oncekiOdak.focus({ preventScroll: true });
            if (mesaj) showNotification(mesaj);
        }
        // Kapatmak: henuz secim yoksa RET sayilir; varsa onceki secim aynen kalir.
        function cerezKapat() { cerezBitir(getCookiePrefs() ? null : false); }
        // Gizlilik politikasi okunurken pencere metni ortmesin
        const politikada = /privacy-policy/.test(location.pathname);
        if (!getCookiePrefs() && !politikada) {
            setTimeout(() => { if (!getCookiePrefs()) cerezAc(); }, 1200);
        }
        cookieBtn.addEventListener('click', cerezAc);
        // Telefonda yuvarlak dugme yerine alt bilgide "Cerez Ayarlari" (22.12.2026 kullanici karari); alt bilgisi olmayan sayfada dugme kalir
        const altYasal = document.querySelector('.footer-bottom a[href*="terms-of-service"]');
        if (altYasal) {
            const cb = document.createElement('button');
            cb.type = 'button'; cb.className = 'cerez-alt-link'; cb.textContent = ui('cookie_settings');
            cb.addEventListener('click', cerezAc);
            const ay = document.createElement('span');
            ay.className = 'cerez-alt-ayrac'; ay.textContent = ' | ';
            altYasal.after(ay, cb);
            document.body.classList.add('cerez-altta');
        }
        document.getElementById('close-cookies-btn').addEventListener('click', cerezKapat);
        cookieModal.addEventListener('click', (e) => { if (e.target === cookieModal) cerezKapat(); });
        document.addEventListener('keydown', (e) => {
            if (!cookieModal.classList.contains('open')) return;
            if (e.key === 'Escape') { cerezKapat(); return; }
            if (e.key !== 'Tab') return;
            const o = cookieModal.querySelectorAll('button, a[href], input:not([disabled])');
            if (e.shiftKey && document.activeElement === o[0]) { e.preventDefault(); o[o.length - 1].focus(); }
            else if (!e.shiftKey && document.activeElement === o[o.length - 1]) { e.preventDefault(); o[0].focus(); }
        });
        saveBtn.addEventListener('click', () => cerezBitir(analitik.checked, ui('cookie_saved')));
        acceptAllBtn.addEventListener('click', () => cerezBitir(true, ui('cookie_all')));
        document.getElementById('reject-all-cookies-btn').addEventListener('click', () => cerezBitir(false, ui('cookie_rejected')));

        // 29.12.2026: telefonda asagi kaydirirken yuvarlak dugmeler cekilir, yukari kaydirinca ya da sayfa basinda gelir (index.css .asagi-iniyor)
        let sonY = window.scrollY;
        window.addEventListener('scroll', () => {
            const y = Math.max(0, window.scrollY);
            if (Math.abs(y - sonY) < 8) return;
            document.body.classList.toggle('asagi-iniyor', y > sonY && y > 200);
            sonY = y;
        }, { passive: true });

        if (backToTopBtn) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });

            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    function showNotification(msg) {
        const toast = document.createElement('div');
        toast.style.position = 'fixed';
        toast.style.top = '50%';
        toast.style.left = '50%';
        toast.style.backgroundColor = 'var(--accent-black)';
        toast.style.color = 'var(--bg-primary)';
        toast.style.border = '1px solid var(--border-color)';
        toast.style.padding = '0.75rem 1.5rem';
        toast.style.borderRadius = '6px';
        toast.style.fontSize = '0.85rem';
        toast.style.fontWeight = '500';
        toast.style.boxShadow = 'var(--shadow-lg)';
        toast.style.zIndex = '100000';
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        toast.style.transform = 'translate(-50%, -50%) translateY(10px)';
        toast.textContent = msg;

        document.body.appendChild(toast);
        
        toast.offsetHeight;

        toast.style.opacity = '1';
        toast.style.transform = 'translate(-50%, -50%) translateY(0)';

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translate(-50%, -50%) translateY(10px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // 10. Search System
    setupSearch();

    function setupSearch() {
        const searchDb = [
            {
            title: "USTECH Innovations | Home",
            url: "index.html",
            category: "General",
            keywords: "home homepage nir ft-nir spectroscopy process analytics main welcome index",
            snippet: "USTECH builds inline and at-line NIR & FT-NIR analyzers, caliX chemometrics and ProChem software for real-time quality control in food, feed and chemicals."
            },
            {
            title: "About Us | USTECH Innovations",
            url: "about.html",
            category: "General",
            keywords: "about us team mission history company leaders quality",
            snippet: "USTECH Innovations LLC, based in Durham, NC and founded in 2023, develops NIR & FT-NIR process analyzers, caliX chemometrics software and ProChem automation."
            },
            {
            title: "Contact Us & Request Quote",
            url: "contact.html",
            category: "General",
            keywords: "contact support quote sales location map address form phone email",
            snippet: "Contact USTECH application specialists for a quote, technical support or partnership on NIR analyzers, chemometrics software and calibrations."
            },
            {
            title: "Frequently Asked Questions (FAQ)",
            url: "faq.html",
            category: "General",
            keywords: "faq support questions calibration service maintenance warranty help",
            snippet: "31 answers on NIR accuracy, analyzer hardware, PLC/SCADA integration, calibration transfer, maintenance and ROI from the USTECH application team."
            },
            {
            title: "Industries Overview",
            url: "industries.html",
            category: "Industries",
            keywords: "industries overview sectors food feed dairy chemical pharma processing applications",
            snippet: "See how inline NIR analysis supports food and feed milling, dairy processing and chemical or pharmaceutical production. Explore USTECH industry solutions."
            },
            {
            title: "Food & Feed Industry Solutions",
            url: "industry-food-feed.html",
            category: "Industries",
            keywords: "food feed grain agriculture animal feed protein moisture fat fiber starch ash",
            snippet: "Real-time NIR analysis of protein, moisture and fat from raw material intake to finished feed. Formulate to target and document every batch with USTECH."
            },
            {
            title: "Dairy Industry Solutions",
            url: "industry-dairy.html",
            category: "Industries",
            keywords: "dairy milk cheese cream whey butter fat lactose protein solids yogurt concentration",
            snippet: "NIR and FT-NIR composition analysis for dairy plants: fat, protein, lactose and total solids from raw milk reception to in-process monitoring, milk powder and finished products."
            },
            {
            title: "Chemical & Pharmaceutical Solutions",
            url: "industry-chemical-pharma.html",
            category: "Industries",
            keywords: "chemical pharmaceutical pharma hydroxyl moisture active ingredient API reaction blend polymer",
            snippet: "NIR and FT-NIR analytical solutions for pharmaceutical and chemical manufacturing: raw material identification, blend uniformity, moisture and drying, and reaction monitoring (PAT)."
            },
            {
            title: "Products Overview",
            url: "products.html",
            category: "Products",
            keywords: "products overview catalog devices hardware software suites calibrators",
            snippet: "Explore USTECH devices and software: inline and at-line NIR & FT-NIR analyzers, a starch damage analyzer, a lab mill, caliX chemometrics and ProChem."
            },
            {
            title: "Analytical Devices & Hardware",
            url: "products-devices.html",
            category: "Products",
            keywords: "devices hardware proline2550 proline17ec proline17ecs masterline tornado analyzer sensor probes inline at-line",
            snippet: "Compare USTECH devices: ProLine17EC and 17ECS inline NIR, ProLine2550 FT-NIR, MasterLine17EC at-line NIR, StarchQC starch damage analyzer, Tornado+ mill."
            },
            {
            title: "Spectroscopy Software Suite",
            url: "products-software.html",
            category: "Products",
            keywords: "software prochem viewer calix chemometrics solo eigen vector model converter",
            snippet: "Build NIR calibrations with caliX AutoML chemometrics, then run them on the line with ProChem: live results, reports and PLC links."
            },
            {
            title: "USTECH Portal",
            url: "products-portal.html",
            category: "Products",
            keywords: "portal cloud platform measurements spectra methods licenses users api reports",
            snippet: "Manage NIR analyzer measurements, calibration methods, licenses and users in your browser with the USTECH Portal."
            },
            {
            title: "NIR Calibration Models",
            url: "products-calibration-models.html",
            category: "Products",
            keywords: "calibration models nir grain feed meal silage milk yeast molasses corn wheat barley soybean protein moisture fat",
            snippet: "NIR calibration models for grains, feed materials, oilseed meals, compound feed, silage, milk, yeast and molasses, with the parameters each one covers."
            },
            {
            title: "caliX Spectral Intelligence System",
            url: "product-calix.html",
            category: "Products",
            keywords: "calix automl machine learning calibration classification prediction data engine",
            snippet: "Build, validate and deploy NIR calibration models in minutes. caliX combines PLS, PCA and AutoML in an eight-module workspace for NIR, FTIR and Raman data."
            },
            /* StarchQC: HOLD_LOCAL -- kullanici karari, yayinlanana kadar arama dizininde yok (18.08.2026) */
            {
            title: "USTECH MasterLine17EC",
            url: "product-masterline.html",
            category: "Products",
            keywords: "USTECH MasterLine17EC grain animal feed moisture protein fat ash fiber at-line cup",
            snippet: "MasterLine17EC benchtop NIR analyzer: fast, non-destructive at-line QC of grain, feed ingredients and forage, with a rotating sample cup and motorized lid."
            },
            /* ProLine17ES: emekli (07.09.2026), canlidan kaldirildi -> yerine 17EC ve 17ECS */
            {
            title: "USTECH StarchQC",
            url: "product-starchqc.html",
            category: "Products",
            keywords: "StarchQC damaged starch analyzer flour mill amperometric wet milling extraction at-line nisasta",
            snippet: "StarchQC measures damaged starch in flour by amperometric iodine absorption in 8 minutes, reporting AI %, NDS, UCDc, AACC and Farrand units on a printer."
            },
            /* TrueLine 17EC: 10.11.2026 yayina alindi (brosure gore) */
            {
            title: "USTECH TrueLine 17EC Handheld NIR Analyzer",
            url: "product-trueline-17ec.html",
            category: "Products",
            keywords: "TrueLine 17EC TrueLine17EC handheld portable field on-site NIR analyzer mobile app ProChem Mobile Bluetooth cloud portal feed polymer plastic recycling textile chemical",
            snippet: "The USTECH TrueLine 17EC brings fast, reliable handheld NIR analysis to the field: 908–1676 nm, 1.4 kg, Bluetooth and the ProChem Mobile app with a cloud-based portal."
            },
            {
            title: "ProLine17EC NIR Analyzer",
            url: "product-proline-17ec.html",
            category: "Products",
            keywords: "ProLine17EC ProLine 17EC 17EC ProLine17ES 17ES legacy replacement inline NIR analyzer sensor InGaAs sapphire window IP65 stainless steel pipe chute conveyor moisture protein fat ash starch fiber PLC SCADA",
            snippet: "ProLine17EC inline NIR analyzer: 908-1676 nm InGaAs array, sapphire window and IP65 316 stainless housing, with real-time results every 2 to 20 seconds."
            },
            {
            title: "ProLine17ECS Inline NIR Analyzer",
            url: "product-proline-17ecs.html",
            category: "Products",
            keywords: "ProLine17ECS ProLine 17ECS 17ECS split dual-chassis inline NIR analyzer high sensitivity probe head controller junction box InGaAs sapphire IP65 stainless steel",
            snippet: "ProLine17ECS inline NIR analyzer with split probe and controller: 23,000:1 SNR, 2,000 spectra per sample, sapphire window and IP65 316 stainless head."
            },
            {
            title: "ProLine2550 Inline Process Analyzer",
            url: "product-proline-2550.html",
            category: "Products",
            keywords: "ProLine2550 inline process analyzer pipeline reactor liquid slurry powder FT-NIR",
            snippet: "ProLine2550 inline FT-NIR process analyzer, Essential or Advanced, for pipes, chutes and conveyors: 1,350–2,550 nm, IP65 and Ethernet TCP/IP."
            },
            /* SamplePrep: HOLD_LOCAL -- kullanici karari, yayinlanana kadar arama dizininde yok (18.08.2026) */
            {
            title: "USTECH Tornado+ Laboratory Mill",
            url: "product-tornado.html",
            category: "Products",
            keywords: "tornado mill grinder grinding water-cooled sample preparation grain feed seed laboratory",
            snippet: "Tornado+ water-cooled laboratory mill with a 9,000 rpm rotor and ring sieves for fast, uniform grinding of grain, seed and feed samples before analysis."
            },
            {
            title: "ProChem Process Control Software",
            url: "product-prochem.html",
            category: "Products",
            keywords: "prochem prochem viewer plc control closed loop ethernet integration database csv",
            snippet: "ProChem shows USTECH analyzer results in real time, exports reports and passes results to your plant PLC over an Ethernet-based interface."
            },
            {
            title: "Knowledge Base Overview",
            url: "knowledge.html",
            category: "Knowledge",
            keywords: "knowledge base overview technology theory blogs articles whitepapers guides",
            snippet: "Learn NIR spectroscopy from the ground up: how the technology works, the science of calibration, and referenced articles on process control and ROI."
            },
            {
            title: "NIR Technology & Theory",
            url: "knowledge-technology.html",
            category: "Knowledge",
            keywords: "technology nir ft-nir theory diode-array interferometer reflectance transmission chemometrics calibration",
            snippet: "How NIR spectroscopy works, from light to prediction: the measurement path, calibration science and how caliX and ProChem work with USTECH analyzers."
            },
            {
            title: "Blogs & Application Notes",
            url: "knowledge-blogs.html",
            category: "Knowledge",
            keywords: "blog articles guides application notes papers news",
            snippet: "Articles and technical papers on NIR calibration, PLS modeling, inline process control and ROI: practical reading for QC and process engineers."
            },
            {
            title: "Calibration Transfer Between NIR Spectrometers: Methods and Feasibility",
            url: "blog-calibration-transfer.html",
            category: "Knowledge",
            keywords: "calibration transfer feasibility nir spectrometers bias standardization PDS",
            snippet: "How calibration transfer between NIR spectrometers works: standardisation and model-adjustment methods, and how feasibility is assessed."
            },
            {
            title: "Reducing Ingredient Waste in Cattle Feed Production",
            url: "blog-cattle-feed-waste.html",
            category: "Knowledge",
            keywords: "reducing ingredient waste cattle feed production inline NIR calibration soy protein",
            snippet: "Article on how inline NIR sensors can support animal feed mixing and protein control."
            },
            {
            title: "Introduction to PLS Regression in caliX Suite",
            url: "blog-pls-regression-calix.html",
            category: "Knowledge",
            keywords: "introduction PLS regression calix suite chemometrics modeling preprocessing AutoML",
            snippet: "Step-by-step tutorial explaining spectral preprocessing, Latent Variable selection, and PLS model validation."
            },
            {
            title: "Real-Time Hydroxyl Value Monitoring in Polyol Production",
            url: "blog-hydroxyl-value-polyol.html",
            category: "Knowledge",
            keywords: "hydroxyl value polyol chemical polymerization esterification inline NIR titration",
            snippet: "Technical white paper detailing real-time tracking of OHV in chemical polymerization processes."
            },
            {
            title: "Standardizing Moisture in Milk Powder Spray Drying",
            url: "blog-moisture-milk-powder.html",
            category: "Knowledge",
            keywords: "moisture milk powder dairy spray dryer exit inline NIR moisture control",
            snippet: "Article on inline NIR monitoring of milk powder at the spray dryer exit."
            },
            {
            title: "Understanding Savitzky-Golay Filtering in Preprocessing",
            url: "blog-savitzky-golay-filtering.html",
            category: "Knowledge",
            keywords: "savitzky golay filtering preprocessing spectral derivatives math smoothing calix",
            snippet: "Educational guide on Savitzky-Golay filtering calculations and derivative selection for NIR spectrum prep."
            },
            {
            title: "Blend Uniformity Verification in Active Pharmaceutical Blending",
            url: "blog-blend-uniformity-pharma.html",
            category: "Knowledge",
            keywords: "blend uniformity pharmaceutical blending powder RSD active ingredients pharma bin",
            snippet: "Article on real-time relative standard deviation monitoring in pharmaceutical bin blenders."
            },
            {
            title: "MEMS Comb-Drive Mechanical Durability in Industrial Environments",
            url: "blog-mems-durability-industrial.html",
            category: "Knowledge",
            keywords: "mems comb-drive durability industrial environments shock resistance g-force lifetime vibration",
            snippet: "What the reliability literature says about MEMS comb drives under shock, vibration, temperature cycling and fatigue."
            },
            {
            title: "Developing Robust Chemometric Classification Models via PCA",
            url: "blog-pca-classification-models.html",
            category: "Knowledge",
            keywords: "developing PCA classification chemometrics qualitative validation principal component analysis raw materials",
            snippet: "Guide detailing the selection of Principal Components for raw material identification and sample qualifiers."
            },
            {
            title: "Optimizing Starch Extraction Efficiency in Wet Corn Milling",
            url: "blog-starch-extraction-milling.html",
            category: "Knowledge",
            keywords: "starch extraction milling wet corn extraction feed centrifuge processing yield",
            snippet: "Article on starch yield and material control in wet-milling streams."
            },
            {
            title: "Optical Fiber Interface Designs for Corrosive Chemical Reactors",
            url: "blog-fiber-interface-reactors.html",
            category: "Knowledge",
            keywords: "optical fiber interface corrosive chemical reactors sapphire hastelloy probes pressure high temperature",
            snippet: "Engineering white paper on optical probe construction using sapphire windows and Hastelloy materials for aggressive environments."
            },
            {
            title: "Standardizing OPC UA Integrations for Closed-Loop Dosing Valves",
            url: "blog-opc-ua-dosing-valves.html",
            category: "Knowledge",
            keywords: "standardizing OPC UA integration closed-loop dosing valves PLC automation scada feedback loop",
            snippet: "Industrial automation guide outlining OPC UA tag mappings to feed spectrometer outputs into closed-loop control systems."
            },
            {
            title: "NIR for Protein, Fat and Moisture in Whey Protein and Infant Formula",
            url: "blog-whey-protein-infant-powders.html",
            category: "Knowledge",
            keywords: "nir for protein fat and moisture in whey protein and infant formula how whey protein concentrates and infant formula powders are specified which iso idf methods define protein fat and moisture and what nir studies show",
            snippet: "How whey protein concentrates and infant formula powders are specified, which ISO/IDF methods define protein, fat and moisture, and what NIR studies show."
            },
            {
            title: "Moisture and Protein Analysis in Milk Powder by NIR Spectroscopy",
            url: "blog-milk-powder-analysis.html",
            category: "Knowledge",
            keywords: "rapid moisture protein analysis milk powder spray dryer discharge dairy composition",
            snippet: "Real-time monitoring of spray dryer discharge parameters using NIR spectroscopy."
            },
            {
            title: "Real-Time Fat Analysis in Ground Beef Processing",
            url: "blog-ground-beef-fat.html",
            category: "Knowledge",
            keywords: "real-time fat analysis ground beef processing inline meat fat moisture measurement",
            snippet: "Inline measurement of fat and moisture concentration in ground beef lines using at-line and inline NIR systems."
            },
            {
            title: "NIR for Wheat Protein and Moisture at Grain Intake",
            url: "blog-grain-intake-wheat-protein.html",
            category: "Knowledge",
            keywords: "nir for wheat protein and moisture at grain intake how nir measures protein and moisture in whole wheat at grain intake reference methods standards published accuracy limits and a practical workflow",
            snippet: "How NIR measures protein and moisture in whole wheat at grain intake: reference methods, standards, published accuracy, limits and a practical workflow."
            },
            {
            title: "NIR for Oil and Moisture Content in Oilseeds at Receiving",
            url: "blog-oilseed-oil-content.html",
            category: "Knowledge",
            keywords: "nir for oil and moisture content in oilseeds at receiving how nir measures oil and moisture in sunflower rapeseed and soybean iso reference methods intact versus ground seed studies hull effects and workflow",
            snippet: "How NIR measures oil and moisture in sunflower, rapeseed and soybean: ISO reference methods, intact versus ground seed studies, hull effects and workflow."
            },
            {
            title: "Crude Fiber and Ash Content Determination in Feed Rations by NIR Spectroscopy",
            url: "blog-feed-fiber-ash.html",
            category: "Knowledge",
            keywords: "crude fiber ash content determination feed rations animal feed plants mill composition",
            snippet: "Controlling crude fiber, ash, and moisture parameters in animal feed plants using inline and at-line near-infrared spectroscopy."
            },
            {
            title: "Starch Damage and Gluten Quality in Durum Wheat Semolina",
            url: "blog-semolina-starch-gluten.html",
            category: "Knowledge",
            keywords: "starch damage gluten verification wheat semolina milling quality wet gluten index",
            snippet: "Inline quality monitoring of semolina parameters including wet gluten, index, and starch damage in milling facilities."
            },
            {
            title: "Hydroxyl Value Monitoring in Polymerization Processes",
            url: "blog-polymerization-hydroxyl.html",
            category: "Knowledge",
            keywords: "hydroxyl value monitoring polymerization processes chemical reactors OHV reaction endpoints fiber optic",
            snippet: "Real-time tracking of hydroxyl value (OHV) and reaction endpoints in chemical reactors using fiber-optic-coupled NIR."
            },
            {
            title: "Free Fatty Acidity (FFA) Monitoring in Olive Oil Processing",
            url: "blog-olive-oil-acidity.html",
            category: "Knowledge",
            keywords: "free fatty acidity FFA monitoring olive oil processing decanter discharge moisture peroxide",
            snippet: "Simultaneous determination of free fatty acidity, moisture, and peroxide value at the decanter discharge during oil extraction."
            },
            {
            title: "Optimizing Oil and Protein Extraction in Soybean Crush Plants",
            url: "blog-soybean-crush-yield.html",
            category: "Knowledge",
            keywords: "soybean crush plants oil extraction protein yield de-solventizer toasters continuous meal",
            snippet: "Maximize extraction yield and prevent protein giveaway during commercial oilseed crush operations."
            },
            {
            title: "Moisture and Fat Standardization in Pet Food Extrusion",
            url: "blog-petfood-extrusion-moisture.html",
            category: "Knowledge",
            keywords: "pet food extrusion moisture fat standardization kibble mold vacuum coating conditioning",
            snippet: "Achieving batch-to-batch consistency and shelf-life protection in commercial kibble production."
            },
            {
            title: "Real-Time Moisture Control in Corn Gluten Feed Dryers",
            url: "blog-corn-gluten-dryer.html",
            category: "Knowledge",
            keywords: "corn gluten feed dryers moisture control drying steam pressure protein stability cgm cgf",
            snippet: "Continuous moisture standardization to reduce thermal drying energy costs and stabilize protein content."
            },
            {
            title: "Continuous Ash and Protein Monitoring in Wheat Flour Milling",
            url: "blog-flour-ash-milling.html",
            category: "Knowledge",
            keywords: "wheat flour milling ash protein monitoring stream splits extraction rates patent clear flour",
            snippet: "Ensure absolute flour quality grading and optimize flour extraction margins in dry milling lines."
            },
            {
            title: "Evaluating Cheese Yield Prediction Models Using caliX",
            url: "blog-cheese-yield-prediction.html",
            category: "Knowledge",
            keywords: "cheese yield prediction calix models moisture-in-curd vat coagulation PLS regression",
            snippet: "Maximize cheese manufacturing yield by predicting vat outcomes using chemometric modelling."
            },
            {
            title: "Optimizing Fat and Protein Standardization in Liquid Milk",
            url: "blog-liquid-milk-standardization.html",
            category: "Knowledge",
            keywords: "fat protein standardization liquid milk dosing valve blocks cream injection fat target",
            snippet: "Direct closed-loop dosing valves to hit fat targets with high repeatabilities."
            },
            {
            title: "Total Solids Control in Whey Permeate Evaporators",
            url: "blog-whey-permeate-evaporator.html",
            category: "Knowledge",
            keywords: "whey permeate evaporators total solids control concentration density spray dryer draw-off",
            snippet: "Stabilizing evaporator output density to prevent crystallization and optimize dryer feed rate."
            },
            {
            title: "Inline Fat and Moisture Standardization in Continuous Butter Making",
            url: "blog-butter-fat-moisture.html",
            category: "Knowledge",
            keywords: "inline fat moisture standardization continuous butter making churn reflectance probe water dosing",
            snippet: "Maximize weight yield and maintain strict legal water limits (16.0% max) in continuous butter churns."
            },
            {
            title: "Monitoring Lactic Acid and pH in Yogurt Fermentation",
            url: "blog-yogurt-fermentation-lactic.html",
            category: "Knowledge",
            keywords: "monitoring lactic acid pH yogurt fermentation live culture acidity probe cooling vat",
            snippet: "Improve yogurt batch consistency and prevent post-acidification using continuous acidity scans."
            },
            {
            title: "Moisture and Salt Monitoring in Cheddar Cheese Milling",
            url: "blog-cheese-moisture-milling.html",
            category: "Knowledge",
            keywords: "moisture salt monitoring cheddar cheese milling curd salting pressing salt-to-moisture",
            snippet: "Grade cheese curd splits dynamically and optimize salt-to-moisture ratios in real-time."
            },
            {
            title: "Incoming Milk Fat and Total Solids Grading at Receiving Docks",
            url: "blog-dairy-receiving-total-solids.html",
            category: "Knowledge",
            keywords: "incoming milk fat total solids grading receiving docks tanker delivery transmission cell",
            snippet: "Grade raw milk tanker deliveries instantly and standardise intake value parameters."
            },
            {
            title: "Moisture Monitoring in Fluid Bed Granulation",
            url: "blog-pharma-granulation-moisture.html",
            category: "Knowledge",
            keywords: "moisture monitoring fluid bed granulation powder active granulate drying endpoint LOD",
            snippet: "Achieve consistent active pharmaceutical powder granulation drying cycles using inline moisture probes."
            },
            {
            title: "Inline Solvent Purity Monitoring in Chemical Distillation Columns",
            url: "blog-solvent-distillation-purity.html",
            category: "Knowledge",
            keywords: "inline solvent purity monitoring chemical distillation columns reflux ratio binary fractions recovery",
            snippet: "Control reflux ratios and optimize distillation energy input via real-time binary fraction analysis."
            },
            {
            title: "Density and Crystallinity Grading of Polyethylene Packaging",
            url: "blog-packaging-polymer-density.html",
            category: "Knowledge",
            keywords: "density crystallinity grading polyethylene packaging polymer film thickness barrier HDPE LDPE",
            snippet: "Ensure incoming polymer film barrier properties and density grading using rapid reflectance scans."
            },
            {
            title: "NIR Polymer Identification in Plastic Recycling and Sorting",
            url: "blog-plastic-recycling-polymer-id.html",
            category: "Knowledge",
            keywords: "nir polymer identification in plastic recycling and sorting how near infrared spectroscopy identifies pe pp pet ps and pvc for plastic recycling why black plastics defeat it and how classifiers are built",
            snippet: "How near-infrared spectroscopy identifies PE, PP, PET, PS and PVC for plastic recycling, why black plastics defeat it, and how classifiers are built."
            },
            {
            title: "NIR for Tablet Content Uniformity: Guidance, Methods and Limits",
            url: "blog-tablet-content-uniformity-nir.html",
            category: "Knowledge",
            keywords: "nir for tablet content uniformity guidance methods and limits how tablet content uniformity is tested under the harmonised pharmacopoeial chapter and how nir transmission and reflectance methods fit and their limits",
            snippet: "How tablet content uniformity is tested under the harmonised pharmacopoeial chapter and how NIR transmission and reflectance methods fit, and their limits."
            },
            {
            title: "Incoming Raw Material Identification in Pharmaceutical Warehouses",
            url: "blog-pharma-raw-material-id.html",
            category: "Knowledge",
            keywords: "incoming raw material identification pharmaceutical warehouses GMP active ingredients excipients PCA calix",
            snippet: "Verify 100% of incoming raw material bags at dock doors to eliminate chemical contamination risks."
            },
            {
            title: "Acid Value and Viscosity Tracking in Alkyd Resin Cooking",
            url: "blog-chemical-alkyd-resin.html",
            category: "Knowledge",
            keywords: "acid value viscosity tracking alkyd resin cooking esterification polymerization gelling endpoint",
            snippet: "Predict reaction endpoints and acid values continuously in high-temperature chemical reactors."
            },
            {
            title: "Multiplicative Scatter Correction and Standard Normal Variate Preprocessing",
            url: "blog-msc-snv-preprocessing.html",
            category: "Knowledge",
            keywords: "multiplicative scatter correction standard normal variate preprocessing SNV MSC light path reflectance",
            snippet: "Learn how SNV and MSC algorithms eliminate physical sample packing and particle size variations."
            },
            {
            title: "Standardizing Reference Background Measurement Intervals in Process Spectroscopy",
            url: "blog-spectrometer-reference-bg.html",
            category: "Knowledge",
            keywords: "standardizing reference background measurement intervals process spectroscopy calibration drift gold-flag mirror",
            snippet: "Ensure long-term calibration model stability by managing ambient temperature and diode source drift."
            },
            {
            title: "Rapid Adulteration Detection in Raw Milk Receiving",
            url: "blog-milk-adulteration-receiving.html",
            category: "Knowledge",
            keywords: "adulteration detection raw milk receiving water urea melamine screening tankers",
            snippet: "Screening incoming raw milk tanker deliveries for added water, urea, and melamine using automated transmission cell analyzers."
            },
            {
            title: "Bioreactor Feeding Optimization in Mammalian Cell Culture",
            url: "blog-bioreactor-cell-culture.html",
            category: "Knowledge",
            keywords: "bioreactor feeding optimization mammalian cell culture glucose lactate cell density sapphire probes",
            snippet: "Real-time inline monitoring of glucose, lactate, and viable cell density inside bioreactors using sapphire immersion probes."
            },
            {
            title: "Wavelength Selection & Feature Engineering for NIR Spectral Models",
            url: "blog-wavelength-selection-ipls.html",
            category: "Knowledge",
            keywords: "wavelength selection feature engineering NIR spectral models genetic algorithms iPLS calix",
            snippet: "How to use Genetic Algorithms and iPLS in the caliX suite to select optimal wavelength bands and improve model portability."
            },
            {
            title: "Chemometric Outlier Detection: Mahalanobis Distance vs. Hotelling's T²",
            url: "blog-outlier-detection-mahalanobis.html",
            category: "Knowledge",
            keywords: "outlier detection mahalanobis distance hotelling's t2 chemometrics regression classification calibration",
            snippet: "A detailed guide explaining how to calculate and set outlier threshold limits for regression and classification calibrations."
            }
        ];
        // 10.11.2026: USTECH Asistani (assistant.js) Ingilizce sayfalarda ayni dizinde arar.
        window.__ustechSearchDb = searchDb;


        // 1. Inject Search Toggle Button + Search Overlay Panel
        const navContainer = document.querySelector('.nav-container');
        const navLinksUl = document.querySelector('.nav-links');
        if (navContainer && navLinksUl) {
            // Create the small search toggle button (magnifying glass)
            const searchToggle = document.createElement('button');
            searchToggle.className = 'search-toggle-btn';
            searchToggle.id = 'search-toggle-btn';
            searchToggle.setAttribute('aria-label', ui('open_search'));
            searchToggle.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            `;
            // Insert after the nav-links (right side, next to lang selector)
            navLinksUl.parentNode.insertBefore(searchToggle, navLinksUl.nextSibling);

            // Create the search overlay backdrop
            const backdrop = document.createElement('div');
            backdrop.className = 'search-overlay-backdrop';
            backdrop.id = 'search-overlay-backdrop';
            document.body.appendChild(backdrop);

            // Create the search overlay panel
            const searchContainer = document.createElement('div');
            searchContainer.className = 'header-search-container';
            searchContainer.id = 'header-search-overlay';
            searchContainer.innerHTML = `
                <div class="search-inner-wrapper">
                    <div class="search-input-wrapper">
                        <input type="text" id="header-search-input" placeholder="${ui('search_ph')}" autocomplete="off">
                        <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <button id="search-clear-btn" class="search-clear-btn" type="button">&times;</button>
                        <button id="search-close-btn" class="search-close-btn" type="button" aria-label="${ui('close_search')}">&times;</button>
                    </div>
                    <div id="search-results-dropdown" class="search-results-dropdown"></div>
                </div>
            `;
            document.body.appendChild(searchContainer);

            // Toggle search open/close
            function openSearch() {
                searchContainer.classList.add('open');
                backdrop.classList.add('active');
                document.body.style.overflow = 'hidden';
                setTimeout(() => {
                    const input = document.getElementById('header-search-input');
                    if (input) input.focus();
                }, 350);
            }
            function closeSearch() {
                searchContainer.classList.remove('open');
                backdrop.classList.remove('active');
                document.body.style.overflow = '';
                const input = document.getElementById('header-search-input');
                if (input) { input.value = ''; }
                const dropdown = document.getElementById('search-results-dropdown');
                if (dropdown) { dropdown.classList.remove('open'); dropdown.innerHTML = ''; }
                const clearBtn = document.getElementById('search-clear-btn');
                if (clearBtn) clearBtn.style.display = 'none';
            }

            searchToggle.addEventListener('click', openSearch);
            backdrop.addEventListener('click', closeSearch);
            const closeBtn = document.getElementById('search-close-btn');
            if (closeBtn) closeBtn.addEventListener('click', closeSearch);

            // Close with Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && searchContainer.classList.contains('open')) {
                    closeSearch();
                }
            });

            // Ctrl+K / Cmd+K shortcut to open search
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                    e.preventDefault();
                    if (searchContainer.classList.contains('open')) {
                        closeSearch();
                    } else {
                        openSearch();
                    }
                }
            });
        }

        // 2. Inject Mobile Search at the top of the mobile menu
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            const mobileSearchItem = document.createElement('li');
            mobileSearchItem.className = 'mobile-search-item';
            mobileSearchItem.innerHTML = `
                <div class="search-input-wrapper">
                    <input type="text" id="mobile-search-input" placeholder="${ui('search_ph_short')}" autocomplete="off">
                    <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <button id="mobile-search-clear-btn" class="search-clear-btn" type="button">&times;</button>
                </div>
                <div id="mobile-search-dropdown" class="search-results-dropdown"></div>
            `;
            // Insert at the beginning of the list
            navLinks.insertBefore(mobileSearchItem, navLinks.firstChild);
        }

        // Setup Event Listeners for both search inputs
        bindSearchInput('header-search-input', 'search-results-dropdown', 'search-clear-btn');
        bindSearchInput('mobile-search-input', 'mobile-search-dropdown', 'mobile-search-clear-btn');

        function locTitle(item) {
            const loc = searchLoc(item);
            return (loc && loc.t) || item.title;
        }

        function renderPopularSuggestions(dropdown) {
            dropdown.innerHTML = '';
            
            const groupTitle = document.createElement('div');
            groupTitle.className = 'search-result-group-title';
            groupTitle.innerHTML = `⚡ ${ui('popular')}`;
            dropdown.appendChild(groupTitle);

            const suggestions = [
                { title: "cali<span class=\"calix-x\">X</span> AutoML Suite", url: "product-calix.html" },
            {
            title: "What Is NIR Spectroscopy?",
            url: "blog-what-is-nir-spectroscopy.html",
            category: "Knowledge",
            keywords: "what is nir spectroscopy an introduction to near infrared spectroscopy what nir light is where it was discovered what overtone and combination bands reveal why it depends on calibration and where the technique reaches its limits",
            snippet: "An introduction to near-infrared spectroscopy: what NIR light is, where it was discovered, what overtone and combination bands reveal, why it depends on calibration and where the technique reaches its limits."
            },
            {
            title: "Choosing the Near-Infrared Spectral Region",
            url: "blog-spectral-range-advantage.html",
            category: "Knowledge",
            keywords: "choosing the near infrared spectral region what the short wave overtone and combination regions of the near infrared each carry which detectors reach them and why the right region depends on the sample rather than on the widest range",
            snippet: "What the short-wave, overtone and combination regions of the near-infrared each carry, which detectors reach them, and why the right region depends on the sample rather than on the widest range."
            },
            {
            title: "ProChem: Closing the Loop Between Measurement and Control",
            url: "blog-prochem-measurement-control.html",
            category: "Knowledge",
            keywords: "prochem closing the loop between measurement and control what has to happen between a spectrum leaving an analyzer and a set point changing in the plc result validation control structure alarm handling and the record that makes the decision traceable",
            snippet: "What has to happen between a spectrum leaving an analyzer and a set point changing in the PLC: result validation, control structure, alarm handling and the record that makes the decision traceable."
            },
            {
            title: "How to Read an NIR Validation Report: SEP, Bias, RMSEP and RPD",
            url: "blog-nir-method-validation-sep-rpd.html",
            category: "Knowledge",
            keywords: "how to read an nir validation report sep bias rmsep and rpd what sec secv sep bias slope rmsep r and rpd in an nir calibration validation report mean how iso 12099 tests them and where rpd falls short",
            snippet: "What SEC, SECV, SEP, bias, slope, RMSEP, R² and RPD in an NIR calibration validation report mean, how ISO 12099 tests them and where RPD falls short."
            },
            {
            title: "How NIR Calibration Works: PLS Explained",
            url: "blog-pls-calibration-explained.html",
            category: "Knowledge",
            keywords: "how nir calibration works pls explained a plain language guide to how a pls calibration turns nir spectra into composition values latent variables the number of factors validation statistics and the limits set by the reference method",
            snippet: "A plain-language guide to how a PLS calibration turns NIR spectra into composition values: latent variables, the number of factors, validation statistics and the limits set by the reference method."
            },
            {
            title: "The Power of In-Line Analysis: A Paradigm Shift in Quality Control",
            url: "blog-inline-ftnir-paradigm.html",
            category: "Knowledge",
            keywords: "the power of in line analysis a paradigm shift in quality control what the shift from laboratory based reactive quality control to in line measurement and control actually involves the pat framework ich vocabulary real time release testing and multivariate control loops",
            snippet: "What the shift from laboratory-based, reactive quality control to in-line measurement and control actually involves: the PAT framework, ICH vocabulary, real-time release testing and multivariate control loops."
            },
            {
            title: "How to Build the Business Case for Inline NIR",
            url: "blog-business-case-inline-nir.html",
            category: "Knowledge",
            keywords: "how to build the business case for inline nir a method for building the business case for inline nir from your own plant data which value levers to quantify how variance reduction becomes a target shift and which costs and risks belong on the other side",
            snippet: "A method for building the business case for inline NIR from your own plant data: which value levers to quantify, how variance reduction becomes a target shift, and which costs and risks belong on the other side."
            },
            {
            title: "What Is FT-NIR Spectroscopy? A Plain-Language Guide for Food and Feed Manufacturers",
            url: "blog-what-is-ftnir.html",
            category: "Knowledge",
            keywords: "what is ft nir spectroscopy a plain language guide for food and feed manufacturers a plain language introduction to fourier transform nir how an interferometer turns light into a spectrum what the bands say about water protein fat and carbohydrate and why calibration is needed",
            snippet: "A plain-language introduction to Fourier-transform NIR: how an interferometer turns light into a spectrum, what the bands say about water, protein, fat and carbohydrate, and why calibration is needed."
            },
            {
            title: "NIR vs. FT-NIR: What’s the Difference — and Why It Matters for Inline Process Control",
            url: "blog-nir-vs-ftnir.html",
            category: "Knowledge",
            keywords: "nir vs ft nir what s the difference and why it matters for inline process control how scanning grating diode array and fourier transform nir analyzers produce a spectrum what the throughput multiplex and wavelength axis advantages really buy and which trade offs decide an inline application",
            snippet: "How scanning-grating, diode-array and Fourier-transform NIR analyzers produce a spectrum, what the throughput, multiplex and wavelength-axis advantages really buy, and which trade-offs decide an inline application."
            },
            {
            title: "Inline vs. At-Line vs. Off-Line Analysis: Which Approach Is Right for Your Production Line?",
            url: "blog-inline-atline-offline.html",
            category: "Knowledge",
            keywords: "inline vs at line vs off line analysis which approach is right for your production line how the fda pat guidance defines at line on line and in line measurement what each location trades away in delay sampling error and validation effort and how to choose the arrangement a production line actually needs",
            snippet: "How the FDA PAT guidance defines at-line, on-line and in-line measurement, what each location trades away in delay, sampling error and validation effort, and how to choose the arrangement a production line actually needs."
            },
            {
            title: "The Hidden Costs of Lab-Based Quality Control in Food and Feed Manufacturing",
            url: "blog-hidden-costs-lab-qc.html",
            category: "Knowledge",
            keywords: "the hidden costs of lab based quality control in food and feed manufacturing result latency sampling error over formulation and reference method chemistry each carry a cost that never appears on the laboratory budget what the literature says and where process nir fits",
            snippet: "Result latency, sampling error, over-formulation and reference-method chemistry each carry a cost that never appears on the laboratory budget; what the literature says, and where process NIR fits."
            },
            {
            title: "How NIR Analyzers Integrate with PLC and SCADA Systems: A Practical Overview",
            url: "blog-plc-scada-integration.html",
            category: "Knowledge",
            keywords: "how nir analyzers integrate with plc and scada systems a practical overview the integration options for inline nir results field protocols from the current loop to opc ua the value status timestamp record where latency comes from and how alarms historians and cybersecurity are handled",
            snippet: "The integration options for inline NIR results: field protocols from the current loop to OPC UA, the value-status-timestamp record, where latency comes from, and how alarms, historians and cybersecurity are handled."
            },
            {
            title: "5 Questions to Ask Before Buying an Inline NIR Analyzer",
            url: "blog-5-questions-buying-ftnir.html",
            category: "Knowledge",
            keywords: "5 questions to ask before buying an inline nir analyzer a vendor neutral checklist for buying an inline nir analyzer measurability and accuracy the sample interface calibration ownership data integration and lifecycle validation",
            snippet: "A vendor-neutral checklist for buying an inline NIR analyzer: measurability and accuracy, the sample interface, calibration ownership, data integration and lifecycle validation."
            },
                { title: "ProLine17EC NIR Analyzer", url: "product-proline-17ec.html" },
                { title: "Food & Feed Solutions", url: "industry-food-feed.html" },
                /* "B2B ROI Calculator" -> contact.html#roi KALDIRILDI (07.09.2026):
                   #roi capasi sitede hic yok ve roi-section app.js madde 4 ile gizli. */
                { title: "USTECH StarchQC", url: "product-starchqc.html" },
                { title: "USTECH MasterLine17EC", url: "product-masterline.html" }
            ];

            const container = document.createElement('div');
            container.style.padding = '0.25rem 0';
            container.style.display = 'flex';
            container.style.flexDirection = 'column';

            suggestions.forEach(item => {
                const link = document.createElement('a');
                link.href = resolveSiteUrl(item.url);
                link.className = 'search-result-item';
                link.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                        <span class="search-result-title">🔍 ${locTitle(item)}</span>
                        <span style="font-size:0.65rem; color:var(--text-muted); background:var(--bg-tertiary); padding: 2px 6px; border-radius: 10px;">${ui('popular_badge')}</span>
                    </div>
                `;
                container.appendChild(link);
            });

            dropdown.appendChild(container);
            dropdown.classList.add('open');
        }

        function bindSearchInput(inputId, dropdownId, clearBtnId) {
            const input = document.getElementById(inputId);
            const dropdown = document.getElementById(dropdownId);
            const clearBtn = document.getElementById(clearBtnId);

            if (!input || !dropdown) return;

            let dropdownSelectedIndex = -1;

            const curatedSuggestions = {
                "feed": [
                    { title: "USTECH MasterLine17EC (Product)", url: "product-masterline.html" },
                    { title: "Food & Feed Industry Solutions", url: "industry-food-feed.html" },
                    { title: "Blog: Cattle Feed Waste Optimization", url: "blog-cattle-feed-waste.html" },
                    { title: "Blog: NIR Feed Fiber & Ash Analysis", url: "blog-feed-fiber-ash.html" },
                    { title: "USTECH Tornado+ (Product)", url: "product-tornado.html" }
                ],
                "calix": [
                    { title: "cali<span class=\"calix-x\">X</span> AutoML Suite (Product)", url: "product-calix.html" },
                    { title: "Products Overview", url: "products.html" },
                    { title: "Blog: PLS Regression in cali<span class=\"calix-x\">X</span>", url: "blog-pls-regression-calix.html" },
                    { title: "Blog: Outlier Detection Methods", url: "blog-outlier-detection-mahalanobis.html" }
                ],
                "pharma": [
                    { title: "Chemical & Pharma Industry Solutions", url: "industry-chemical-pharma.html" },
                    { title: "Blog: Blend Uniformity in Pharma", url: "blog-blend-uniformity-pharma.html" },
                    { title: "Blog: Pharma Granulation Moisture", url: "blog-pharma-granulation-moisture.html" },
                    { title: "Blog: Raw Material ID via NIR", url: "blog-pharma-raw-material-id.html" }
                ]
            };

            // Turkish aliases for feed and pharma
            curatedSuggestions["yem"] = curatedSuggestions["feed"];
            curatedSuggestions["ilaç"] = curatedSuggestions["pharma"];
            curatedSuggestions["ilac"] = curatedSuggestions["pharma"];

            function updateDropdownSelection() {
                const items = dropdown.querySelectorAll('.search-result-item');
                items.forEach((item, index) => {
                    if (index === dropdownSelectedIndex) {
                        item.classList.add('selected');
                        // Ensure active item is visible in dropdown scroll
                        item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                    } else {
                        item.classList.remove('selected');
                    }
                });
            }

            function showSuggestionsForQuery(query, dropdown) {
                dropdown.innerHTML = '';
                
                const groupTitle = document.createElement('div');
                groupTitle.className = 'search-result-group-title';
                groupTitle.textContent = `💡 ${ui('suggested_for')} "${query}"`;  // sorgu HTML olarak basilmasin
                dropdown.appendChild(groupTitle);

                let list = [];
                const cleanQuery = query.toLowerCase().trim();
                
                if (curatedSuggestions[cleanQuery]) {
                    list = curatedSuggestions[cleanQuery];
                } else {
                    // Dynamic fallback: get top 5 search matches
                    list = performSearch(cleanQuery).slice(0, 5).map(item => ({
                        title: item.title,
                        url: item.url
                    }));
                }

                if (list.length === 0) {
                    dropdown.innerHTML = '<div class="search-no-results"></div>';
                    dropdown.firstChild.textContent = `${ui('no_suggestions')} "${query}"`;  // sorgu HTML olarak basilmasin
                    dropdownSelectedIndex = -1;
                    return;
                }

                const container = document.createElement('div');
                container.style.padding = '0.25rem 0';
                container.style.display = 'flex';
                container.style.flexDirection = 'column';

                list.forEach(item => {
                    const link = document.createElement('a');
                    link.href = resolveSiteUrl(item.url);
                    link.className = 'search-result-item';
                    link.innerHTML = `
                        <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                            <span class="search-result-title">🔍 ${locTitle(item)}</span>
                            <span style="font-size:0.65rem; color:var(--accent-gold); background:rgba(213, 178, 121, 0.1); border: 1px solid rgba(213, 178, 121, 0.2); padding: 2px 6px; border-radius: 10px;">${ui('suggested_badge')}</span>
                        </div>
                    `;
                    container.appendChild(link);
                });

                dropdown.appendChild(container);
                dropdown.classList.add('open');
                
                // Immediately select the first suggestion
                dropdownSelectedIndex = 0;
                updateDropdownSelection();
            }

            input.addEventListener('input', () => {
                const query = input.value.trim().toLowerCase();
                
                if (clearBtn) {
                    clearBtn.style.display = query ? 'flex' : 'none';
                }

                if (!query) {
                    renderPopularSuggestions(dropdown);
                    dropdownSelectedIndex = -1;
                    updateDropdownSelection();
                    return;
                }

                const results = performSearch(query);
                renderResults(results, dropdown);
                dropdownSelectedIndex = -1;
                updateDropdownSelection();
            });

            if (clearBtn) {
                clearBtn.addEventListener('click', () => {
                    input.value = '';
                    clearBtn.style.display = 'none';
                    renderPopularSuggestions(dropdown);
                    dropdownSelectedIndex = -1;
                    updateDropdownSelection();
                    input.focus();
                });
            }

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!input.contains(e.target) && !dropdown.contains(e.target) && (!clearBtn || !clearBtn.contains(e.target))) {
                    dropdown.classList.remove('open');
                }
            });

            // Focus handler to show popular suggestions if empty, or search results if filled
            input.addEventListener('focus', () => {
                const query = input.value.trim().toLowerCase();
                if (query) {
                    const results = performSearch(query);
                    renderResults(results, dropdown);
                } else {
                    renderPopularSuggestions(dropdown);
                }
                dropdownSelectedIndex = -1;
                updateDropdownSelection();
            });

            // Mouseover delegation to sync hover with selection index
            dropdown.addEventListener('mouseover', (e) => {
                const item = e.target.closest('.search-result-item');
                if (item) {
                    const items = Array.from(dropdown.querySelectorAll('.search-result-item'));
                    dropdownSelectedIndex = items.indexOf(item);
                    updateDropdownSelection();
                }
            });

            // Close on ESC, select item with ArrowDown/ArrowUp, navigate with Enter
            input.addEventListener('keydown', (e) => {
                const items = dropdown.querySelectorAll('.search-result-item');
                
                if (dropdown.classList.contains('open') && items.length > 0) {
                    if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        dropdownSelectedIndex = (dropdownSelectedIndex + 1) % items.length;
                        updateDropdownSelection();
                    } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        dropdownSelectedIndex = (dropdownSelectedIndex - 1 + items.length) % items.length;
                        updateDropdownSelection();
                    } else if (e.key === 'Enter') {
                        e.preventDefault();
                        if (dropdownSelectedIndex >= 0 && dropdownSelectedIndex < items.length) {
                            items[dropdownSelectedIndex].click();
                        } else {
                            // If they just hit Enter on the query, show the custom suggestions list
                            const query = input.value.trim().toLowerCase();
                            if (query) {
                                showSuggestionsForQuery(query, dropdown);
                            }
                        }
                    }
                }

                if (e.key === 'Escape') {
                    dropdown.classList.remove('open');
                    input.blur();
                }
            });
        }

        function performSearch(query) {
            const searchTerms = fold(query).split(/\s+/).filter(t => t.length > 0);
            if (searchTerms.length === 0) return [];

            return searchDb.map(item => {
                let score = 0;
                // 18.08.2026 (Y3): sayfa dilindeki baslik/aciklama/anahtarlar da aranir;
                // fold() aksan ve Turkce harf farkini kaldirir ("İlaç" ~ "ilac").
                const loc = searchLoc(item);
                const titleLower = fold((loc && loc.t) || item.title);
                const keywordsLower = fold(item.keywords + ' ' + (loc ? (loc.k || '') + ' ' + (loc.t || '') + ' ' + (loc.s || '') : ''));
                const snippetLower = fold((loc && loc.s) || item.snippet);
                const categoryLower = fold(item.category + ' ' + ui('cat_' + item.category));

                searchTerms.forEach(term => {
                    if (titleLower.includes(term)) {
                        score += 10;
                        if (titleLower.startsWith(term)) score += 5;
                    }
                    if (keywordsLower.includes(term)) score += 5;
                    if (snippetLower.includes(term)) score += 2;
                    if (categoryLower.includes(term)) score += 3;
                });

                return { item, score };
            })
            .filter(res => res.score > 0)
            .sort((a, b) => b.score - a.score)
            .map(res => res.item);
        }

        function renderResults(results, dropdown) {
            dropdown.innerHTML = '';

            if (results.length === 0) {
                dropdown.innerHTML = '<div class="search-no-results">' + ui('no_results') + '</div>';
                dropdown.classList.add('open');
                return;
            }

            // Group by category
            const grouped = {};
            results.forEach(item => {
                if (!grouped[item.category]) {
                    grouped[item.category] = [];
                }
                grouped[item.category].push(item);
            });

            const categories = ["Products", "Industries", "Knowledge", "General"];
            
            categories.forEach(cat => {
                if (grouped[cat] && grouped[cat].length > 0) {
                    const groupTitle = document.createElement('div');
                    groupTitle.className = 'search-result-group-title';
                    groupTitle.textContent = ui('cat_' + cat);
                    dropdown.appendChild(groupTitle);

                    grouped[cat].forEach(item => {
                        const link = document.createElement('a');
                        link.href = resolveSiteUrl(item.url);
                        link.className = 'search-result-item';
                        const loc = searchLoc(item);
                        link.innerHTML = `
                            <div class="search-result-title">${(loc && loc.t) || item.title}</div>
                            <div class="search-result-snippet">${(loc && loc.s) || item.snippet}</div>
                        `;
                        dropdown.appendChild(link);
                    });
                }
            });

            dropdown.classList.add('open');
        }
    }

    // 11. Live Support System KALDIRILDI (19.08.2026, denetim D7).
    //     Simule sohbet (sahte temsilci + 'Typing...') zaten devre disiydi; ~500 satir
    //     olu kod ve images/support_avatar_generic.webp bagimliligi temizlendi.
    //     Gecmisi: yerel git ve _yedek_20260818/app.js.faz4_oncesi

    // 12. Language Selector Removed (Pure English Website)

    // 13. Infographic Step Controller
    setupInfographic();

    function setupInfographic() {
        const steps = document.querySelectorAll('.infographic-step-card');
        const details = document.querySelectorAll('.infographic-detail-content');

        if (steps.length > 0 && details.length > 0) {
            steps.forEach(step => {
                step.addEventListener('click', () => {
                    const stepNum = step.getAttribute('data-step');

                    // Set active step card
                    steps.forEach(s => s.classList.remove('active'));
                    step.classList.add('active');

                    // Set active detail panel
                    details.forEach(d => {
                        d.classList.remove('active');
                        if (d.id === `infographic-detail-${stepNum}`) {
                            d.classList.add('active');
                        }
                    });
                });
            });
        }
    }

    // 14. Mailto Link Helper (Copies to clipboard & triggers default client)
    const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
    mailtoLinks.forEach(link => {
        link.addEventListener('click', () => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('mailto:')) {
                const email = href.replace('mailto:', '');
                navigator.clipboard.writeText(email).then(() => {
                    showNotification(`Email copied to clipboard: ${email}`);
                }).catch(err => {
                    console.error('Failed to copy email: ', err);
                });
            }
        });
    });

    // 15. Contact Page Tabs Handler
    const contactTabs = document.querySelectorAll('.contact-tab-btn');
    if (contactTabs.length > 0) {
        const salesFields = document.querySelectorAll('.sales-field');
        const supportFields = document.querySelectorAll('.support-field');
        const generalFields = document.querySelectorAll('.general-field');
        const formTypeInput = document.getElementById('form-type');
        const messageLabel = document.getElementById('message-label');
        const messageTextarea = document.getElementById('form-message');

        // 13.11.2026 HATA DUZELTMESI: "Sektor" (industry) zorunlu ama yalniz Satis sekmesinde gorunuyor.
        // Destek / Genel sekmesinde gizli zorunlu alan yuzunden tarayici gonderimi SESSIZCE durduruyordu.
        // Artik gizli sekmedeki alanlarin "required" ozelligi kapanir, sekmeye donulunce geri gelir.
        function zorunluluguAyarla(hedef) {
            const grup = { sales: '.sales-field', support: '.support-field', general: '.general-field' };
            Object.keys(grup).forEach(k => {
                document.querySelectorAll(grup[k] + ' [required], ' + grup[k] + ' [data-zorunlu]').forEach(el => {
                    el.setAttribute('data-zorunlu', '1');
                    el.required = (k === hedef);
                });
            });
        }
        zorunluluguAyarla((formTypeInput && formTypeInput.value) || 'sales');

        // 28.12.2026: bayilik secilince istege bagli iki alan acilir
        const partnerSelect = document.getElementById('form-partner-type');
        function partnerEkAlan() {
            const ac = formTypeInput.value === 'general' && partnerSelect.value === 'distributor';
            document.querySelectorAll('.partner-extra').forEach(el => { el.hidden = !ac; });
        }
        if (partnerSelect) {
            partnerSelect.addEventListener('change', partnerEkAlan);
            partnerSelect.form.addEventListener('reset', () => setTimeout(partnerEkAlan, 0));
        }

        // Ulke listesi: deger ISO kodu, ad sayfanin dilinde
        const countrySelect = document.getElementById('form-country');
        if (countrySelect && window.Intl && Intl.DisplayNames) {
            const sayfaDili = document.documentElement.lang || 'en';
            const adlar = new Intl.DisplayNames([sayfaDili], { type: 'region' });
            ('AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW XK')
                .split(' ').map(k => [k, adlar.of(k)])
                .sort((x, y) => x[1].localeCompare(y[1], sayfaDili))
                .forEach(([k, ad]) => countrySelect.add(new Option(ad, k)));
        }

        contactTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.tab;
                zorunluluguAyarla(target);

                // Update active tab buttons styling
                contactTabs.forEach(b => {
                    b.classList.remove('active');
                    b.style.color = 'var(--text-secondary)';
                    b.style.borderBottomColor = 'transparent';
                    b.style.fontWeight = '500';
                });
                btn.classList.add('active');
                btn.style.color = 'var(--accent-black)';
                btn.style.borderBottomColor = 'var(--accent-black)';
                btn.style.fontWeight = '600';

                // Update hidden input type value
                if (formTypeInput) {
                    formTypeInput.value = target;
                }

                // Show/hide fields based on selected tab
                if (target === 'sales') {
                    salesFields.forEach(f => f.style.display = 'block');
                    supportFields.forEach(f => f.style.display = 'none');
                    generalFields.forEach(f => f.style.display = 'none');
                    if (messageLabel) messageLabel.textContent = ui('form_sales_lbl');
                    if (messageTextarea) messageTextarea.placeholder = ui('form_sales_ph');
                } else if (target === 'support') {
                    salesFields.forEach(f => f.style.display = 'none');
                    supportFields.forEach(f => f.style.display = 'block');
                    generalFields.forEach(f => f.style.display = 'none');
                    if (messageLabel) messageLabel.textContent = ui('form_support_lbl');
                    if (messageTextarea) messageTextarea.placeholder = ui('form_support_ph');
                } else if (target === 'general') {
                    salesFields.forEach(f => f.style.display = 'none');
                    supportFields.forEach(f => f.style.display = 'none');
                    generalFields.forEach(f => f.style.display = 'block');
                    if (messageLabel) messageLabel.textContent = ui('form_general_lbl');
                    if (messageTextarea) messageTextarea.placeholder = ui('form_general_ph');
                }
                if (partnerSelect) partnerEkAlan();
            });
        });
    }

    // 15.4. Urun sayfalarindaki "Teklif Isteyin" baglantilari contact.html?product=<kod> tasir;
    //      03.11.2026'ya kadar bu parametreyi okuyan kod yoktu, form bos aciliyordu.
    const productSelect = document.getElementById('form-product');
    if (productSelect) {
        let productSlug = '';
        try { productSlug = (new URLSearchParams(window.location.search).get('product') || '').toLowerCase(); } catch (e) {}
        const PRODUCT_BY_SLUG = {
            'calix': 'calix', 'prochem': 'prochem', 'masterline': 'masterline_17ec',
            'proline-17ec': 'proline_17ec', 'proline-17ecs': 'proline_17ecs',
            'proline-2550': 'proline_2550', 'proline-2550-essential': 'proline_2550', 'proline-2550-advanced': 'proline_2550',
            'starchqc': 'starchqc', 'tornado': 'tornado', 'trueline-17ec': 'trueline_17ec'
        };
        const productValue = PRODUCT_BY_SLUG[productSlug];
        if (productValue && Array.from(productSelect.options).some(o => o.value === productValue)) {
            productSelect.value = productValue;
        }
    }

    // 15.5. AJAX Form Submission via Web3Forms
    const leadForm = document.getElementById('lead-form');
    // Otomatik yanit servisi (form-servisi/). Bos oldugu surece form Web3Forms ile calisir.
    const FORM_SERVISI = 'https://ustech-form.icy-snowflake-60cc.workers.dev/';
    window.USTECH_FORM_SERVISI = FORM_SERVISI;   // asistan formu da ayni servisi kullanir
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = leadForm.querySelector('button[type="submit"]');

            // Hata mesaji: alert() yerine formun icinde, ekran okuyucuya duyurulan kutu
            function showFormError(msg) {
                let box = leadForm.querySelector('.form-error-msg');
                if (!box) {
                    if (!msg) return;
                    box = document.createElement('div');
                    box.className = 'form-error-msg';
                    box.setAttribute('role', 'alert');
                    box.style.cssText = 'margin-top: 1rem; padding: 0.75rem 1rem; border: 1px solid #c0392b; border-radius: 8px; color: #a5281b; background: #fdf0ee; font-size: 0.9rem;';
                    submitBtn.insertAdjacentElement('afterend', box);
                }
                box.textContent = msg;
                box.style.display = msg ? 'block' : 'none';
            }
            const originalBtnText = submitBtn.textContent;
            
            // Set loading state
            submitBtn.disabled = true;
            submitBtn.textContent = ui('form_sending');
            showFormError('');

            // 28.12.2026: secenek degerleri dilden bagimsiz sabit kodlardir; okunur adlari burada.
            const ETIKET = {
                industry: { food_feed: 'Food & Feed', dairy: 'Dairy', chem_pharma: 'Chemical & Pharma', other: 'Other' },
                product: { masterline_17ec: 'MasterLine17EC', proline_2550: 'ProLine 2550', proline_17ec: 'ProLine 17EC', proline_17ecs: 'ProLine 17ECS', trueline_17ec: 'TrueLine 17EC', starchqc: 'StarchQC', tornado: 'Tornado+', calix: 'caliX', prochem: 'ProChem', turnkey: 'Complete NIR Solution', other_product: 'Other / not listed' },
                timeline: { immediate: 'Immediate (< 1 month)', '1_6_months': '1 - 6 months', exploratory: 'Budgetary / Exploratory' },
                support_category: { hardware: 'Hardware', software: 'Software', calibration: 'Calibration', maintenance: 'Maintenance', other: 'Other' },
                partner_inquiry_type: { distributor: 'Distributor / Partnership', careers: 'Careers', pr: 'Media / PR', other: 'Other' }
            };
            const fd = new FormData(leadForm);
            const g = (k) => String(fd.get(k) || '').trim();
            const tur = g('inquiry_type') || 'sales';
            const distributor = tur === 'general' && g('partner_inquiry_type') === 'distributor';
            const talep = {
                id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : '',
                inquiry_type: tur, name: g('name'), email: g('email'), company: g('company'), country: g('country'),
                product: tur === 'sales' ? g('product') : tur === 'support' ? g('support_product') : '',
                industry: tur === 'sales' ? g('industry') : '', timeline: tur === 'sales' ? g('timeline') : '',
                serial_number: tur === 'support' ? g('serial_number') : '', support_category: tur === 'support' ? g('support_category') : '',
                partner_inquiry_type: tur === 'general' ? g('partner_inquiry_type') : '',
                sales_territory: distributor ? g('sales_territory') : '', current_lines: distributor ? g('current_lines') : '',
                message: g('message'), consent_privacy: fd.has('consent_privacy'), consent_marketing: fd.has('consent_marketing'),
                website: g('website'), lang: (document.documentElement.lang || 'en').slice(0, 2).toLowerCase(), page: location.origin + location.pathname
            };
            const etiket = (k) => (ETIKET[k][talep[k]] || talep[k]);

            // Yedek (ve FORM_SERVISI bosken asil) yol: Web3Forms, anahtar info@ustechinnovations.com adresine tanimli.
            function web3Gonder() {
                if (talep.website) return Promise.resolve();   // tuzak alani dolu: bot
                const o = { access_key: '2791c5d7-ecdd-4b3e-90fa-f6e33964a84d' };
                ['inquiry_type', 'name', 'email', 'company', 'country', 'serial_number', 'sales_territory', 'current_lines', 'message', 'page'].forEach(k => { if (talep[k]) o[k] = talep[k]; });
                Object.keys(ETIKET).forEach(k => { if (talep[k]) o[k] = etiket(k); });
                o.consent_privacy = talep.consent_privacy ? 'Yes' : 'No';
                o.consent_marketing = talep.consent_marketing ? 'Yes' : 'No';
                o.request_id = talep.id;
                o.page_language = talep.lang.toUpperCase();
                // Konu bicimi (13.11.2026, kullanici istegi): "USTECH Web – Sales: ProLine 2550 (Ad, Firma) [TR]"
                const konu = tur === 'support' ? 'Support: ' + (etiket('support_category') || 'Other')
                    : tur === 'general' ? 'General: ' + (etiket('partner_inquiry_type') || 'Other') : 'Sales: ' + (etiket('product') || 'Product not specified');
                o.subject = 'USTECH Web – ' + konu + ' (' + [talep.name, talep.company].filter(Boolean).join(', ') + ') [' + o.page_language + ']';
                return fetch('https://api.web3forms.com/submit', {
                    method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(o)
                }).then(r => r.json().catch(() => ({})).then(res => {
                    if (r.status !== 200) throw { mesaj: ui('form_failed') + ' ' + (res.message || ui('form_error')) };
                }));
            }

            // Kendi servisimiz: 4xx = ziyaretci duzeltmeli; ulasilamazsa veya 5xx ise yedek yol.
            function servisGonder() {
                const iptal = new AbortController();
                const zaman = setTimeout(() => iptal.abort(), 12000);
                return fetch(FORM_SERVISI, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(talep), signal: iptal.signal })
                    .then(r => r.json().catch(() => ({})).then(res => {
                        if (r.ok && res.ok) return;
                        if ([400, 413, 429].includes(r.status)) {
                            const alan = res.field === 'product' && tur === 'support' ? 'support_product' : res.field;
                            throw { mesaj: ui(r.status === 429 ? 'form_err_rate' : res.error === 'link' ? 'form_err_link' : 'form_err_field'), alan: alan };
                        }
                        throw new Error('servis ' + r.status);
                    }))
                    .finally(() => clearTimeout(zaman))
                    .catch(h => { if (h && h.mesaj) throw h; return web3Gonder(); });
            }

            (FORM_SERVISI ? servisGonder() : web3Gonder()).then(() => {
                trackEvent('generate_lead', { form_type: tur, product: etiket('product') || '' });
                const successModal = document.getElementById('contact-success-modal');
                if (successModal) {
                    successModal.style.display = 'flex';
                    document.body.style.overflow = 'hidden';
                }
                leadForm.reset();
            })
            .catch(error => {
                showFormError((error && error.mesaj) || ui('form_error'));
                const hatali = error && error.alan && leadForm.elements[error.alan];
                if (hatali && hatali.focus) hatali.focus();
            })
            .finally(() => {
                // Restore button state
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            });
        });
    }

    // 16. Draggable Blogs & Product Showcase Sliders
    setupAllSliders();

    function setupAllSliders() {
        const blogContainer = document.getElementById('home-blog-slider-container');
        const yonK = document.documentElement.dir === 'rtl' ? -1 : 1;   // 28.12.2026: Arapcada kaydirma ekseni ters
        const blogPrevBtn = document.getElementById('blog-slider-prev');
        const blogNextBtn = document.getElementById('blog-slider-next');

        const hwContainer = document.getElementById('showcase-hardware-container');
        const swContainer = document.getElementById('showcase-software-container');
        const showcasePrevBtn = document.getElementById('showcase-slider-prev');
        const showcaseNextBtn = document.getElementById('showcase-slider-next');

        // Helper: setup dragging/swiping
        function makeContainerDraggable(container) {
            if (!container) return;
            let isDown = false;
            let startX;
            let scrollLeft;
            let isDragging = false;
            let startPageX = 0;
            let startPageY = 0;

            container.addEventListener('mousedown', (e) => {
                isDown = true;
                container.classList.add('active');
                container.style.scrollBehavior = 'auto';
                startX = e.pageX - container.offsetLeft;
                scrollLeft = container.scrollLeft;
                isDragging = false;
                startPageX = e.pageX;
                startPageY = e.pageY;
            });

            container.addEventListener('mouseleave', () => {
                isDown = false;
                container.classList.remove('active');
            });

            container.addEventListener('mouseup', () => {
                isDown = false;
                container.classList.remove('active');
            });

            container.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - container.offsetLeft;
                const walk = (x - startX) * 1.5;
                container.scrollLeft = scrollLeft - walk;

                const diffX = Math.abs(e.pageX - startPageX);
                const diffY = Math.abs(e.pageY - startPageY);
                if (diffX > 10 || diffY > 10) {
                    isDragging = true;
                }
            });

            container.addEventListener('touchstart', (e) => {
                isDown = true;
                container.style.scrollBehavior = 'auto';
                const touch = e.touches[0];
                startX = touch.pageX - container.offsetLeft;
                scrollLeft = container.scrollLeft;
                isDragging = false;
                startPageX = touch.pageX;
                startPageY = touch.pageY;
            }, { passive: true });

            container.addEventListener('touchend', () => {
                isDown = false;
            });

            container.addEventListener('touchmove', (e) => {
                if (!isDown) return;
                const touch = e.touches[0];
                const x = touch.pageX - container.offsetLeft;
                const walk = (x - startX) * 1.5;
                container.scrollLeft = scrollLeft - walk;

                const diffX = Math.abs(touch.pageX - startPageX);
                const diffY = Math.abs(touch.pageY - startPageY);
                if (diffX > 10 || diffY > 10) {
                    isDragging = true;
                }
            }, { passive: true });

            container.addEventListener('click', (e) => {
                if (isDragging) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);
        }

        // 1. Blogs Slider Setup
        makeContainerDraggable(blogContainer);
        if (blogContainer && blogPrevBtn && blogNextBtn) {
            const getCardWidth = () => {
                const firstCard = blogContainer.querySelector('.blog-slider-card');
                return firstCard ? (firstCard.offsetWidth + 32) : 412;
            };

            blogPrevBtn.addEventListener('click', () => {
                blogContainer.style.scrollBehavior = 'smooth';
                blogContainer.scrollLeft -= yonK * getCardWidth();
            });

            blogNextBtn.addEventListener('click', () => {
                blogContainer.style.scrollBehavior = 'smooth';
                blogContainer.scrollLeft += yonK * getCardWidth();
            });

            const toggleBlogButtons = () => {
                const maxScroll = blogContainer.scrollWidth - blogContainer.clientWidth;
                blogPrevBtn.style.opacity = Math.abs(blogContainer.scrollLeft) <= 5 ? '0.4' : '1';
                blogPrevBtn.style.pointerEvents = Math.abs(blogContainer.scrollLeft) <= 5 ? 'none' : 'auto';
                blogNextBtn.style.opacity = Math.abs(blogContainer.scrollLeft) >= maxScroll - 5 ? '0.4' : '1';
                blogNextBtn.style.pointerEvents = Math.abs(blogContainer.scrollLeft) >= maxScroll - 5 ? 'none' : 'auto';
            };

            blogContainer.addEventListener('scroll', toggleBlogButtons);
            setTimeout(toggleBlogButtons, 100);
            window.addEventListener('resize', toggleBlogButtons);

            // Dynamic Blog Filtering and Sorting Setup
            const blogTrack = blogContainer.querySelector('.blog-slider-track');
            const blogCards = Array.from(blogTrack.querySelectorAll('.blog-slider-card'));
            const filterBtns = document.querySelectorAll('.blog-filter-btn');
            const sortSelect = document.getElementById('blog-sort-select');

            function filterAndSortBlogs() {
                const activeFilterBtn = document.querySelector('.blog-filter-btn.active');
                const activeFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
                const activeSort = sortSelect ? sortSelect.value : 'date-newest';

                // Filter cards visibility
                let visibleCards = [];
                blogCards.forEach(card => {
                    const industry = card.getAttribute('data-industry');
                    const matchesFilter = activeFilter === 'all' || industry === activeFilter;

                    if (matchesFilter) {
                        card.style.display = 'flex';
                        visibleCards.push(card);
                    } else {
                        card.style.display = 'none';
                    }
                });

                // Sort visible cards
                visibleCards.sort((a, b) => {
                    const dateA = new Date(a.getAttribute('data-date'));
                    const dateB = new Date(b.getAttribute('data-date'));
                    return activeSort === 'date-newest' ? dateB - dateA : dateA - dateB;
                });

                // Re-append sorted visible cards to track
                visibleCards.forEach(card => {
                    blogTrack.appendChild(card);
                });

                // Reset scroll position and recalculate buttons
                blogContainer.style.scrollBehavior = 'auto';
                blogContainer.scrollLeft = 0;
                setTimeout(toggleBlogButtons, 50);
            }

            // Click event for filter pills
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => {
                        b.classList.remove('active');
                        b.style.background = 'transparent';
                        b.style.borderColor = 'var(--border-color)';
                        b.style.color = 'var(--text-secondary)';
                    });
                    btn.classList.add('active');
                    btn.style.background = 'var(--accent-black)';
                    btn.style.borderColor = 'var(--accent-black)';
                    btn.style.color = '#ffffff';

                    filterAndSortBlogs();
                });
            });

            // Change event for sort dropdown
            if (sortSelect) {
                sortSelect.addEventListener('change', filterAndSortBlogs);
            }

            // Run initial filter and sort (default to date-newest on page load)
            filterAndSortBlogs();
        }

        // 2. Showcase Sliders Drag Setup
        makeContainerDraggable(hwContainer);
        makeContainerDraggable(swContainer);

        // 3. Shared Showcase Navigation Buttons Setup
        if (showcasePrevBtn && showcaseNextBtn) {
            const getShowcaseCardWidth = (container) => {
                const firstCard = container.querySelector('.blog-slider-card');
                return firstCard ? (firstCard.offsetWidth + 32) : 412;
            };

            showcasePrevBtn.addEventListener('click', () => {
                const activeContainer = document.querySelector('.home-blog-slider-container.active-panel');
                if (activeContainer) {
                    activeContainer.style.scrollBehavior = 'smooth';
                    activeContainer.scrollLeft -= yonK * getShowcaseCardWidth(activeContainer);
                }
            });

            showcaseNextBtn.addEventListener('click', () => {
                const activeContainer = document.querySelector('.home-blog-slider-container.active-panel');
                if (activeContainer) {
                    activeContainer.style.scrollBehavior = 'smooth';
                    activeContainer.scrollLeft += yonK * getShowcaseCardWidth(activeContainer);
                }
            });

            // Toggle shared buttons opacity based on active container scroll position
            window.updateShowcaseButtonsState = function() {
                const activeContainer = document.querySelector('.home-blog-slider-container.active-panel');
                if (!activeContainer) return;
                const maxScroll = activeContainer.scrollWidth - activeContainer.clientWidth;
                
                showcasePrevBtn.style.opacity = Math.abs(activeContainer.scrollLeft) <= 5 ? '0.4' : '1';
                showcasePrevBtn.style.pointerEvents = Math.abs(activeContainer.scrollLeft) <= 5 ? 'none' : 'auto';
                showcaseNextBtn.style.opacity = Math.abs(activeContainer.scrollLeft) >= maxScroll - 5 ? '0.4' : '1';
                showcaseNextBtn.style.pointerEvents = Math.abs(activeContainer.scrollLeft) >= maxScroll - 5 ? 'none' : 'auto';
            };

            if (hwContainer) hwContainer.addEventListener('scroll', window.updateShowcaseButtonsState);
            if (swContainer) swContainer.addEventListener('scroll', window.updateShowcaseButtonsState);
            
            setTimeout(window.updateShowcaseButtonsState, 100);
            window.addEventListener('resize', window.updateShowcaseButtonsState);
        }

        // Tab switcher window exposure
        window.switchShowcaseTab = function(tab) {
            const hwContainer = document.getElementById('showcase-hardware-container');
            const swContainer = document.getElementById('showcase-software-container');
            const tabButtons = document.querySelectorAll('.showcase-tab-btn');
            
            if (tab === 'hardware') {
                if (hwContainer) hwContainer.classList.add('active-panel');
                if (swContainer) swContainer.classList.remove('active-panel');
                tabButtons.forEach(btn => {
                    if (btn.getAttribute('onclick').includes('hardware')) {
                        btn.classList.add('active');
                    } else {
                        btn.classList.remove('active');
                    }
                });
            } else {
                if (hwContainer) hwContainer.classList.remove('active-panel');
                if (swContainer) swContainer.classList.add('active-panel');
                tabButtons.forEach(btn => {
                    if (btn.getAttribute('onclick').includes('software')) {
                        btn.classList.add('active');
                    } else {
                        btn.classList.remove('active');
                    }
                });
            }

            // Sync shared nav buttons opacity for the new active panel
            if (window.updateShowcaseButtonsState) {
                window.updateShowcaseButtonsState();
            }
        };
    }

    // ==========================================
    // 17. Dynamic Read Next Recommendations
    // ==========================================
    setupReadNextRecommendations();

    function setupReadNextRecommendations() {
        const readNextHeader = Array.from(document.querySelectorAll('h3')).find(el => el.textContent.trim() === 'Read Next');
        if (!readNextHeader) return;

        const gridContainer = readNextHeader.nextElementSibling;
        if (!gridContainer || !gridContainer.classList.contains('grid')) return;

        // Master blog database
        const BLOG_POSTS = [
            {
            url: "blog-tablet-content-uniformity-nir.html",
            title: "NIR for Tablet Content Uniformity: Guidance, Methods and Limits",
            image: "images/blog-tablet-content-uniformity-nir.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "What the harmonised uniformity-of-dosage-units test requires, how NIR guidance frames tablet content methods, and what published studies show about transmission, reflectance, coating and low doses."
            },
            {
            url: "blog-oilseed-oil-content.html",
            title: "NIR for Oil and Moisture Content in Oilseeds at Receiving",
            image: "images/blog-oilseed-oil-content.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why oil content sets the value of sunflower, rapeseed and soybean lots, which reference methods NIR is calibrated against, and what intact-seed studies report about its limits."
            },
            {
            url: "blog-whey-protein-infant-powders.html",
            title: "NIR for Protein, Fat and Moisture in Whey Protein and Infant Formula",
            image: "images/blog-whey-protein-infant-powders.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "Why protein, fat and moisture are tightly specified in whey protein concentrates and infant formula powders, which reference methods define them, and what published NIR studies show."
            },
            {
            url: "blog-plastic-recycling-polymer-id.html",
            title: "NIR Polymer Identification in Plastic Recycling and Sorting",
            image: "images/blog-plastic-recycling-polymer-id.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why polymer purity decides recyclate quality, which plastics near-infrared spectroscopy can tell apart and why, where it fails (black plastics), and how classification models are built."
            },
            {
            url: "blog-nir-method-validation-sep-rpd.html",
            title: "How to Read an NIR Validation Report: SEP, Bias, RMSEP and RPD",
            image: "images/blog-nir-method-validation-sep-rpd.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "What SEC, SECV, SEP, bias, slope, RMSEP, R² and RPD in an NIR validation report actually measure, how the feed and cereal standard tests them, and why no single figure tells the whole story."
            },
            {
            url: "blog-grain-intake-wheat-protein.html",
            title: "NIR for Wheat Protein and Moisture at Grain Intake",
            image: "images/blog-grain-intake-wheat-protein.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why protein and moisture decide the value of a wheat delivery, which reference methods NIR is calibrated against, what whole-grain studies report, and how to run NIR at the intake."
            },
            {
            url: "blog-calibration-transfer.html",
            title: "Calibration Transfer Between NIR Spectrometers: Methods and Feasibility",
            image: "images/blog_mems_sensor.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "Why a NIR calibration built on one spectrometer rarely runs unchanged on another, which standardisation and model-adjustment methods the literature describes, and how transfer feasibility is assessed for an instrument family."
            },
            {
            url: "blog-cattle-feed-waste.html",
            title: "Reducing Ingredient Waste in Cattle Feed Production",
            image: "images/blog_cattle_feed.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why cattle feed is over-formulated against ingredient variability, what the literature says about where that variability comes from, and how NIR at intake and at the mixer narrows the margin."
            },
            {
            url: "blog-pls-regression-calix.html",
            title: "Introduction to PLS Regression in caliX Suite",
            image: "images/blog_pls_regression.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "A practitioner's walk through a PLS calibration: how the data are split, how the pre-processing and the number of latent variables are chosen by validation, which diagnostics to read, and how the model is kept alive in production."
            },
            {
            url: "blog-hydroxyl-value-polyol.html",
            title: "Real-Time Hydroxyl Value Monitoring in Polyol Production",
            image: "images/blog_polyol_reactors.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why the hydroxyl number is the end-point variable in polyol production, what the titration reference methods and the NIR standards require, and why temperature is the main obstacle for an in-reactor calibration."
            },
            {
            url: "blog-moisture-milk-powder.html",
            title: "Standardizing Moisture in Milk Powder Spray Drying",
            image: "images/blog_milk_powder.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "Why the outlet moisture of a milk-powder spray dryer decides stickiness, caking, shelf life and yield, which variables the operator can move, and how an inline NIR moisture value feeds the control loop."
            },
            {
            url: "blog-savitzky-golay-filtering.html",
            title: "Understanding Savitzky-Golay Filtering in Preprocessing",
            image: "images/blog_spectral_math.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "What the Savitzky-Golay filter actually does to a spectrum, why derivatives remove baselines, and how window length and polynomial order should be chosen, with the original and follow-up literature."
            },
            {
            url: "blog-blend-uniformity-pharma.html",
            title: "Blend Uniformity Verification in Active Pharmaceutical Blending",
            image: "images/blog_pharma_blending.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why blend uniformity is a regulated in-process attribute, what thief sampling can and cannot tell you, and what the literature shows about in-line NIR monitoring of powder blending as a PAT tool."
            },
            {
            url: "blog-mems-durability-industrial.html",
            title: "MEMS Comb-Drive Mechanical Durability in Industrial Environments",
            image: "images/blog_mems_durability.webp",
            industry: "general-tech",
            type: "ARTICLE",
            snippet: "What the reliability literature says about silicon springs and comb drives under shock, vibration, temperature cycling and fatigue, and what the military and IEC environmental test methods actually specify."
            },
            {
            url: "blog-pca-classification-models.html",
            title: "Developing Robust Chemometric Classification Models via PCA",
            image: "images/blog_pca_chemometrics.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "How PCA scores, loadings and residuals become a classification model, where the Hotelling and Q limits come from, why class-modelling differs from PLS-DA, and how regulators expect a qualitative NIR model to be validated."
            },
            {
            url: "blog-starch-extraction-milling.html",
            title: "Optimizing Starch Extraction Efficiency in Wet Corn Milling",
            image: "images/blog_starch_milling.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Where starch is lost in a corn wet mill, how separation performance is measured, and what published work says spectroscopy can and cannot monitor in slurry streams."
            },
            {
            url: "blog-fiber-interface-reactors.html",
            title: "Optical Fiber Interface Designs for Corrosive Chemical Reactors",
            image: "images/blog_fiber_reactors.webp",
            industry: "chemical-pharma",
            type: "GUIDE",
            snippet: "How probe geometry, the silica fibre, the sapphire window, the wetted alloy and the seal decide what an NIR spectrometer actually sees inside a corrosive or hot reactor, with the literature behind each choice."
            },
            {
            url: "blog-opc-ua-dosing-valves.html",
            title: "Closing the Dosing Loop on Analyzer Results with OPC UA",
            image: "images/blog_opc_ua_plc.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "What an analyzer result needs to carry over OPC UA before a PLC may act on it, how dead time and sampling interval shape the PID loop, and where the safety interlocks must sit, with the standards behind each point."
            },
            {
            url: "blog-milk-powder-analysis.html",
            title: "Moisture and Protein Analysis in Milk Powder by NIR Spectroscopy",
            image: "images/blog_milk_spray_drying.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "How moisture, protein, fat and lactose in milk powder are determined by the reference methods, what published NIR calibrations report for them, and how an at-line or inline NIR step is calibrated and validated."
            },
            {
            url: "blog-ground-beef-fat.html",
            title: "Real-Time Fat Analysis in Ground Beef Processing",
            image: "images/blog_ground_beef.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why fat content is the controlling specification for ground beef, what the reference methods involve, and what peer-reviewed on-line NIR studies at grinder outlets and on conveyors actually report."
            },
            {
            url: "blog-feed-fiber-ash.html",
            title: "Crude Fiber and Ash Content Determination in Feed Rations by NIR Spectroscopy",
            image: "images/blog_feed_analysis.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "How crude fibre and ash are determined by the reference methods, what published NIR calibrations achieve for them in compound feed, and how an at-line step fits into a mill's quality routine."
            },
            {
            url: "blog-semolina-starch-gluten.html",
            title: "Starch Damage and Gluten Quality in Durum Wheat Semolina",
            image: "images/blog_semolina_gluten.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "What starch damage, wet gluten and gluten index mean for pasta quality, how the reference methods work, and what published NIR studies can and cannot predict in durum semolina."
            },
            {
            url: "blog-polymerization-hydroxyl.html",
            title: "Hydroxyl Value Monitoring in Polymerization Processes",
            image: "images/blog_hydroxyl_value.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "What hydroxyl value and acid value tell you about a step-growth polyester batch, how the titration reference methods work, why the O–H bands make the reaction visible to NIR, and what in-reactor studies have shown."
            },
            {
            url: "blog-olive-oil-acidity.html",
            title: "Free Fatty Acidity (FFA) Monitoring in Olive Oil Processing",
            image: "images/blog_olive_oil_acidity.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "How free acidity and peroxide value define olive oil grades, how they arise before and in the mill, what published NIR calibrations achieve for them, and where a measurement point fits."
            },
            {
            url: "blog-bioreactor-cell-culture.html",
            title: "Bioreactor Feeding Optimization in Mammalian Cell Culture",
            image: "images/blog_bioreactor_cell.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why glucose and lactate control matters in CHO fed-batch culture, why NIR struggles in aqueous culture media, and what the literature shows for in-situ Raman and mid-infrared feed control."
            },
            {
            url: "blog-milk-adulteration-receiving.html",
            title: "Rapid Adulteration Detection in Raw Milk Receiving",
            image: "images/blog_milk_adulteration.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "What peer-reviewed studies show infrared spectroscopy can detect in raw milk, and how a screen-then-confirm step fits into a dairy intake line."
            },
            {
            url: "blog-outlier-detection-mahalanobis.html",
            title: "Chemometric Outlier Detection: Mahalanobis Distance vs. Hotelling's T²",
            image: "images/blog_outlier_detection.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "How Mahalanobis distance, Hotelling's T-squared, leverage and Q residuals tell a process analyzer whether a spectrum belongs to its calibration, how their limits are set, and why one statistic carries several names in software."
            },
            {
            url: "blog-wavelength-selection-ipls.html",
            title: "Wavelength Selection & Feature Engineering for NIR Spectral Models",
            image: "images/blog_wavelength_selection.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "Why restricting a NIR calibration to selected wavelengths can help, how iPLS, genetic algorithms, UVE, CARS, VIP and jackknifing choose them, and why the selection must be validated independently."
            },
            {
            url: "blog-soybean-crush-yield.html",
            title: "Optimizing Oil and Protein Extraction in Soybean Crush Plants",
            image: "images/blog_feed_analysis.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "How solvent extraction and the desolventiser-toaster set the oil, moisture and protein quality of soybean meal, which reference methods define them, and where NIR measurement fits."
            },
            {
            url: "blog-petfood-extrusion-moisture.html",
            title: "Moisture and Fat Standardization in Pet Food Extrusion",
            image: "images/blog_cattle_feed.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why kibble moisture at the dryer exit and fat at the coater decide shelf life and label compliance, and what published NIR studies on extruded pet food actually show."
            },
            {
            url: "blog-corn-gluten-dryer.html",
            title: "Real-Time Moisture Control in Corn Gluten Feed Dryers",
            image: "images/blog_starch_milling.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why the gluten feed dryer is one of the largest energy users in a corn wet mill, what over-drying and under-drying cost, and how on-line NIR moisture measurement can close the dryer control loop."
            },
            {
            url: "blog-flour-ash-milling.html",
            title: "Continuous Ash and Protein Monitoring in Wheat Flour Milling",
            image: "images/blog_semolina_gluten.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Why ash tracks bran in flour streams, what the incineration and Kjeldahl reference methods involve, what published NIR work shows for ash and protein, and how stream monitoring fits into a mill."
            },
            {
            url: "blog-cheese-yield-prediction.html",
            title: "Evaluating Cheese Yield Prediction Models",
            image: "images/blog_mems_sensor.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "How cheese yield is predicted from milk fat and protein, what infrared spectroscopy adds at milk intake and in the vat, and how a yield model is built and validated."
            },
            {
            url: "blog-liquid-milk-standardization.html",
            title: "Optimizing Fat and Protein Standardization in Liquid Milk",
            image: "images/blog_milk_spray_drying.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "How in-line fat standardisation of drinking milk works, where density-based cream control reaches its limits, and what published work shows for in-line NIR measurement of fat and protein."
            },
            {
            url: "blog-whey-permeate-evaporator.html",
            title: "Total Solids Control in Whey Permeate Evaporators",
            image: "images/blog_milk_powder.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "Why the solids content leaving a whey or permeate evaporator matters for fouling, lactose crystallisation and drying, and how it can be measured and controlled."
            },
            {
            url: "blog-butter-fat-moisture.html",
            title: "Inline Fat and Moisture Standardization in Continuous Butter Making",
            image: "images/blog_milk_spray_drying.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "What the butter standards fix for fat, water and salt, where a continuous buttermaker sets them, and what published inline-sensor and NIR studies show about controlling them at the line."
            },
            {
            url: "blog-yogurt-fermentation-lactic.html",
            title: "Monitoring Lactic Acid and pH in Yogurt Fermentation",
            image: "images/blog_milk_adulteration.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "Why the end-point of yogurt fermentation matters, how pH and titratable acidity are measured, and what in-line NIR studies report about following acidification."
            },
            {
            url: "blog-cheese-moisture-milling.html",
            title: "Moisture and Salt Monitoring in Cheddar Cheese Milling",
            image: "images/blog_mems_sensor.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "Why the salt-in-moisture ratio fixed at the salting belt governs Cheddar ripening, how moisture and salt are determined by the reference methods, and what published NIR studies show for cheese."
            },
            {
            url: "blog-dairy-receiving-total-solids.html",
            title: "Incoming Milk Fat and Total Solids Grading at Receiving Docks",
            image: "images/blog_milk_adulteration.webp",
            industry: "dairy",
            type: "ARTICLE",
            snippet: "Why raw milk is paid for by its fat, protein and solids, how the reference methods and mid-infrared analysers establish those values, and what published NIR studies show for raw-milk composition."
            },
            {
            url: "blog-pharma-granulation-moisture.html",
            title: "Moisture Monitoring in Fluid Bed Granulation",
            image: "images/blog_pharma_blending.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why residual moisture is the critical attribute of a fluid-bed granulation, what the reference methods measure, what in-line NIR studies have shown, and why sampling, probe fouling and temperature decide whether the method holds up."
            },
            {
            url: "blog-solvent-distillation-purity.html",
            title: "Inline Solvent Purity Monitoring in Chemical Distillation Columns",
            image: "images/blog_fiber_reactors.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why distillation columns are usually run on temperature, what near-infrared spectroscopy adds for solvent composition and water content, and how such an analyzer is calibrated and validated."
            },
            {
            url: "blog-packaging-polymer-density.html",
            title: "Density and Crystallinity Grading of Polyethylene Packaging",
            image: "images/blog_polyol_reactors.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "How density and crystallinity of LDPE, LLDPE and HDPE are determined by the reference methods, what the near-infrared spectrum of polyethylene actually encodes, and what published NIR density calibrations have achieved on pellets, film and melt."
            },
            {
            url: "blog-pharma-raw-material-id.html",
            title: "Incoming Raw Material Identification in Pharmaceutical Warehouses",
            image: "images/blog_pharma_blending.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why GMP expects an identity test on every container of starting material, what the EMA and the pharmacopoeias require of a qualitative NIR method, and how spectral libraries and through-container measurement are built and validated."
            },
            {
            url: "blog-chemical-alkyd-resin.html",
            title: "Acid Value and Viscosity Tracking in Alkyd Resin Cooking",
            image: "images/blog_polyol_reactors.webp",
            industry: "chemical-pharma",
            type: "ARTICLE",
            snippet: "Why alkyd cooks are followed by acid value and viscosity, what the titration and viscosity reference methods involve, why the gel point makes timing critical, and what published in-line NIR studies show."
            },
            {
            url: "blog-msc-snv-preprocessing.html",
            title: "Multiplicative Scatter Correction and Standard Normal Variate Preprocessing",
            image: "images/blog_spectral_math.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "What multiplicative scatter correction and the standard normal variate transform do to a diffuse-reflectance NIR spectrum, how the two are related, and when each is the better choice."
            },
            {
            url: "blog-spectrometer-reference-bg.html",
            title: "Standardizing Reference Background Measurement Intervals in Process Spectroscopy",
            image: "images/blog_mems_durability.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "Why a process NIR spectrometer needs reference measurements, which effects make its response drift, and how performance tests and routine checks reveal drift before it reaches the results."
            },
            {
            url: "blog-what-is-nir-spectroscopy.html",
            title: "What Is NIR Spectroscopy?",
            image: "images/blog_what_is_nir.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "An introduction to near-infrared spectroscopy: what NIR light is, where it was discovered, what overtone and combination bands reveal, why it depends on calibration and where the technique reaches its limits."
            },
            {
            url: "blog-spectral-range-advantage.html",
            title: "Choosing the Near-Infrared Spectral Region",
            image: "images/blog_spectral_advantage.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "What the short-wave, overtone and combination regions of the near-infrared each carry, which detectors reach them, and why the right region depends on the sample rather than on the widest range."
            },
            {
            url: "blog-prochem-measurement-control.html",
            title: "ProChem: Closing the Loop Between Measurement and Control",
            image: "images/blog_prochem_control.webp",
            industry: "general-tech",
            type: "ARTICLE",
            snippet: "What has to happen between a spectrum leaving an analyzer and a set point changing in the PLC: result validation, control structure, alarm handling and the record that makes the decision traceable."
            },
            {
            url: "blog-pls-calibration-explained.html",
            title: "How NIR Calibration Works: PLS Explained",
            image: "images/blog_pls_explained.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "A plain-language guide to how a PLS calibration turns NIR spectra into composition values: latent variables, the number of factors, validation statistics and the limits set by the reference method."
            },
            {
            url: "blog-inline-ftnir-paradigm.html",
            title: "The Power of In-Line Analysis: A Paradigm Shift in Quality Control",
            image: "images/blog_inline_ftnir_paradigm.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "What the shift from laboratory-based, reactive quality control to in-line measurement and control actually involves: the PAT framework, ICH vocabulary, real-time release testing and multivariate control loops."
            },
            {
            url: "blog-business-case-inline-nir.html",
            title: "How to Build the Business Case for Inline NIR",
            image: "images/blog_business_case_nir.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "A method for building the business case for inline NIR from your own plant data: which value levers to quantify, how variance reduction becomes a target shift, and which costs and risks belong on the other side."
            },
            {
            url: "blog-what-is-ftnir.html",
            title: "What Is FT-NIR Spectroscopy? A Plain-Language Guide for Food and Feed Manufacturers",
            image: "images/blog_ftnir_guide.webp",
            industry: "food-feed",
            type: "GUIDE",
            snippet: "A plain-language introduction to Fourier-transform NIR: how an interferometer turns light into a spectrum, what the bands say about water, protein, fat and carbohydrate, and why calibration is needed."
            },
            {
            url: "blog-nir-vs-ftnir.html",
            title: "NIR vs. FT-NIR: What’s the Difference — and Why It Matters for Inline Process Control",
            image: "images/blog_nir_vs_ftnir.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "How scanning-grating, diode-array and Fourier-transform NIR analyzers produce a spectrum, what the throughput, multiplex and wavelength-axis advantages really buy, and which trade-offs decide an inline application."
            },
            {
            url: "blog-inline-atline-offline.html",
            title: "Inline vs. At-Line vs. Off-Line Analysis: Which Approach Is Right for Your Production Line?",
            image: "images/blog_inline_atline.webp",
            industry: "food-feed",
            type: "GUIDE",
            snippet: "How the FDA PAT guidance defines at-line, on-line and in-line measurement, what each location trades away in delay, sampling error and validation effort, and how to choose the arrangement a production line actually needs."
            },
            {
            url: "blog-hidden-costs-lab-qc.html",
            title: "The Hidden Costs of Lab-Based Quality Control in Food and Feed Manufacturing",
            image: "images/blog_hidden_costs.webp",
            industry: "food-feed",
            type: "ARTICLE",
            snippet: "Result latency, sampling error, over-formulation and reference-method chemistry each carry a cost that never appears on the laboratory budget; what the literature says, and where process NIR fits."
            },
            {
            url: "blog-plc-scada-integration.html",
            title: "How NIR Analyzers Integrate with PLC and SCADA Systems: A Practical Overview",
            image: "images/blog_plc_scada.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "The integration options for inline NIR results: field protocols from the current loop to OPC UA, the value-status-timestamp record, where latency comes from, and how alarms, historians and cybersecurity are handled."
            },
            {
            url: "blog-5-questions-buying-ftnir.html",
            title: "5 Questions to Ask Before Buying an Inline NIR Analyzer",
            image: "images/blog_buying_guide.webp",
            industry: "general-tech",
            type: "GUIDE",
            snippet: "A vendor-neutral checklist for buying an inline NIR analyzer: measurability and accuracy, the sample interface, calibration ownership, data integration and lifecycle validation."
            }
        ];

        // Get current filename from URL path
        const currentPath = window.location.pathname;
        const currentFilename = currentPath.split('/').pop() || '';

        // Find the current blog post entry
        const currentBlog = BLOG_POSTS.find(post => post.url === currentFilename);
        if (!currentBlog) return;

        const currentIndustry = currentBlog.industry;

        // Filter out current post
        const otherPosts = BLOG_POSTS.filter(post => post.url !== currentFilename);

        // Prioritize same-industry posts
        let selectedRecommendations = otherPosts.filter(post => post.industry === currentIndustry);

        // Fallback to general-tech if we have fewer than 4 posts
        if (selectedRecommendations.length < 4) {
            const generalFallbacks = otherPosts.filter(
                post => post.industry === 'general-tech' && !selectedRecommendations.includes(post)
            );
            selectedRecommendations = selectedRecommendations.concat(generalFallbacks).slice(0, 4);
        }

        // Final safety fallback to any other industry if we still don't have 4 posts
        if (selectedRecommendations.length < 4) {
            const remainingNeeded = 4 - selectedRecommendations.length;
            const extraFallbacks = otherPosts.filter(post => !selectedRecommendations.includes(post));
            selectedRecommendations = selectedRecommendations.concat(extraFallbacks.slice(0, remainingNeeded));
        }

        // Limit to exactly 4 items
        selectedRecommendations = selectedRecommendations.slice(0, 4);

        // Render recommendations
        gridContainer.className = 'grid grid-4';
        gridContainer.innerHTML = '';

        selectedRecommendations.forEach(post => {
            let btnText = 'Read Article';
            if (post.type === 'WHITE PAPER') btnText = 'Read White Paper';
            else if (post.type === 'GUIDE') btnText = 'Read Guide';
            else if (post.type === 'CASE STUDY') btnText = 'Read Case Study';

            gridContainer.innerHTML += `
                <div class="card" onclick="window.location.href='${post.url}';" style="cursor: pointer; padding: 0; overflow: hidden; display: flex; flex-direction: column; height: 100%;">
                    <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 180px; object-fit: cover; border-bottom: 1px solid var(--border-color);">
                    <div style="padding: 1.75rem; display: flex; flex-direction: column; flex-grow: 1;">
                        <span style="font-size: 0.75rem; font-weight: bold; color: var(--accent-grey); margin-bottom: 0.5rem; display: block;">${post.type}</span>
                        <h4 style="font-size: 1.15rem; margin-bottom: 0.75rem; line-height: 1.3; margin-top: 0;"><a href="${post.url}" style="color: var(--accent-black); text-decoration: none;">${post.title}</a></h4>
                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1.5rem; flex-grow: 1; line-height: 1.5;">${post.snippet}</p>
                        <a href="${post.url}" class="btn-text" style="font-size: 0.85rem; align-self: flex-start; margin-top: auto;">${btnText}</a>
                    </div>
                </div>
            `;
        });

        // Add a "Browse All Publications" button below the grid
        const parentElement = gridContainer.parentElement;
        let browseAllBtn = parentElement.querySelector('.read-next-browse-btn');
        if (!browseAllBtn) {
            browseAllBtn = document.createElement('div');
            browseAllBtn.className = 'read-next-browse-btn';
            browseAllBtn.style.marginTop = '2.5rem';
            browseAllBtn.innerHTML = `
                <a href="knowledge-blogs.html" class="btn btn-primary" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                    Browse All Publications
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </a>
            `;
            gridContainer.after(browseAllBtn);
        }
    }
});


/* ==========================================================================
   Laser Animation Logic for Hero Section
   ========================================================================= */
function initLaserAnimation() {
    const lens = document.getElementById('lens-point');
    const pathScatter = document.getElementById('path-scatter');
    const pathGlow = document.getElementById('path-glow');
    const pathCore = document.getElementById('path-core');
    
    // Check if we are on the page with the laser
    if (!lens || !pathScatter) return;

    function updateLaserPath() {
        const rect = lens.getBoundingClientRect();
        
        // Exact center of the diode
        const startX = rect.left + (rect.width / 2);
        const startY = rect.top + (rect.height / 2);
        
        const w = window.innerWidth;
        const h = window.innerHeight;

        // Mathematical alignment: The device is rotated 55 degrees for steeper bounces.
        const angleDeg = 55;
        const slope = Math.tan(angleDeg * Math.PI / 180);

        let currentX = startX;
        let currentY = startY;
        let goingDown = true;
        
        let pathString = "M  + startX +   + startY + ";
        pathString = pathString.replace(/"/g, '');
        
        const sparks = [
            document.getElementById('spark-1'), 
            document.getElementById('spark-2'), 
            document.getElementById('spark-3'),
            document.getElementById('spark-4'),
            document.getElementById('spark-5')
        ];
        
        // Move all sparks off-screen initially
        sparks.forEach(s => { if(s) { s.style.left = '-1000px'; s.style.top = '-1000px'; } });
        let sparkIndex = 0;

        // Generate bounces mathematically until the beam leaves the screen width
        while(currentX < w + 500) {
            let targetY = goingDown ? (h - 20) : 20;
            let dy = Math.abs(targetY - currentY);
            let dx = dy / slope;
            
            currentX += dx;
            currentY = targetY;
            
            pathString += " L  + currentX +   + currentY + ";
            pathString = pathString.replace(/"/g, '');
            
            // Position spark at the bounce point
            if (sparkIndex < sparks.length && currentX < w + 100) {
                if (sparks[sparkIndex]) {
                    sparks[sparkIndex].style.left = currentX + 'px';
                    sparks[sparkIndex].style.top = currentY + 'px';
                }
                sparkIndex++;
            }
            
            goingDown = !goingDown;
        }

        pathScatter.setAttribute('d', pathString);
        pathGlow.setAttribute('d', pathString);
        pathCore.setAttribute('d', pathString);
    }

    window.addEventListener('resize', updateLaserPath);
    // Initial draw
    setTimeout(updateLaserPath, 100);
}

// Initialize when DOM is fully loaded
document.addEventListener('DOMContentLoaded', initLaserAnimation);

// 11.11.2026: 'Talk to a Specialist' yan sekmesi ve kaydirma CTA'si kaldirildi (USTECH Asistani ayni isi yapiyor).
// Silinen kod: _arsiv/uzman_sekmesi_20261111.js

// =====================================================================
// 19. Erisilebilirlik (11.11.2026): icerige atla, menu rolleri, klavyeyle acilir menuler.
// Calisma zamaninda eklenir; bloglar dahil tum sayfalarda aynidir.
// =====================================================================
(function () {
    function kur() {
        var main = document.querySelector('main') || document.querySelector('.main-content');
        if (main && !document.querySelector('.skip-link')) {
            if (!main.id) main.id = 'main-content';
            main.setAttribute('tabindex', '-1');
            var atla = document.createElement('a');
            atla.className = 'skip-link';
            atla.href = '#' + main.id;
            atla.textContent = ui('skip_link');
            atla.addEventListener('click', function (e) {
                e.preventDefault();
                main.focus({ preventScroll: true });
                main.scrollIntoView();
            });
            document.body.insertBefore(atla, document.body.firstChild);
        }

        var nav = document.querySelector('header .nav-container');
        if (nav) {
            nav.setAttribute('role', 'navigation');
            nav.setAttribute('aria-label', ui('main_nav'));
        }

        var dugme = document.querySelector('.nav-toggle');
        var liste = document.querySelector('.nav-links');
        if (dugme && liste) {
            dugme.setAttribute('aria-expanded', 'false');
            dugme.addEventListener('click', function () {
                setTimeout(function () {
                    dugme.setAttribute('aria-expanded', liste.classList.contains('active') ? 'true' : 'false');
                }, 0);
            });
        }

        Array.prototype.forEach.call(document.querySelectorAll('.nav-item.has-dropdown'), function (item) {
            var link = item.querySelector('.nav-link');
            var menu = item.querySelector('.dropdown-menu');
            if (!link || !menu) return;
            var kapaliTut = false;
            link.setAttribute('aria-haspopup', 'true');
            link.setAttribute('aria-expanded', 'false');
            if (link.classList.contains('lang-toggle')) {
                link.setAttribute('role', 'button');
                link.setAttribute('aria-label', ui('lang_select'));
            }
            function ac(v) {
                item.classList.toggle('kb-open', v);
                link.setAttribute('aria-expanded', v ? 'true' : 'false');
            }
            function ogeler() {
                return Array.prototype.slice.call(menu.querySelectorAll('a'));
            }
            item.addEventListener('mouseenter', function () { link.setAttribute('aria-expanded', 'true'); });
            item.addEventListener('mouseleave', function () {
                if (!item.classList.contains('kb-open')) link.setAttribute('aria-expanded', 'false');
            });
            item.addEventListener('focusin', function () { if (!kapaliTut) ac(true); });
            item.addEventListener('focusout', function (e) {
                if (!item.contains(e.relatedTarget)) { kapaliTut = false; ac(false); }
            });
            link.addEventListener('click', function () {
                // mobilde mevcut kod .active sinifini degistirir; durumu ondan oku
                setTimeout(function () {
                    if (window.innerWidth <= 768) link.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');
                }, 0);
            });
            item.addEventListener('keydown', function (e) {
                var o = ogeler();
                var i = o.indexOf(document.activeElement);
                if (e.key === 'Escape') {
                    kapaliTut = true;
                    ac(false);
                    link.focus();
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    kapaliTut = false;
                    ac(true);
                    (o[i + 1] || o[0]).focus();
                } else if (e.key === 'ArrowUp' && i >= 0) {
                    e.preventDefault();
                    (o[i - 1] || link).focus();
                }
            });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur);
    else kur();
})();

// YENI-ALANLAR:BAS (i18n/yeni_alanlar_stil.py uretir; elle duzenleme)
// =====================================================================
// 20. Yeni alanlar (12.11.2026): urun galerisi buyutme penceresi + kisa video donguleri.
// Alanlarin HTML'i i18n/yeni_alanlar.py ile uretilir; veri yoksa sayfada hic yer almaz.
// =====================================================================
(function () {
    function kur() {
        var ogeler = Array.prototype.slice.call(document.querySelectorAll('.ya-galeri-oge[href]'));
        Array.prototype.forEach.call(document.querySelectorAll('.ya-galeri-serit'), seritKur);
        if (ogeler.length) {
            var kutu = null, resim, sayac, sira = 0, donus = null, x0 = null;
            var OK_SOL = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';
            var OK_SAG = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';
            var CARPI = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line></svg>';
            function dugme(sinif, ad, ic, is) {
                var b = document.createElement('button');
                b.type = 'button'; b.className = sinif; b.setAttribute('aria-label', ad); b.innerHTML = ic;
                b.addEventListener('click', function (e) { e.stopPropagation(); is(); });
                return b;
            }
            function goster(i) {
                sira = (i + ogeler.length) % ogeler.length;
                var kucuk = ogeler[sira].querySelector('img');
                resim.src = ogeler[sira].getAttribute('href');
                resim.alt = kucuk ? kucuk.alt : '';
                sayac.textContent = (sira + 1) + ' / ' + ogeler.length;
            }
            function kapat() {
                if (!kutu || kutu.hidden) return;
                kutu.hidden = true;
                document.body.classList.remove('ya-isik-acik');
                if (donus) donus.focus();
            }
            function olustur() {
                kutu = document.createElement('div');
                kutu.className = 'ya-isik'; kutu.hidden = true;
                kutu.setAttribute('role', 'dialog'); kutu.setAttribute('aria-modal', 'true');
                resim = document.createElement('img');
                sayac = document.createElement('div'); sayac.className = 'ya-isik-sayac';
                var k = dugme('ya-isik-kapat', ui('gal_close'), CARPI, kapat);
                kutu.appendChild(resim); kutu.appendChild(sayac); kutu.appendChild(k);
                if (ogeler.length > 1) {
                    kutu.appendChild(dugme('ya-isik-once', ui('gal_prev'), OK_SOL, function () { goster(sira - 1); }));
                    kutu.appendChild(dugme('ya-isik-sonra', ui('gal_next'), OK_SAG, function () { goster(sira + 1); }));
                }
                kutu.addEventListener('click', function (e) { if (e.target === kutu) kapat(); });
                kutu.addEventListener('keydown', function (e) {
                    if (e.key === 'Escape') kapat();
                    else if (e.key === 'ArrowLeft') goster(sira - 1);
                    else if (e.key === 'ArrowRight') goster(sira + 1);
                    else if (e.key === 'Tab') {
                        var d = Array.prototype.slice.call(kutu.querySelectorAll('button'));
                        var n = d.indexOf(document.activeElement);
                        e.preventDefault();
                        d[(n + (e.shiftKey ? -1 : 1) + d.length) % d.length].focus();
                    }
                });
                kutu.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
                kutu.addEventListener('touchend', function (e) {
                    if (x0 === null) return;
                    var dx = e.changedTouches[0].clientX - x0; x0 = null;
                    if (Math.abs(dx) > 45 && ogeler.length > 1) goster(sira + (dx < 0 ? 1 : -1));
                }, { passive: true });
                document.body.appendChild(kutu);
            }
            ogeler.forEach(function (a, i) {
                a.addEventListener('click', function (e) {
                    e.preventDefault();
                    if (!kutu) olustur();
                    donus = a;
                    goster(i);
                    kutu.hidden = false;
                    document.body.classList.add('ya-isik-acik');
                    kutu.querySelector('.ya-isik-kapat').focus();
                });
            });
        }

        // kisa donguler: gorunur olunca oynar, cikinca durur (GIF yerine; sessiz)
        var dongu = document.querySelectorAll('video[data-ya-dongu]');
        if (dongu.length && 'IntersectionObserver' in window &&
            !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            var goz = new IntersectionObserver(function (kayit) {
                kayit.forEach(function (k) {
                    if (k.isIntersecting) { var p = k.target.play(); if (p && p.catch) p.catch(function () {}); }
                    else k.target.pause();
                });
            }, { threshold: 0.35 });
            Array.prototype.forEach.call(dongu, function (v) { goz.observe(v); });
        } else {
            Array.prototype.forEach.call(dongu, function (v) { v.setAttribute('controls', ''); });
        }
    }
    // galeri seridi: fareyle surukleme + yanlardaki oklar (ana sayfa "Our Solutions" seridi gibi)
    function seritKur(serit) {
        var kap = serit.parentNode, basla = null, ilk = 0, surukledi = false;
        var SOL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>';
        var SAG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
        function adim() { var o = serit.querySelector('.ya-galeri-oge'); return o ? o.offsetWidth + 24 : 460; }
        function ok(sinif, ad, ic, yon) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'blog-slider-nav-btn ya-galeri-ok ' + sinif; b.setAttribute('aria-label', ad); b.innerHTML = ic;
            b.addEventListener('click', function () { serit.scrollLeft += yon * adim(); });
            kap.appendChild(b);
            return b;
        }
        var once = ok('ya-galeri-ok-once', ui('gal_prev'), SOL, -1);
        var sonra = ok('ya-galeri-ok-sonra', ui('gal_next'), SAG, 1);
        function durum() {
            var en = serit.scrollWidth - serit.clientWidth;
            once.disabled = serit.scrollLeft <= 5;
            sonra.disabled = serit.scrollLeft >= en - 5;
        }
        serit.addEventListener('scroll', durum, { passive: true });
        window.addEventListener('resize', durum);
        setTimeout(durum, 100);
        serit.addEventListener('mousedown', function (e) {
            if (e.button !== 0) return;
            basla = e.pageX; ilk = serit.scrollLeft; surukledi = false;
            serit.classList.add('ya-surukle');
        });
        window.addEventListener('mousemove', function (e) {
            if (basla === null) return;
            var dx = e.pageX - basla;
            if (Math.abs(dx) > 8) surukledi = true;
            if (surukledi) { e.preventDefault(); serit.scrollLeft = ilk - dx; }
        });
        window.addEventListener('mouseup', function () {
            if (basla === null) return;
            basla = null; serit.classList.remove('ya-surukle');
        });
        // surukleme bitince fotograf acilmasin
        serit.addEventListener('click', function (e) {
            if (surukledi) { e.preventDefault(); e.stopPropagation(); surukledi = false; }
        }, true);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur);
    else kur();
})();
// YENI-ALANLAR:SON
