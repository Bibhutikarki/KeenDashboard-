var releaseDate = "?v=20250129A";
var blobUrl;
var environment;
var editorPageUrl;
var subEnv;
var IsLoginMSEnable = false;

var PasswordSignupAlertText = "Passwords must be at least 6 characters.";
var PasswordSignupAlertText_es = "Las contraseñas deben tener al menos 6 caracteres.";
var PasswordSignupAlertText_pt = "As senhas devem ter pelo menos 6 caracteres.";
var PasswordSignupAlertText_fr = "Les mots de passe doivent comporter au moins 6 caractères.";
var PasswordSignupAlertText_it = "Le password devono contenere almeno 6 caratteri.";

var PasswordAndRepeatedText = "Password does not match!!";
var PasswordAndRepeatedText_es = "¡La contraseña y la contraseña repetida no coinciden!";
var PasswordAndRepeatedText_pt = "Mot de passe et mot de passe répété ne correspond pas !!";
var PasswordAndRepeatedText_fr = "Password e password ripetute non corrispondono !!";
var PasswordAndRepeatedText_it = "Senha e senha repetida não combinam !!";

var wrongFormat1ErrorText = "Whoops! This file is the wrong format.Try choosing a valid PDF for merge.";
var wrongFormat1ErrorText_es = "Whoops! Este archivo es el formato incorrecto.Intente elegir un PDFs válido para la conversión";
var wrongFormat1ErrorText_fr = "Oups! Ce fichier est au mauvais format. Essayez de choisir un PDFs valide pour la conversion.";
var wrongFormat1ErrorText_pt = "Ops! Este arquivo está no formato errado. Tente escolher um PDFs válido para conversão.";
var wrongFormat1ErrorText_it = "Ops! Questo file ha il formato sbagliato. Prova a scegliere un PDFs valido per la conversione.";


var ChooseValidImageText = "*Choose valid Image format !!";
var ChooseValidImageText_es = "* ¡Elija un formato de imagen válido!";
var ChooseValidImageText_pt = "*Escolha um formato de imagem válido !!";
var ChooseValidImageText_fr = "* Choisissez un format d'image valide !!";
var ChooseValidImageText_it = "* Scegli un formato immagine valido !!";

var EditorImageDialogText4 = "The following image formats are supported : jpg, jpeg, png";
var EditorImageDialogText4_es = "Se admiten los siguientes formatos de imagen: bmp, gif, jpg, jpeg, png";
var EditorImageDialogText4_pt = "Os seguintes formatos de imagem são suportados: jpg, jpeg, png";
var EditorImageDialogText4_fr = "Les formats d'image suivants sont pris en charge : jpg, jpeg, png";
var EditorImageDialogText4_it = "Sono supportati i seguenti formati di immagine: jpg, jpeg, png";

var WatermarkMaximumSize = "Maximum size of Image Exceeded.Should be less than 1MB.";
var WatermarkMaximumSize_es = "Tamaño máximo de la imagen excedida. Debe ser inferior a 1 MB.";
var WatermarkMaximumSize_pt = "Tamanho máximo da imagem excedida. Deve ser inferior a 1 MB.";
var WatermarkMaximumSize_fr = "Taille maximale de l'image dépassée. Doit être inférieure à 1 Mo.";
var WatermarkMaximumSize_it = "Dimensione massima dell'immagine superata. Potrebbe essere inferiore a 1 MB.";

var SizeLessThanImageText = "*size should be less than 1 mb !!";
var SizeLessThanImageText_es = "*¡El tamaño debe ser inferior a 1 mb!";
var SizeLessThanImageText_pt = "*tamanho deve ser inferior a 1 mb !!";
var SizeLessThanImageText_fr = "*la taille doit être inférieure à 1 mb !!";
var SizeLessThanImageText_it = "*la dimensione dovrebbe essere inferiore a 1 mb !!";



var wrongformatErrorMessage = 'Whoops! This file is the wrong format. Try choosing a valid ### for conversion.';
var wrongformatErrorMessage_es = 'Whoops! Este archivo es el formato incorrecto. Intente elegir un ### válido para la conversión.';
var wrongformatErrorMessage_pt = 'Ops! Este arquivo está no formato errado. Tente escolher um ### válido para conversão.'
var wrongformatErrorMessage_fr = 'Oups! Ce fichier est au mauvais format. Essayez de choisir un ### valide pour la conversion.';
var wrongformatErrorMessage_it = 'Ops! Questo file ha il formato sbagliato. Prova a scegliere un ### valido per la conversione.'

var errorMaximumSize = 'Whoa Nelly! This file exceeded our limit of 20MB. Contact support@openpdf.com for help.';
var errorMaximumSize_es = 'Whoa Nelly! Este archivo superó nuestro límite de 20MB. Póngase en contacto con support@openpdf.com para obtener ayuda.'
var errorMaximumSize_pt = 'Whoa Nelly! Este arquivo excedeu o nosso limite de 20MB. Entre em contato com support@openpdf.com para obter ajuda.'
var errorMaximumSize_fr = 'Whoa Nelly! Ce fichier a dépassé notre limite de 20 Mo. Contactez support@openpdf.com pour obtenir de l aide.'
var errorMaximumSize_it = 'Whoa Nelly! Questo file ha superato il limite di 20 MB. Contattare support@openpdf.com per assistenza'


