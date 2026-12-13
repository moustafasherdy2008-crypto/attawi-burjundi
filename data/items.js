/* ============================================================
   قاعدة المعرفة - كل حاجة اللعبة بتعرفها
   ============================================================
   كل سطر = حاجة واحدة:
     { name: "الاسم", cat: "النوع", a: { الخصائص } }

   الأنواع (cat): fruit | veg | animal | person | thing
   الخصائص (a) - اللي متكتبش بياخد القيمة الافتراضية لنوعه من engine.js:
     color: مصفوفة ألوان (red, green, yellow, orange, brown, white, black, purple, gray, gold, blue)
     size: small | medium | big
     round: true/false        مدورة
     sweet: true/false        طعمها حلو
     tree: true/false         بتنمو على شجرة
     underground: true/false  بتنمو تحت الأرض
     klass: mammal | bird | fish | reptile | insect
     legs: 0 | 2 | 4 | 6
     flies / water / domestic / dangerous / edible / alive: true/false
     gender: man | woman
     field: مصفوفة (football, acting, singing, politics, science, comedy, writing)
     region: egypt | arab | europe | north-america | south-america | asia | africa
     electronic / wearable / vehicle / liquid / hand / daily: true/false
   ============================================================ */

window.ITEMS = [
  /* ---------- فواكه ---------- */
  { name: "موزة",   cat: "fruit", a: { color: ["yellow"], size: "medium", tree: true } },
  { name: "تفاحة",  cat: "fruit", a: { color: ["red", "green"], size: "small", round: true, tree: true } },
  { name: "برتقال", cat: "fruit", a: { color: ["orange"], size: "small", round: true, tree: true } },
  { name: "عنب",    cat: "fruit", a: { color: ["green", "purple", "black"], size: "small", round: true, tree: false } },
  { name: "فراولة", cat: "fruit", a: { color: ["red"], size: "small", tree: false } },
  { name: "بطيخ",   cat: "fruit", a: { color: ["green", "red"], size: "big", round: true, tree: false } },
  { name: "مانجو",  cat: "fruit", a: { color: ["yellow", "orange", "green"], size: "medium", tree: true } },
  { name: "ليمون",  cat: "fruit", a: { color: ["yellow"], size: "small", round: true, sweet: false, tree: true } },
  { name: "أناناس", cat: "fruit", a: { color: ["yellow", "brown"], size: "medium", tree: false } },
  { name: "كيوي",   cat: "fruit", a: { color: ["brown", "green"], size: "small", tree: false } },
  { name: "رمان",   cat: "fruit", a: { color: ["red"], size: "medium", round: true, tree: true } },
  { name: "تين",    cat: "fruit", a: { color: ["purple", "green"], size: "small", tree: true } },

  /* ---------- خضار ---------- */
  { name: "طماطم",   cat: "veg", a: { color: ["red"], size: "small", round: true } },
  { name: "خيار",    cat: "veg", a: { color: ["green"], size: "medium" } },
  { name: "بطاطس",   cat: "veg", a: { color: ["brown"], size: "small", underground: true } },
  { name: "بصل",     cat: "veg", a: { color: ["white", "purple"], size: "small", round: true, underground: true } },
  { name: "جزر",     cat: "veg", a: { color: ["orange"], size: "small", underground: true } },
  { name: "باذنجان", cat: "veg", a: { color: ["purple", "black"], size: "medium" } },
  { name: "فلفل",    cat: "veg", a: { color: ["green", "red", "yellow"], size: "small" } },
  { name: "كرنب",    cat: "veg", a: { color: ["green"], size: "big", round: true } },
  { name: "ثوم",     cat: "veg", a: { color: ["white"], size: "small", round: true, underground: true } },
  { name: "كوسة",    cat: "veg", a: { color: ["green"], size: "medium" } },

  /* ---------- حيوانات ---------- */
  { name: "قطة",     cat: "animal", a: { klass: "mammal", size: "small", legs: 4, domestic: true, color: ["white", "black", "brown"] } },
  { name: "كلب",     cat: "animal", a: { klass: "mammal", size: "medium", legs: 4, domestic: true, color: ["brown", "black", "white"] } },
  { name: "أسد",     cat: "animal", a: { klass: "mammal", size: "big", legs: 4, dangerous: true, color: ["yellow", "brown"] } },
  { name: "فيل",     cat: "animal", a: { klass: "mammal", size: "big", legs: 4, color: ["gray"] } },
  { name: "زرافة",   cat: "animal", a: { klass: "mammal", size: "big", legs: 4, color: ["yellow", "brown"] } },
  { name: "حصان",    cat: "animal", a: { klass: "mammal", size: "big", legs: 4, domestic: true, color: ["brown", "white", "black"] } },
  { name: "بقرة",    cat: "animal", a: { klass: "mammal", size: "big", legs: 4, domestic: true, color: ["white", "black", "brown"] } },
  { name: "خروف",    cat: "animal", a: { klass: "mammal", size: "medium", legs: 4, domestic: true, color: ["white", "black"] } },
  { name: "جمل",     cat: "animal", a: { klass: "mammal", size: "big", legs: 4, color: ["brown"] } },
  { name: "دجاجة",   cat: "animal", a: { klass: "bird", size: "small", legs: 2, domestic: true, color: ["white", "brown"] } },
  { name: "حمامة",   cat: "animal", a: { klass: "bird", size: "small", legs: 2, flies: true, color: ["gray", "white"] } },
  { name: "نسر",     cat: "animal", a: { klass: "bird", size: "big", legs: 2, flies: true, dangerous: true, color: ["brown", "black"] } },
  { name: "بطة",     cat: "animal", a: { klass: "bird", size: "small", legs: 2, flies: true, water: true, domestic: true, color: ["white", "green"] } },
  { name: "سمكة قرش", cat: "animal", a: { klass: "fish", size: "big", legs: 0, water: true, dangerous: true, color: ["gray"] } },
  { name: "دلفين",   cat: "animal", a: { klass: "mammal", size: "big", legs: 0, water: true, color: ["gray", "blue"] } },
  { name: "تمساح",   cat: "animal", a: { klass: "reptile", size: "big", legs: 4, water: true, dangerous: true, color: ["green"] } },
  { name: "ثعبان",   cat: "animal", a: { klass: "reptile", size: "medium", legs: 0, dangerous: true, color: ["green", "brown"] } },
  { name: "سلحفاة",  cat: "animal", a: { klass: "reptile", size: "small", legs: 4, water: true, color: ["green", "brown"] } },
  { name: "نحلة",    cat: "animal", a: { klass: "insect", size: "small", legs: 6, flies: true, dangerous: true, color: ["yellow", "black"] } },
  { name: "نملة",    cat: "animal", a: { klass: "insect", size: "small", legs: 6, color: ["black", "brown"] } },

  /* ---------- مشاهير ---------- */
  { name: "محمد صلاح",          cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["football"], platform: ["instagram"], content: ["sports"] } },
  { name: "كريستيانو رونالدو",  cat: "person", a: { gender: "man", region: "europe", field: ["football"], platform: ["instagram"], content: ["sports"] } },
  { name: "ليونيل ميسي",        cat: "person", a: { gender: "man", region: "south-america", field: ["football"] } },
  { name: "نيمار",              cat: "person", a: { gender: "man", region: "south-america", field: ["football"] } },
  { name: "أم كلثوم",           cat: "person", a: { arab: true, gender: "woman", region: "egypt", field: ["singing"] } },
  { name: "محمد عبد الوهاب",    cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["singing"] } },
  { name: "تامر حسني",          cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["singing", "acting"] } },
  { name: "عادل إمام",          cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["acting", "comedy"] } },
  { name: "أحمد حلمي",          cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["acting", "comedy"] } },
  { name: "منى زكي",            cat: "person", a: { arab: true, gender: "woman", region: "egypt", field: ["acting"] } },
  { name: "ياسمين عبد العزيز",  cat: "person", a: { arab: true, gender: "woman", region: "egypt", field: ["acting", "comedy"] } },
  { name: "نجيب محفوظ",         cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["writing"] } },
  { name: "مجدي يعقوب",         cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["science"] } },
  { name: "عبد الفتاح السيسي",  cat: "person", a: { arab: true, gender: "man", region: "egypt", field: ["politics"] } },
  { name: "مايكل جاكسون",       cat: "person", a: { gender: "man", region: "north-america", field: ["singing"] } },
  { name: "ليوناردو دي كابريو", cat: "person", a: { gender: "man", region: "north-america", field: ["acting"] } },
  { name: "ألبرت أينشتاين",     cat: "person", a: { gender: "man", region: "europe", field: ["science"] } },
  { name: "تايلور سويفت",       cat: "person", a: { gender: "woman", region: "north-america", field: ["singing"] } },

  /* ---------- مشاهير الإنترنت (يوتيوبرز / تيك توكرز / ستريمرز) ---------- */
  { name: "أحمد الشقيري",     cat: "person", a: { gender: "man", region: "arab", arab: true, field: ["influencer"], platform: ["youtube", "instagram"], content: ["education"] } },
  { name: "الدحيح",           cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["influencer"], platform: ["youtube"], content: ["education", "comedy"] } },
  { name: "أبو يوسف",         cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["influencer"], platform: ["youtube", "instagram"], content: ["comedy"] } },
  { name: "شريف جابر",        cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["influencer"], platform: ["youtube"], content: ["comedy"] } },
  { name: "مصطفى حسني",       cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["influencer"], platform: ["youtube", "instagram"], content: ["education"] } },
  { name: "مستر بيست",        cat: "person", a: { gender: "man", region: "north-america", field: ["influencer"], platform: ["youtube"], content: ["entertainment"] } },
  { name: "بيوديباي",         cat: "person", a: { gender: "man", region: "europe", field: ["influencer"], platform: ["youtube"], content: ["gaming", "comedy"] } },
  { name: "نينجا",            cat: "person", a: { gender: "man", region: "north-america", field: ["influencer"], platform: ["twitch", "youtube"], content: ["gaming"] } },
  { name: "خابي لام",         cat: "person", a: { gender: "man", region: "europe", field: ["influencer"], platform: ["tiktok", "instagram"], content: ["comedy"] } },
  { name: "تشارلي داميليو",   cat: "person", a: { gender: "woman", region: "north-america", field: ["influencer"], platform: ["tiktok", "instagram"], content: ["dance"] } },
  { name: "كيم كارداشيان",    cat: "person", a: { gender: "woman", region: "north-america", field: ["influencer"], platform: ["instagram", "tiktok"], content: ["fashion"] } },
  { name: "جوردون رامزي",     cat: "person", a: { gender: "man", region: "europe", field: ["influencer"], platform: ["youtube", "instagram"], content: ["cooking"] } },

  /* ---------- تيك توكرز مصريين وعرب (متحققين من المصادر) ---------- */
  { name: "محمد شاكر",        cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["influencer"], platform: ["tiktok"], content: ["comedy", "entertainment"] } },
  { name: "سوزي الأردنية",    cat: "person", a: { gender: "woman", region: "arab", arab: true, field: ["influencer"], platform: ["tiktok", "instagram"], content: ["entertainment"] } },

  { name: "تامر الجيار",      cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["influencer"], platform: ["tiktok"], content: ["cooking"] } },

  /* ---------- كمال أجسام ---------- */
  { name: "بيج رامي",         cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["bodybuilding"], platform: ["instagram"], content: ["sports"], mr_olympia: true } },
  { name: "الشحات مبروك",     cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["bodybuilding"], content: ["sports"], mr_olympia: false } },
  { name: "عبد الحميد الجندي", cat: "person", a: { gender: "man", region: "egypt", arab: true, field: ["bodybuilding"], content: ["sports"], mr_olympia: false } },
  { name: "أرنولد شوارزنجر",  cat: "person", a: { gender: "man", region: "europe", field: ["bodybuilding", "acting"], content: ["sports"], mr_olympia: true } },
  { name: "روني كولمان",      cat: "person", a: { gender: "man", region: "north-america", field: ["bodybuilding"], content: ["sports"], mr_olympia: true } },
  { name: "كريس بامستد",      cat: "person", a: { gender: "man", region: "north-america", field: ["bodybuilding"], platform: ["instagram", "youtube"], content: ["sports"], mr_olympia: true } },

