/* =====================================================================
   USTECH Asistani (09-10.11.2026) -- DENEME SURUMU, canliya alinmadi.
   - Tamamen tarayicida calisir; dis hizmet YOK (tek istisna: "uzmana ilet"
     gonderimi, iletisim formunun da kullandigi Web3Forms).
   - Durust kimlik: otomatik asistan; sahte temsilci / "yaziyor..." yok.
   - Yanitlar yalniz sitenin kendi icerigi: SSS (faq.html JSON-LD, ziyaretci
     dilinde), arama dizini (SEARCH_I18N / searchDb), urun aciklamalari.
   - Gizli urunler (SamplePrep, ProLine17ES) hicbir kosulda onerilmez:
     IZINLI_SAYFALAR beyaz listesi. Portal ve Kalibrasyon Modelleri 29.12.2026'da acildi.
   - Yerel deneme kipinde (localhost) e-posta GONDERILMEZ; gercek gonderim
     icin adrese ?asistan_gercek=1 eklenir.
   - Yukleyici app.js icinde (bolum 18); canliya alirken oradaki localhost
     kilidi kaldirilir ve sync_to_github.py HOLD_LOCAL'dan bu iki dosya cikar.
   ===================================================================== */
(function () {
    'use strict';
    if (window.__ustechAssistant) return;
    window.__ustechAssistant = true;

    var SCRIPT = document.currentScript;
    var BASE = (SCRIPT && SCRIPT.src) ? SCRIPT.src.replace(/[^\/]*(\?.*)?$/, '') : '/';
    var LANGS = ['en', 'tr', 'fr', 'de', 'es', 'ar', 'zh'];
    var LANG = (function () {
        var l = ((document.documentElement && document.documentElement.lang) || 'en').toLowerCase().slice(0, 2);
        return LANGS.indexOf(l) >= 0 ? l : 'en';
    })();
    var RTL = LANG === 'ar';
    var YEREL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    var GERCEK_GONDER = !YEREL || /[?&]asistan_gercek=1\b/.test(location.search);
    var WEB3FORMS_KEY = '2791c5d7-ecdd-4b3e-90fa-f6e33964a84d'; // iletisim formuyla ayni adres (info@)
    var DEPO = 'ustech_asistan_v1';

    function sayfaUrl(sayfa) {
        return BASE + (LANG === 'en' ? '' : LANG + '/') + sayfa;
    }

    /* ------------------------------------------------------------------ */
    /* Metinler                                                            */
    /* ------------------------------------------------------------------ */
    var T = {
        en: {
            label: 'How can we help you?', title: 'USTECH Assistant',
            sub: 'Automated assistant · Our experts reply within 1 business day',
            greet: "Hello! I'm USTECH's automated assistant. I can help you choose a product, request a quote, get technical support or find answers to common questions. I can also pass your request to our experts, who reply within 1 business day.",
            m_product: 'Find the right product', m_quote: 'Request a quote', m_support: 'Get technical support',
            m_software: 'Download software', m_faq: 'Browse common questions', m_expert: 'Message an expert',
            pf_q: 'What would you like to do?',
            pf_inline: 'Continuous measurement on the production line (inline)',
            pf_lab: 'Lab analysis of grain, feed or forage',
            pf_field: 'Handheld on-site measurement in the field', pf_mill: 'Grind samples before analysis', pf_starch: 'Measure damaged starch in flour',
            pf_model: 'Build calibration models (software)', pf_ready: 'See calibration models by product', pf_portal: 'Manage measurements and licenses online (Portal)',
            pg_kalib: 'Our calibration models are listed by product, with the parameters each one covers. If your product is not on the list, we can develop a model with your samples:',
            pg_portal: 'The USTECH Portal keeps your measurement records, calibration methods, devices, licenses and users under one account:', pg_giris: 'Sign In to the Portal',
            pf_plc: 'Connect analyzer results to PLC/SCADA',
            pf_unsure: "I'm not sure, show me by industry",
            pf_res: 'These products may fit your needs:',
            pf_inline_note: 'We have three inline analyzers. Which one fits depends on your product and line, so tell us about your application and our experts will recommend one.',
            pf_lab_note: 'Tornado+ can grind your samples before analysis.',
            sec_q: 'Which industry are you in?', sec_food: 'Food & feed', sec_dairy: 'Dairy', sec_chem: 'Chemical & pharmaceutical', sec_other: 'Other',
            sec_res: 'This page shows our solutions for your industry:',
            sec_other_txt: 'Tell us about your process and our experts will help you find the right solution.',
            q_prod: 'Which product are you interested in?', unsure: 'Not sure yet',
            q_app: 'What would you like to measure, and in which material? Please describe it briefly (e.g. moisture and fat in milk powder).',
            s_prod: 'Which product do you need support with?',
            s_serial: 'What is the serial number of the device? If you do not know it, press "Skip".',
            s_issue: 'Please briefly describe the issue.',
            e_msg: 'Please write your message:',
            f_intro: 'Leave your contact details and our experts will get back to you within 1 business day.',
            f_name: 'Full name', f_email: 'Email', f_company: 'Company', f_country: 'Country',
            f_consent: 'I agree that my details are processed to handle this request.', f_privacy: 'Privacy Policy',
            f_send: 'Send', f_cancel: 'Cancel',
            f_err_req: 'Please fill in your name and email and tick the consent box.', f_err_email: 'Please enter a valid email address.',
            sending: 'Sending…',
            ok: 'Thank you! Your request has been passed to our experts. We will reply within 1 business day to this email address:\n{email}',
            fail: 'Your request could not be sent. Please try again or use the form on our contact page.',
            test: '(Local test: no email was sent.)',
            contact: 'Contact page',
            sw_txt: 'You can download the latest versions of our software from the download section on each product page:',
            faq_intro: 'Here are some of the most frequently asked questions. You can also type your own question below.',
            faq_err: 'The questions could not be loaded. You can view them on our FAQ page:', faq_page: 'FAQ page',
            found_faq: 'From our frequently asked questions:', found_pages: 'Related pages:',
            none: "I couldn't find a ready answer to this on our website. Shall I pass your question to our experts?",
            helped: 'Did this help? If not, I can pass your question to our experts.',
            mobile_txt: "ProChem Mobile is the app for the TrueLine 17EC handheld analyzer. Support, privacy and account deletion information is available here (these pages are in English):",
            improve: "Send my question to help improve the assistant", improve_thanks: "Thank you! Your question was sent to our team, without your contact details, so we can improve the answers.", sec_where: "Where would you measure?", sec_hand: "Handheld measurement on site", sec_lab: "Laboratory or at-line analysis", sec_lab_expert: "For laboratory or at-line measurement in this industry, our experts will recommend the right model for your samples:", sec_hand_dairy: "TrueLine 17EC is used for rapid spot checks, for example of finished milk powder.", sec_hand_chem: "TrueLine 17EC is used for raw material identification, together with caliX calibration models.",
            yes_send: 'Yes, pass it to an expert', price: 'Prices depend on the application and instrument configuration, so they are not listed on our website. I can pass your quote request to our experts:', intent: 'I can take you to the right place for this:', fwd: 'Pass my question to an expert', to_expert: 'Ask an expert', menu: 'Main menu', skip: 'Skip',
            restart: 'New conversation', close: 'Close', input: 'Type your question…', send_aria: 'Send',
            foot: 'Answers are based on the information on our website.',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "Compare analyzers", cmp_q1: "Which analyzer would you like to compare?", cmp_q2: "Which one should I compare it with?", cmp_all: "All inline analyzers", cmp_res: "Here is a side-by-side comparison:", cmp_note: "Values come from our product pages and brochures. “–” means it is not stated there.", cmp_other: "These products do different jobs:", c_use: "Where it is used", c_tech: "Technology", c_wave: "Wavelength range", c_time: "Analysis time", c_temp: "Operating temperature", c_ip: "Protection rating", c_conn: "Connection", c_size: "Dimensions", c_weight: "Weight", u_inline: "Production line (inline)", u_lab: "Laboratory / at-line", u_hand: "Handheld, on site", found_blog: "From our blog:", human: "Of course. Write your message here and I will pass it to our experts.", contact_txt: "You can reach us by email or through the contact page.\nEmail: {email}\nAddress: {adres}", bro_txt: "You can open the brochure here:", bro_pdf: "Brochure (PDF, in English)", ctx_prod: "You are on the {u} page. What would you like to do?", ctx_quote: "Get a quote for {u}", ctx_sec: "Find a device for this industry", ctx_blog: "Ask an expert about this topic", q_method: "How do you measure this today?", qm_lab: "In our own laboratory", qm_ext: "At an external laboratory", qm_nir: "With an NIR instrument", qm_none: "We do not measure it yet",
            you: 'You'
        },
        tr: {
            label: 'Size nasıl yardımcı olabiliriz?', title: 'USTECH Asistanı',
            sub: 'Otomatik asistan · Uzmanlarımız 1 iş günü içinde dönüş yapar',
            greet: 'Merhaba! Ben USTECH\'in otomatik asistanıyım. Ürün seçimi, teklif, teknik destek ve sık sorulan sorular konusunda yardımcı olabilirim. Dilerseniz talebinizi uzmanlarımıza iletirim; 1 iş günü içinde size dönüş yapılır.',
            m_product: 'Ürün seçimi', m_quote: 'Teklif talebi', m_support: 'Teknik destek ve servis',
            m_software: 'Yazılım indirme', m_faq: 'Sık sorulan sorular', m_expert: 'Uzmana mesaj',
            pf_q: 'Ne yapmak istiyorsunuz?',
            pf_inline: 'Üretim hattında sürekli (hat içi) ölçüm',
            pf_lab: 'Laboratuvarda tahıl, yem veya kaba yem analizi',
            pf_field: 'Sahada, numunenin başında el tipi ölçüm', pf_mill: 'Analiz öncesi numune öğütme', pf_starch: 'Undaki hasarlı nişastayı ölçme',
            pf_model: 'Kalibrasyon modeli geliştirme (yazılım)', pf_ready: 'Ürüne göre kalibrasyon modelleri', pf_portal: 'Ölçümleri ve lisansları tarayıcıdan yönetme (Portal)',
            pg_kalib: 'Kalibrasyon modellerimiz, kapsadıkları parametrelerle birlikte ürüne göre listelenir. Ürününüz listede yoksa numunelerinizle bir model geliştirebiliriz:',
            pg_portal: 'USTECH Portalı ölçüm kayıtlarınızı, kalibrasyon metotlarınızı, cihazlarınızı, lisanslarınızı ve kullanıcılarınızı tek hesapta toplar:', pg_giris: 'Portala Giriş Yapın',
            pf_plc: 'Analizör sonuçlarını PLC/SCADA\'ya bağlama',
            pf_unsure: 'Emin değilim, sektörüme göre bakalım',
            pf_res: 'Şu ürünler ihtiyacınıza uygun olabilir:',
            pf_inline_note: 'Üç hat içi analizörümüz var. Hangisinin uygun olduğu ürününüze ve hattınıza bağlı; uygulamanızı yazarsanız uzmanlarımız öneride bulunur.',
            pf_lab_note: 'Numunelerinizi analizden önce Tornado+ ile öğütebilirsiniz.',
            sec_q: 'Hangi sektördesiniz?', sec_food: 'Gıda ve yem', sec_dairy: 'Süt ve süt ürünleri', sec_chem: 'Kimya ve ilaç', sec_other: 'Diğer',
            sec_res: 'Sektörünüze yönelik çözümlerimiz bu sayfada:',
            sec_other_txt: 'Prosesinizi anlatırsanız uzmanlarımız doğru çözümü bulmanıza yardımcı olur.',
            q_prod: 'Hangi ürünle ilgileniyorsunuz?', unsure: 'Henüz emin değilim',
            q_app: 'Hangi üründe neyi ölçmek istiyorsunuz? Kısaca yazın (örn. süt tozunda nem ve yağ).',
            s_prod: 'Hangi ürün için destek istiyorsunuz?',
            s_serial: 'Cihazın seri numarası nedir? Bilmiyorsanız “Atla” düğmesine basın.',
            s_issue: 'Sorunu kısaca anlatır mısınız?',
            e_msg: 'Mesajınızı yazın:',
            f_intro: 'İletişim bilgilerinizi bırakın, uzmanlarımız 1 iş günü içinde size dönüş yapsın.',
            f_name: 'Ad Soyad', f_email: 'E-posta', f_company: 'Şirket', f_country: 'Ülke',
            f_consent: 'Bilgilerimin bu talebin yanıtlanması için işlenmesini kabul ediyorum.', f_privacy: 'Gizlilik Politikası',
            f_send: 'Gönder', f_cancel: 'Vazgeç',
            f_err_req: 'Lütfen adınızı ve e-postanızı yazıp onay kutusunu işaretleyin.', f_err_email: 'Lütfen geçerli bir e-posta adresi girin.',
            sending: 'Gönderiliyor…',
            ok: 'Teşekkürler! Talebiniz uzmanlarımıza iletildi. 1 iş günü içinde aşağıdaki e-posta adresine dönüş yapacağız:\n{email}',
            fail: 'Talebiniz gönderilemedi. Lütfen tekrar deneyin ya da iletişim sayfamızdaki formu kullanın.',
            test: '(Yerel deneme: e-posta gönderilmedi.)',
            contact: 'İletişim sayfası',
            sw_txt: 'Yazılımlarımızın en güncel sürümlerini ürün sayfalarındaki indirme bölümünden alabilirsiniz:',
            faq_intro: 'Sık sorulan sorulardan bazıları aşağıda. Kendi sorunuzu da yazabilirsiniz.',
            faq_err: 'Sorular yüklenemedi. SSS sayfamızdan bakabilirsiniz:', faq_page: 'SSS sayfası',
            found_faq: 'Sık sorulan sorulardan:', found_pages: 'İlgili sayfalar:',
            none: 'Bu konuda sitemizde hazır bir yanıt bulamadım. Sorunuzu uzmanlarımıza iletmemi ister misiniz?',
            helped: 'Bu bilgiler işinize yaradı mı? Yaramadıysa sorunuzu uzmanlarımıza iletebilirim.',
            mobile_txt: "ProChem Mobile, TrueLine 17EC el tipi analizörünün uygulamasıdır. Destek, gizlilik ve hesap silme bilgilerine buradan ulaşabilirsiniz (bu sayfalar İngilizcedir):",
            improve: "Sorumu asistanı geliştirmek için gönder", improve_thanks: "Teşekkürler! Sorunuz, yanıtlarımızı geliştirebilmemiz için iletişim bilgileriniz olmadan ekibimize iletildi.", sec_where: "Ölçümü nerede yapardınız?", sec_hand: "Sahada el tipi ölçüm", sec_lab: "Laboratuvarda veya hat başında analiz", sec_lab_expert: "Bu sektörde laboratuvar veya hat kenarı ölçüm için uzmanlarımız numuneleriniz için doğru modeli önerecektir:", sec_hand_dairy: "TrueLine 17EC, örneğin hazır süt tozunun hızlı kontrollerinde kullanılır.", sec_hand_chem: "TrueLine 17EC, caliX kalibrasyon modelleriyle birlikte hammadde tanımlamada kullanılır.",
            yes_send: 'Evet, uzmana ilet', price: 'Fiyatlar uygulamaya ve cihaz yapılandırmasına göre belirlendiği için sitemizde yer almıyor. Teklif talebinizi uzmanlarımıza iletebilirim:', intent: 'Bu konuda sizi doğru yere yönlendirebilirim:', fwd: 'Sorumu uzmana ilet', to_expert: 'Uzmana sorun', menu: 'Ana menü', skip: 'Atla',
            restart: 'Yeni konuşma', close: 'Kapat', input: 'Sorunuzu yazın…', send_aria: 'Gönder',
            foot: 'Yanıtlar sitemizdeki bilgilere dayanır.',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "Analizörleri karşılaştır", cmp_q1: "Hangi analizörü karşılaştırmak istersiniz?", cmp_q2: "Hangisiyle karşılaştırayım?", cmp_all: "Tüm hat içi analizörler", cmp_res: "Yan yana karşılaştırma:", cmp_note: "Değerler ürün sayfalarımızdan ve broşürlerimizden alınmıştır. “–” işareti, orada belirtilmediğini gösterir.", cmp_other: "Bu ürünler farklı işler yapar:", c_use: "Kullanım yeri", c_tech: "Teknoloji", c_wave: "Dalga boyu aralığı", c_time: "Analiz süresi", c_temp: "Çalışma sıcaklığı", c_ip: "Koruma sınıfı", c_conn: "Bağlantı", c_size: "Boyutlar", c_weight: "Ağırlık", u_inline: "Üretim hattı (hat içi)", u_lab: "Laboratuvar / hat yanı", u_hand: "Sahada, el tipi", found_blog: "Blogumuzdan:", human: "Elbette. Mesajınızı buraya yazın, uzmanlarımıza ileteyim.", contact_txt: "Bize e-posta ile veya iletişim sayfasından ulaşabilirsiniz.\nE-posta: {email}\nAdres: {adres}", bro_txt: "Broşürü buradan açabilirsiniz:", bro_pdf: "Broşür (PDF, İngilizce)", ctx_prod: "{u} sayfasındasınız. Ne yapmak istersiniz?", ctx_quote: "{u} için teklif al", ctx_sec: "Bu sektöre uygun cihazı bul", ctx_blog: "Bu konuyu bir uzmana sor", q_method: "Bu ölçümü bugün nasıl yapıyorsunuz?", qm_lab: "Kendi laboratuvarımızda", qm_ext: "Dış laboratuvarda", qm_nir: "NIR cihazıyla", qm_none: "Henüz ölçmüyoruz",
            you: 'Siz'
        },
        fr: {
            label: 'Comment pouvons-nous vous aider ?', title: 'Assistant USTECH',
            sub: 'Assistant automatique · Nos experts répondent sous 1 jour ouvré',
            greet: "Bonjour ! Je suis l'assistant automatique d'USTECH. Je peux vous aider à choisir un produit, demander un devis, obtenir une assistance technique ou trouver des réponses aux questions fréquentes. Je peux aussi transmettre votre demande à nos experts, qui répondent sous 1 jour ouvré.",
            m_product: 'Trouver le bon produit', m_quote: 'Demander un devis', m_support: 'Obtenir une assistance technique',
            m_software: 'Télécharger les logiciels', m_faq: 'Consulter les questions fréquentes', m_expert: 'Écrire à un expert',
            pf_q: 'Que souhaitez-vous faire ?',
            pf_inline: 'Mesure continue sur la ligne de production (en ligne)',
            pf_lab: 'Analyse en laboratoire de céréales, d’aliments pour animaux ou de fourrages',
            pf_field: 'Mesure portable sur site, sur le terrain', pf_mill: 'Broyer les échantillons avant analyse', pf_starch: 'Mesurer l’amidon endommagé dans la farine',
            pf_model: 'Développer des modèles d’étalonnage (logiciel)', pf_ready: 'Voir les modèles d’étalonnage par produit', pf_portal: 'Gérer les mesures et les licences en ligne (Portail)',
            pg_kalib: 'Nos modèles d’étalonnage sont classés par produit, avec les paramètres couverts par chacun. Si votre produit ne figure pas dans la liste, nous pouvons développer un modèle avec vos échantillons :',
            pg_portal: 'Le portail USTECH réunit vos mesures, méthodes d’étalonnage, appareils, licences et utilisateurs dans un seul compte :', pg_giris: 'Se connecter au portail',
            pf_plc: 'Relier les résultats de l’analyseur à un API/SCADA',
            pf_unsure: 'Je ne sais pas, voyons par secteur',
            pf_res: 'Ces produits peuvent répondre à vos besoins :',
            pf_inline_note: 'Nous proposons trois analyseurs en ligne. Le choix dépend de votre produit et de votre ligne ; décrivez votre application et nos experts vous conseilleront.',
            pf_lab_note: 'Tornado+ permet de broyer vos échantillons avant l’analyse.',
            sec_q: 'Quel est votre secteur ?', sec_food: 'Agroalimentaire et alimentation animale', sec_dairy: 'Produits laitiers', sec_chem: 'Chimie et pharmacie', sec_other: 'Autre',
            sec_res: 'Nos solutions pour votre secteur sont présentées sur cette page :',
            sec_other_txt: 'Décrivez votre procédé et nos experts vous aideront à trouver la bonne solution.',
            q_prod: 'Quel produit vous intéresse ?', unsure: 'Je ne sais pas encore',
            q_app: 'Que souhaitez-vous mesurer, et dans quelle matière ? Décrivez-le brièvement (p. ex. humidité et matière grasse dans le lait en poudre).',
            s_prod: 'Pour quel produit avez-vous besoin d’assistance ?',
            s_serial: 'Quel est le numéro de série de l’appareil ? Si vous ne le connaissez pas, appuyez sur « Passer ».',
            s_issue: 'Pouvez-vous décrire brièvement le problème ?',
            e_msg: 'Écrivez votre message :',
            f_intro: 'Laissez vos coordonnées et nos experts vous répondront sous 1 jour ouvré.',
            f_name: 'Nom et prénom', f_email: 'E-mail', f_company: 'Entreprise', f_country: 'Pays',
            f_consent: 'J’accepte que mes données soient traitées pour répondre à cette demande.', f_privacy: 'Politique de confidentialité',
            f_send: 'Envoyer', f_cancel: 'Annuler',
            f_err_req: 'Veuillez indiquer votre nom et votre e-mail et cocher la case de consentement.', f_err_email: 'Veuillez saisir une adresse e-mail valide.',
            sending: 'Envoi en cours…',
            ok: 'Merci ! Votre demande a été transmise à nos experts. Nous vous répondrons sous 1 jour ouvré à l’adresse suivante :\n{email}',
            fail: 'Votre demande n’a pas pu être envoyée. Veuillez réessayer ou utiliser le formulaire de notre page contact.',
            test: '(Test local : aucun e-mail envoyé.)',
            contact: 'Page contact',
            sw_txt: 'Vous pouvez télécharger les dernières versions de nos logiciels dans la section de téléchargement de chaque page produit :',
            faq_intro: 'Voici quelques-unes des questions les plus fréquentes. Vous pouvez aussi saisir votre propre question ci-dessous.',
            faq_err: 'Les questions n’ont pas pu être chargées. Consultez notre page FAQ :', faq_page: 'Page FAQ',
            found_faq: 'Dans nos questions fréquentes :', found_pages: 'Pages associées :',
            none: 'Je n’ai pas trouvé de réponse toute faite sur notre site. Voulez-vous que je transmette votre question à nos experts ?',
            helped: 'Ces informations vous ont-elles été utiles ? Sinon, je peux transmettre votre question à nos experts.',
            mobile_txt: "ProChem Mobile est l’application de l’analyseur portable TrueLine 17EC. Vous trouverez ici les informations sur le support, la confidentialité et la suppression de compte (ces pages sont en anglais) :",
            improve: "Envoyer ma question pour aider à améliorer l’assistant", improve_thanks: "Merci ! Votre question a été transmise à notre équipe, sans vos coordonnées, afin que nous puissions améliorer les réponses.", sec_where: "Où effectueriez-vous la mesure ?", sec_hand: "Mesure portable sur site", sec_lab: "Analyse en laboratoire ou à proximité de la ligne (at-line)", sec_lab_expert: "Pour la mesure en laboratoire ou at-line dans ce secteur, nos experts vous recommanderont le modèle adapté à vos échantillons :", sec_hand_dairy: "Le TrueLine 17EC sert aux contrôles ponctuels rapides, par exemple du lait en poudre fini.", sec_hand_chem: "Le TrueLine 17EC sert à l’identification des matières premières, avec les modèles d’étalonnage caliX.",
            yes_send: 'Oui, transmettre à un expert', price: 'Les prix dépendent de l’application et de la configuration de l’appareil ; ils ne figurent donc pas sur notre site. Je peux transmettre votre demande de devis à nos experts :', intent: 'Je peux vous orienter vers la bonne démarche :', fwd: 'Transmettre ma question à un expert', to_expert: 'Demander à un expert', menu: 'Menu principal', skip: 'Passer',
            restart: 'Nouvelle conversation', close: 'Fermer', input: 'Saisissez votre question…', send_aria: 'Envoyer',
            foot: 'Les réponses reposent sur les informations de notre site.',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "Comparer les analyseurs", cmp_q1: "Quel analyseur souhaitez-vous comparer ?", cmp_q2: "Avec lequel dois-je le comparer ?", cmp_all: "Tous les analyseurs en ligne", cmp_res: "Voici une comparaison côte à côte :", cmp_note: "Les valeurs proviennent de nos pages produits et de nos brochures. « – » signifie que la donnée n’y figure pas.", cmp_other: "Ces produits remplissent des fonctions différentes :", c_use: "Lieu d’utilisation", c_tech: "Technologie", c_wave: "Plage de longueurs d’onde", c_time: "Durée d’analyse", c_temp: "Température de fonctionnement", c_ip: "Indice de protection", c_conn: "Connexion", c_size: "Dimensions", c_weight: "Poids", u_inline: "Ligne de production (en ligne)", u_lab: "Laboratoire / at-line", u_hand: "Portable, sur site", found_blog: "Sur notre blog :", human: "Bien sûr. Écrivez votre message ici et je le transmettrai à nos experts.", contact_txt: "Vous pouvez nous joindre par e-mail ou via la page contact.\nE-mail : {email}\nAdresse : {adres}", bro_txt: "Vous pouvez ouvrir la brochure ici :", bro_pdf: "Brochure (PDF, en anglais)", ctx_prod: "Vous êtes sur la page {u}. Que souhaitez-vous faire ?", ctx_quote: "Demander un devis pour {u}", ctx_sec: "Trouver un appareil pour ce secteur", ctx_blog: "Interroger un expert sur ce sujet", q_method: "Comment effectuez-vous cette mesure aujourd’hui ?", qm_lab: "Dans notre laboratoire", qm_ext: "Dans un laboratoire externe", qm_nir: "Avec un appareil NIR", qm_none: "Nous ne la mesurons pas encore",
            you: 'Vous'
        },
        de: {
            label: 'Wie können wir Ihnen helfen?', title: 'USTECH-Assistent',
            sub: 'Automatischer Assistent · Unsere Experten antworten innerhalb von 1 Werktag',
            greet: 'Hallo! Ich bin der automatische Assistent von USTECH. Ich helfe Ihnen bei der Produktauswahl, bei Angebotsanfragen, beim technischen Support und bei häufigen Fragen. Ich kann Ihre Anfrage auch an unsere Experten weiterleiten, die innerhalb von 1 Werktag antworten.',
            m_product: 'Passendes Produkt finden', m_quote: 'Angebot anfordern', m_support: 'Technischen Support anfragen',
            m_software: 'Software herunterladen', m_faq: 'Häufige Fragen ansehen', m_expert: 'Experten schreiben',
            pf_q: 'Was möchten Sie tun?',
            pf_inline: 'Kontinuierliche Messung in der Produktionslinie (inline)',
            pf_lab: 'Laboranalyse von Getreide, Futtermitteln oder Grundfutter',
            pf_field: 'Mobile Vor-Ort-Messung mit dem Handgerät', pf_mill: 'Proben vor der Analyse mahlen', pf_starch: 'Beschädigte Stärke im Mehl messen',
            pf_model: 'Kalibriermodelle entwickeln (Software)', pf_ready: 'Kalibriermodelle nach Produkt ansehen', pf_portal: 'Messungen und Lizenzen online verwalten (Portal)',
            pg_kalib: 'Unsere Kalibriermodelle sind nach Produkt aufgeführt, jeweils mit den erfassten Parametern. Steht Ihr Produkt nicht auf der Liste, können wir mit Ihren Proben ein Modell entwickeln:',
            pg_portal: 'Das USTECH Portal führt Ihre Messungen, Kalibriermethoden, Geräte, Lizenzen und Benutzer in einem Konto zusammen:', pg_giris: 'Im Portal anmelden',
            pf_plc: 'Analysatorergebnisse an SPS/SCADA anbinden',
            pf_unsure: 'Nicht sicher – nach Branche suchen',
            pf_res: 'Diese Produkte könnten zu Ihrem Bedarf passen:',
            pf_inline_note: 'Wir bieten drei Inline-Analysatoren an. Welcher passt, hängt von Ihrem Produkt und Ihrer Linie ab; beschreiben Sie Ihre Anwendung, und unsere Experten geben eine Empfehlung.',
            pf_lab_note: 'Mit Tornado+ können Sie Ihre Proben vor der Analyse mahlen.',
            sec_q: 'In welcher Branche sind Sie tätig?', sec_food: 'Lebens- und Futtermittel', sec_dairy: 'Milchwirtschaft', sec_chem: 'Chemie und Pharma', sec_other: 'Andere',
            sec_res: 'Unsere Lösungen für Ihre Branche finden Sie auf dieser Seite:',
            sec_other_txt: 'Beschreiben Sie Ihren Prozess, und unsere Experten helfen Ihnen, die passende Lösung zu finden.',
            q_prod: 'Für welches Produkt interessieren Sie sich?', unsure: 'Noch nicht sicher',
            q_app: 'Was möchten Sie in welchem Material messen? Bitte beschreiben Sie es kurz (z. B. Feuchte und Fett in Milchpulver).',
            s_prod: 'Für welches Produkt benötigen Sie Support?',
            s_serial: 'Wie lautet die Seriennummer des Geräts? Wenn Sie sie nicht kennen, klicken Sie auf „Überspringen“.',
            s_issue: 'Bitte beschreiben Sie das Problem kurz.',
            e_msg: 'Bitte schreiben Sie Ihre Nachricht:',
            f_intro: 'Hinterlassen Sie Ihre Kontaktdaten, und unsere Experten melden sich innerhalb von 1 Werktag.',
            f_name: 'Vor- und Nachname', f_email: 'E-Mail', f_company: 'Unternehmen', f_country: 'Land',
            f_consent: 'Ich bin einverstanden, dass meine Daten zur Bearbeitung dieser Anfrage verarbeitet werden.', f_privacy: 'Datenschutzerklärung',
            f_send: 'Senden', f_cancel: 'Abbrechen',
            f_err_req: 'Bitte geben Sie Namen und E-Mail an und setzen Sie das Häkchen zur Einwilligung.', f_err_email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
            sending: 'Wird gesendet…',
            ok: 'Vielen Dank! Ihre Anfrage wurde an unsere Experten weitergeleitet. Wir antworten Ihnen innerhalb von 1 Werktag an diese E-Mail-Adresse:\n{email}',
            fail: 'Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder nutzen Sie das Formular auf unserer Kontaktseite.',
            test: '(Lokaler Test: keine E-Mail gesendet.)',
            contact: 'Kontaktseite',
            sw_txt: 'Die neuesten Versionen unserer Software finden Sie im Download-Bereich der jeweiligen Produktseite:',
            faq_intro: 'Hier einige der häufigsten Fragen. Sie können Ihre eigene Frage auch unten eingeben.',
            faq_err: 'Die Fragen konnten nicht geladen werden. Sie finden sie auf unserer FAQ-Seite:', faq_page: 'FAQ-Seite',
            found_faq: 'Aus unseren häufigen Fragen:', found_pages: 'Passende Seiten:',
            none: 'Dazu habe ich auf unserer Website keine fertige Antwort gefunden. Soll ich Ihre Frage an unsere Experten weiterleiten?',
            helped: 'Hat Ihnen das geholfen? Falls nicht, leite ich Ihre Frage gern an unsere Experten weiter.',
            mobile_txt: "ProChem Mobile ist die App für den Handanalysator TrueLine 17EC. Informationen zu Support, Datenschutz und Kontolöschung finden Sie hier (diese Seiten sind auf Englisch):",
            improve: "Meine Frage senden, um den Assistenten zu verbessern", improve_thanks: "Vielen Dank! Ihre Frage wurde ohne Ihre Kontaktdaten an unser Team gesendet, damit wir die Antworten verbessern können.", sec_where: "Wo würden Sie messen?", sec_hand: "Mobile Messung vor Ort mit dem Handgerät", sec_lab: "Labor- oder At-line-Analyse", sec_lab_expert: "Für die Labor- oder At-line-Messung in dieser Branche empfehlen Ihnen unsere Experten das passende Modell für Ihre Proben:", sec_hand_dairy: "Der TrueLine 17EC wird für schnelle Stichprobenkontrollen eingesetzt, zum Beispiel von fertigem Milchpulver.", sec_hand_chem: "Der TrueLine 17EC wird zur Identifizierung von Rohstoffen zusammen mit caliX-Kalibrationsmodellen eingesetzt.",
            yes_send: 'Ja, an einen Experten weiterleiten', price: 'Die Preise hängen von der Anwendung und der Gerätekonfiguration ab und werden daher nicht auf unserer Website genannt. Ich kann Ihre Angebotsanfrage an unsere Experten weiterleiten:', intent: 'Dafür kann ich Sie an die richtige Stelle weiterleiten:', fwd: 'Frage an einen Experten weiterleiten', to_expert: 'Einen Experten fragen', menu: 'Hauptmenü', skip: 'Überspringen',
            restart: 'Neues Gespräch', close: 'Schließen', input: 'Ihre Frage eingeben…', send_aria: 'Senden',
            foot: 'Die Antworten beruhen auf den Informationen unserer Website.',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "Analysatoren vergleichen", cmp_q1: "Welchen Analysator möchten Sie vergleichen?", cmp_q2: "Womit soll ich ihn vergleichen?", cmp_all: "Alle Inline-Analysatoren", cmp_res: "Hier ist der direkte Vergleich:", cmp_note: "Die Werte stammen von unseren Produktseiten und aus unseren Broschüren. „–“ bedeutet, dass dort keine Angabe steht.", cmp_other: "Diese Produkte erfüllen unterschiedliche Aufgaben:", c_use: "Einsatzort", c_tech: "Technologie", c_wave: "Wellenlängenbereich", c_time: "Analysezeit", c_temp: "Betriebstemperatur", c_ip: "Schutzart", c_conn: "Anschluss", c_size: "Abmessungen", c_weight: "Gewicht", u_inline: "Produktionslinie (inline)", u_lab: "Labor / At-line", u_hand: "Handgerät, vor Ort", found_blog: "Aus unserem Blog:", human: "Gern. Schreiben Sie hier Ihre Nachricht, ich leite sie an unsere Experten weiter.", contact_txt: "Sie erreichen uns per E-Mail oder über die Kontaktseite.\nE-Mail: {email}\nAdresse: {adres}", bro_txt: "Hier können Sie die Broschüre öffnen:", bro_pdf: "Broschüre (PDF, auf Englisch)", ctx_prod: "Sie sind auf der Seite {u}. Was möchten Sie tun?", ctx_quote: "Angebot für {u} anfordern", ctx_sec: "Gerät für diese Branche finden", ctx_blog: "Einen Experten zu diesem Thema fragen", q_method: "Wie messen Sie das heute?", qm_lab: "In unserem eigenen Labor", qm_ext: "In einem externen Labor", qm_nir: "Mit einem NIR-Gerät", qm_none: "Wir messen es noch nicht",
            you: 'Sie'
        },
        es: {
            label: '¿Cómo podemos ayudarle?', title: 'Asistente USTECH',
            sub: 'Asistente automático · Nuestros expertos responden en 1 día hábil',
            greet: '¡Hola! Soy el asistente automático de USTECH. Puedo ayudarle a elegir un producto, solicitar un presupuesto, obtener soporte técnico o encontrar respuestas a preguntas frecuentes. También puedo enviar su solicitud a nuestros expertos, que responden en 1 día hábil.',
            m_product: 'Encontrar el producto adecuado', m_quote: 'Solicitar presupuesto', m_support: 'Obtener soporte técnico',
            m_software: 'Descargar software', m_faq: 'Ver preguntas frecuentes', m_expert: 'Escribir a un experto',
            pf_q: '¿Qué desea hacer?',
            pf_inline: 'Medición continua en la línea de producción (en línea)',
            pf_lab: 'Análisis de laboratorio de cereales, piensos o forrajes',
            pf_field: 'Medición portátil in situ, en campo', pf_mill: 'Moler muestras antes del análisis', pf_starch: 'Medir el almidón dañado en la harina',
            pf_model: 'Desarrollar modelos de calibración (software)', pf_ready: 'Ver modelos de calibración por producto', pf_portal: 'Gestionar mediciones y licencias en línea (Portal)',
            pg_kalib: 'Nuestros modelos de calibración se muestran por producto, con los parámetros que cubre cada uno. Si su producto no está en la lista, podemos desarrollar un modelo con sus muestras:',
            pg_portal: 'El Portal USTECH reúne sus mediciones, métodos de calibración, equipos, licencias y usuarios en una sola cuenta:', pg_giris: 'Iniciar sesión en el portal',
            pf_plc: 'Conectar los resultados del analizador a PLC/SCADA',
            pf_unsure: 'No estoy seguro, veamos por sector',
            pf_res: 'Estos productos pueden ajustarse a sus necesidades:',
            pf_inline_note: 'Tenemos tres analizadores en línea. Cuál es el adecuado depende de su producto y su línea; describa su aplicación y nuestros expertos le harán una recomendación.',
            pf_lab_note: 'Con Tornado+ puede moler sus muestras antes del análisis.',
            sec_q: '¿En qué sector trabaja?', sec_food: 'Alimentos y piensos', sec_dairy: 'Lácteos', sec_chem: 'Química y farmacia', sec_other: 'Otro',
            sec_res: 'En esta página encontrará nuestras soluciones para su sector:',
            sec_other_txt: 'Describa su proceso y nuestros expertos le ayudarán a encontrar la solución adecuada.',
            q_prod: '¿Qué producto le interesa?', unsure: 'Aún no lo sé',
            q_app: '¿Qué desea medir y en qué material? Descríbalo brevemente (p. ej., humedad y grasa en leche en polvo).',
            s_prod: '¿Para qué producto necesita soporte?',
            s_serial: '¿Cuál es el número de serie del equipo? Si no lo conoce, pulse «Omitir».',
            s_issue: '¿Puede describir brevemente el problema?',
            e_msg: 'Escriba su mensaje:',
            f_intro: 'Déjenos sus datos de contacto y nuestros expertos le responderán en 1 día hábil.',
            f_name: 'Nombre y apellidos', f_email: 'Correo electrónico', f_company: 'Empresa', f_country: 'País',
            f_consent: 'Acepto que mis datos se traten para gestionar esta solicitud.', f_privacy: 'Política de privacidad',
            f_send: 'Enviar', f_cancel: 'Cancelar',
            f_err_req: 'Indique su nombre y correo electrónico y marque la casilla de consentimiento.', f_err_email: 'Introduzca una dirección de correo electrónico válida.',
            sending: 'Enviando…',
            ok: '¡Gracias! Su solicitud se ha enviado a nuestros expertos. Le responderemos en un plazo de 1 día hábil a esta dirección de correo:\n{email}',
            fail: 'No se pudo enviar su solicitud. Inténtelo de nuevo o utilice el formulario de nuestra página de contacto.',
            test: '(Prueba local: no se envió ningún correo.)',
            contact: 'Página de contacto',
            sw_txt: 'Puede descargar las últimas versiones de nuestro software en la sección de descargas de cada página de producto:',
            faq_intro: 'Estas son algunas de las preguntas más frecuentes. También puede escribir su propia pregunta abajo.',
            faq_err: 'No se pudieron cargar las preguntas. Puede verlas en nuestra página de preguntas frecuentes:', faq_page: 'Preguntas frecuentes',
            found_faq: 'De nuestras preguntas frecuentes:', found_pages: 'Páginas relacionadas:',
            none: 'No he encontrado una respuesta en nuestro sitio. ¿Quiere que envíe su pregunta a nuestros expertos?',
            helped: '¿Le ha resultado útil? Si no, puedo enviar su pregunta a nuestros expertos.',
            mobile_txt: "ProChem Mobile es la aplicación del analizador portátil TrueLine 17EC. Aquí encontrará información sobre soporte, privacidad y eliminación de cuenta (estas páginas están en inglés):",
            improve: "Enviar mi pregunta para ayudar a mejorar el asistente", improve_thanks: "¡Gracias! Su pregunta se ha enviado a nuestro equipo, sin sus datos de contacto, para que podamos mejorar las respuestas.", sec_where: "¿Dónde realizaría la medición?", sec_hand: "Medición portátil in situ", sec_lab: "Análisis en laboratorio o at-line", sec_lab_expert: "Para la medición en laboratorio o at-line en este sector, nuestros expertos le recomendarán el modelo adecuado para sus muestras:", sec_hand_dairy: "El TrueLine 17EC se utiliza para controles puntuales rápidos, por ejemplo de leche en polvo terminada.", sec_hand_chem: "El TrueLine 17EC se utiliza para la identificación de materias primas, junto con los modelos de calibración caliX.",
            yes_send: 'Sí, enviar a un experto', price: 'Los precios dependen de la aplicación y de la configuración del equipo, por lo que no figuran en nuestro sitio. Puedo enviar su solicitud de presupuesto a nuestros expertos:', intent: 'Puedo orientarle hacia la opción adecuada:', fwd: 'Enviar mi pregunta a un experto', to_expert: 'Preguntar a un experto', menu: 'Menú principal', skip: 'Omitir',
            restart: 'Nueva conversación', close: 'Cerrar', input: 'Escriba su pregunta…', send_aria: 'Enviar',
            foot: 'Las respuestas se basan en la información de nuestro sitio.',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "Comparar analizadores", cmp_q1: "¿Qué analizador desea comparar?", cmp_q2: "¿Con cuál quiere que lo compare?", cmp_all: "Todos los analizadores en línea", cmp_res: "Aquí tiene una comparación en paralelo:", cmp_note: "Los valores proceden de nuestras páginas de producto y folletos. «–» significa que no se indica allí.", cmp_other: "Estos productos cumplen funciones distintas:", c_use: "Lugar de uso", c_tech: "Tecnología", c_wave: "Rango de longitudes de onda", c_time: "Tiempo de análisis", c_temp: "Temperatura de funcionamiento", c_ip: "Grado de protección", c_conn: "Conexión", c_size: "Dimensiones", c_weight: "Peso", u_inline: "Línea de producción (en línea)", u_lab: "Laboratorio / at-line", u_hand: "Portátil, in situ", found_blog: "De nuestro blog:", human: "Por supuesto. Escriba aquí su mensaje y lo enviaré a nuestros expertos.", contact_txt: "Puede contactarnos por correo electrónico o desde la página de contacto.\nCorreo: {email}\nDirección: {adres}", bro_txt: "Puede abrir el folleto aquí:", bro_pdf: "Folleto (PDF, en inglés)", ctx_prod: "Está en la página de {u}. ¿Qué desea hacer?", ctx_quote: "Solicitar presupuesto de {u}", ctx_sec: "Encontrar un equipo para este sector", ctx_blog: "Consultar este tema con un experto", q_method: "¿Cómo realiza hoy esta medición?", qm_lab: "En nuestro propio laboratorio", qm_ext: "En un laboratorio externo", qm_nir: "Con un equipo NIR", qm_none: "Todavía no la medimos",
            you: 'Usted'
        },
        ar: {
            label: 'كيف يمكننا مساعدتك؟', title: 'مساعد USTECH',
            sub: 'مساعد آلي · يرد خبراؤنا خلال يوم عمل واحد',
            greet: 'مرحباً! أنا المساعد الآلي لشركة USTECH. يمكنني مساعدتك في اختيار منتج أو طلب عرض سعر أو الحصول على الدعم الفني أو إيجاد إجابات للأسئلة الشائعة. ويمكنني أيضاً إرسال طلبك إلى خبرائنا الذين يردون خلال يوم عمل واحد.',
            m_product: 'العثور على المنتج المناسب', m_quote: 'طلب عرض سعر', m_support: 'الحصول على الدعم الفني',
            m_software: 'تنزيل البرامج', m_faq: 'تصفح الأسئلة الشائعة', m_expert: 'مراسلة خبير',
            pf_q: 'ماذا تريد أن تفعل؟',
            pf_inline: 'قياس مستمر على خط الإنتاج (مضمّن)',
            pf_lab: 'تحليل الحبوب أو الأعلاف أو العلف الخشن في المختبر',
            pf_field: 'قياس ميداني بجهاز محمول باليد', pf_mill: 'طحن العينات قبل التحليل', pf_starch: 'قياس النشا التالف في الدقيق',
            pf_model: 'بناء نماذج المعايرة (برنامج)', pf_ready: 'عرض نماذج المعايرة حسب المنتج', pf_portal: 'إدارة القياسات والتراخيص عبر المتصفح (البوابة)',
            pg_kalib: 'نماذج المعايرة لدينا مدرجة حسب المنتج مع المعلمات التي يغطيها كل نموذج. إذا لم يكن منتجك في القائمة، يمكننا تطوير نموذج باستخدام عيناتك:',
            pg_portal: 'تجمع بوابة USTECH سجلات القياس وطرق المعايرة والأجهزة والتراخيص والمستخدمين في حساب واحد:', pg_giris: 'تسجيل الدخول إلى البوابة',
            pf_plc: 'ربط نتائج المحلل بـ PLC/SCADA',
            pf_unsure: 'لست متأكداً، لنبحث حسب القطاع',
            pf_res: 'قد تناسب هذه المنتجات احتياجاتك:',
            pf_inline_note: 'لدينا ثلاثة محللات مضمّنة. يعتمد اختيار المناسب منها على منتجك وخط إنتاجك؛ صف لنا تطبيقك وسيقدم خبراؤنا توصيتهم.',
            pf_lab_note: 'يمكنك طحن عيناتك قبل التحليل باستخدام Tornado+.',
            sec_q: 'في أي قطاع تعمل؟', sec_food: 'الأغذية والأعلاف', sec_dairy: 'الألبان', sec_chem: 'الكيماويات والأدوية', sec_other: 'أخرى',
            sec_res: 'تجد حلولنا الخاصة بقطاعك في هذه الصفحة:',
            sec_other_txt: 'صف لنا عمليتك وسيساعدك خبراؤنا في إيجاد الحل المناسب.',
            q_prod: 'ما المنتج الذي تهتم به؟', unsure: 'لست متأكداً بعد',
            q_app: 'ما الذي تريد قياسه، وفي أي مادة؟ صِف ذلك باختصار (مثل الرطوبة والدهون في الحليب المجفف).',
            s_prod: 'ما المنتج الذي تحتاج إلى دعم له؟',
            s_serial: 'ما الرقم التسلسلي للجهاز؟ إذا لم تكن تعرفه فاضغط «تخطٍّ».',
            s_issue: 'هل يمكنك وصف المشكلة باختصار؟',
            e_msg: 'اكتب رسالتك:',
            f_intro: 'اترك بيانات الاتصال الخاصة بك وسيرد عليك خبراؤنا خلال يوم عمل واحد.',
            f_name: 'الاسم الكامل', f_email: 'البريد الإلكتروني', f_company: 'الشركة', f_country: 'البلد',
            f_consent: 'أوافق على معالجة بياناتي للرد على هذا الطلب.', f_privacy: 'سياسة الخصوصية',
            f_send: 'إرسال', f_cancel: 'إلغاء',
            f_err_req: 'يرجى كتابة الاسم والبريد الإلكتروني وتحديد مربع الموافقة.', f_err_email: 'يرجى إدخال عنوان بريد إلكتروني صالح.',
            sending: 'جارٍ الإرسال…',
            ok: 'شكراً لك! تم إرسال طلبك إلى خبرائنا، وسنرد عليك خلال يوم عمل واحد على عنوان البريد الإلكتروني التالي:\n{email}',
            fail: 'تعذر إرسال طلبك. يرجى المحاولة مرة أخرى أو استخدام النموذج في صفحة الاتصال.',
            test: '(اختبار محلي: لم يُرسل أي بريد.)',
            contact: 'صفحة الاتصال',
            sw_txt: 'يمكنك تنزيل أحدث إصدارات برامجنا من قسم التنزيل في صفحة كل منتج:',
            faq_intro: 'هذه بعض الأسئلة الأكثر شيوعاً. يمكنك أيضاً كتابة سؤالك أدناه.',
            faq_err: 'تعذر تحميل الأسئلة. يمكنك الاطلاع عليها في صفحة الأسئلة الشائعة:', faq_page: 'الأسئلة الشائعة',
            found_faq: 'من أسئلتنا الشائعة:', found_pages: 'صفحات ذات صلة:',
            none: 'لم أجد إجابة جاهزة لهذا في موقعنا. هل تريد أن أرسل سؤالك إلى خبرائنا؟',
            helped: 'هل كانت هذه المعلومات مفيدة؟ إن لم تكن كذلك، يمكنني إرسال سؤالك إلى خبرائنا.',
            mobile_txt: "ProChem Mobile هو تطبيق المحلل المحمول TrueLine 17EC. تجد هنا معلومات الدعم والخصوصية وحذف الحساب (هذه الصفحات باللغة الإنجليزية):",
            improve: "أرسل سؤالي للمساعدة في تحسين المساعد", improve_thanks: "شكراً لك! تم إرسال سؤالك إلى فريقنا دون بيانات التواصل الخاصة بك، لنتمكن من تحسين الإجابات.", sec_where: "أين تريد إجراء القياس؟", sec_hand: "قياس ميداني بجهاز محمول باليد", sec_lab: "تحليل في المختبر أو بجوار خط الإنتاج (at-line)", sec_lab_expert: "للقياس في المختبر أو بجوار خط الإنتاج (at-line) في هذا القطاع، سيوصي خبراؤنا بالطراز المناسب لعيناتك:", sec_hand_dairy: "يُستخدم TrueLine 17EC لإجراء فحوصات سريعة موضعية، مثل فحص مسحوق الحليب الجاهز.", sec_hand_chem: "يُستخدم TrueLine 17EC لتحديد هوية المواد الخام، مع نماذج المعايرة caliX.",
            yes_send: 'نعم، أرسله إلى خبير', price: 'تعتمد الأسعار على التطبيق وتكوين الجهاز، لذلك لا تُنشر على موقعنا. يمكنني إرسال طلب عرض السعر إلى خبرائنا:', intent: 'يمكنني توجيهك إلى الخيار المناسب:', fwd: 'أرسل سؤالي إلى خبير', to_expert: 'اسأل خبيراً', menu: 'القائمة الرئيسية', skip: 'تخطٍّ',
            restart: 'محادثة جديدة', close: 'إغلاق', input: 'اكتب سؤالك…', send_aria: 'إرسال',
            foot: 'تستند الإجابات إلى المعلومات المنشورة في موقعنا.',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "مقارنة أجهزة التحليل", cmp_q1: "أي جهاز تحليل تريد مقارنته؟", cmp_q2: "بأي جهاز تريد أن أقارنه؟", cmp_all: "جميع أجهزة التحليل على خط الإنتاج", cmp_res: "إليك مقارنة جنباً إلى جنب:", cmp_note: "القيم مأخوذة من صفحات منتجاتنا وكتيباتنا. تعني العلامة «–» أن المعلومة غير مذكورة فيها.", cmp_other: "تؤدي هذه المنتجات وظائف مختلفة:", c_use: "مكان الاستخدام", c_tech: "التقنية", c_wave: "نطاق الطول الموجي", c_time: "مدة التحليل", c_temp: "درجة حرارة التشغيل", c_ip: "درجة الحماية", c_conn: "الاتصال", c_size: "الأبعاد", c_weight: "الوزن", u_inline: "خط الإنتاج", u_lab: "المختبر / بجانب الخط", u_hand: "محمول باليد في الموقع", found_blog: "من مدونتنا:", human: "بالتأكيد. اكتب رسالتك هنا وسأنقلها إلى خبرائنا.", contact_txt: "يمكنك التواصل معنا عبر البريد الإلكتروني أو من صفحة الاتصال.\nالبريد الإلكتروني: {email}\nالعنوان: {adres}", bro_txt: "يمكنك فتح الكتيب من هنا:", bro_pdf: "كتيب (PDF، بالإنجليزية)", ctx_prod: "أنت في صفحة {u}. ماذا تود أن تفعل؟", ctx_quote: "طلب عرض سعر لـ {u}", ctx_sec: "البحث عن جهاز لهذا القطاع", ctx_blog: "سؤال خبير عن هذا الموضوع", q_method: "كيف تجري هذا القياس اليوم؟", qm_lab: "في مختبرنا الخاص", qm_ext: "في مختبر خارجي", qm_nir: "بجهاز NIR", qm_none: "لا نقيسه بعد",
            you: 'أنت'
        },
        zh: {
            label: '我们能为您做些什么？', title: 'USTECH 助手',
            sub: '自动助手 · 我们的专家将在 1 个工作日内回复',
            greet: '您好！我是 USTECH 的自动助手，可以帮助您选择产品、申请报价、获取技术支持或查找常见问题的答案。我也可以将您的需求转交给我们的专家，他们会在 1 个工作日内回复。',
            m_product: '选择合适的产品', m_quote: '申请报价', m_support: '获取技术支持',
            m_software: '下载软件', m_faq: '查看常见问题', m_expert: '联系专家',
            pf_q: '您想做什么？',
            pf_inline: '在生产线上连续测量（在线）',
            pf_lab: '在实验室分析谷物、饲料或粗饲料',
            pf_field: '在现场使用手持式设备测量', pf_mill: '分析前研磨样品', pf_starch: '测量面粉中的破损淀粉',
            pf_model: '建立校准模型（软件）', pf_ready: '按产品查看定标模型', pf_portal: '在线管理测量和许可证（门户）',
            pg_kalib: '我们的定标模型按产品列出，并注明每个模型涵盖的参数。如果您的产品不在列表中，我们可以用您的样品开发模型：',
            pg_portal: 'USTECH 门户将您的测量记录、校准方法、设备、许可证和用户集中在一个账户中：', pg_giris: '登录门户',
            pf_plc: '将分析仪结果接入 PLC/SCADA',
            pf_unsure: '不确定，按行业查看',
            pf_res: '以下产品可能符合您的需求：',
            pf_inline_note: '我们有三款在线分析仪。哪一款合适取决于您的产品和产线；请描述您的应用，我们的专家会为您推荐。',
            pf_lab_note: '分析前可使用 Tornado+ 研磨样品。',
            sec_q: '您所在的行业是？', sec_food: '食品与饲料', sec_dairy: '乳制品', sec_chem: '化工与制药', sec_other: '其他',
            sec_res: '本页介绍了我们面向您所在行业的解决方案：',
            sec_other_txt: '请描述您的工艺，我们的专家会帮助您找到合适的方案。',
            q_prod: '您对哪款产品感兴趣？', unsure: '还不确定',
            q_app: '您想测量哪种物料中的哪些指标？请简要描述（例如奶粉中的水分和脂肪）。',
            s_prod: '您需要哪款产品的支持？',
            s_serial: '设备的序列号是多少？如果不知道，请点击“跳过”。',
            s_issue: '请简要描述问题。',
            e_msg: '请输入您的留言：',
            f_intro: '请留下您的联系方式，我们的专家将在 1 个工作日内回复您。',
            f_name: '姓名', f_email: '电子邮箱', f_company: '公司', f_country: '国家/地区',
            f_consent: '我同意为处理本次请求而处理我的个人信息。', f_privacy: '隐私政策',
            f_send: '发送', f_cancel: '取消',
            f_err_req: '请填写姓名和电子邮箱，并勾选同意框。', f_err_email: '请输入有效的电子邮箱地址。',
            sending: '正在发送…',
            ok: '谢谢！您的请求已转交给我们的专家。我们将在 1 个工作日内回复至以下邮箱：\n{email}',
            fail: '请求未能发送。请重试，或使用联系页面上的表单。',
            test: '（本地测试：未发送邮件。）',
            contact: '联系页面',
            sw_txt: '您可以在各产品页面的下载区获取我们软件的最新版本：',
            faq_intro: '以下是部分常见问题。您也可以在下方输入自己的问题。',
            faq_err: '问题未能加载。您可以在常见问题页面查看：', faq_page: '常见问题页面',
            found_faq: '来自常见问题：', found_pages: '相关页面：',
            none: '我没有在网站上找到现成的答案。需要我把您的问题转交给我们的专家吗？',
            helped: '这些信息对您有帮助吗？如果没有，我可以把您的问题转交给我们的专家。',
            mobile_txt: "ProChem Mobile 是 TrueLine 17EC 手持式分析仪的配套应用。支持、隐私和账户删除信息见下方（这些页面为英文）：",
            improve: "发送我的问题，帮助改进助手", improve_thanks: "谢谢！您的问题已发送给我们的团队（不含您的联系方式），以便我们改进回答。", sec_where: "您打算在哪里测量？", sec_hand: "现场手持式测量", sec_lab: "实验室或线旁（at-line）分析", sec_lab_expert: "对于该行业的实验室或线旁（at-line）测量，我们的专家将为您的样品推荐合适的型号：", sec_hand_dairy: "TrueLine 17EC 用于快速抽检，例如成品奶粉的检测。", sec_hand_chem: "TrueLine 17EC 与 caliX 校准模型配合，用于原料鉴别。",
            yes_send: '好的，转交专家', price: '价格取决于具体应用和仪器配置，因此未在网站上列出。我可以将您的报价请求转交给我们的专家：', intent: '我可以为您引导到合适的选项：', fwd: '把我的问题转交专家', to_expert: '咨询专家', menu: '主菜单', skip: '跳过',
            restart: '新对话', close: '关闭', input: '请输入您的问题…', send_aria: '发送',
            foot: '回答基于我们网站上的信息。',
            // 25.12.2026: karsilastirma, blog, sayfaya gore karsilama, ayrintili teklif
            m_compare: "对比分析仪", cmp_q1: "您想对比哪款分析仪？", cmp_q2: "要与哪一款对比？", cmp_all: "所有在线分析仪", cmp_res: "以下是并排对比：", cmp_note: "数值来自我们的产品页面和宣传册。“–”表示其中未注明。", cmp_other: "这些产品的用途不同：", c_use: "使用场所", c_tech: "技术", c_wave: "波长范围", c_time: "分析时间", c_temp: "工作温度", c_ip: "防护等级", c_conn: "连接方式", c_size: "尺寸", c_weight: "重量", u_inline: "生产线（在线）", u_lab: "实验室／线旁", u_hand: "现场手持", found_blog: "来自我们的博客：", human: "当然可以。请在此写下您的留言，我会转交给我们的专家。", contact_txt: "您可以通过电子邮件或联系页面与我们联系。\n电子邮件：{email}\n地址：{adres}", bro_txt: "您可以在此打开宣传册：", bro_pdf: "宣传册（PDF，英文）", ctx_prod: "您正在浏览 {u} 页面。您想做什么？", ctx_quote: "获取 {u} 报价", ctx_sec: "查找适合该行业的设备", ctx_blog: "就此主题咨询专家", q_method: "您目前如何进行这项测量？", qm_lab: "在自己的实验室", qm_ext: "委托外部实验室", qm_nir: "使用 NIR 仪器", qm_none: "目前尚未测量",
            you: '您'
        }
    };
    var L = T[LANG];
    function t(k, v) {
        var s = (L[k] != null ? L[k] : T.en[k]) || k;
        if (v) Object.keys(v).forEach(function (n) { s = s.split('{' + n + '}').join(v[n]); });
        return s;
    }

    /* ------------------------------------------------------------------ */
    /* Urunler (yalniz YAYINDAKILER). Aciklama: EN sayfanin meta aciklamasi, */
    /* diger dillerde SEARCH_I18N'deki ceviri -- yeni iddia uretilmez.      */
    /* ------------------------------------------------------------------ */
    var URUNLER = {
        p17ec: { ad: 'ProLine17EC', sayfa: 'product-proline-17ec.html', form: 'ProLine 17EC',
            en: 'Inline NIR analyzer: 908–1676 nm InGaAs array, sapphire window and IP65 316 stainless housing, with real-time results every 2 to 20 seconds.' },
        p17ecs: { ad: 'ProLine17ECS', sayfa: 'product-proline-17ecs.html', form: 'ProLine 17ECS',
            en: 'Inline NIR analyzer with split probe and controller: 23,000:1 SNR, 2,000 spectra per sample, sapphire window and IP65 316 stainless head.' },
        p2550: { ad: 'ProLine2550', sayfa: 'product-proline-2550.html', form: 'ProLine 2550',
            en: 'Inline FT-NIR process analyzer, Essential or Advanced, for pipes, chutes and conveyors: 1,350–2,550 nm, IP65 and Ethernet TCP/IP.' },
        master: { ad: 'MasterLine17EC', sayfa: 'product-masterline.html', form: 'MasterLine17EC',
            en: 'Benchtop NIR analyzer: fast, non-destructive at-line QC of grain, feed ingredients and forage, with a rotating sample cup and motorized lid.' },
        trueline: { ad: 'TrueLine 17EC', sayfa: 'product-trueline-17ec.html', form: 'TrueLine 17EC',
            en: 'Handheld NIR analyzer for on-site measurements with the ProChem Mobile app: 908–1676 nm, 1.4 kg, Bluetooth.' },
        tornado: { ad: 'Tornado+', sayfa: 'product-tornado.html', form: 'Tornado+',
            en: 'Water-cooled laboratory mill with a 9,000 rpm rotor and ring sieves for fast, uniform grinding of grain, seed and feed samples before analysis.' },
        starch: { ad: 'StarchQC', sayfa: 'product-starchqc.html', form: 'StarchQC',
            en: 'Measures damaged starch in flour by amperometric iodine absorption in 8 minutes, reporting AI %, NDS, UCDc, AACC and Farrand units on a printer.' },
        calix: { ad: 'caliX', sayfa: 'product-calix.html', form: 'caliX',
            en: 'Build, validate and deploy NIR calibration models in minutes. caliX combines PLS, PCA and AutoML in an eight-module workspace for NIR, FTIR and Raman data.' },
        prochem: { ad: 'ProChem', sayfa: 'product-prochem.html', form: 'ProChem',
            en: 'Shows USTECH analyzer results in real time, exports reports and passes results to your plant PLC over an Ethernet-based interface.' }
    };
    // 29.12.2026: cihaz olmayan iki sayfa; karsilastirma, brosur ve urun listelerine girmez
    var TANITIM = {
        portal: { sayfa: 'products-portal.html', x: 'pg_portal' },
        kalib: { sayfa: 'products-calibration-models.html', x: 'pg_kalib', form: 'NIR Calibration Models' }
    };
    var URUN_SIRASI = ['p17ec', 'p17ecs', 'p2550', 'master', 'trueline', 'tornado', 'starch', 'calix', 'prochem'];
    var SEKTORLER = { sec_food: 'industry-food-feed.html', sec_dairy: 'industry-dairy.html', sec_chem: 'industry-chemical-pharma.html' };
    var IZINLI_SAYFALAR = /^(index|about|contact|faq|industries|industry-food-feed|industry-dairy|industry-chemical-pharma|products|products-devices|products-software|products-portal|products-calibration-models|product-proline-17ec|product-proline-17ecs|product-proline-2550|product-masterline|product-trueline-17ec|product-tornado|product-starchqc|product-calix|product-prochem|knowledge|knowledge-technology|knowledge-blogs|blog-[a-z0-9-]+)\.html$/;

    /* 25.12.2026: karsilastirma tablosu. Degerler urun sayfalarindan ve brosurlerden (catalogs/*.pdf); orada olmayan '' birakilir, tahmin yazilmaz.
       Urun sayfasinda bir deger degisirse burada da degistirin. */
    var OZELLIK = {
        p17ec: { yer: 'u_inline', c_tech: 'NIR', c_wave: '908–1676 nm', c_time: '2–20 s', c_temp: '0 … +35 °C', c_ip: 'IP65', c_conn: 'Ethernet (RJ45)', c_size: 'Ø 96 × 180 mm' },
        p17ecs: { yer: 'u_inline', c_tech: 'NIR', c_wave: '908–1676 nm', c_time: '2–20 s', c_temp: '0 … +35 °C', c_ip: 'IP65', c_conn: 'Ethernet (RJ45)', c_size: 'Ø 96 × 180 mm' },
        p2550: { yer: 'u_inline', c_tech: 'FT-NIR', c_wave: '1350–2550 nm', c_temp: '−5 … +45 °C', c_ip: 'IP65', c_conn: 'Ethernet TCP/IP' },
        master: { yer: 'u_lab', c_tech: 'NIR', c_wave: '908–1676 nm', c_time: '< 20 s', c_temp: '0 … +35 °C', c_conn: 'Ethernet (RJ45)', c_size: '250 × 355 × 170 mm' },
        trueline: { yer: 'u_hand', c_tech: 'NIR', c_wave: '908–1676 nm', c_temp: '−20 … +45 °C', c_conn: 'Bluetooth', c_size: '22 × 6.6 × 9.5 cm', c_weight: '1.4 kg' }
    };
    var OZELLIK_SIRA = ['c_use', 'c_tech', 'c_wave', 'c_time', 'c_temp', 'c_ip', 'c_conn', 'c_size', 'c_weight'];
    var BROSUR = { p17ec: 'proline17ec', p17ecs: 'proline17ecs', p2550: 'proline2550', master: 'masterline', trueline: 'trueline17ec', tornado: 'tornado', starch: 'starchqc', calix: 'calix', prochem: 'prochem' };
    // Ziyaretcinin bulundugu sayfa: menunun basina o sayfaya ozel secenekler gelir
    var SAYFA = (location.pathname.split('/').pop() || 'index.html').replace(/^([^.]+)$/, '$1.html');
    var BAGLAM = (function () {
        var b = {};
        URUN_SIRASI.forEach(function (k) { if (URUNLER[k].sayfa === SAYFA) b.urun = k; });
        Object.keys(SEKTORLER).forEach(function (k) { if (SEKTORLER[k] === SAYFA) b.sektor = k; });
        if (/^blog-/.test(SAYFA)) b.blog = true;
        if (TANITIM.kalib.sayfa === SAYFA) b.kalib = true;
        return b;
    })();

    function dizin() { return (typeof SEARCH_I18N !== 'undefined') ? SEARCH_I18N : {}; }
    function sayfaBilgi(sayfa) {
        var d = dizin()[sayfa];
        if (LANG !== 'en' && d && d[LANG]) return { t: d[LANG].t, s: d[LANG].s };
        var db = window.__ustechSearchDb || [];
        for (var i = 0; i < db.length; i++) if (db[i].url === sayfa) return { t: db[i].title, s: db[i].snippet };
        return { t: sayfa, s: '' };
    }
    function urunAciklama(k) {
        var u = URUNLER[k];
        if (LANG === 'en') return u.en;
        var d = dizin()[u.sayfa];
        return (d && d[LANG] && d[LANG].s) || u.en;
    }

    /* ------------------------------------------------------------------ */
    /* Durum ve kalicilik (sayfa degisince konusma kaybolmasin)            */
    /* ------------------------------------------------------------------ */
    var durum = { acik: false, log: [], akis: null };
    try {
        var kayit = JSON.parse(sessionStorage.getItem(DEPO) || 'null');
        if (kayit && kayit.l === LANG && kayit.d && Array.isArray(kayit.d.log)) durum = kayit.d;
    } catch (e) {}
    // { tur, bas (durum.log icindeki baslangic), adim, veri, form } -- sayfa degisince yarim akis da surer
    var akis = (durum.akis && typeof durum.akis === 'object') ? durum.akis : null;
    function kaydet() {
        try {
            if (durum.log.length > 60) {
                var fazla = durum.log.length - 60;
                durum.log = durum.log.slice(fazla);
                if (akis) akis.bas = Math.max(0, (akis.bas || 0) - fazla);
            }
            durum.akis = akis;
            sessionStorage.setItem(DEPO, JSON.stringify({ l: LANG, d: durum }));
        } catch (e) {}
    }
    function akisBaslat(tur, veri, bas) {
        akis = { bas: (typeof bas === 'number') ? bas : Math.max(0, durum.log.length - 1), tur: tur, veri: veri || {} };
        return akis;
    }
    function mobil() { return !!(window.matchMedia && window.matchMedia('(max-width: 600px)').matches); }
    var nesil = 0;            // her tiklama/yazmada artar; gec donen arama sonucu yeni akisi ezmesin
    var faqListe = null;      // [{q, a}]
    var blogListe = null;     // [{url, t, s}] knowledge-blogs.html'den, ziyaretci dilinde

    /* ------------------------------------------------------------------ */
    /* DOM yardimcilari                                                    */
    /* ------------------------------------------------------------------ */
    function el(etiket, ozel, cocuklar) {
        var e = document.createElement(etiket);
        if (ozel) Object.keys(ozel).forEach(function (k) {
            if (k === 'text') e.textContent = ozel[k];
            else if (k === 'cls') e.className = ozel[k];
            else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), ozel[k]);
            else e.setAttribute(k, ozel[k]);
        });
        (cocuklar || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
        return e;
    }
    var IKON_SOHBET = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    var IKON_KAPAT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
    var IKON_GONDER = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/></svg>';
    var IKON_YENI = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';

    /* ------------------------------------------------------------------ */
    /* Arayuz                                                              */
    /* ------------------------------------------------------------------ */
    var kok, baslatici, panel, logEl, secenekEl, girdi, formAlani;

    function kur() {
        document.body.classList.add('ua-var');
        kok = el('div', { id: 'ustech-asistan', cls: 'ua' + (RTL ? ' ua-rtl' : ''), dir: RTL ? 'rtl' : 'ltr', lang: LANG });

        baslatici = el('button', { type: 'button', cls: 'ua-baslatici', 'aria-expanded': 'false', 'aria-controls': 'ua-panel' });
        baslatici.innerHTML = '<span class="ua-baslatici-ikon">' + IKON_SOHBET + '</span>';
        baslatici.appendChild(el('span', { cls: 'ua-baslatici-yazi', text: t('label') }));
        baslatici.addEventListener('click', function () { durum.acik ? kapat() : ac(); });

        panel = el('div', { id: 'ua-panel', cls: 'ua-panel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'ua-baslik', hidden: '' });
        var bas = el('div', { cls: 'ua-bas' }, [
            el('div', { cls: 'ua-logo', 'aria-hidden': 'true', text: 'U' }),
            el('div', { cls: 'ua-bas-yazi' }, [
                el('div', { id: 'ua-baslik', cls: 'ua-baslik', role: 'heading', 'aria-level': '2', text: t('title') }),
                el('p', { cls: 'ua-alt', text: t('sub') })
            ])
        ]);
        var yeniBtn = el('button', { type: 'button', cls: 'ua-ikon-btn', 'aria-label': t('restart'), title: t('restart'), onclick: yeniden });
        yeniBtn.innerHTML = IKON_YENI;
        var kapatBtn = el('button', { type: 'button', cls: 'ua-ikon-btn', 'aria-label': t('close'), title: t('close'), onclick: kapat });
        kapatBtn.innerHTML = IKON_KAPAT;
        bas.appendChild(el('div', { cls: 'ua-bas-dugmeler' }, [yeniBtn, kapatBtn]));

        logEl = el('div', { cls: 'ua-log', role: 'log', 'aria-live': 'polite', 'aria-relevant': 'additions' });
        secenekEl = el('div', { cls: 'ua-secenekler' });
        formAlani = el('div', { cls: 'ua-form-alani' });

        girdi = el('textarea', { cls: 'ua-girdi', rows: '1', placeholder: t('input'), 'aria-label': t('input'), maxlength: '1500' });
        girdi.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); yaziGonder(); }
        });
        girdi.addEventListener('input', function () { girdi.style.height = 'auto'; girdi.style.height = Math.min(girdi.scrollHeight, 110) + 'px'; });
        var gonderBtn = el('button', { type: 'button', cls: 'ua-gonder', 'aria-label': t('send_aria'), onclick: yaziGonder });
        gonderBtn.innerHTML = IKON_GONDER;
        var alt = el('div', { cls: 'ua-alt-bolum' }, [
            el('div', { cls: 'ua-girdi-satir' }, [girdi, gonderBtn]),
            el('p', { cls: 'ua-not', text: t('foot') })
        ]);

        panel.appendChild(bas);
        panel.appendChild(el('div', { cls: 'ua-govde' }, [logEl, formAlani, secenekEl]));
        panel.appendChild(alt);
        kok.appendChild(panel);
        kok.appendChild(baslatici);
        document.body.appendChild(kok);

        // Esc: odak panelde ya da (secenek silinince) body'ye dusmusse kapat
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Escape' || !durum.acik) return;
            var a = document.activeElement;
            if (a && a !== document.body && !kok.contains(a)) return;
            e.stopPropagation(); kapat();
        });
        // Telefonda tam ekran: Tab panelin disina (gorunmeyen sayfaya) kacmasin
        panel.addEventListener('keydown', function (e) {
            if (e.key !== 'Tab' || !mobil()) return;
            var o = Array.prototype.filter.call(panel.querySelectorAll('button, a[href], input, textarea, summary'),
                function (x) { return !x.disabled && x.offsetParent !== null && x.tabIndex >= 0; });
            if (!o.length) return;
            var ilk = o[0], son = o[o.length - 1];
            if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
            else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
        });
        // Telefonda ekran klavyesi acilinca panel gorunen alana sigsin (iOS 100% yuksekligi kucultmez)
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', gorunurAlan);
            window.visualViewport.addEventListener('scroll', gorunurAlan);
        }
        window.addEventListener('resize', gorunurAlan);

        // Eski konusmayi geri yukle
        durum.log.forEach(function (m) { ciz(m, true); });
        // Telefonda her sayfada tam ekran yeniden acilmasin (ornegin urun kartina basinca)
        if (durum.acik && mobil()) { durum.acik = false; kaydet(); }
        if (durum.acik) ac(true);
    }
    function gorunurAlan() {
        var v = window.visualViewport;
        if (!kok) return;
        if (durum.acik && mobil() && v) {
            kok.style.top = v.offsetTop + 'px'; kok.style.bottom = 'auto'; kok.style.height = v.height + 'px';
        } else {
            kok.style.top = ''; kok.style.bottom = ''; kok.style.height = '';
        }
        if (durum.acik) asagi();
    }

    function ac(sessiz) {
        durum.acik = true; kaydet();
        document.documentElement.classList.add('ua-kilit');
        panel.hidden = false;
        kok.classList.add('ua-acik');
        baslatici.setAttribute('aria-expanded', 'true');
        panel.setAttribute('aria-modal', mobil() ? 'true' : 'false');
        if (!durum.log.length) karsila();
        else if (!secenekEl.childNodes.length && !formAlani.childNodes.length) bekleyeniCiz();
        gorunurAlan();
        asagi();
        if (!sessiz) {
            setTimeout(function () { girdi.focus(); }, 60);
            if (typeof window.trackEvent === 'function') window.trackEvent('assistant_open', { page_language: LANG });
        }
    }
    function kapat() {
        durum.acik = false; kaydet();
        document.documentElement.classList.remove('ua-kilit');
        panel.hidden = true;
        kok.classList.remove('ua-acik');
        baslatici.setAttribute('aria-expanded', 'false');
        gorunurAlan();
        baslatici.focus();
    }
    function yeniden() {
        nesil++;
        durum.log = []; akis = null; kaydet();
        logEl.innerHTML = ''; secenekEl.innerHTML = ''; formKapat();
        karsila();
        girdi.focus();
    }
    /* Sayfa degisince yarim kalan akisi yeniden ciz (soru gunlukte zaten duruyor) */
    function bekleyeniCiz() {
        if (!akis) return anaMenuDugmeleri();
        if (akis.form) return formGoster(true);
        if (akis.adim === 'seri') return secenekler([{ t: t('skip'), f: function () { akis.veri.seri = ''; sorunSor(); } }, menuSecenegi()]);
        if (akis.adim === 'yer') return yerDugmeleri();
        if (akis.adim === 'yontem') return yontemDugmeleri();
        if (akis.adim === 'uygulama' || akis.adim === 'sorun' || akis.adim === 'mesaj') return secenekler([menuSecenegi()]);
        // dugme bekleyen ara adim (urun secimi vb.): dugmeler yeniden kurulamaz, temiz baslat
        akis = null; kaydet();
        anaMenuDugmeleri();
    }
    function formKapat() { formAlani.innerHTML = ''; girdi.disabled = false; if (akis) akis.form = false; }
    function asagi() { var g = logEl.parentNode; g.scrollTop = g.scrollHeight; }

    /* Mesaj modeli: { w: 'b'|'u', x: metin, k: [ {t, u, d} kart/baglanti ], f: [{q,a}] } */
    /* 18.12.2026: cevaplanamayan soruyu, ziyaretci ISTERSE, asistani gelistirmek icin ekibe gonderir. Iletisim bilgisi yok: yalniz soru metni,
       sayfa dili ve adresi. Kisisel veri sizmasin diye e-posta, baglanti ve telefon/uzun rakam dizileri silinir. Oturum basina en fazla 5 soru. */
    function soruTemizle(x) {
        return (x || '').replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '[e-mail removed]').replace(/https?:\/\/\S+/g, '[link removed]')
            .replace(/\+?\d[\d\s().-]{6,}\d/g, '[number removed]').trim().slice(0, 300);
    }
    function soruGonder(x) {
        var hak = 0;
        try { hak = parseInt(sessionStorage.getItem(DEPO + '_geri') || '0', 10) || 0; } catch (e) {}
        if (hak >= 5) { bot(t('improve_thanks')); secenekler([uzmanSecenegi(), menuSecenegi()]); return; }
        try { sessionStorage.setItem(DEPO + '_geri', String(hak + 1)); } catch (e) {}
        var govde = { access_key: WEB3FORMS_KEY, subject: 'USTECH Assistant – question for improvement (' + LANG + ')', from_name: 'USTECH Website Assistant',
            inquiry_type: 'assistant-improve', botcheck: '',
            message: 'Language: ' + LANG + '\nPage: ' + location.pathname + '\nQuestion: ' + soruTemizle(x) };
        function bitir(ok) {
            if (ok) { bot(t('improve_thanks')); secenekler([uzmanSecenegi(), menuSecenegi()]); }
            else { bot(t('fail')); secenekler([uzmanSecenegi(), menuSecenegi()]); }
        }
        if (!GERCEK_GONDER) { if (window.console) console.info('[USTECH Asistan] yerel deneme, gonderilmedi:', govde); return bitir(true); }
        var bitti = false, iptal = (typeof AbortController === 'function') ? new AbortController() : null;
        var zaman = setTimeout(function () { if (iptal) iptal.abort(); if (!bitti) { bitti = true; bitir(false); } }, 15000);
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(govde), signal: iptal ? iptal.signal : undefined })
            .then(function (r) { return r.json().then(function (j) { return r.status === 200 && j && j.success !== false; }); })
            .then(function (ok) { if (!bitti) { bitti = true; clearTimeout(zaman); bitir(!!ok); } })
            .catch(function () { if (!bitti) { bitti = true; clearTimeout(zaman); bitir(false); } });
    }
    function mesaj(m) { durum.log.push(m); kaydet(); ciz(m); }
    function ciz(m, eski) {
        var balon = el('div', { cls: 'ua-mesaj ' + (m.w === 'u' ? 'ua-kullanici' : 'ua-bot') });
        if (m.w === 'u') balon.appendChild(el('span', { cls: 'ua-gizli', text: t('you') + ': ' }));
        if (m.x) m.x.split('\n').forEach(function (satir, i) {
            if (i) balon.appendChild(el('br'));
            balon.appendChild(document.createTextNode(satir));
        });
        if (m.n) balon.setAttribute('data-n', m.n);   // yanit turu; _kontrol/asistan_test/test.js okur
        if (m.c && m.c.length) balon.appendChild(tablo(m.c.filter(function (k) { return OZELLIK[k]; })));
        if (m.f && m.f.length) {
            m.f.forEach(function (s) {
                var d = el('details', { cls: 'ua-sss' }, [el('summary', { text: s.q }), el('p', { text: s.a })]);
                if (m.f.length === 1) d.open = true;
                balon.appendChild(d);
            });
        }
        if (m.k && m.k.length) {
            var liste = el('div', { cls: 'ua-kartlar' });
            m.k.forEach(function (k) {
                var a = el('a', { cls: 'ua-kart', href: k.u }, [el('strong', { text: k.t })]);
                if (k.d) a.appendChild(el('span', { text: k.d }));
                if (k.y || (/^https?:/.test(k.u) && k.u.indexOf(location.host) < 0)) { a.target = '_blank'; a.rel = 'noopener'; }
                liste.appendChild(a);
            });
            balon.appendChild(liste);
        }
        logEl.appendChild(balon);
        if (!eski) asagi();
    }
    function tablo(ks) {
        var bas = el('tr', {}, ks.map(function (k) { return el('th', { scope: 'col', dir: 'ltr', text: URUNLER[k].ad }); }));
        var govde = el('tbody');
        OZELLIK_SIRA.forEach(function (o) {
            var d = ks.map(function (k) { return o === 'c_use' ? t(OZELLIK[k].yer).replace('Produktionslinie', 'Produktions\u00ADlinie') : (OZELLIK[k][o] || ''); });
            if (!d.some(Boolean)) return;
            govde.appendChild(el('tr', { cls: 'ua-tablo-baslik' }, [el('th', { scope: 'rowgroup', colspan: String(ks.length), text: t(o) })]));
            govde.appendChild(el('tr', {}, d.map(function (x) { var h = el('td', { text: x || '–' }); if (o !== 'c_use') h.setAttribute('dir', 'ltr'); return h; })));
        });
        return el('table', { cls: 'ua-tablo' }, [el('thead', {}, [bas]), govde]);
    }
    function bot(x, ek) { var m = { w: 'b', x: x }; if (ek) Object.keys(ek).forEach(function (k) { m[k] = ek[k]; }); mesaj(m); }
    function kullanici(x) { mesaj({ w: 'u', x: x }); }

    function secenekler(liste) {
        secenekEl.innerHTML = '';
        liste.forEach(function (s) {
            secenekEl.appendChild(el('button', { type: 'button', cls: 'ua-secenek' + (s.ikincil ? ' ua-ikincil' : ''), text: s.t,
                onclick: function () {
                    nesil++;
                    secenekEl.innerHTML = ''; if (!s.sessiz) kullanici(s.t); s.f();
                    // tiklanan dugme silindi -> odak body'ye dustu; klavye kullanicisi icin geri getir
                    setTimeout(function () {
                        if (!durum.acik || panel.contains(document.activeElement)) return;
                        var ilk = secenekEl.querySelector('button');
                        (ilk || (girdi.disabled ? null : girdi) || panel.querySelector('.ua-ikon-btn')).focus();
                    }, 0);
                } }));
        });
        asagi();
    }
    function menuSecenegi() { return { t: t('menu'), ikincil: true, f: anaMenu }; }
    function uzmanSecenegi() { return { t: t('to_expert'), f: function () { uzmanAkisi(); } }; }

    /* ------------------------------------------------------------------ */
    /* Akislar                                                             */
    /* ------------------------------------------------------------------ */
    function karsila() {
        bot(t('greet'));
        if (BAGLAM.urun) bot(t('ctx_prod', { u: '\u2068' + URUNLER[BAGLAM.urun].ad + '\u2069' }));
        anaMenuDugmeleri();
    }
    function baglamSecenekleri() {
        var l = [], u = BAGLAM.urun;
        if (u) {
            l.push({ t: t('ctx_quote', { u: URUNLER[u].ad }), f: function () { teklifAkisi(u, undefined, undefined, true); } });
            if (OZELLIK[u]) l.push({ t: t('m_compare'), f: function () { karsilastir([u]); } });
            l.push({ t: t('bro_pdf'), f: function () { brosur(u); } });
        }
        if (BAGLAM.sektor) l.push({ t: t('ctx_sec'), f: function () { akisBaslat('bulucu'); sektorNerede(BAGLAM.sektor); } });
        if (BAGLAM.blog) l.push({ t: t('ctx_blog'), f: function () { uzmanAkisi(); } });
        return l;
    }
    function anaMenu() { formKapat(); akis = null; kaydet(); anaMenuDugmeleri(); }
    function anaMenuDugmeleri() {
        var ozel = baglamSecenekleri();
        secenekler(ozel.concat([
            { t: t('m_product'), f: urunBulucu }
        ], OZELLIK[BAGLAM.urun] ? [] : [{ t: t('m_compare'), f: function () { karsilastir([]); } }], BAGLAM.urun ? [] : [
            { t: t('m_quote'), f: function () { teklifAkisi(BAGLAM.kalib ? 'kalib' : undefined, undefined, undefined, true); } }], [
            { t: t('m_support'), f: destekAkisi },
            { t: t('m_software'), f: yazilim },
            { t: t('m_faq'), f: sss },
            { t: t('m_expert'), f: function () { uzmanAkisi(); } }
        ]));
    }

    function urunKartlari(anahtarlar) {
        return anahtarlar.map(function (k) { return { t: URUNLER[k].ad, u: sayfaUrl(URUNLER[k].sayfa), d: urunAciklama(k) }; });
    }
    function sonuc(anahtarlar, not, teklifUrunu) {
        bot(t('pf_res') + (not ? '\n' + not : ''), { k: urunKartlari(anahtarlar) });
        var olcer = anahtarlar.filter(function (k) { return OZELLIK[k]; });
        secenekler([{ t: t('m_quote'), f: function () { teklifAkisi(teklifUrunu); } }]
            .concat(olcer.length ? [{ t: t('m_compare'), f: function () { karsilastir(olcer); } }] : [], [uzmanSecenegi(), menuSecenegi()]));
    }
    /* 25.12.2026: karsilastirma. 2+ analizor belliyse tablo; degilse eksigi sorar. */
    function karsilastir(ks) {
        var olcer = Object.keys(OZELLIK);
        if (ks.length >= 2) {
            if (!ks.every(function (k) { return OZELLIK[k]; })) bot(t('cmp_other'), { k: urunKartlari(ks), n: 'karsilastir' });
            else bot(t('cmp_res'), { c: ks.slice(0, 3), n: 'karsilastir' }), bot(t('cmp_note'), { k: urunKartlari(ks.slice(0, 3)) });
            return secenekler([{ t: t('m_quote'), f: function () { teklifAkisi(); } }, uzmanSecenegi(), menuSecenegi()]);
        }
        var ilk = ks[0];
        bot(t(ilk ? 'cmp_q2' : 'cmp_q1'), { n: 'karsilastir' });
        var liste = olcer.filter(function (k) { return k !== ilk; }).map(function (k) { return { t: URUNLER[k].ad, f: function () { karsilastir(ks.concat([k])); } }; });
        if (!ilk || OZELLIK[ilk].yer === 'u_inline') liste.push({ t: t('cmp_all'), f: function () { karsilastir(['p17ec', 'p17ecs', 'p2550']); } });
        secenekler(liste.concat([menuSecenegi()]));
    }
    function brosur(u) {
        bot(t('bro_txt'), { n: 'brosur', k: (u ? [u] : URUN_SIRASI).map(function (k) {
            return { t: URUNLER[k].ad, u: BASE + 'catalogs/ustech-' + BROSUR[k] + '-brochure.pdf', d: t('bro_pdf'), y: 1 }; }) });
        secenekler([{ t: t('m_quote'), f: function () { teklifAkisi(u || undefined); } }, uzmanSecenegi(), menuSecenegi()]);
    }
    function iletisim() {
        bot(t('contact_txt', { email: '\u2066info@ustechinnovations.com\u2069', adres: '\u2066600 Park Offices Dr Ste 300, Durham, NC 27713, USA\u2069' }),
            { n: 'iletisim', k: [{ t: t('contact'), u: sayfaUrl('contact.html') }] });
        secenekler([uzmanSecenegi(), menuSecenegi()]);
    }
    /* 29.12.2026: Portal ve Kalibrasyon Modelleri sayfalarini tanitir */
    function tanit(k, bas) {
        var s = TANITIM[k], b = sayfaBilgi(s.sayfa), kart = [{ t: b.t, u: sayfaUrl(s.sayfa), d: b.s }];
        akis = null; kaydet();
        if (k === 'portal') kart.push({ t: t('pg_giris'), u: 'https://portal.ustechinnovations.com', d: 'portal.ustechinnovations.com', y: 1 });
        bot(t(s.x), { k: kart });
        secenekler((k === 'kalib' ? [{ t: t('m_quote'), f: function () { teklifAkisi('kalib', bas, undefined, true); } }] : []).concat([uzmanSecenegi(), menuSecenegi()]));
    }
    function urunBulucu() {
        akisBaslat('bulucu');
        bot(t('pf_q'));
        secenekler([
            { t: t('pf_inline'), f: function () { sonuc(['p17ec', 'p17ecs', 'p2550', 'prochem'], t('pf_inline_note')); } },
            { t: t('pf_lab'), f: function () { sonuc(['master', 'tornado'], t('pf_lab_note'), 'master'); } },
            { t: t('pf_field'), f: function () { sonuc(['trueline'], '', 'trueline'); } },
            { t: t('pf_mill'), f: function () { sonuc(['tornado'], '', 'tornado'); } },
            { t: t('pf_starch'), f: function () { sonuc(['starch'], '', 'starch'); } },
            { t: t('pf_model'), f: function () { sonuc(['calix'], '', 'calix'); } },
            { t: t('pf_ready'), f: function () { tanit('kalib'); } },
            { t: t('pf_portal'), f: function () { tanit('portal'); } },
            { t: t('pf_plc'), f: function () { sonuc(['prochem'], '', 'prochem'); } },
            { t: t('pf_unsure'), f: sektor },
            menuSecenegi()
        ]);
    }
    /* 18.12.2026: sektor secildikten sonra "nerede olcum yapacaksiniz?"; oneriler sektor sayfalarindaki cihaz onerileriyle ayni:
       hat ici = ProLine17EC/17ECS/2550 (3 sektorde de); el tipi = TrueLine 17EC; laboratuvar = Gida ve Yem'de MasterLine17EC + Tornado+, Sut ve Kimya'da uzmana. */
    function sektorNerede(k) {
        bot(t('sec_where'));
        secenekler([
            { t: t('pf_inline'), f: function () { sonuc(['p17ec', 'p17ecs', 'p2550'], t('pf_inline_note')); } },
            { t: t('sec_hand'), f: function () { sonuc(['trueline'], k === 'sec_dairy' ? t('sec_hand_dairy') : (k === 'sec_chem' ? t('sec_hand_chem') : ''), 'trueline'); } },
            { t: t('sec_lab'), f: function () {
                if (k === 'sec_food') sonuc(['master', 'tornado'], t('pf_lab_note'), 'master');
                else { bot(t('sec_lab_expert')); secenekler([{ t: t('m_quote'), f: function () { teklifAkisi(); } }, uzmanSecenegi(), menuSecenegi()]); }
            } },
            { t: t('m_quote'), f: function () { teklifAkisi(); } }, uzmanSecenegi(), menuSecenegi()
        ]);
    }
    function sektorOner(k) {
        var b = sayfaBilgi(SEKTORLER[k]);
        akisBaslat('bulucu');
        bot(t('sec_res'), { k: [{ t: b.t, u: sayfaUrl(SEKTORLER[k]), d: b.s }] });
        sektorNerede(k);
    }
    function sektor() {
        bot(t('sec_q'));
        var liste = Object.keys(SEKTORLER).map(function (k) {
            return { t: t(k), f: function () {
                sektorOner(k);
            } };
        });
        liste.push({ t: t('sec_other'), f: function () { bot(t('sec_other_txt')); uzmanAkisi(); } });
        liste.push(menuSecenegi());
        secenekler(liste);
    }

    function urunSecimi(soru, devam) {
        bot(soru);
        var liste = URUN_SIRASI.map(function (k) { return { t: URUNLER[k].ad, f: function () { devam(URUNLER[k].form); } }; });
        liste.push({ t: t('unsure'), f: function () { devam(''); } });
        liste.push(menuSecenegi());
        secenekler(liste);
    }
    /* 25.12.2026: urun -> ne olculecek -> nerede -> bugunku yontem -> form. "Nerede" urunden belliyse, ikisi de analizor degilse sorulmaz.
       neOlculecek: ziyaretci zaten yazdiysa (serbest soru) yeniden sorulmaz. */
    function teklifAkisi(onSecili, bas, neOlculecek, sessiz) {
        akisBaslat('quote', {}, bas);
        function uygulama(urun) {
            akis.veri.urun = urun;
            if (neOlculecek) { akis.veri.uygulama = neOlculecek; return teklifYer(); }
            akis.adim = 'uygulama';
            bot(t('q_app'));
            secenekler([menuSecenegi()]);
            girdi.focus();
        }
        if (onSecili) { var u = URUNLER[onSecili] || TANITIM[onSecili]; if (!sessiz && u.ad) kullanici(u.ad); uygulama(u.form); }
        else urunSecimi(t('q_prod'), uygulama);
    }
    function formdanUrun(ad) { return URUN_SIRASI.filter(function (k) { return URUNLER[k].form === ad; })[0]; }
    var YER_ADI = { u_inline: 'Inline (production line)', u_lab: 'Laboratory / at-line', u_hand: 'Handheld, on site' };
    function teklifYer() {
        var u = formdanUrun(akis.veri.urun);
        if (u && !OZELLIK[u]) { akis.adim = null; return formGoster(); }
        if (u) { akis.veri.yer = YER_ADI[OZELLIK[u].yer]; return teklifYontem(); }
        akis.adim = 'yer'; bot(t('sec_where')); yerDugmeleri();
    }
    function yerDugmeleri() {
        secenekler(['u_inline', 'u_lab', 'u_hand'].map(function (k) { return { t: t(k), f: function () { akis.veri.yer = YER_ADI[k]; teklifYontem(); } }; })
            .concat([{ t: t('skip'), ikincil: true, f: function () { teklifYontem(); } }, menuSecenegi()]));
    }
    function teklifYontem() { akis.adim = 'yontem'; bot(t('q_method')); yontemDugmeleri(); }
    var YONTEM_ADI = { qm_lab: 'Own laboratory', qm_ext: 'External laboratory', qm_nir: 'NIR instrument', qm_none: 'Not measured yet' };
    function yontemDugmeleri() {
        secenekler(Object.keys(YONTEM_ADI).map(function (k) { return { t: t(k), f: function () { akis.veri.yontem = YONTEM_ADI[k]; akis.adim = null; formGoster(); } }; })
            .concat([{ t: t('skip'), ikincil: true, f: function () { akis.adim = null; formGoster(); } }, menuSecenegi()]));
    }
    function destekAkisi(bas) {
        akisBaslat('support', {}, bas);
        urunSecimi(t('s_prod'), function (urun) {
            akis.veri.urun = urun;
            akis.adim = 'seri';
            bot(t('s_serial'));
            secenekler([{ t: t('skip'), f: function () { akis.veri.seri = ''; sorunSor(); } }, menuSecenegi()]);
            girdi.focus();
        });
    }
    function insan() { akisBaslat('expert'); akis.adim = 'mesaj'; bot(t('human'), { n: 'insan' }); secenekler([menuSecenegi()]); girdi.focus(); }
    function sorunSor() { akis.adim = 'sorun'; bot(t('s_issue')); secenekler([menuSecenegi()]); girdi.focus(); }
    function uzmanAkisi() {
        akisBaslat('expert');
        akis.adim = 'mesaj';
        bot(t('e_msg'));
        secenekler([menuSecenegi()]);
        girdi.focus();
    }
    function yazilim() {
        bot(t('sw_txt'), { n: 'indir', k: [
            { t: 'caliX', u: sayfaUrl('product-calix.html') + '#software-portal', d: urunAciklama('calix') },
            { t: 'ProChem', u: sayfaUrl('product-prochem.html') + '#software-portal', d: urunAciklama('prochem') }
        ] });
        secenekler([uzmanSecenegi(), menuSecenegi()]);
    }

    function sssYukle(cb) {
        if (faqListe) return cb(faqListe);
        fetch(sayfaUrl('faq.html'), { credentials: 'same-origin' }).then(function (r) {
            if (!r.ok) throw new Error(r.status); return r.text();
        }).then(function (html) {
            var belge = new DOMParser().parseFromString(html, 'text/html');
            var liste = [];
            belge.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
                try {
                    var j = JSON.parse(s.textContent);
                    (Array.isArray(j) ? j : [j]).forEach(function (o) {
                        if (o && o['@type'] === 'FAQPage' && o.mainEntity) o.mainEntity.forEach(function (q) {
                            if (q && q.name && q.acceptedAnswer) liste.push({ q: q.name, a: q.acceptedAnswer.text || '' });
                        });
                    });
                } catch (e) {}
            });
            faqListe = liste;
            cb(liste);
        }).catch(function () { faqListe = null; cb(null); });
    }
    // Blog yazilari: liste sayfasindan ziyaretci dilinde okunur; haftalik yeni yazilar kendiliginden gelir
    function blogYukle(cb) {
        if (blogListe) return cb(blogListe);
        fetch(sayfaUrl('knowledge-blogs.html'), { credentials: 'same-origin' }).then(function (r) {
            if (!r.ok) throw new Error(r.status); return r.text();
        }).then(function (html) {
            var belge = new DOMParser().parseFromString(html, 'text/html');
            blogListe = Array.prototype.map.call(belge.querySelectorAll('.blog-card'), function (k) {
                var a = k.querySelector('a[href*="blog-"]'), b = k.querySelector('h3'), o = k.querySelector('p');
                return a && b ? { url: a.getAttribute('href').split('/').pop(), t: b.textContent.trim(), s: o ? o.textContent.trim() : '' } : null;
            }).filter(function (b) { return b && IZINLI_SAYFALAR.test(b.url); });
            cb(blogListe);
        }).catch(function () { cb([]); });
    }
    function sss() {
        sssYukle(function (liste) {
            if (!liste || !liste.length) {
                bot(t('faq_err'), { k: [{ t: t('faq_page'), u: sayfaUrl('faq.html') }] });
                secenekler([uzmanSecenegi(), menuSecenegi()]);
                return;
            }
            bot(t('faq_intro'));
            var ilk = liste.slice(0, 6).map(function (s) {
                return { t: s.q, f: function () { bot('', { f: [s] }); sonrasi(); } };
            });
            ilk.push(menuSecenegi());
            secenekler(ilk);
        });
    }
    function sonrasi() { secenekler([uzmanSecenegi(), menuSecenegi()]); }

    /* ------------------------------------------------------------------ */
    /* Serbest metin: akis bekliyorsa yanit, degilse sitede arama          */
    /* ------------------------------------------------------------------ */
    function yaziGonder() {
        var x = (girdi.value || '').trim();
        if (!x) return;
        if (girdi.disabled) return;
        nesil++;
        girdi.value = ''; girdi.style.height = 'auto';
        kullanici(x);
        secenekEl.innerHTML = '';
        if (akis && akis.adim === 'uygulama') { akis.veri.uygulama = x; return teklifYer(); }
        if (akis && akis.adim === 'yer') { akis.veri.yer = x; return teklifYontem(); }
        if (akis && akis.adim === 'yontem') { akis.veri.yontem = x; akis.adim = null; return formGoster(); }
        if (akis && akis.adim === 'seri') { akis.veri.seri = x; return sorunSor(); }
        if (akis && akis.adim === 'sorun') { akis.veri.sorun = x; akis.adim = null; return formGoster(); }
        if (akis && akis.adim === 'mesaj') { akis.veri.mesaj = x; akis.adim = null; return formGoster(); }
        // Selam / tesekkur: arama yapma, menuyu goster
        if (/^(merhaba|selam|selamlar|iyi gunler|tesekkur(ler)?|sagol|hello|hi|hey|thanks|thank you|good (morning|afternoon)|bonjour|salut|merci|hallo|guten tag|danke|hola|buenos dias|gracias|مرحبا|السلام عليكم|شكرا|你好|您好|谢谢)[\s!.,?]*$/.test(normal(x))) {
            bot(t('label')); anaMenuDugmeleri(); return;
        }
        ara(x);
    }

    // Durak kelimeleri NORMALLESTIRILMIS bicimde (aksansiz, ı -> i)
    var DURAK = /^(tell|anlat|book|the|and|for|with|what|how|does|can|you|your|are|is|of|in|on|to|an|do|my|we|our|which|there|have|bir|ve|ile|icin|mi|mu|ne|nasil|nedir|neler|var|bu|su|da|de|ki|olan|olur|olacak|midir|hangi|kadar|kac|le|la|les|des|du|un|une|et|est|pour|avec|quel|quelle|comment|der|die|das|und|ist|mit|fur|ein|eine|wie|was|welche|el|los|las|es|con|para|que|una|del|como|cual|i|me|want|need|would|like|please|it|this|that|be|use|any|get|istiyorum|lazim|lutfen|bana|bizim|sizin|je|veux|voudrais|vous|nous|dans|au|aux|ich|mochte|brauche|wir|sie|ihr|ihre|im|am|zu|quiero|necesito|en|su|sus|mi|mis|hay|se|al)$/;
    // "olcmek" turu fiiller her sayfada gecer; konu kelimesi sayilmaz
    var OLCUM = /^(process(ing)?|isleme|traitement|verarbeitung|procesamiento|معالجه|measur\w*|test|testing|analy[sz]\w*|olc(mek|um|umu|er|uyor|ebilir)\w*|analiz\w*|mesurer?|mesurez|messen|messung|gemessen|medir|medicion|mide|analizar|قياس|اقيس|اريد|تحليل|هل|في|من|测量|测|我想|想测|分析)$/;
    // Arapca on ekler (ve/ile/icin + belirlilik takisi) eslesmeyi bozmasin
    function arKok(w) { return LANG === 'ar' && w.length > 4 ? w.replace(/^(وال|بال|كال|فال|لل|ال)/, '') : w; }
    function normal(s) {
        return (s || '').toLocaleLowerCase(LANG === 'tr' ? 'tr' : undefined)
            .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i')
            // Arapca: hareke/tesdid ve hemze isaretleri (NFD sonrasi ayri karakter), ta marbuta, elif maksura
            .replace(/[ً-ٰٟـ]/g, '').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
            // Cince ile Latin bitisikse ("连接PLC") ayri kelime say
            .replace(/([一-鿿])(?=[^一-鿿\s])/g, '$1 ').replace(/([^一-鿿\s])(?=[一-鿿])/g, '$1 ');
    }
    // \p{L} (ES2018) eski tarayicida SOZDIZIMI hatasi verir ve butun dosyayi durdurur -> RegExp ile, yedekli
    var AYIRICI = (function () {
        try { return new RegExp('[^\\p{L}\\p{N}+]+', 'u'); }
        catch (e) { return /[^0-9a-zÀ-ɏͰ-ϿЀ-ӿ؀-ۿ一-鿿+]+/; }
    })();
    function kelimeler(n) { return n.split(AYIRICI).filter(Boolean).map(arKok); }
    function parcala(s) {
        var n = normal(s);
        var p = kelimeler(n).filter(function (w) { return w.length > 1 && !DURAK.test(w) && !OLCUM.test(w) && !/^[一-鿿]+$/.test(w); });
        // Cince: bosluk yok -> ikili karakter gruplari
        var cjk = n.match(/[一-鿿]+/g) || [];
        // soru kaliplari ("是多少", "如何", "什么") ve baglac karakterleri ikiliyi anlamsizlastirir -> at
        var CJK_DURAK = /^(多少|什么|如何|怎么|怎样|可以|是否|有没|没有|请问|一下|哪些|哪个|为什|我们|你们|您的)$|[的是吗呢了么和与在有]/;
        cjk.forEach(function (g) {
            for (var i = 0; i < g.length - 1; i++) { var c = g.substr(i, 2); if (!CJK_DURAK.test(c) && !OLCUM.test(c)) p.push(c); }
            if (g.length === 1 && !CJK_DURAK.test(g)) p.push(g);
        });
        return p;
    }
    /* Esleme: Latin kelimeler alan kelimelerinin BASINDAN eslesir (nem -> nemi, nem olcumu;
       ama "hava" -> "havalandirma" gibi ic eslesme yok sayilmaz, kapsam kurali eler).
       Sorudaki kelimelerin en az yarisi bulunmazsa sonuc 0. */
    // 16.12.2026: sik sorularda ayni anlama gelen birkac kelime (sure/time, sertifika/certified); yalniz eslesme icin, sorgu kelime sayisini degistirmez
    var ESANLAM = { trituration: ['soja'], unda: ['un'], sutte: ['sut'], yemde: ['yem'], ette: ['et'], minced: ['ground'], meat: ['beef'], time: ['long', 'duration', 'seconds'], duration: ['long', 'seconds'], certificate: ['certified', 'certification'], certificates: ['certified', 'certification'],
        sure: ['surer', 'suresi'], suresi: ['surer', 'sure'], sertifika: ['sertifikali', 'sertifikasi'], sertifikasi: ['sertifikali', 'sertifika'] };
    function puan(parcalar, alanlar) {
        if (!parcalar.length) return 0;
        var toplam = 0, eslesen = 0;
        parcalar.forEach(function (w) {
            var cjk = /[一-鿿]/.test(w), bulundu = false;
            var adaylar = [w].concat(ESANLAM[w] || []);
            alanlar.forEach(function (a) {
                if (!a.m) return;
                if (!a.k) a.k = kelimeler(a.m);
                var var_ = cjk ? a.m.indexOf(w) >= 0
                    : a.k.some(function (k) { return k !== 'hotelling' && adaylar.some(function (x) {
                        // 16.12.2026: ayni kokten uzun kelimeler (sertifikasi/sertifikali, baglarim/baglanir) de eslesir
                        return k === x || (x.length >= 3 && k.indexOf(x) === 0) || (LANG === 'de' && x.length >= 5 && k.length > x.length && k.indexOf(x) > 0) || (LANG === 'de' && k.length >= 6 && x.length > k.length && x.indexOf(k) > 0) || (k.length >= 4 && x.indexOf(k) === 0 && x.length - k.length <= 3) ||
                            (x.length >= 7 && k.length >= 7 && x.slice(0, 5) === k.slice(0, 5)); }); });
                if (var_) { toplam += a.w * (w.length > 4 ? 1.5 : 1); bulundu = true; }
            });
            if (bulundu) eslesen++;
        });
        var kapsam = eslesen / parcalar.length;
        // Cince ikili gruplarin bir kismi kelime sinirini asar (anlamsiz) -> esik daha dusuk
        var yalnizCjk = parcalar.every(function (w) { return /[一-鿿]/.test(w); });
        if (kapsam < (yalnizCjk ? 0.34 : 0.5)) return 0;
        return toplam * kapsam;
    }
    /* Niyet: fiyat/teklif -> teklif akisi; ariza/servis -> destek akisi. Soruda urun adi
       geciyorsa o urun on secili gelir. */
    var NIYET_TEKLIF = /(fiyat|ucret|teklif|kac para|price|pricing|\bcosts?\b|quote|quotation|how expensive|wie teuer|\bprix|tarif|devis|preis|angebot|kosten\b|precio|presupuesto|cotizacion|how much|was kostet|wie viel kostet|combien (ca )?(cout|vaut)|c.est combien|cuanto cuesta|cuanto vale|\bbuy(ing)?\b|purchas|(want|like|need) to order|place an order|satin al|siparis|\bacheter|\bcommander|\bkaufen|\bbestellen|comprar|شراء|اشتري|购买|采购|订购|想买|سعر|اسعار|عرض سعر|价格|报价|多少钱|价目|价钱|budget|butce|(^|\s)بكم(\s|$))/;
    var NIYET_DESTEK = /(need help|wrong result|results are wrong|stopped working|tech(nical)? service|teknik servis|service technique|dejo de funcionar|servicio tecnico|ausgefallen|technischen? (service|kundendienst)|توقف|خدم. فني|停止工作|技术服务|\b(a|the|have|has) problem|problem with|\bsorun(um|umuz|u|lar)? var|bir sorun|probleme? (avec|mit)|un probleme|ein problem|un problema|problema con|مشكل|有问题|出问题|repar|tamir|ariza|bozuk|bozul|\bhata(si|sini|li|lar)?\b|calismiyor|servis|yedek parca|spare part|piece.? (de rechange|detachee)|ersatzteil|repuesto|recambio|قطع. غيار|قطع غيار|خطا|备件|配件|报错|tamir|destek|support|repair|broken|error|erreur|not working|fault|panne|reparation|assistance|defekt|reparatur|fehler|averia|reparacion|soporte|عطل|اصلاح|دعم|故障|维修|支持|坏了|损坏)/;
    /* 16.12.2026: yeni niyetler. ProChem Mobile (destek / gizlilik / hesap silme sayfalari yalniz Ingilizce), yazilim indirme, cihaz acilmiyor. */
    var NIYET_MOBIL = /(prochem ?mobile|mobile app|mobil uygulama|application mobile|mobile anwendung|aplicacion movil|تطبيق|移动应用|手机应用|delete (my )?account|account deletion|hesab\w* (sil|kapat)|supprimer.{0,20}compte|konto l.schen|eliminar.{0,20}cuenta|حذف الحساب|删除账)/;
    var NIYET_INDIR = /((latest|newest) .{0,14}version|(derniere|neueste|ultima) .{0,14}version|son surum|((installation|install|setup)s?.?(file|datei|package)|fichier d.install|kurulum dosya|instalador|archivo de instal|ملف (ال)?تثبيت|安装(包|文件|程序))|download|installer|setup file|software update|indir(?!im)|yazilim.{0,14}(yukle|kur)|telecharg|herunterlad|descarg|تنزيل|تحميل|احمل|下载)/;
    var NIYET_ACILMIYOR = /(turn(s|ing)? on|power(s|ing)? on|start(s|ing)? up|(does|do|did|is|are|was|has)(n.?t| not) (work|start|turn|respond|power|boot)|won.?t (start|turn|boot|work)|no power|not respond|acilmiyor|calismiyor|ne fonctionne pas|ne demarre pas|funktioniert nicht|startet nicht|geht nicht an|schaltet.{0,12}nicht|ne s.allume pas|(won.?t|can.?t|cannot|not) connect|baglan(mi|ami)yor|ne se connecte pas|verbindet sich nicht|keine verbindung|no se conecta|لا يتصل|连不上|连接不上|无法连接|no funciona|no (se )?(enciende|prende|arranca)|لا يعمل|لا تعمل|لا يشتغل|لا تشتغل|不工作|无法开机|打不开)/;
    /* 25.12.2026: gunluk dildeki sorular -> SSS maddesi. f = faq.html'deki sira (0'dan; 7 dilde ayni). YENI SSS HEP SONA EKLENIR;
       araya eklenirse buradaki numaralar da degisir. Dogrulama: node _kontrol/asistan_test/test.js. Desenler normal() cikisina gore (aksansiz, kucuk harf). */
    var KALIB = 'calibrat|calibrac|kalibr|etalonn|معاير|校准|标定|定标';
    // 29.12.2026: "hazir kalibrasyon modeli var mi" -> model listesi; model KURMA sorulari (caliX) aramada kalir
    var NIYET_PORTAL = /portal|portail|بواب|门户/;
    var NIYET_KALIB = [new RegExp(KALIB), /model|modell|librar|kutuphane|bibliot|list|hazir|ready|pre-?built|available|var mi|vorhanden|disponib|\bhay\b|\bhave\b|نموذج|نماذج|قايم|متوفر|متاح|جاهز|模型|现成|列表|有没有/];
    var MODEL_KUR = /\b(build|creat|develop|train|make|olustur|gelistir|kur(mak|ma|ar|ul|up)|erstell|entwick|bauen|cree|construi|desarroll|crear)|software|yazilim|logiciel|programa|calix|انشا|بناء|تطوير|برنامج|建立|开发|创建|软件/;
    var KONULAR = [
        [10, /warrant|guarante|garanti|garantia|gewahrleist|\bcovered\b|coverage period|ضمان|مضمون|保修|质保|包修/],
        [28, /atex|explos|ex-?proof|patlayici|patlama|antideflagr|\bex[- ]?(bereich|zone|area|ortam|schutz)|hazardous area|انفجار|防爆|爆炸/],
        [29, /\bce[- ]*(mark|cert|belge|isaret|sertifika|zeichen|kennz|zertif|认证|标志)|(certifi\w*|marquage|marcado|شهاده|علامه)[^a-z]{1,2}ce\b/],
        [13, /part ?11|21 ?cfr|\bfda\b/],
        [22, /\broi\b|payback|pays? off|worth (it|the)|geri oder|rentab|lohnt|return on invest|amorti|geri odeme|yatirim|retour sur invest|investition|inversion|استثمار|投资|回报/],
        [7, ['damaged|hasarli|zedelen|endommag|beschadigt|danado|متضرر|تالف|破损|损伤', 'starch|nisasta|amidon|starke|almidon|نشا|淀粉']],
        [14, /internet|offline|cevrimdisi|cevrim disi|hors ligne|sin conexion|انقطع|انقطاع|离线|断网|network.{0,12}(down|drop|fail|outage)|\bag\w*.{0,12}(kesil|gider|kopar)|reseau.{0,12}(tomb|coup|panne)|netz\w*.{0,12}ausf|cae la red/],
        [6, /(without|sans|ohne|\bsin|دون|بدون) .{0,14}(grind|broy|mahl|moler|طحن)|ogutmeden|不.{0,4}(研磨|粉碎|磨)|unground|whole grain/],
        [12, /closed.?loop|kapali (dongu|cevrim)|boucle fermee|geschlossen\w* regel|lazo cerrado|حلقه مغلق|闭环|(automatic|otomatik|automatique|automatisch|自动|تلقاي).{0,18}(adjust|control|process|ayar|kontrol|proses|regl|regel|prozess|调|控|ajust)|(adjust|control|process|ayar|proses|regler|procede|prozess|ajustar|proceso|ضبط|العملي).{0,24}(automatic|otomatik|automatiq|automatisch|تلقاي|自动)/],
        [9, /path ?length|yol uzunlu|trajet optique|schichtdicke|weglange|paso optico|طول المسار|光程/],
        [3, /wave ?length|spectral range|dalga ?(boy|band)|longueurs? d.onde|wellenlang|longitud(es)? de onda|موجي|波长|波段/],
        [19, ['how many|how big|how large|minimum|number of|enough|kac|ne kadar|sayisi|combien|nombre|wie ?viel|anzahl|cuant|numero de|عدد|كم|多少|几个|数量', 'sample|numune|ornek|echantillon|probe|muestra|calibration set|training set|عين|样品|样本']],
        [20, ['transfer|aktar|ubertrag|تحويل|نقل|转移|re-?use|\\bold\\b|existing|\\beski|mevcut|ancien|reutilis|existant|\\balte|weiterverwend|vorhanden|antigu|reutiliz|existente|قديم|以前|原有|旧|现有', KALIB]],
        [16, ['share|paylas|partag|teilen|compart|مشارك|共享|共用', KALIB]],
        [18, /outlier|(strange|unusual) sample|sample.{0,12}(strange|unusual|different)|aykiri|aberrant|ausrei|atipic|شاذ|异常值|离群/],
        [21, /algorithm|algoritma|algorithme|algoritmo|خوارزم|算法/],
        [4, /\bppm\b|\btraces?\b|\beser (mik|bil|ele)|spurenst|\btrazas?\b|ضييله|痕量/],
        [25, /\btrain(ing)?\b|egitim|\bformation|\bformacion|\bschul(en|ung)|capacitacion|تدريب|培训/],
        [8, ['window|pencere|fenetre|fenster|ventana|نافذ|窗口|视窗', 'clean|temiz|protect|koru|nettoy|reinig|sauber|limpi|dirt|kirl|propre|schmutz|suci|تنظيف|نظيف|حماي|清洁|保护|脏']],
        [24, /maintenance|maintain|\bclean|bakim|temizl|entretien|nettoy|gewartet|wartung|\bwarten\b|servic(ed|ing)|entreten|维修保养|reinig|mantenimiento|limpi|صيان|تنظيف|保养|维护|清洁/],
        [26, /\binstall(?!er)|\bmount|\bmonte|montaj|kurulum|installi|\binstala|einbau|montier|\bmontar|تركيب|安装/],
        [30, ['connect|bagla|relier|raccord|verbind|anschlie|conect|اوصل|توصيل|اتصال|连接|连到', '\\bpc\\b|computer|bilgisayar|ordinateur|ordenador|computador|network|\\bag|reseau|netzwerk|\\bred\\b|cable|网线|كمبيوتر|حاسوب|شبك|电脑|计算机|网络']],
        [11, /\bplc\b|scada|(control|kontrol|controle|control de) ?sistem|control system|kontrol sistem|systeme de (controle|commande)|leitsystem|steuerungssystem|sistema de control|نظام (ال)?تحكم|控制系统|\bdcs\b|automate|\bsps\b|automata|profinet|modbus|profibus|\bopc\b/],
        [27, /measur\w* time|analysis time|(olcum|analiz) (sure|zaman)|temps (de mesure|d.analyse)|(mess|analyse)(dauer|zeit)|tiempo de (medic|analis)|زمن|测量时间|分析时间|real time|gercek zamanli|temps reel|echtzeit|tiempo real|الوقت الفعلي|实时|\brapide\b|\bschnell\b|\brapido\b|速度|كم يستغرق|how (fast|quick|long)|seconds|how many minutes|kac (saniye|dakika)|combien de (minutes|secondes)|wie ?viele (minuten|sekunden)|cuantos (minutos|segundos)|几分钟|ne kadar (sur|zaman)|(en )?combien de temps|wie (schnell|lange)|cuanto tiempo|cuanto tarda|سرع|كم من الوقت|كم (ثاني|دقيق)|多久|多长时间|几秒|多快/],
        [0, /use chemical|need chemical|chemicals|reagent|kimyasal (madde|kullan)|reaktif|produits? chimique|reactif|chemikalie|productos? quimic|reactivo|مواد كيمياي|化学试剂|化学品|试剂/],
        [1, /accura|precise|how exact|dogru|hassas|precision|genau|\bpreciso|exactitud|\btrust|\bprazis|reliab|guvenilir|fiab|zuverlass|موثوق|دقه|准确|精度|精确|可靠/],
        [6, /liquid|\bsivi|flussig|سوايل|سايل|液体/],
        [15, /\bpdf\b|\bexcel\b|\bcsv\b|\breports?\b|rapor|rapports?\b|bericht|informes?\b|تقرير|تقارير|报告|报表/],
        [2, ['diode|diyot|filter|filtre|filtro|مرشح|فلتر|二极管|滤光|ft-?nir', 'difference|fark|unterschied|diferencia|فرق|区别|versus|\\bvs\\b|不同']]
    ].map(function (k) { return { f: k[0], r: (Array.isArray(k[1]) ? k[1] : [k[1]]).map(function (x) { return typeof x === 'string' ? new RegExp(x) : x; }) }; });
    function konuBul(n) {
        return KONULAR.filter(function (k) { return k.r.every(function (r) { return r.test(n); }); }).map(function (k) { return k.f; }).slice(0, 2);
    }
    var NIYET_KARSILASTIR = /compar|difference|versus|\bvs\b|karsilastir|kiyasla|\bfark(i|lari)?\b|unterschied|vergleich|diferencia|فرق|قارن|مقارن|区别|比较|对比|不同/;
    var CIHAZ = /analy[sz]|analiz|device|instrument|product|cihaz|urun|model|appareil|produit|gerat|equipo|producto|جهاز|اجهز|منتج|设备|仪|产品|型号/;
    var NIYET_BROSUR = /document(s|ation)?\b|dokuman|\bdokument|documento|وثايق|brochure|brosur|catalog|katalog|datasheet|data sheet|fiche technique|datenblatt|prospekt|broschure|folleto|ficha tecnica|كتيب|كتالوج|宣传册|手册|资料/;
    var NIYET_ILETISIM = /\byour (e-?)?mail|mail adres|votre e-?mail|\bsu e-?mail|per e-?mail|(contact|reach|email|call) you|ulas(abil|ir|ma)|(vous|nous) (contacter|joindre)|kontaktieren|(sie|euch) erreichen|contactar|التواصل معكم|اتواصل|اتصل بكم|联系(你|您|贵)|\b(your|email|e-mail) address|where are you|office address|ofisiniz|\bburos?\b|vos bureaux|su(s)? oficina|مكتبكم|مقركم|شركتكم|(公司|你们|总部).{0,4}(在哪|什么地方|位置)|your (office|location|email|phone)|located|phone number|adres(iniz|i)|e-?posta(niz| adres)|telefon|iletisim bilgi|(votre|quelle) adresse|adresse e-?mail|ihr standort|ihre (adresse|e-?mail)|e-?mail-?adresse|donde estan|ubicad|su (direccion|correo)|direccion de|عنوان|بريدكم|هاتف|رقم|地址|邮箱|电话|联系方式/;
    var CANLI = /canli (destek|yardim|sohbet)|live (support|chat)|(real|human) (person|agent)|chat en (direct|vivo)|live-?chat|人工/;
    var NIYET_INSAN = /chat with|quelqu.un|jemandem|alguien|مع احد|聊聊|(real|live|human|actual) (person|agent|human|being|support)|(talk|speak|chat) (to|with)|\bhuman\b|\b(from|your|the) sales\b|sales (team|rep)|satis (ekib|temsil|departman)|commercial\b|vertrieb\b|verkaufer|vendedor|المبيعات|销售|distributor|dealer|reseller|(to|an|your) (expert|specialist|engineer)|uzman(la|iniz|a |dan)|(a|avec) un expert|einem experten|(con|a) un experto|خبير|专家|yetkili|temsilci|gercek (bir )?(kisi|insan)|biriyle|bayi|distributor|parler a|conseiller|un humain|distributeur|revendeur|mit (einem|einer) (mensch|mitarbeiter|berater|person)|handler|vertriebspartner|hablar con|\bpersona\b|asesor|distribuidor|التحدث|موظف|مندوب|موزع|وكيل|人工|真人|客服|经销商|代理/;
    var SEKTOR_TARIF = [
        ['sec_dairy', /dair(y|ies)|\bsut\b|mandira|laiti?er|molkerei|milchindustrie|lacteo|البان|乳制品|乳业|奶制品/],
        ['sec_chem', /pharma|\bilac|chemical|kimya|chimi|chemie|chemisch|quimic|farmac|ادويه|كيمياي|دوايي|制药|化工|医药/],
        ['sec_food', /\bfood|\bfeed|\bgida|\byem|aliment|lebensmittel|futtermittel|pienso|اغذيه|اعلاف|食品|饲料/]
    ];
    /* Urun turu tarifleri (urun adi yazilmadan) */
    var TARIF = [
        [['trueline'], /handheld|hand-held|portable|\bcarry\b|tasinabilir|el (cihaz|tipi)|portatif|tragbar|handgerat|portatil|de mano|محمول|يدوي|手持|便携/],
        [['tornado'], /\bgrind|ogut(me|ucu|mek)|broy(eur|age|er)|mahl(en|gut|werk)|labormuhle|\bmoler\b|molienda|طحن|研磨|粉碎/],
        [['master', 'tornado'], /benchtop|bench-top|masaustu|paillasse|appareil de table|tischgerat|sobremesa|جهاز مكتبي|台式/],
        [['p17ec', 'p17ecs', 'p2550'], /\binline\b|in-line|hat ici|(analyseur|mesure|capteur)s? en ligne|en linea|在线(分析|测|检)|على خط الانتاج/]
    ];
    function mobilBilgi() {
        bot(t('mobile_txt'), { k: [
            { t: 'ProChem Mobile Support', u: BASE + 'prochem-mobile-support.html', d: 'Contact, access, Bluetooth connection and account questions for the ProChem Mobile app.' },
            { t: 'ProChem Mobile Privacy Policy', u: BASE + 'prochem-mobile-privacy.html', d: 'How the app processes information: data collected, device permissions, storage and account deletion.' },
            { t: 'Delete Your ProChem Mobile Account', u: BASE + 'prochem-mobile-delete-account.html', d: 'How to request deletion of your account, in the app or by email.' }
        ] });
        secenekler([uzmanSecenegi(), menuSecenegi()]);
    }
    function urunBul(n) {
        // uzun ad once: "proline17ecs" icinde "proline17ec" de gecer
        return urunlerBul(n)[0] || null;
    }
    var TAKMA = { master: ['masterline'], trueline: ['trueline'], tornado: ['tornado'], starch: ['starchqc'], p2550: ['2550'], p17ecs: ['17ecs'], p17ec: ['17ec'] };
    function urunlerBul(n) {
        var bitisik = n.replace(/[\s-]+/g, ''), bulunan = [];
        var sirali = URUN_SIRASI.slice().sort(function (a, b) { return URUNLER[b].ad.length - URUNLER[a].ad.length; });
        for (var i = 0; i < sirali.length; i++) {
            var k = sirali[i], adlar = [normal(URUNLER[k].ad).replace(/\s+/g, '')].concat(TAKMA[k] || []);
            for (var j = 0; j < adlar.length; j++) if (bitisik.indexOf(adlar[j]) >= 0) {
                bulunan.push([bitisik.indexOf(adlar[j]), k]); bitisik = bitisik.split(adlar[j]).join(Array(adlar[j].length + 1).join('#')); break;
            }
        }
        return bulunan.sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    }
    function niyetSecenekleri(x, bas) {
        var n = normal(x), liste = [], urun = urunBul(n);
        if (NIYET_TEKLIF.test(n)) liste.push({ t: t('m_quote'), f: function () { teklifAkisi(urun || undefined, bas); } });
        if (NIYET_DESTEK.test(n) || NIYET_ACILMIYOR.test(n)) liste.push({ t: t('m_support'), f: function () { destekAkisi(bas); } });
        if (NIYET_INDIR.test(n)) liste.push({ t: t('m_software'), f: function () { yazilim(); } });
        return liste;
    }

    function ara(x) {
        var p = parcala(x);
        var bas = Math.max(0, durum.log.length - 1);   // ziyaretcinin sorusu: e-postadaki ozet buradan baslar
        var niyet = niyetSecenekleri(x, bas);
        var n = normal(x), urunler = urunlerBul(n), konu = konuBul(n);
        // Iki urun adi + "fark/karsilastir": tablo
        if (urunler.length >= 2 && (NIYET_KARSILASTIR.test(n) || (!konu.length && !NIYET_TEKLIF.test(n) && !NIYET_BROSUR.test(n) && !NIYET_INDIR.test(n) && urunler.every(function (k) { return OZELLIK[k]; })))) { akis = null; karsilastir(urunler.slice(0, 3)); return; }
        if (NIYET_KARSILASTIR.test(n) && /essential|advanced/.test(n)) {
            akis = null; bot(t('found_pages'), { n: 'karsilastir', k: [{ t: 'ProLine2550 Essential / Advanced', u: sayfaUrl('product-proline-2550.html') + '#comparison' }] }); sonrasi(); return;
        }
        // Fiyat sitede yazmiyor: aramada zayif eslesmeler ("kac" -> "kacinir") yerine dogrudan teklif yolu
        if (NIYET_TEKLIF.test(n) || (urunler.length && /ne kadar[\s?]*$/.test(n))) {
            bot(t('price'), { n: 'teklif' });
            secenekler([{ t: t('m_quote'), f: function () { teklifAkisi(urunler[0] || (NIYET_KALIB[0].test(n) ? 'kalib' : undefined), bas); } }, menuSecenegi()]); return;
        }
        if (CANLI.test(n)) { insan(); return; }
        if (NIYET_MOBIL.test(n)) { mobilBilgi(); return; }
        if (NIYET_BROSUR.test(n)) { akis = null; brosur(urunler[0]); return; }
        // "cihaz acilmiyor / does not turn on": belirsiz SSS eslesmeleri yerine dogrudan destek yolu
        if (NIYET_ACILMIYOR.test(n) || (NIYET_DESTEK.test(n) && !konu.length && !/support(s|ed)?\b.{0,20}(fda|pls|plc)/.test(n))) {
            bot(t('intent'), { n: 'destek' }); secenekler([{ t: t('m_support'), f: function () { destekAkisi(bas); } }, uzmanSecenegi(), menuSecenegi()]); return;
        }
        if (NIYET_INDIR.test(n)) { akis = null; yazilim(); return; }
        if (!konu.length) {
            if (NIYET_INSAN.test(n)) { insan(); return; }
            if (NIYET_ILETISIM.test(n)) { akis = null; iletisim(); return; }
            if (!urunler.length && NIYET_PORTAL.test(n)) { tanit('portal', bas); return; }
            if (!urunler.length && NIYET_KALIB[0].test(n) && NIYET_KALIB[1].test(n) && !MODEL_KUR.test(n) && !NIYET_KARSILASTIR.test(n)) { tanit('kalib', bas); return; }
            if (NIYET_KARSILASTIR.test(n) && (urunler.length || CIHAZ.test(n))) { akis = null; karsilastir(urunler.filter(function (k) { return OZELLIK[k]; })); return; }
            var cozum = /solution|cozum|losung|solucion|industr|sektor|sector|secteur|branche|fabrik|factory|plant\b|usine|حل|قطاع|مصنع|مصانع|行业|方案|工厂/.test(n);
            if (cozum && !urunler.length) for (var s = 0; s < SEKTOR_TARIF.length; s++) if (SEKTOR_TARIF[s][1].test(n)) { sektorOner(SEKTOR_TARIF[s][0]); return; }
            if (!urunler.length) for (var i = 0; i < TARIF.length; i++) if (TARIF[i][1].test(n)) {
                akis = null; sonuc(TARIF[i][0], TARIF[i][0].length === 3 ? t('pf_inline_note') : '', TARIF[i][0].length === 1 ? TARIF[i][0][0] : undefined); return;
            }
        }
        var benim = nesil;
        sssYukle(function (liste) { blogYukle(function (bloglar) {
            if (benim !== nesil) return;   // bu arada baska bir akis baslatildi
            akis = null;
            var sssSonuc = (liste || []).map(function (s) {
                return { s: s, p: puan(p, [{ m: normal(s.q), w: 3 }, { m: normal(s.a), w: 1 }]) };
            }).filter(function (r) { return r.p >= 2.5; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 2);
            // Gunluk dil eslesmesi varsa o maddeler gosterilir (kelime eslesmesinden guvenilir)
            var kesin = konu.map(function (i) { return (liste || [])[i]; }).filter(Boolean);
            if (kesin.length) sssSonuc = kesin.map(function (s) { return { s: s, p: 99 }; });

            var sayfalar = [];
            if (LANG === 'en') {
                (window.__ustechSearchDb || []).forEach(function (r) {
                    if (!IZINLI_SAYFALAR.test(r.url) || /^blog-/.test(r.url)) return;
                    sayfalar.push({ url: r.url, t: r.title, s: r.snippet, p: puan(p, [{ m: normal(r.title), w: 3 }, { m: normal(r.keywords), w: 2 }, { m: normal(r.snippet), w: 1 }]) * 1.6 });
                });
            } else {
                var d = dizin();
                Object.keys(d).forEach(function (u) {
                    if (!IZINLI_SAYFALAR.test(u) || !d[u][LANG]) return;
                    var r = d[u][LANG];
                    sayfalar.push({ url: u, t: r.t, s: r.s, p: puan(p, [{ m: normal(r.t), w: 3 }, { m: normal(r.k), w: 2 }, { m: normal(r.s), w: 1 }]) * 1.6 });
                });
            }
            var gorulen = {};
            sayfalar = sayfalar.filter(function (r) { return r.p >= 2; }).sort(function (a, b) { return b.p - a.p; })
                .filter(function (r) { if (kesin.length && r.url === TANITIM.kalib.sayfa && !NIYET_KALIB[0].test(n)) return false; if (gorulen[r.url]) return false; gorulen[r.url] = 1; return true; }).slice(0, kesin.length ? 1 : 3);
            var yazilar = bloglar.map(function (b) { return { b: b, p: puan(p, [{ m: normal(b.t), w: 3 }, { m: normal(b.s), w: 0.9 }]) }; })
                .filter(function (r) { return r.p >= 2.3; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 2);

            if (!sssSonuc.length && !sayfalar.length && !yazilar.length) {
                if (niyet.length) { bot(t('intent')); secenekler(niyet.concat([menuSecenegi()])); return; }
                bot(t('none'));
                secenekler([
                    { t: t('yes_send'), f: function () { akisBaslat('expert', { mesaj: x }, bas); formGoster(); } },
                    { t: t('improve'), f: function () { soruGonder(x); } },
                    menuSecenegi()
                ]);
                return;
            }
            if (sssSonuc.length) bot(t('found_faq'), { f: sssSonuc.map(function (r) { return r.s; }) });
            if (sayfalar.length) bot(t('found_pages'), { k: sayfalar.map(function (r) { return { t: r.t, u: sayfaUrl(r.url), d: r.s }; }) });
            if (yazilar.length) bot(t('found_blog'), { k: yazilar.map(function (r) { return { t: r.b.t, u: sayfaUrl(r.b.url), d: r.b.s }; }) });
            bot(t('helped'));
            // Urun/malzeme sorusu: yazdigi metin teklif talebine tasinir
            if (!kesin.length && !niyet.length) niyet = [{ t: t('m_quote'), f: function () { teklifAkisi(urunler[0], bas, x); } }];
            secenekler(niyet.concat([
                { t: t('fwd'), f: function () { akisBaslat('expert', { mesaj: x }, bas); formGoster(); } },
                menuSecenegi()
            ]));
        }); });
    }

    /* ------------------------------------------------------------------ */
    /* Iletisim formu ve gonderim                                          */
    /* ------------------------------------------------------------------ */
    function alan(id, etiket, tur, zorunlu, oto) {
        var g = el('input', { id: id, type: tur, cls: 'ua-input', autocomplete: oto || 'off', maxlength: '160' });
        if (zorunlu) { g.required = true; g.setAttribute('aria-required', 'true'); }
        return el('label', { cls: 'ua-etiket', for: id }, [el('span', { text: etiket + (zorunlu ? ' *' : '') }), g]);
    }
    function formGoster(yenidenCiz) {
        secenekEl.innerHTML = '';
        if (!akis) akisBaslat('expert');
        akis.form = true;
        if (!yenidenCiz) bot(t('f_intro')); else kaydet();
        girdi.disabled = true;   // form acikken yazilan metin aramaya gidip akisi ezmesin
        var hata = el('div', { cls: 'ua-hata', role: 'alert' });
        var onay = el('input', { id: 'ua-onay', type: 'checkbox' });
        var gizlilik = el('a', { href: sayfaUrl('privacy-policy.html'), target: '_blank', rel: 'noopener', text: t('f_privacy') });
        var tuzak = el('input', { type: 'checkbox', name: 'botcheck', cls: 'ua-tuzak', tabindex: '-1', 'aria-hidden': 'true' });
        var gonder = el('button', { type: 'submit', cls: 'ua-btn ua-btn-ana', text: t('f_send') });
        var vazgec = el('button', { type: 'button', cls: 'ua-btn', text: t('f_cancel'), onclick: function () { nesil++; anaMenu(); setTimeout(function () { var b = secenekEl.querySelector('button'); if (b) b.focus(); }, 0); } });
        var form = el('form', { cls: 'ua-form', novalidate: '' }, [
            alan('ua-ad', t('f_name'), 'text', true, 'name'),
            alan('ua-eposta', t('f_email'), 'email', true, 'email'),
            alan('ua-sirket', t('f_company'), 'text', false, 'organization'),
            alan('ua-ulke', t('f_country'), 'text', false, 'country-name'),
            el('label', { cls: 'ua-onay', for: 'ua-onay' }, [onay, el('span', {}, [t('f_consent') + ' ', gizlilik])]),
            tuzak, hata,
            el('div', { cls: 'ua-form-dugmeler' }, [vazgec, gonder])
        ]);
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var ad = form.querySelector('#ua-ad').value.trim();
            var eposta = form.querySelector('#ua-eposta').value.trim();
            hata.textContent = '';
            if (!ad || !eposta || !onay.checked) { hata.textContent = t('f_err_req'); return; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(eposta)) { hata.textContent = t('f_err_email'); return; }
            if (tuzak.checked) return;
            gonder.disabled = true; vazgec.disabled = true; gonder.textContent = t('sending');
            gonderTalep({
                ad: ad, eposta: eposta,
                sirket: form.querySelector('#ua-sirket').value.trim(),
                ulke: form.querySelector('#ua-ulke').value.trim()
            }, function (basarili, testMi) {
                if (basarili) {
                    formKapat();
                    akis = null;
                    bot(t('ok', { email: '\u2068' + eposta + '\u2069' }) + (testMi ? '\n' + t('test') : ''));
                    secenekler([menuSecenegi()]);
                    var ilk = secenekEl.querySelector('button'); if (ilk) ilk.focus();
                } else {
                    gonder.disabled = false; vazgec.disabled = false; gonder.textContent = t('f_send');
                    hata.textContent = t('fail');
                    hata.appendChild(document.createTextNode(' '));
                    hata.appendChild(el('a', { href: sayfaUrl('contact.html'), text: t('contact') }));
                }
            });
        });
        formAlani.innerHTML = '';
        formAlani.appendChild(form);
        asagi();
        if (!yenidenCiz) setTimeout(function () { form.querySelector('#ua-ad').focus(); }, 50);
    }

    var TUR_ADI = { quote: 'Quote request', support: 'Technical support', expert: 'Message to an expert' };
    function gonderTalep(kisi, cb) {
        var v = (akis && akis.veri) || {};
        var tur = (akis && akis.tur) || 'expert';
        var satirlar = [
            'Request type: ' + TUR_ADI[tur],
            v.urun ? 'Product: ' + v.urun : (tur !== 'expert' ? 'Product: not sure yet' : ''),
            v.uygulama ? 'Application / parameters: ' + v.uygulama : '',
            v.yer ? 'Where: ' + v.yer : '',
            v.yontem ? 'Current method: ' + v.yontem : '',
            tur === 'support' ? 'Serial number: ' + (v.seri || '-') : '',
            v.sorun ? 'Issue: ' + v.sorun : '',
            v.mesaj ? 'Message: ' + v.mesaj : '',
            '\u0000',
            'Name: ' + kisi.ad, 'Email: ' + kisi.eposta,
            'Company: ' + (kisi.sirket || '-'), 'Country: ' + (kisi.ulke || '-'),
            'Visitor language: ' + LANG, 'Page: ' + location.href,
            '\u0000',
            '--- Conversation ---'
        ].filter(function (s) { return s !== ''; }).map(function (s) { return s === '\u0000' ? '' : s; });
        // akisin basindan (ziyaretcinin ilk tiklamasi/sorusu) itibaren; en fazla son 24 kayit
        durum.log.slice(Math.max((akis && akis.bas) || 0, durum.log.length - 24)).forEach(function (m) {
            var x = (m.x || '') + (m.f ? ' ' + m.f.map(function (s) { return '[FAQ] ' + s.q; }).join(' ') : '') + (m.k ? ' ' + m.k.map(function (k) { return '[' + k.t + ']'; }).join(' ') : '');
            if (x.trim()) satirlar.push((m.w === 'u' ? 'Visitor: ' : 'Assistant: ') + x.trim().slice(0, 400));
        });
        var govde = {
            access_key: WEB3FORMS_KEY,
            subject: 'USTECH Assistant – ' + TUR_ADI[tur] + (v.urun ? ': ' + v.urun : '') + ' (' + kisi.ad + ')',
            from_name: 'USTECH Website Assistant',
            inquiry_type: 'assistant-' + tur,
            product_interest: v.urun || '',
            name: kisi.ad, email: kisi.eposta, company: kisi.sirket, country: kisi.ulke,
            message: satirlar.join('\n')
        };
        function olcum() {
            if (typeof window.trackEvent === 'function') window.trackEvent('generate_lead', { form_type: 'assistant_' + tur, product: v.urun || '' });
        }
        if (!GERCEK_GONDER) {
            if (window.console) console.info('[USTECH Asistan] yerel deneme, gonderilmedi:', govde);
            setTimeout(function () { olcum(); cb(true, true); }, 500);
            return;
        }
        // Once kendi servisimiz (otomatik yanit + kayit). Ulasilamazsa ya da talebi kabul etmezse Web3Forms yedegi: musteri mesaji kaybolmasin.
        // Yalniz siniri asan (429) ve hatali e-posta / adda baglanti (400) ziyaretciye doner. Her deneme en cok 12 sn surer.
        function yolla(adres, veri) {
            var iptal = (typeof AbortController === 'function') ? new AbortController() : null;
            var zaman, sure = new Promise(function (_, red) { zaman = setTimeout(function () { red(new Error('sure')); if (iptal) iptal.abort(); }, 12000); });
            var istek = fetch(adres, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(veri), signal: iptal ? iptal.signal : undefined })
                .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { d: r.status, j: j || {} }; }); });
            return Promise.race([istek, sure]).then(function (s) { clearTimeout(zaman); return s; }, function (h) { clearTimeout(zaman); throw h; });
        }
        function yedek() { return yolla('https://api.web3forms.com/submit', govde).then(function (s) { return s.d === 200 && s.j.success !== false; }); }
        var servis = window.USTECH_FORM_SERVISI;
        (servis ? yolla(servis, {
            id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : '', inquiry_type: 'assistant', assistant_type: tur, product_name: v.urun || '',
            name: kisi.ad, email: kisi.eposta, company: kisi.sirket, country: kisi.ulke, message: satirlar.join('\n').slice(0, 12000),
            consent_privacy: true, lang: LANG, page: location.origin + location.pathname
        }).then(function (s) {
            if (s.d === 200 && s.j.ok) return true;
            if (s.d === 429 || (s.d === 400 && (s.j.field === 'email' || s.j.error === 'link'))) return false;
            return yedek();
        }, yedek) : yedek()).then(function (ok) { if (ok) olcum(); cb(!!ok, false); }, function () { cb(false, false); });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur);
    else kur();
})();