var errorMaximumSize_en = "This file exceeded our limit of 20MB. Contact support@openpdf.com for help.";
var errorMaximumSize_af = "Hierdie lêer het ons limiet van 20MB oorskry. Kontak support@openpdf.com vir hulp.";
var errorMaximumSize_ar = "هذا الملف تجاوز حدنا البالغ 20 ميغابايت. اتصل بـ support@openpdf.com للحصول على المساعدة.";
var errorMaximumSize_as = "এই ফাইলটো আমাৰ ২০MBৰ সীমা অতিক্ৰম কৰিছে। সহায়ৰ বাবে support@openpdf.comৰ সৈতে যোগাযোগ কৰক।";
var errorMaximumSize_awa = "इ फाइल हमार 20MB के सीमा पार करि चुका बा। सहायता खातिर support@openpdf.com से संपर्क करि।";
var errorMaximumSize_az_latn = "Bu fayl 20MB həddimizi keçib. Kömək üçün support@openpdf.com ilə əlaqə saxlayın.";
var errorMaximumSize_ba = "Был файл беҙҙең 20 МБ сикләүҙе уҙған. Ярҙам өсөн support@openpdf.com менән бәйләнешкә сығығыҙ.";
var errorMaximumSize_be = "Гэты файл перавышае наш ліміт у 20 МБ. Звярніцеся ў службу падтрымкі па адрасе support@openpdf.com для дапамогі.";
var errorMaximumSize_ben = "এই ফাইলটি আমাদের ২০MB সীমা অতিক্রম করেছে। সাহায্যের জন্য support@openpdf.com-এ যোগাযোগ করুন।";
var errorMaximumSize_bg = "Този файл надвишава нашия лимит от 20MB. Свържете се с support@openpdf.com за помощ.";
var errorMaximumSize_bgc = "इस फाइल ने 20MB की लिमिट पार कर दी स। मदद के लिए support@openpdf.com पे संपर्क करो।";
var errorMaximumSize_bho = "एह फाइल के हमार 20MB के सीमा पार हो गइल बा। सहायता खातिर support@openpdf.com से संपर्क करीं।";
var errorMaximumSize_bn = "এই ফাইলটি আমাদের ২০MB সীমা অতিক্রম করেছে। সাহায্যের জন্য support@openpdf.com-এ যোগাযোগ করুন।";
var errorMaximumSize_brx = "ह्या फाइलनयआ हमर 20MB सीमनि खारि बे। सहायतायाव support@openpdf.comनोसफ्रसफर बे।";
var errorMaximumSize_bs_latn = "Ova datoteka prelazi naš limit od 20 MB. Kontaktirajte support@openpdf.com za pomoć.";
var errorMaximumSize_bur = "ဒီဖိုင်သည် ကျွန်ုပ်တို့၏ 20MB အကန့်အသတ်ကို ကျော်လွန်သွားပါသည်။ အကူအညီအတွက် support@openpdf.com ကို ဆက်သွယ်ပါ။";
var errorMaximumSize_ca = "Aquest fitxer ha superat el nostre límit de 20 MB. Contacta amb support@openpdf.com per obtenir ajuda.";
var errorMaximumSize_cnr = "Ova datoteka prelazi naš limit od 20 MB. Kontaktirajte support@openpdf.com za pomoć.";
var errorMaximumSize_cs = "Tento soubor překročil náš limit 20 MB. Kontaktujte support@openpdf.com pro pomoc.";
var errorMaximumSize_cy = "Mae'r ffeil hon wedi rhagori ar ein terfyn o 20MB. Cysylltwch â support@openpdf.com am gymorth.";
var errorMaximumSize_da = "Denne fil overskrider vores grænse på 20 MB. Kontakt support@openpdf.com for hjælp.";
var errorMaximumSize_de = "Diese Datei überschreitet unser Limit von 20 MB. Kontaktieren Sie support@openpdf.com für Hilfe.";
var errorMaximumSize_doi = "इस फाइल ने 20MB दी हमारी सीमा पार कर ली ए। मदद खातिर support@openpdf.com नाल संपर्क करो।";
var errorMaximumSize_dsb = "Ova datoteka premašuje naš limit od 20 MB. Kontaktirajte support@openpdf.com za pomoć.";
var errorMaximumSize_el = "Αυτό το αρχείο υπερβαίνει το όριό μας των 20 MB. Επικοινωνήστε με το support@openpdf.com για βοήθεια.";
var errorMaximumSize_es = "Este archivo excede nuestro límite de 20 MB. Contacta a support@openpdf.com para obtener ayuda.";
var errorMaximumSize_et = "See fail ületab meie limiidi, mis on 20 MB. Abi saamiseks võtke ühendust aadressil support@openpdf.com.";
var errorMaximumSize_eu = "Fitxategi honek gure 20 MB-ko muga gainditzen du. Laguntza behar baduzu, jarri harremanetan support@openpdf.com helbidearekin.";
var errorMaximumSize_fa = "این فایل از محدودیت ۲۰ مگابایت ما فراتر رفته است. برای کمک با support@openpdf.com تماس بگیرید.";
var errorMaximumSize_fi = "Tämä tiedosto ylittää 20 MB:n rajamme. Ota yhteyttä support@openpdf.com saadaksesi apua.";
var errorMaximumSize_fil = "Ang file na ito ay lumampas sa aming limitasyon na 20MB. Makipag-ugnayan sa support@openpdf.com para sa tulong.";
var errorMaximumSize_fj = "Na faila oqo e sivia na iyalayala ni 20MB. Veitaratara ena support@openpdf.com me kunei na veivuke.";
var errorMaximumSize_fo = "Henda fílan hevur yvirskotið markið hjá okkum á 20 MB. Set teg í samband við support@openpdf.com fyri at fáa hjálp.";
var errorMaximumSize_fr = "Ce fichier dépasse notre limite de 20 Mo. Contactez support@openpdf.com pour obtenir de l'aide.";
var errorMaximumSize_fr_ca = "Ce fichier dépasse notre limite de 20 Mo. Contactez support@openpdf.com pour obtenir de l'aide.";
var errorMaximumSize_ga = "Tá an comhad seo thar ár teorainn de 20MB. Déan teagmháil le support@openpdf.com chun cabhair a fháil.";
var errorMaximumSize_gl = "Este ficheiro supera o noso límite de 20 MB. Contacta con support@openpdf.com para obter axuda.";
var errorMaximumSize_gu = "આ ફાઇલ અમારી 20MBની મર્યાદા વટાવી છે. મદદ માટે support@openpdf.com પર સંપર્ક કરો.";
var errorMaximumSize_ha = "Wannan fayil ɗin ya wuce iyaka mu na 20MB. Tuntuɓi support@openpdf.com don taimako.";
var errorMaximumSize_he = "קובץ זה חורג מהמגבלה שלנו של 20MB. צור קשר עם support@openpdf.com לקבלת עזרה.";
var errorMaximumSize_hi = "यह फ़ाइल हमारे 20MB की सीमा से अधिक है। सहायता के लिए support@openpdf.com से संपर्क करें।";
var errorMaximumSize_hmn_latn = "Daim ntawv no tshaj peb qhov txwv ntawm 20MB. Hu rau support@openpdf.com kom tau kev pab.";
var errorMaximumSize_hne = "ए फाइल हमर 20MB के सीमा ले ज्यादा हो गे हे। मदद बर support@openpdf.com म संपर्क करो।";
var errorMaximumSize_hr = "Ova datoteka premašuje naš limit od 20 MB. Kontaktirajte support@openpdf.com za pomoć.";
var errorMaximumSize_hsb = "Tutón dataj překroči nasze wobmjezowanje 20 MB. Prošu skontaktujće support@openpdf.com za pomoc.";
var errorMaximumSize_ht = "Fichye sa a depase limit 20MB nou an. Kontakte support@openpdf.com pou jwenn èd.";
var errorMaximumSize_hu = "Ez a fájl meghaladja a 20 MB-os korlátunkat. Forduljon a support@openpdf.com címhez segítségért.";
var errorMaximumSize_hy = "Այս ֆայլը գերազանցում է մեր 20 ՄԲ սահմանաչափը: Օգնության համար դիմեք support@openpdf.com հասցեին:";
var errorMaximumSize_id = "File ini melebihi batas 20MB kami. Hubungi support@openpdf.com untuk mendapatkan bantuan.";
var errorMaximumSize_ig = "Faịlụ a karịrị oke nha anyị nke 20MB. Kpọtụrụ support@openpdf.com maka enyemaka.";
var errorMaximumSize_is = "Þessi skrá fer yfir okkar mörk, sem eru 20MB. Hafðu samband við support@openpdf.com til að fá aðstoð.";
var errorMaximumSize_it = "Questo file supera il nostro limite di 20 MB. Contatta support@openpdf.com per assistenza.";
var errorMaximumSize_ja = "このファイルは20MBの制限を超えています。サポートが必要な場合は、support@openpdf.com にお問い合わせください。";
var errorMaximumSize_jv = "File iki ngluwihi watesan 20MB kita. Hubungi support@openpdf.com kanggo bantuan.";
var errorMaximumSize_ka = "ეს ფაილი აღემატება ჩვენს 20MB-ის ლიმიტს. დახმარებისთვის დაუკავშირდით support@openpdf.com.";
var errorMaximumSize_kk = "Бұл файл біздің 20 МБ шектеуімізден асып кетті. Көмек алу үшін support@openpdf.com мекенжайына хабарласыңыз.";
var errorMaximumSize_km = "ឯកសារនេះលើសពីកំណត់ 20MB របស់យើង។ សូមទាក់ទង support@openpdf.com ដើម្បីទទួលបានជំនួយ។";
var errorMaximumSize_kn = "ಈ ಫೈಲ್ ನಮ್ಮ 20MB ಮಿತಿ ಮೀರಿದೆ. ಸಹಾಯಕ್ಕಾಗಿ support@openpdf.com ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.";
var errorMaximumSize_ko = "이 파일은 20MB 제한을 초과했습니다. 도움을 받으려면 support@openpdf.com으로 문의하세요.";
var errorMaximumSize_kok = "हा फायल आमच्या 20MB च्या मर्यादेपेक्षा मोठा आसा. मदतीखातीर support@openpdf.com वर संपर्क करा.";
var errorMaximumSize_ks = "यह फ़ाइल हमारी 20MB की सीमा से अधिक है। सहायता के लिए support@openpdf.com से संपर्क करें।";
var errorMaximumSize_ky = "Бул файл биздин 20MB чегибизден ашып кетти. Жардам алуу үчүн support@openpdf.com дарегине кайрылыңыз.";
var errorMaximumSize_ln = "Fichye oyo eleki ndelo ya 20MB na biso. Senga lisalisi na support@openpdf.com.";
var errorMaximumSize_lt = "Šis failas viršija mūsų 20 MB limitą. Kreipkitės į support@openpdf.com pagalbos.";
var errorMaximumSize_lv = "Šis fails pārsniedz mūsu 20 MB ierobežojumu. Sazinieties ar support@openpdf.com, lai saņemtu palīdzību.";
var errorMaximumSize_mai = "ए फाइल हमरा 20MB के सीमा स बेसी अछि। सहायता लेल support@openpdf.com पर संपर्क करू।";
var errorMaximumSize_mg = "Ity rakitra ity dia mihoatra ny fetranay izay 20MB. Mifandraisa amin'ny support@openpdf.com raha mila fanampiana.";
var errorMaximumSize_mi = "Kua nui ake tēnei kōnae i tō mātou rohe 20MB. Whakapā atu ki support@openpdf.com mō te āwhina.";
var errorMaximumSize_mk = "Овој фајл ја надминува нашата граница од 20 MB. Контактирајте support@openpdf.com за помош.";
var errorMaximumSize_ml = "ഈ ഫയൽ ഞങ്ങളുടെ 20MB പരിധി കടന്നിരിക്കുന്നു. സഹായത്തിന് support@openpdf.com ബന്ധപ്പെടുക.";
var errorMaximumSize_mn_cyrl = "Энэ файл манай 20MB-ийн хязгаараас хэтэрсэн байна. Тусламж авахыг хүсвэл support@openpdf.com хаягаар холбогдоно уу.";
var errorMaximumSize_mo = "Acest fișier depășește limita noastră de 20 MB. Contactați support@openpdf.com pentru asistență.";
var errorMaximumSize_mr = "ही फाईल आमच्या 20MB च्या मर्यादेपेक्षा मोठी आहे. मदतीसाठी support@openpdf.com शी संपर्क करा.";
var errorMaximumSize_ms = "Fail ini melebihi had 20MB kami. Hubungi support@openpdf.com untuk mendapatkan bantuan.";
var errorMaximumSize_mt = "Dan il-fajl jaqbeż il-limitu tagħna ta’ 20MB. Ikkuntattja support@openpdf.com għal għajnuna.";
var errorMaximumSize_mwr = "ई फाइल 20MB री हमारी सीमा स ज्यादा हो गई। मदद खातर support@openpdf.com स संपर्क करो।";
var errorMaximumSize_my = "ဒီဖိုင်သည် ကျွန်ုပ်တို့၏ 20MB အကန့်အသတ်ကို ကျော်လွန်သွားပါသည်။ အကူအညီအတွက် support@openpdf.com ကို ဆက်သွယ်ပါ။";
var errorMaximumSize_nb = "Denne filen overskrider grensen vår på 20 MB. Kontakt support@openpdf.com for hjelp.";
var errorMaximumSize_ne = "यो फाइलले हाम्रो 20MB को सीमा नाघेको छ। सहायता को लागि support@openpdf.com मा सम्पर्क गर्नुहोस्।";
var errorMaximumSize_nl = "Dit bestand overschrijdt onze limiet van 20 MB. Neem contact op met support@openpdf.com voor hulp.";
var errorMaximumSize_nso = "Faele ye e fetile mollwane wa rena wa 20MB. Ikopanye le support@openpdf.com bakeng sa thušo.";
var errorMaximumSize_ny = "Fayilo iyi yapitilira malire athu a 20MB. Lumikizanani ndi support@openpdf.com kuti mupeze thandizo.";
var errorMaximumSize_odi = "ଏହି ଫାଇଲଟି ଆମର 20MB ସୀମାକୁ ଅତିକ୍ରମ କରିଛି। ସହଯୋଗ ପାଇଁ support@openpdf.com ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।";
var errorMaximumSize_or = "ଏହି ଫାଇଲଟି ଆମର 20MB ସୀମାକୁ ଅତିକ୍ରମ କରିଛି। ସହଯୋଗ ପାଇଁ support@openpdf.com ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।";
var errorMaximumSize_pa = "ਇਹ ਫਾਇਲ ਸਾਡੀ 20MB ਦੀ ਸੀਮਾ ਤੋਂ ਵੱਧ ਗਈ ਹੈ। ਮਦਦ ਲਈ support@openpdf.com ਨਾਲ ਸੰਪਰਕ ਕਰੋ।";
var errorMaximumSize_pl = "Ten plik przekracza nasz limit 20 MB. Skontaktuj się z support@openpdf.com, aby uzyskać pomoc.";
var errorMaximumSize_prs = "این فایل از محدودیت ۲۰ مگابایت ما فراتر رفته است. برای کمک با support@openpdf.com تماس بگیرید.";
var errorMaximumSize_ps = "دا فایل زموږ د ۲۰MB حد څخه زیات دی. د مرستې لپاره support@openpdf.com سره اړیکه ونیسئ.";
var errorMaximumSize_pt = "Este arquivo excede o nosso limite de 20 MB. Entre em contato com support@openpdf.com para obter ajuda.";
var errorMaximumSize_pt_pt = "Este ficheiro excede o nosso limite de 20 MB. Contacte support@openpdf.com para obter ajuda.";
var errorMaximumSize_raj = "यो फाइल 20MB री हमारी सीमा स ज्यादा हो गई। मदद खातर support@openpdf.com स संपर्क करो।";
var errorMaximumSize_rn = "Iyi fayilo irarenganye urugero rwacu rwa 20MB. Hamagara support@openpdf.com kugira ubone ubufasha.";
var errorMaximumSize_ro = "Acest fișier depășește limita noastră de 20 MB. Contactați support@openpdf.com pentru asistență.";
var errorMaximumSize_ru = "Этот файл превышает наш лимит в 20 МБ. Обратитесь по адресу support@openpdf.com за помощью.";
var errorMaximumSize_rw = "Iyi fayi irenze urugero rwacu rwa 20MB. Hamagara support@openpdf.com kugira ubone ubufasha.";
var errorMaximumSize_sa = "अयं सञ्चिका अस्माकं 20MB सीमां अतिक्रान्ता अस्ति। साहाय्याय कृपया support@openpdf.com इत्यस्मै सम्पर्कं कुरुत।";
var errorMaximumSize_sat = "ᱥᱟᱱᱛᱤᱠᱟ ᱞᱮᱠᱷᱮ 20MB ᱛᱮᱲᱮ ᱜᱟᱛᱮᱫ ᱞᱟᱭᱢᱮ। ᱥᱚᱱᱚᱜ ᱛᱤᱛᱟᱜᱮ support@openpdf.com ᱞᱟᱭ ᱯᱟᱸᱡᱟᱣ ᱟᱠᱷᱟᱜ ᱞᱟᱭᱟᱹ।";
var errorMaximumSize_sd = "ھي فائل اسان جي 20MB جي حد کان وڌي وئي آهي. مدد لاءِ مهرباني ڪري support@openpdf.com سان رابطو ڪريو.";
var errorMaximumSize_si = "මෙම ගොනුව අපගේ 20MB සීමාව ඉක්මවා ගොස් ඇත. සහාය සඳහා support@openpdf.com අමතන්න.";
var errorMaximumSize_sk = "Tento súbor prekračuje náš limit 20 MB. Kontaktujte support@openpdf.com pre pomoc.";
var errorMaximumSize_sl = "Ta datoteka presega našo omejitev 20 MB. Za pomoč se obrnite na support@openpdf.com.";
var errorMaximumSize_sn = "Faira iri rakapfuura muganhu wedu we 20MB. Bata support@openpdf.com kuti ubatsirwe.";
var errorMaximumSize_so_arab = "هَذَا المِلَفّ يَتَجَاوَزُ الحَدَّ الأَقْصَى لَنَا وَهُوَ 20MB. لِلحُصُولِ عَلَى المُسَاعَدَةِ، اتَّصِلْ بـ support@openpdf.com.";
var errorMaximumSize_sq = "Ky skedar tejkalon kufirin tonë prej 20 MB. Kontaktoni support@openpdf.com për ndihmë.";
var errorMaximumSize_sr_cyrl = "Овај фајл премашује наш лимит од 20 МБ. Контактирајте support@openpdf.com за помоћ.";
var errorMaximumSize_sr_latn = "Ovaj fajl premašuje naš limit od 20 MB. Kontaktirajte support@openpdf.com za pomoć.";
var errorMaximumSize_st = "Faele ena e feta moeli oa rona oa 20MB. Ikopanye le support@openpdf.com bakeng sa thuso.";
var errorMaximumSize_sv = "Den här filen överskrider vår gräns på 20 MB. Kontakta support@openpdf.com för hjälp.";
var errorMaximumSize_sw_latn = "Faili hili limezidi kikomo chetu cha 20MB. Wasiliana na support@openpdf.com kwa msaada.";
var errorMaximumSize_ta = "இந்தக் கோப்பு எங்களின் 20MB வரம்பை மீறியுள்ளது. உதவிக்கு support@openpdf.com ஐ தொடர்பு கொள்ளுங்கள்.";
var errorMaximumSize_te = "ఈ ఫైల్ మా 20MB పరిమితిని మించి ఉంది. సహాయం కోసం support@openpdf.com ను సంప్రదించండి.";
var errorMaximumSize_tg = "Ин файл аз лимити 20MB-и мо зиёд аст. Барои кӯмак ба support@openpdf.com муроҷиат кунед.";
var errorMaximumSize_th = "ไฟล์นี้เกินขีดจำกัด 20MB ของเรา โปรดติดต่อ support@openpdf.com เพื่อขอความช่วยเหลือ";
var errorMaximumSize_tk = "Bu faýl 20MB çägiňizden geçýär. Kömek almak üçin support@openpdf.com bilen habarlaşyň.";
var errorMaximumSize_tl = "Ang file na ito ay lumampas sa aming limitasyon na 20MB. Makipag-ugnayan sa support@openpdf.com para sa tulong.";
var errorMaximumSize_tn = "Faele e e feta selekanyo sa rona sa 20MB. Ikgolaganye le support@openpdf.com go kopa thuso.";
var errorMaximumSize_to = "Ko e faile ko ʻeni ʻoku laka hake ʻi he tapulaʻanga ʻo e 20MB. Fetuʻutaki ki support@openpdf.com ke maʻu ha tokoni.";
var errorMaximumSize_tr = "Bu dosya 20 MB sınırımızı aşıyor. Yardım için support@openpdf.com adresine ulaşın.";
var errorMaximumSize_tt_latn = "Bu fayl bezneñ 20 MB çikläwne uzdı. Yardäm öçen support@openpdf.com belän bäyläneşegez.";
var errorMaximumSize_ug = "بۇ ھۆججەت بىزنىڭ 20MB چەكلىمىسىدىن ئاشتى. ياردەم ئۈچۈن support@openpdf.com غا ئالاقىلىشىڭ.";
var errorMaximumSize_uk = "Цей файл перевищує наш ліміт у 20 МБ. Зверніться до support@openpdf.com за допомогою.";
var errorMaximumSize_ur = "یہ فائل ہماری 20MB کی حد سے تجاوز کر گئی ہے۔ مدد کے لیے support@openpdf.com سے رابطہ کریں۔";
var errorMaximumSize_uz = "Bu fayl bizning 20MB chegaramizdan oshib ketdi. Yordam uchun support@openpdf.com bilan bog‘laning.";
var errorMaximumSize_vi = "Tệp này vượt quá giới hạn 20MB của chúng tôi. Vui lòng liên hệ support@openpdf.com để được trợ giúp.";
var errorMaximumSize_wuu = "这个文件超过了我们的20MB限制。请联系 support@openpdf.com 寻求帮助。";
var errorMaximumSize_xh = "Le fayile igqithile kumda wethu we-20MB. Nxibelelana ne support@openpdf.com ukuze ufumane uncedo.";
var errorMaximumSize_yo = "Faili yii ti koja opin iwọn wa ti 20MB. Kan si support@openpdf.com fun iranlọwọ.";
var errorMaximumSize_yue = "此文件超出了我們的 20MB 限制。請聯絡 support@openpdf.com 獲取幫助。";
var errorMaximumSize_zh = "这个文件超过了我们的20MB限制。请联系 support@openpdf.com 寻求帮助。";
var errorMaximumSize_zh_hans = "这个文件超过了我们的20MB限制。请联系 support@openpdf.com 寻求帮助。";
var errorMaximumSize_zh_hant = "這個文件超過了我們的20MB限制。請聯繫 support@openpdf.com 尋求幫助。";
var errorMaximumSize_zu = "Le fayili idlula umkhawulo wethu ka-20MB. Xhumana no-support@openpdf.com ukuze uthole usizo.";