/* ---------- أشياء ---------- */
  { name: "تليفون",       cat: "thing", a: { size: "small", electronic: true, hand: true, daily: true, color: ["black", "white"] } },
  { name: "لابتوب",       cat: "thing", a: { size: "medium", electronic: true, hand: true, daily: true, color: ["gray", "black"] } },
  { name: "تلفزيون",      cat: "thing", a: { size: "big", electronic: true, daily: true, color: ["black"] } },
  { name: "كوباية",       cat: "thing", a: { size: "small", kitchen: true, hand: true, daily: true, color: ["white"] } },
  { name: "كرسي",         cat: "thing", a: { size: "medium", daily: true, color: ["brown"] } },
  { name: "عربية",        cat: "thing", a: { size: "big", vehicle: true, daily: true, color: ["white", "black", "red"] } },
  { name: "طيارة",        cat: "thing", a: { size: "big", vehicle: true, flies: true, color: ["white"] } },
  { name: "ساعة",         cat: "thing", a: { size: "small", wearable: true, hand: true, daily: true, color: ["black", "gold"] } },
  { name: "نظارة",        cat: "thing", a: { size: "small", wearable: true, hand: true, daily: true, color: ["black"] } },
  { name: "قلم",          cat: "thing", a: { size: "small", hand: true, daily: true, color: ["blue", "black"] } },
  { name: "جزمة",         cat: "thing", a: { size: "small", wearable: true, color: ["black", "brown"] } },
  { name: "مفتاح",        cat: "thing", a: { size: "small", hand: true, color: ["gold"] } },
  { name: "مراية",        cat: "thing", a: { size: "medium", hand: true, daily: true, color: ["white"] } },
  { name: "فرشاة أسنان",  cat: "thing", a: { size: "small", hand: true, daily: true, color: ["blue", "white"] } },
  { name: "شنطة",         cat: "thing", a: { size: "medium", hand: true, daily: true, color: ["black", "brown"] } },
  { name: "مروحة",        cat: "thing", a: { size: "medium", electronic: true, daily: true } },
  { name: "معلقة",        cat: "thing", a: { size: "small", kitchen: true, hand: true, daily: true, color: ["gray"] } },
  { name: "سرير",         cat: "thing", a: { size: "big", daily: true, color: ["brown", "white"] } }
];
