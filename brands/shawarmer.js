// SHAWARMER (شاورمر) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: Ninja teslimat menüsü (23.12.2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/shawarmer/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=shawarmer (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/shawarmer/qr-fonts.css"><link rel="icon" href="brands/shawarmer/sq/t/arabi2.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#72253d");
window.BRAND = {
  name: "شاورمر",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#fff6ec", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#72253d", "accent2": "#fff0df", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"instagram": "shawarmersa", "phone": "+966 9200 08080", "address": {"ar": "طريق الملك عبدالعزيز الفرعي، المروج، الرياض 12271"}, "mapsUrl": "https://maps.google.com/?cid=3542144728691650803", "rating": {"score": "4.0", "count": 3637}, "hours": {"ar": [["السبت – الأربعاء", "10:00 ص – 3:00 ص"], ["الخميس", "10:00 ص – 4:00 ص"], ["الجمعة", "12:00 م – 4:00 ص"]]}},
  menu: {
    "c0": [
      ["اثنين عربي", 22, null, "arabi2.webp", {"ar": "2 شاورما دجاج مع صوص المتوّم بالخبز العربي مع البطاطس والمخلل"}],
      ["اثنين صاجي", 22, null, "saji2.webp", {"ar": "2 شاورما دجاج مع صوص المتوّم بالخبز الصاجي مع البطاطس والمخلل"}],
      ["اثنين قرصة", 16, null, "qursa2.webp", {"ar": "2 شاورما دجاج بخبز القرصان جواها بطاطس ومخلل وصوص المتوّم"}],
      ["أبو الصواريخ", 21, null, "rocket.webp", {"ar": "شاورما دجاج كبيرة مع صوص المتوّم، ومخلل، وبطاطس مقلية"}]
    ],
    "c1": [
      ["المكرمل", 25, null, "mukarmal.webp", {"ar": "تورتيلا مليانة شاورما الدجاج مع بطاطس ومخلل و صوص المدخن و صوص تومنار و البصل المكرمل"}],
      ["الراهية", 31, null, "rahia.webp", {"ar": "أكبر شاورما دجاج بمكعبات البطاطس والخس مع مخلل وصوص المتوّم على صوص أبو خلطة"}],
      ["نحيفات", 26, null, "nahifat.webp", {"ar": "3 شاورمات دجاج محمصة مع صوص المتوّم"}],
      ["صبة", 31, null, "sabba.webp", {"ar": "تورتيلا مليانه شاورما دجاج مع بطاطس ومخلل وبصل مكرمل وزدنا عليها قرمشة الخبز المحمص ولغوصناها بصوص خاص يصك الراس"}],
      ["أبو خلطة لحم", 28, null, "beef.webp", {"ar": "لحم بقر مشوي على الصاج مع بصل أبيض وصوصنا الخاص يقدم في خبز الصاج المحمص والخبز العربي"}]
    ],
    "c2": [
      ["الذايبة", 33, null, "thayba.webp", {"ar": "150 جرام شاورما دجاج مع 100% خلطة أجبان أصلية من الموزاريلا والشيدر الذائبة مع صوص جديد وهو خليط بين الثوم والخردل (الثومسترد) في خبز خاص محمص على الصاج، تقدم مع بطاطس ومخلل"}],
      ["عربو دجاج بوكس", 30, null, "arabo.webp", {"ar": "6 قطع شاورما دجاج بصوص المتوّم وصوص الدبسي معها بطاطس مقلية، مع تغميس صوص المتوّم و صوص التومنار"}],
      ["الصندوق", 36, null, "box.webp", {"ar": "8 قطع شاورما دجاج بصوص متوم، مع رجرج زغنطوط بالإضافة إلى تغميس صوص متوم وصوص تومنار"}]
    ],
    "c3": [
      ["رجرج", 23, null, "bucket.webp", {"ar": "شاورما دجاج مع خبز محمص ومخلل وخس وبطاطس مكعبات عليها صوص التومكزبر"}],
      ["بروتين 51", 20, null, "protein.webp", {"ar": "150جم شاورما دجاج تقدم في علبة رجرج كبيرة فيها 51 جم بروتين"}],
      ["سلطة السلطة", 18, null, "salad.webp", {"ar": "سلطة خضراء طازجة من الخس والطماطم والمخلل والبصل المقرمش مع خياراتك لصوص السيزر أو صوص دبس الرمان الخاص. ويمكنكم إضافة شاورما دجاج او دجاج بايتس معها"}]
    ],
    "c4": [
      ["العزيمة", 121, null, "box30.webp", {"ar": "30 قطعة شاورما الدجاج مع 6 صوصات تغميس (2 صوص المتوّم و2 صوص التومنار و2 صوص التومكزبر)"}],
      ["تغاميس", 68, null, "box14.webp", {"ar": "14 قطعة شاورما الدجاج مع 2 صوصات تغميس (المتوّم والتومنار)"}]
    ],
    "c5": [
      ["بطاطس مقلية", 9, null, "fries.webp", {"ar": "بطاطس مقلية عادي"}],
      ["كرات حلومي", 12, null, "halloumi.webp", {"ar": "حبات من الحلومي المقلية المقرمشة"}],
      ["أصابع موزاريلا", 16, null, "mozzarella.webp", {"ar": "3حبات من أصابع الموزاريلا المقلية، تقدم مع صوص الهاريسة"}],
      ["سمبوسة (حبة)", 3, null, "sambosa1.webp", {"ar": "سمبوسة بقطع دجاج وبطاطس وجبن وبهارات وليمون"}]
    ],
    "c6": [
      ["ليزي كيك", 9, null, "lazy.webp", {"ar": "كيك مكوّن من طبقات بسكويت اللوتس مع خليط شوكولاتة وصوص كراميل مُملّح"}]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.svg",
    title: {"ar": "شاورمر"},
    subtitle: {"ar": "كلنا شاورما"},
    note: {"ar": "الأسعار كما ظهرت في تطبيق نينجا للتوصيل، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "شاورما", "from": ["c0"], "icon": "arabi2.webp"},
      {"ar": "شطحات", "from": ["c1"], "icon": "mukarmal.webp"},
      {"ar": "البوكسات", "from": ["c2"], "icon": "thayba.webp"},
      {"ar": "بالشوكة", "from": ["c3"], "icon": "bucket.webp"},
      {"ar": "الجمعات", "from": ["c4"], "icon": "box30.webp"},
      {"ar": "النقنقات", "from": ["c5"], "icon": "fries.webp"},
      {"ar": "الحلى", "from": ["c6"], "icon": "lazy.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