var wrongformatErrorMessage_en = "Whoops! This file is the wrong format. Try choosing a valid pdf/doc/html/xlsx/pptx/txt for conversion.";
var wrongformatErrorMessage_af = "Oeps! Hierdie lêer is die verkeerde formaat. Probeer 'n geldige pdf/doc/html/xlsx/pptx/txt kies vir omskakeling.";
var wrongformatErrorMessage_ar = "عفوًا! هذا الملف بصيغة خاطئة. حاول اختيار ملف pdf/doc/html/xlsx/pptx/txt صالح للتحويل.";
var wrongformatErrorMessage_as = "অ’পচ! এই ফাইলটো ভুল ফৰমেটৰ। পৰিবৰ্তনৰ বাবে এটা বৈধ pdf/doc/html/xlsx/pptx/txt বাছনি কৰক।";
var wrongformatErrorMessage_awa = "अरे! इ फाइल गलत फॉर्मेट मा बा। कृपया कन्वर्जन खातिर सही pdf/doc/html/xlsx/pptx/txt चुनें।";
var wrongformatErrorMessage_az_latn = "Tüh! Bu fayl səhv formatdadır. Zəhmət olmasa, çevirmək üçün düzgün pdf/doc/html/xlsx/pptx/txt seçin.";
var wrongformatErrorMessage_ba = "Ой! Был файл дөрөҫ форматта түгел. Зинһар, үҙгәртеү өсөн яраҡлы pdf/doc/html/xlsx/pptx/txt һайлағыҙ.";
var wrongformatErrorMessage_be = "Ой! Гэты файл мае няправільны фармат. Калі ласка, выберыце правільны pdf/doc/html/xlsx/pptx/txt для канвертавання.";
var wrongformatErrorMessage_ben = "ওহ! এই ফাইলটি ভুল ফরম্যাটে রয়েছে। অনুগ্রহ করে রূপান্তরের জন্য একটি বৈধ pdf/doc/html/xlsx/pptx/txt নির্বাচন করুন।";
var wrongformatErrorMessage_bg = "Опа! Този файл е в грешен формат. Опитайте да изберете валиден pdf/doc/html/xlsx/pptx/txt за конвертиране.";
var wrongformatErrorMessage_bgc = "ओहो! ये फाइल गलत फॉर्मेट की स। कन्वर्जन के लिए कोई सही pdf/doc/html/xlsx/pptx/txt फाइल चुनो।";
var wrongformatErrorMessage_bho = "अरे! ई फाइल गलत फॉर्मेट में बा। कृपया कन्वर्जन खातिर सही pdf/doc/html/xlsx/pptx/txt चुनीं।";
var wrongformatErrorMessage_bn = "ওহ! এই ফাইলটি ভুল ফরম্যাটে রয়েছে। অনুগ্রহ করে রূপান্তরের জন্য একটি বৈধ pdf/doc/html/xlsx/pptx/txt নির্বাচন করুন।";
var wrongformatErrorMessage_brx = "ओओ! ह्या फाइलनयआ गलत फॉर्मेटननि बा। कन्वर्जननि बैलागोथांनायाय वैध pdf/doc/html/xlsx/pptx/txt बैनाय बे।";
var wrongformatErrorMessage_bs_latn = "Ups! Ova datoteka je u pogrešnom formatu. Pokušajte odabrati važeći pdf/doc/html/xlsx/pptx/txt za konverziju.";
var wrongformatErrorMessage_bur = "အို! ဒီဖိုင်မှာ မမှန်ကန်တဲ့ ဖော်မတ်ဖြစ်နေပါတယ်။ ပြောင်းလဲရန် သင့်တော်သော pdf/doc/html/xlsx/pptx/txt ကို ရွေးချယ်ပါ။";
var wrongformatErrorMessage_ca = "Ups! Aquest fitxer té un format incorrecte. Intenta seleccionar un pdf/doc/html/xlsx/pptx/txt vàlid per a la conversió.";
var wrongformatErrorMessage_cnr = "Ups! Ova datoteka je u pogrešnom formatu. Pokušajte odabrati važeći pdf/doc/html/xlsx/pptx/txt za konverziju.";
var wrongformatErrorMessage_cs = "Jejda! Tento soubor má nesprávný formát. Zkuste vybrat platný pdf/doc/html/xlsx/pptx/txt k převodu.";
var wrongformatErrorMessage_cy = "O diar! Mae'r ffeil hon yn y fformat anghywir. Ceisiwch ddewis pdf/doc/html/xlsx/pptx/txt dilys ar gyfer trosi.";
var wrongformatErrorMessage_da = "Ups! Denne fil er i et forkert format. Prøv at vælge en gyldig pdf/doc/html/xlsx/pptx/txt til konvertering.";
var wrongformatErrorMessage_de = "Ups! Diese Datei hat das falsche Format. Versuchen Sie, eine gültige pdf/doc/html/xlsx/pptx/txt für die Konvertierung auszuwählen.";
var wrongformatErrorMessage_doi = "अरे! इस फाइल दा फॉर्मेट गलत ए। कन्वर्ज़न खातिर एक सही pdf/doc/html/xlsx/pptx/txt फाइल चुनो।";
var wrongformatErrorMessage_dsb = "Ups! Ova datoteka je u pogrešnom formatu. Pokušajte izabrati važeći pdf/doc/html/xlsx/pptx/txt za konverziju.";
var wrongformatErrorMessage_el = "Ουπς! Αυτό το αρχείο έχει λάθος μορφή. Δοκιμάστε να επιλέξετε ένα έγκυρο pdf/doc/html/xlsx/pptx/txt για μετατροπή.";
var wrongformatErrorMessage_es = "¡Ups! Este archivo tiene un formato incorrecto. Intenta seleccionar un pdf/doc/html/xlsx/pptx/txt válido para la conversión.";
var wrongformatErrorMessage_et = "Ups! See fail on vales vormingus. Proovige valida sobiv pdf/doc/html/xlsx/pptx/txt fail teisendamiseks.";
var wrongformatErrorMessage_eu = "Aupa! Fitxategi hau formatu okerrean dago. Saiatu pdf/doc/html/xlsx/pptx/txt baliozko bat aukeratzen bihurtzeko.";
var wrongformatErrorMessage_fa = "اوه! این فایل فرمت نادرستی دارد. لطفاً یک pdf/doc/html/xlsx/pptx/txt معتبر برای تبدیل انتخاب کنید.";
var wrongformatErrorMessage_fi = "Hups! Tämä tiedosto on väärässä muodossa. Yritä valita kelvollinen pdf/doc/html/xlsx/pptx/txt muuntamista varten.";
var wrongformatErrorMessage_fil = "Naku! Ang file na ito ay nasa maling format. Subukang pumili ng wastong pdf/doc/html/xlsx/pptx/txt para sa conversion.";
var wrongformatErrorMessage_fj = "Oi lei! Na faila oqo e cala na kena format. Tovolea mo digitaka e dua na pdf/doc/html/xlsx/pptx/txt donu me caka kina na veisau.";
var wrongformatErrorMessage_fo = "Opsi! Henda fílan hevur skeivt format. Royn at velja eitt galdandi pdf/doc/html/xlsx/pptx/txt til konvertering.";
var wrongformatErrorMessage_fr = "Oups ! Ce fichier est au mauvais format. Essayez de choisir un pdf/doc/html/xlsx/pptx/txt valide pour la conversion.";
var wrongformatErrorMessage_fr_ca = "Oups ! Ce fichier est au mauvais format. Essayez de choisir un pdf/doc/html/xlsx/pptx/txt valide pour la conversion.";
var wrongformatErrorMessage_ga = "Ó a thiarcais! Tá an comhad seo sa bhformáid mícheart. Déan iarracht pdf/doc/html/xlsx/pptx/txt bailí a roghnú le haghaidh tiontaithe.";
var wrongformatErrorMessage_gl = "Oops! Este ficheiro ten un formato incorrecto. Tenta seleccionar un pdf/doc/html/xlsx/pptx/txt válido para a conversión.";
var wrongformatErrorMessage_gu = "અરે! આ ફાઇલ ખોટા ફોર્મેટમાં છે. પરિવર્તન માટે માન્ય pdf/doc/html/xlsx/pptx/txt પસંદ કરવાનો પ્રયાસ કરો.";
var wrongformatErrorMessage_ha = "Yi hakuri! Wannan fayil ɗin yana da tsarin da ba daidai ba. Gwada zaɓar ingantaccen pdf/doc/html/xlsx/pptx/txt don juyawa.";
var wrongformatErrorMessage_he = "אופס! הקובץ הזה בפורמט שגוי. נסה לבחור קובץ pdf/doc/html/xlsx/pptx/txt חוקי להמרה.";
var wrongformatErrorMessage_hi = "अरे! यह फ़ाइल गलत फ़ॉर्मेट में है। कृपया कन्वर्ज़न के लिए एक वैध pdf/doc/html/xlsx/pptx/txt चुनें।";
var wrongformatErrorMessage_hmn_latn = "Oib! Daim ntawv no yog hom ntawv tsis raug. Sim xaiv ib daim ntawv pdf/doc/html/xlsx/pptx/txt uas muaj ntawv pov thawj los hloov.";
var wrongformatErrorMessage_hne = "ओहो! ए फाइल गलत फॉर्मेट म हे। कृपा करके कन्वर्जन बर सही pdf/doc/html/xlsx/pptx/txt चुनव।";
var wrongformatErrorMessage_hr = "Ups! Ova datoteka ima pogrešan format. Pokušajte odabrati valjani pdf/doc/html/xlsx/pptx/txt za konverziju.";
var wrongformatErrorMessage_hsb = "Hopla! Tutón dataj ma woprawny format. Spytajće wobstajny pdf/doc/html/xlsx/pptx/txt za konwertowanje wubrać.";
var wrongformatErrorMessage_ht = "Oups! Fichye sa a gen move fòma. Eseye chwazi yon pdf/doc/html/xlsx/pptx/txt ki valab pou konvèsyon.";
var wrongformatErrorMessage_hu = "Hoppá! Ez a fájl rossz formátumú. Próbáljon meg egy érvényes pdf/doc/html/xlsx/pptx/txt fájlt kiválasztani átalakításhoz.";
var wrongformatErrorMessage_hy = "Օօ՜ֆ! Այս ֆայլը սխալ ձևաչափով է: Փորձեք ընտրել վավեր pdf/doc/html/xlsx/pptx/txt ձևաչափ՝ փոխարկման համար:";
var wrongformatErrorMessage_id = "Ups! File ini memiliki format yang salah. Coba pilih file pdf/doc/html/xlsx/pptx/txt yang valid untuk konversi.";
var wrongformatErrorMessage_ig = "Ndị e! Faịlụ a nọ n'ụdị ezighi ezi. Gbalịa họrọ faịlụ pdf/doc/html/xlsx/pptx/txt dị irè maka ntughari.";
var wrongformatErrorMessage_is = "Úps! Þessi skrá er á röngu formi. Reyndu að velja gilt pdf/doc/html/xlsx/pptx/txt til umbreytingar.";
var wrongformatErrorMessage_it = "Ops! Questo file è nel formato sbagliato. Prova a selezionare un pdf/doc/html/xlsx/pptx/txt valido per la conversione.";
var wrongformatErrorMessage_ja = "おっと！このファイルは形式が間違っています。変換用に有効な pdf/doc/html/xlsx/pptx/txt を選択してください。";
var wrongformatErrorMessage_jv = "Ups! File iki ana ing format sing salah. Coba pilih pdf/doc/html/xlsx/pptx/txt sing sah kanggo konversi.";
var wrongformatErrorMessage_ka = "უი! ეს ფაილი არასწორ ფორმატშია. სცადეთ შეარჩიოთ სწორი pdf/doc/html/xlsx/pptx/txt ფაილი კონვერტაციისთვის.";
var wrongformatErrorMessage_kk = "Ой! Бұл файлдың форматы дұрыс емес. Өңдеу үшін жарамды pdf/doc/html/xlsx/pptx/txt файлды таңдауға тырысыңыз.";
var wrongformatErrorMessage_km = "អូអុ! ឯកសារនេះមានទ្រង់ទ្រាយខុស។ សូមព្យាយាមជ្រើសរើស pdf/doc/html/xlsx/pptx/txt ត្រឹមត្រូវសម្រាប់បំលែង។";
var wrongformatErrorMessage_kn = "ಅಯ್ಯೋ! ಈ ಫೈಲ್ ತಪ್ಪು ಫಾರ್ಮಾಟ್‌ನಲ್ಲಿ ಇದೆ. ಪರಿವರ್ತನೆಗಾಗಿ ಮಾನ್ಯವಾದ pdf/doc/html/xlsx/pptx/txt ಅನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.";
var wrongformatErrorMessage_ko = "이런! 이 파일은 잘못된 형식입니다. 변환하려면 유효한 pdf/doc/html/xlsx/pptx/txt를 선택하세요.";
var wrongformatErrorMessage_kok = "अरे! हा फायल चुकीच्या स्वरूपात आसा. रूपांतरणासाठी वैध pdf/doc/html/xlsx/pptx/txt निवडून पहा.";
var wrongformatErrorMessage_ks = "अरे! यह फ़ाइल गलत फ़ॉर्मेट में है। कृपया कन्वर्ज़न के लिए एक वैध pdf/doc/html/xlsx/pptx/txt चुनें।";
var wrongformatErrorMessage_ky = "Ой! Бул файл туура эмес форматта. Конвертациялоо үчүн жарактуу pdf/doc/html/xlsx/pptx/txt тандап көрүңүз.";
var wrongformatErrorMessage_ln = "Ooh! Fichye oyo ezali na format ya mabe. Sala eloko moko: zwa pdf/doc/html/xlsx/pptx/txt oyo ezali sembo mpo na kokómisa yango.";
var wrongformatErrorMessage_lt = "Oi! Šis failas yra netinkamo formato. Pabandykite pasirinkti tinkamą pdf/doc/html/xlsx/pptx/txt failą konvertavimui.";
var wrongformatErrorMessage_lv = "Ups! Šis fails ir nepareizā formātā. Mēģiniet izvēlēties derīgu pdf/doc/html/xlsx/pptx/txt failu konvertēšanai.";
var wrongformatErrorMessage_mai = "अरे! ई फाइल गलत फॉर्मेट में अछि। कृपया रूपांतरण लेल सही pdf/doc/html/xlsx/pptx/txt चुनू।";
var wrongformatErrorMessage_mg = "Oups! Ity rakitra ity dia tsy amin'ny endrika mety. Andramo misafidy rakitra pdf/doc/html/xlsx/pptx/txt manankery ho an'ny fanovana.";
var wrongformatErrorMessage_mi = "Aue! Kei te hē te hōputu o tēnei kōnae. Ngana ki te tīpako i tētahi pdf/doc/html/xlsx/pptx/txt tika mō te faafarihanga.";
var wrongformatErrorMessage_mk = "Упс! Овој фајл е во погрешен формат. Обидете се да изберете валиден pdf/doc/html/xlsx/pptx/txt за конвертирање.";
var wrongformatErrorMessage_ml = "അയ്യോ! ഈ ഫയൽ തെറ്റായ ഫോർമാറ്റിലാണ്. മാറ്റത്തിനായി സാധുവായ pdf/doc/html/xlsx/pptx/txt തിരഞ്ഞെടുക്കാൻ ശ്രമിക്കുക.";
var wrongformatErrorMessage_mn_cyrl = "Өө! Энэ файл буруу форматтай байна. Хөрвүүлэхийн тулд хүчинтэй pdf/doc/html/xlsx/pptx/txt файлыг сонгоно уу.";
var wrongformatErrorMessage_mo = "Ups! Acest fișier este în format greșit. Încercați să selectați un pdf/doc/html/xlsx/pptx/txt valid pentru conversie.";
var wrongformatErrorMessage_mr = "अरे! ही फाईल चुकीच्या स्वरूपात आहे. कृपया रूपांतरणासाठी वैध pdf/doc/html/xlsx/pptx/txt निवडा.";
var wrongformatErrorMessage_ms = "Oops! Fail ini dalam format yang salah. Cuba pilih pdf/doc/html/xlsx/pptx/txt yang sah untuk penukaran.";
var wrongformatErrorMessage_mt = "Oww! Dan il-fajl huwa f’format ħażin. Ipprova agħżel fajl pdf/doc/html/xlsx/pptx/txt validu għall-konverżjoni.";
var wrongformatErrorMessage_mwr = "अरे! ई फाइल गलत फॉर्मेट मा है। कृपा करके कन्वर्ज़न खातर एक सही pdf/doc/html/xlsx/pptx/txt चुनो।";
var wrongformatErrorMessage_my = "အိုး! ဒီဖိုင်မှာ မမှန်ကန်တဲ့ ဖော်မတ်ဖြစ်နေပါတယ်။ ပြောင်းလဲရန် သင့်တော်သော pdf/doc/html/xlsx/pptx/txt ကို ရွေးချယ်ပါ။";
var wrongformatErrorMessage_nb = "Oops! Denne filen er i feil format. Prøv å velge en gyldig pdf/doc/html/xlsx/pptx/txt for konvertering.";
var wrongformatErrorMessage_ne = "ओहो! यो फाइल गलत ढाँचामा छ। कृपया रूपान्तरणका लागि मान्य pdf/doc/html/xlsx/pptx/txt चयन गर्नुहोस्।";
var wrongformatErrorMessage_nl = "Oeps! Dit bestand heeft een onjuist formaat. Probeer een geldig pdf/doc/html/xlsx/pptx/txt-bestand te kiezen voor conversie.";
var wrongformatErrorMessage_nso = "Hle! Faele ye e lego ka sebopego se fošagetšego. Leka go kgetha pdf/doc/html/xlsx/pptx/txt ye e nepagetšego bakeng sa phetošo.";
var wrongformatErrorMessage_ny = "Ayi! Fayilo iyi ili mu mtundu wolakwika. Yesani kusankha fayilo yovomerezeka ya pdf/doc/html/xlsx/pptx/txt kuti musinthe.";
var wrongformatErrorMessage_odi = "ଅପସ! ଏହି ଫାଇଲଟି ଭୁଲ ଫର୍ମାଟରେ ଅଛି। ଦୟାକରି ରୂପାନ୍ତରଣ ପାଇଁ ଏକ ବୈଧ pdf/doc/html/xlsx/pptx/txt ବାଛନ୍ତୁ।";
var wrongformatErrorMessage_or = "ଅପସ! ଏହି ଫାଇଲଟି ଭୁଲ ଫର୍ମାଟରେ ଅଛି। ଦୟାକରି ରୂପାନ୍ତରଣ ପାଇଁ ଏକ ବୈଧ pdf/doc/html/xlsx/pptx/txt ବାଛନ୍ତୁ।";
var wrongformatErrorMessage_pa = "ਅਰੇ! ਇਹ ਫਾਇਲ ਗਲਤ ਫਾਰਮੈਟ ਵਿੱਚ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਤਬਦੀਲੀ ਲਈ ਇੱਕ ਵੈਧ pdf/doc/html/xlsx/pptx/txt ਚੁਣੋ।";
var wrongformatErrorMessage_pl = "Ups! Ten plik ma nieprawidłowy format. Spróbuj wybrać prawidłowy plik pdf/doc/html/xlsx/pptx/txt do konwersji.";
var wrongformatErrorMessage_prs = "اوه! این فایل دارای قالب نادرست است. لطفاً یک فایل pdf/doc/html/xlsx/pptx/txt معتبر را برای تبدیل انتخاب کنید.";
var wrongformatErrorMessage_ps = "اوه! دا فایل په ناسم فورمېټ کې دی. مهرباني وکړئ د بدلون لپاره یو سم pdf/doc/html/xlsx/pptx/txt فایل غوره کړئ.";
var wrongformatErrorMessage_pt = "Ops! Este arquivo está em um formato incorreto. Tente selecionar um pdf/doc/html/xlsx/pptx/txt válido para conversão.";
var wrongformatErrorMessage_pt_pt = "Ops! Este ficheiro está num formato incorreto. Tente selecionar um pdf/doc/html/xlsx/pptx/txt válido para conversão.";
var wrongformatErrorMessage_raj = "अरे! यो फाइल गलत फॉर्मेट मं है। कृपा करके कन्वर्ज़न खातर एक सही pdf/doc/html/xlsx/pptx/txt चुनो।";
var wrongformatErrorMessage_rn = "Ewe! Iyi fayilo iri mu buryo butari bwo. Gerageza guhitamwo pdf/doc/html/xlsx/pptx/txt ibereye kugira uhindure.";
var wrongformatErrorMessage_ro = "Ups! Acest fișier este în format greșit. Încercați să selectați un pdf/doc/html/xlsx/pptx/txt valid pentru conversie.";
var wrongformatErrorMessage_ru = "Упс! Этот файл имеет неверный формат. Попробуйте выбрать допустимый pdf/doc/html/xlsx/pptx/txt для конвертации.";
var wrongformatErrorMessage_rw = "Yoo! Iyi fayi iri mu format itari yo. Gerageza guhitamo pdf/doc/html/xlsx/pptx/txt yemewe kugira ngo uhindure.";
var wrongformatErrorMessage_sa = "हाः! अयं सञ्चिका अप्रयुक्तरूपे स्थितः। कृपया रूपान्तरणार्थं वैधं pdf/doc/html/xlsx/pptx/txt सञ्चिकां चयनं कुरुत।";
var wrongformatErrorMessage_sat = "ᱜᱟᱭ! ᱥᱟᱱᱛᱤᱠᱟ ᱠᱟᱪᱟ ᱞᱟᱜᱟᱱ ᱟᱠᱷᱚᱛᱟᱞ ᱠᱟᱫᱟ। ᱠᱷᱟᱫᱤᱰ ᱞᱟᱭᱢᱟᱹ pdf/doc/html/xlsx/pptx/txt ᱡᱷᱚᱸ ᱪᱮᱨᱮ ᱵᱟᱫᱤᱞ ᱠᱟᱛᱟ।";
var wrongformatErrorMessage_sd = "اوھ! ھي فائل غلط فارميٽ ۾ آھي. مھرباني ڪري تبديلي لاءِ صحيح pdf/doc/html/xlsx/pptx/txt چونڊيو.";
var wrongformatErrorMessage_si = "අව්! මෙම ගොනුව වැරදි ආකෘතියක ඇත. පරිවර්තනය සඳහා වලංගු pdf/doc/html/xlsx/pptx/txt එකක් තෝරන්න.";
var wrongformatErrorMessage_sk = "Ups! Tento súbor má nesprávny formát. Skúste vybrať platný pdf/doc/html/xlsx/pptx/txt na konverziu.";
var wrongformatErrorMessage_sl = "Ups! Ta datoteka je v napačnem formatu. Poskusite izbrati veljaven pdf/doc/html/xlsx/pptx/txt za pretvorbo.";
var wrongformatErrorMessage_sn = "Ohoo! Faira iri riri mufomati isiriyo. Edza kusarudza faira rakakodzera re pdf/doc/html/xlsx/pptx/txt kuti richinjwe.";
var wrongformatErrorMessage_so_arab = "أُووه! هَذَا المِلَفّ فِي تَنْسِيقٍ خَاطِئٍ. حَاوِلْ اِخْتِيَارَ مِلَفّ صَالِحٍ pdf/doc/html/xlsx/pptx/txt لِلتَّحْوِيلِ.";
var wrongformatErrorMessage_sq = "Ups! Ky skedar është në format të gabuar. Provoni të zgjidhni një pdf/doc/html/xlsx/pptx/txt të vlefshëm për konvertim.";
var wrongformatErrorMessage_sr_cyrl = "Упс! Овај фајл је у погрешном формату. Покушајте да изаберете важећи pdf/doc/html/xlsx/pptx/txt за конверзију.";
var wrongformatErrorMessage_sr_latn = "Ups! Ovaj fajl je u pogrešnom formatu. Pokušajte da izaberete važeći pdf/doc/html/xlsx/pptx/txt za konverziju.";
var wrongformatErrorMessage_st = "Ao! Faele ena e ka foromo e fosahetseng. Leka ho khetha pdf/doc/html/xlsx/pptx/txt e nepahetseng bakeng sa phetoho.";
var wrongformatErrorMessage_sv = "Oj då! Den här filen är i fel format. Försök att välja en giltig pdf/doc/html/xlsx/pptx/txt för konvertering.";
var wrongformatErrorMessage_sw_latn = "Oops! Faili hili liko katika umbizo lisilo sahihi. Jaribu kuchagua faili halali ya pdf/doc/html/xlsx/pptx/txt kwa uongofu.";
var wrongformatErrorMessage_ta = "அப்பா! இந்தக் கோப்பு தவறான வடிவத்தில் உள்ளது. மாற்றத்திற்காக சரியான pdf/doc/html/xlsx/pptx/txt ஐ தேர்ந்தெடுக்க முயற்சிக்கவும்.";
var wrongformatErrorMessage_te = "ఓహ్! ఈ ఫైల్ తప్పు ఫార్మాట్‌లో ఉంది. మార్చడానికి సరైన pdf/doc/html/xlsx/pptx/txtని ఎంచుకోవడానికి ప్రయత్నించండి.";
var wrongformatErrorMessage_tg = "Оҳ! Ин файл дар формати нодуруст аст. Кӯшиш кунед, ки як файли pdf/doc/html/xlsx/pptx/txt-и дурустро барои табдил интихоб кунед.";
var wrongformatErrorMessage_th = "อุ๊ปส์! ไฟล์นี้อยู่ในรูปแบบที่ไม่ถูกต้อง โปรดลองเลือกไฟล์ pdf/doc/html/xlsx/pptx/txt ที่ถูกต้องเพื่อการแปลง";
var wrongformatErrorMessage_tk = "Eý! Bu faýl nädogry formatda. Üýtgetmek üçin dogry pdf/doc/html/xlsx/pptx/txt saýlamaga synanyşyň.";
var wrongformatErrorMessage_tl = "Naku! Ang file na ito ay nasa maling format. Subukang pumili ng wastong pdf/doc/html/xlsx/pptx/txt para sa conversion.";
var wrongformatErrorMessage_tn = "Ao! Faele e e mo sebopegong se se phoso. Lekang go tlhopa pdf/doc/html/xlsx/pptx/txt e e siameng go e fetola.";
var wrongformatErrorMessage_to = "Oi! Ko e faile ko ʻeni ʻoku ʻi he faʻunga hala. Kataki ʻo fili ha faile totonu pdf/doc/html/xlsx/pptx/txt ke fakaliliu ki ai.";
var wrongformatErrorMessage_tr = "Hata! Bu dosya yanlış bir formatta. Lütfen dönüştürmek için geçerli bir pdf/doc/html/xlsx/pptx/txt seçin.";
var wrongformatErrorMessage_tt_latn = "Ähä! Bu fayl döres formatta tügel. Üzgärtü öçen döres pdf/doc/html/xlsx/pptx/txt faylın sayap karagız.";
var wrongformatErrorMessage_ug = "ئاۋاز! بۇ ھۆججەت خاتا فورماتتا. ئۆزگەرتىش ئۈچۈن توغرا pdf/doc/html/xlsx/pptx/txt تاللاپ باقىڭ.";
var wrongformatErrorMessage_uk = "Ой! Цей файл має неправильний формат. Спробуйте вибрати дійсний pdf/doc/html/xlsx/pptx/txt для конвертації.";
var wrongformatErrorMessage_ur = "اوہ! یہ فائل غلط فارمیٹ میں ہے۔ براہ کرم تبدیلی کے لیے ایک درست pdf/doc/html/xlsx/pptx/txt منتخب کریں۔";
var wrongformatErrorMessage_uz = "Voy! Bu fayl noto‘g‘ri formatda. Iltimos, pdf/doc/html/xlsx/pptx/txt formatidagi to‘g‘ri faylni tanlang.";
var wrongformatErrorMessage_vi = "Ôi! Tệp này ở định dạng không hợp lệ. Hãy thử chọn một tệp pdf/doc/html/xlsx/pptx/txt hợp lệ để chuyển đổi.";
var wrongformatErrorMessage_wuu = "哎呀！这个文件格式错误。请尝试选择一个有效的 pdf/doc/html/xlsx/pptx/txt 文件进行转换。";
var wrongformatErrorMessage_xh = "Oo! Le fayile ikwifomathi engalunganga. Zama ukukhetha i-pdf/doc/html/xlsx/pptx/txt evumelekileyo yokuguqula.";
var wrongformatErrorMessage_yo = "Ó dáa! Faili yii wa ninu fọ́ọ̀mù tó nìkan. Gbìyànjú láti yan faili tó bójú mu pdf/doc/html/xlsx/pptx/txt fún iyípadà.";
var wrongformatErrorMessage_yue = "哎呀！此文件格式不正確。請嘗試選擇一個有效的 pdf/doc/html/xlsx/pptx/txt 文件進行轉換。";
var wrongformatErrorMessage_zh = "哎呀！这个文件格式不正确。请尝试选择一个有效的 pdf/doc/html/xlsx/pptx/txt 文件进行转换。";
var wrongformatErrorMessage_zh_hans = "哎呀！这个文件格式不正确。请尝试选择一个有效的 pdf/doc/html/xlsx/pptx/txt 文件进行转换。";
var wrongformatErrorMessage_zh_hant = "哎呀！這個文件格式不正確。請嘗試選擇一個有效的 pdf/doc/html/xlsx/pptx/txt 文件進行轉換。";
var wrongformatErrorMessage_zu = "Hawu! Le fayili isesimweni esingalungile. Zama ukukhetha i-pdf/doc/html/xlsx/pptx/txt esebenzayo yokuguqulwa.";


const validCultures = [
    "/es/", "/it/", "/pt/", "/fr/", "/pl/", "/af/", "/ar/", "/as/", "/awa/", "/az-latn/",
    "/ba/", "/be/", "/ben/", "/bg/", "/bgc/", "/bho/", "/bn/", "/brx/", "/bs-latn/", "/bur/",
    "/ca/", "/cnr/", "/cs/", "/cy/", "/da/", "/de/", "/doi/", "/dsb/", "/el/", "/et/", "/eu/",
    "/fa/", "/fi/", "/fil/", "/fj/", "/fo/", "/fr-ca/", "/ga/", "/gl/", "/gu/", "/ha/", "/he/",
    "/hi/", "/hmn-latn/", "/hne/", "/hr/", "/hsb/", "/ht/", "/hu/", "/hy/", "/id/", "/ig/",
    "/is/", "/ja/", "/jv/", "/ka/", "/kk/", "/km/", "/kn/", "/ko/", "/kok/", "/ks/", "/ky/",
    "/ln/", "/lt/", "/lv/", "/mai/", "/mg/", "/mi/", "/mk/", "/ml/", "/mn-cyrl/", "/mo/", "/mr/",
    "/ms/", "/mt/", "/mwr/", "/my/", "/nb/", "/ne/", "/nl/", "/nso/", "/ny/", "/odi/", "/or/",
    "/pa/", "/prs/", "/ps/", "/pt-pt/", "/raj/", "/rn/", "/ro/", "/ru/", "/rw/", "/sa/", "/sat/",
    "/sd/", "/si/", "/sk/", "/sl/", "/sn/", "/so-arab/", "/sq/", "/sr-cyrl/", "/sr-latn/", "/st/",
    "/sv/", "/sw-latn/", "/ta/", "/te/", "/tg/", "/th/", "/tk/", "/tl/", "/tn/", "/to/", "/tr/",
    "/tt-latn/", "/ug/", "/uk/", "/ur/", "/uz/", "/vi/", "/wuu/", "/xh/", "/yo/", "/yue/", "/zh/",
    "/zh-hans/", "/zh-hant/", "/zu/"
];

var userAgent = navigator.userAgent;
var isOlderBrowser = false;

try {
    // Detect Windows NT version
    var windowsMatch = userAgent.match(/Windows NT (\d+\.\d+)/);
    if (windowsMatch) {
        var version = parseFloat(windowsMatch[1]);
        if (version >= 10.0) {
            isOlderBrowser = false; // Windows 10 or later
        } else {
            isOlderBrowser = true;  // Older than Windows 10
        }
    } else {
        isOlderBrowser = false; // Not Windows
    }

    // Detect Safari version (ignore Chrome, Edge, etc.)
    /*    var safariMatch = userAgent.match(/Version\/(\d+\.\d+).*Safari/);*/
    var safariMatch = userAgent.match(/Version\/(\d+(?:\.\d+)?)(?=\s+Safari)/);
    console.log("userAgent", userAgent);
    if (safariMatch &&
        !/Chrome|Chromium|Edge/.test(userAgent)) {
        var safariVersion = parseFloat(safariMatch[1]);
        console.log("Safari version:", safariVersion);
        if (safariVersion < 18.3) {
            isOlderBrowser = true;
        }
    }
} catch (e) {
    isOlderBrowser = false; // fallback if anything goes wrong
}
console.log("Is older browser:", isOlderBrowser);

if (window.location.hostname.indexOf("local") > -1) {
    //environment = "https://static-qa.worksimpli.io/cdn";
    environment = "https://local.pdfsimpli.com";
    editorPageUrl = "http://local.openpdf.com/lp/view-n.html?";
    subEnv = "test";
    blobUrl = "https://static-qa.worksimpli.io/cdn";
    IsLoginMSEnable = false;
}
else if (window.location.hostname.indexOf("test") > -1) {
    environment = "https://static-qa.worksimpli.io/cdn";
    editorPageUrl = "http://test.openpdf.com/lp/view-n.html?";
    subEnv = "test";
    blobUrl = "https://static-qa.worksimpli.io/cdn";
    IsLoginMSEnable = true;
}
else {
    environment = "https://static-bw.worksimpli.io";
    editorPageUrl = "https://openpdf.com/lp/view-n.html?";
    subEnv = "prod";
    blobUrl = "https://static-bw.worksimpli.io";
    IsLoginMSEnable = true;
}

$(document).ready(function () {
    if (window.location.pathname.indexOf('view.html') < 0 && window.location.pathname.indexOf('view-n.html') < 0) {
        var cultureInfo = getCultureInfo();
        var portal = portalCD(cultureInfo);
        var portalVal = "PSOP";

        if (window.location.pathname.toLowerCase().indexOf("/translate") > -1 || window.location.pathname.toLowerCase().indexOf("/translate-") > -1 || window.location.pathname.toLowerCase().indexOf("/document-translator") > -1) {
            portalVal = portalVal + "TN";

            validCultures.forEach(cultureCode => {
                cultureCode = cultureCode.replaceAll("/", "");
                if (portal.toLowerCase() == cultureCode.toLowerCase()) {
                    portal = "ROW"; // set ROW for other language
                }
            });
        }

        if (!!portal) {
            portalVal = portalVal + portal;
        }
        createCookie("prtlSrc", portalVal, "1");
        createCultureCookie(getCultureInfo());
    }
});

function createCookie(name, value, days) {
    var expires;

    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toGMTString();
    } else {
        expires = "";
    }
    document.cookie = encodeURIComponent(name) + "=" + encodeURIComponent(value) + expires + "; path=/";
}

function getCultureInfo() {
    var culture = "";
    var path = window.location.pathname.split('?')[0];
    if (!path.endsWith("/")) {
        path += "/";
    }

    

    const lowerCasePath = path.toLowerCase();

    validCultures.forEach(cultureCode => {
        if (lowerCasePath.includes(cultureCode)) {
            culture = cultureCode.slice(0, -1); // Remove trailing slash
        }
    });

    return culture;
}

function createCultureCookie(culture) {
    createCookie("cultureInfo", culture, 1)
}

function portalCD(portalLang) {
    const portalMap = {
        "/es": "ES", "/it": "IT", "/pt": "PT", "/fr": "FR", "/pl": "PL", "/af": "AF",
        "/ar": "AR", "/as": "AS", "/awa": "AWA", "/az-latn": "AZ-LATN", "/ba": "BA",
        "/be": "BE", "/ben": "BEN", "/bg": "BG", "/bgc": "BGC", "/bho": "BHO",
        "/bn": "BN", "/brx": "BRX", "/bs-latn": "BS-LATN", "/bur": "BUR", "/ca": "CA",
        "/cnr": "CNR", "/cs": "CS", "/cy": "CY", "/da": "DA", "/de": "DE", "/doi": "DOI",
        "/dsb": "DSB", "/el": "EL", "/et": "ET", "/eu": "EU", "/fa": "FA", "/fi": "FI",
        "/fil": "FIL", "/fj": "FJ", "/fo": "FO", "/fr-ca": "FR-CA", "/ga": "GA",
        "/gl": "GL", "/gu": "GU", "/ha": "HA", "/he": "HE", "/hi": "HI",
        "/hmn-latn": "HMN-LATN", "/hne": "HNE", "/hr": "HR", "/hsb": "HSB", "/ht": "HT",
        "/hu": "HU", "/hy": "HY", "/id": "ID", "/ig": "IG", "/is": "IS", "/ja": "JA",
        "/jv": "JV", "/ka": "KA", "/kk": "KK", "/km": "KM", "/kn": "KN", "/ko": "KO",
        "/kok": "KOK", "/ks": "KS", "/ky": "KY", "/ln": "LN", "/lt": "LT",
        "/lv": "LV", "/mai": "MAI", "/mg": "MG", "/mi": "MI", "/mk": "MK", "/ml": "ML",
        "/mn-cyrl": "MN-CYRL", "/mo": "MO", "/mr": "MR", "/ms": "MS", "/mt": "MT",
        "/mwr": "MWR", "/my": "MY", "/nb": "NB", "/ne": "NE", "/nl": "NL", "/nso": "NSO",
        "/ny": "NY", "/odi": "ODI", "/or": "OR", "/pa": "PA", "/prs": "PRS", "/ps": "PS",
        "/pt-pt": "PT-PT", "/raj": "RAJ", "/rn": "RN", "/ro": "RO", "/ru": "RU", "/rw": "RW",
        "/sa": "SA", "/sat": "SAT", "/sd": "SD", "/si": "SI", "/sk": "SK", "/sl": "SL",
        "/sn": "SN", "/so-arab": "SO-ARAB", "/sq": "SQ", "/sr-cyrl": "SR-CYRL",
        "/sr-latn": "SR-LATN", "/st": "ST", "/sv": "SV", "/sw-latn": "SW-LATN", "/ta": "TA",
        "/te": "TE", "/tg": "TG", "/th": "TH", "/tk": "TK", "/tl": "TL", "/tn": "TN",
        "/to": "TO", "/tr": "TR", "/tt-latn": "TT-LATN", "/ug": "UG", "/uk": "UK",
        "/ur": "UR", "/uz": "UZ", "/vi": "VI", "/wuu": "WUU", "/xh": "XH", "/yo": "YO",
        "/yue": "YUE", "/zh": "ZH", "/zh-hans": "ZH-HANS", "/zh-hant": "ZH-HANT", "/zu": "ZU"
    };

    return portalLang ? portalMap[portalLang.toLowerCase()] || "" : "";
}
function getCookie(cname) {
    var name = cname + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}