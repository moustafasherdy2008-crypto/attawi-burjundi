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
  { name: "سرير",         cat: "thing", a: { size: "big", daily: true, color: ["brown", "white"] } },

  /* ---------- دفعة البحث (مشاهير السوشيال ميديا) ---------- */
  {"name": "حسن أبو الروس", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "instagram", "youtube"], "content": ["comedy"], "desc": "ممثل ومغني مصري، ومن أشهر وجوه الكوميديا على تيك توك في مصر", "src": "https://elcinema.com/person/2019849/"}},
  {"name": "القيصر", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok"], "content": ["comedy", "entertainment"], "desc": "صانع محتوى مصري اسمه أحمد ياسر، بدأ ينشر وهو طفل وجمهوره الأكبر من الأطفال", "age": "شاب", "src": "https://www.elbalad.news/5324213"}},
  {"name": "مروان جليتش", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["comedy"], "desc": "صانع محتوى كوميدي من الإسكندرية، صاحب فكرة انتخابات رئاسة تيك توك", "age": "شاب", "src": "https://esketto.com/%d9%85%d8%b1%d9%88%d8%a7%d9%86-%d8%ac%d9%84%d9%8a%d8%aa%d8%b4-%d8%ad%d9%83%d8%a7%d9%8a%d8%a9-%d8%b5%d8%a7%d8%ad%d8%a8-%d8%a3%d9%82%d9%88%d9%89-%d8%a7%d9%86%d8%aa%d8%ae%d8%a7%d8%a8%d8%a7%d8%aa-%d9%81/"}},
  {"name": "إسلام سامي", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube", "tiktok"], "content": ["comedy"], "desc": "يوتيوبر مصري كوميدي، محتواه عن العيلة والمواقف اليومية", "src": "https://www.elwatannews.com/news/details/5959750"}},
  {"name": "حمو إيهاب", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["comedy"], "desc": "ممثل ويوتيوبر مصري، كوميديا ومواقف من الحياة بشكل بسيط", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "محمد بيبيتو", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok"], "content": ["comedy"], "desc": "تيك توكر مصري، كوميديا عن المدرسة والمواقف اليومية", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "مصطفى محمود", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["comedy"], "desc": "يوتيوبر وتيك توكر معروف بمصطفى الدرش، أفكار وسكتشات وتحديات باللهجة المصرية", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "عمر خالد (شور)", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["comedy", "pranks"], "desc": "يوتيوبر مصري كبير، من أشهر قنوات الكوميديا والمقالب في مصر", "age": "شاب", "src": "https://tawthiq.org/people/omar-khaled"}},
  {"name": "عبد الرحمن الدسوقي", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["pranks", "entertainment", "family"], "desc": "صانع محتوى مصري، محتواه تحديات ومقالب وفلوجات عائلية", "src": "https://rvewx.com/details/1332/abdelrahmaneldesoky4588"}},
  {"name": "إسلام فوزي", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "instagram"], "content": ["comedy"], "desc": "كان محاسب واتحول لنجم سوشيال ميديا، كوميديا وميمز عن الحياة اليومية", "src": "https://www.masrawy.com/howa_w_hya/relationship/details/2025/1/3/2702495/%D9%85%D9%86-%D9%85%D8%AD%D8%A7%D8%B3%D8%A8-%D8%A5%D9%84%D9%89-%D9%86%D8%AC%D9%85-%D8%A7%D9%84%D8%B3%D9%88%D8%B4%D9%8A%D8%A7%D9%84-20-%D8%B5%D9%88%D8%B1%D8%A9-%D9%88%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA-%D8%B9%D9%86-%D8%A5%D8%B3%D9%84%D8%A7%D9%85-%D9%81%D9%88%D8%B2%D9%8A-%D8%B5%D8%A7%D9%86%D8%B9-%D8%A7%D9%84%D9%85%D8%AD%D8%AA%D9%88%D9%89"}},
  {"name": "محمد وجدي", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["comedy", "entertainment"], "desc": "صانع محتوى مصري، دراما قصيرة وكوميديا عن المواقف الاجتماعية", "age": "شاب", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "أحمد كمال", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["education"], "desc": "صانع محتوى تكنولوجيا، مراجعات موبايلات ونصايح وحيل للفون", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "الشيف حسن", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube", "instagram"], "content": ["cooking"], "desc": "من أشهر الشيفات الشباب في مصر، بيقدم الأكل الشعبي بطريقة عصرية", "src": "https://www.foodtodayeg.com/Section-163/%D8%B5%D9%86%D8%A7%D8%B9%D8%A7%D8%AA-%D8%BA%D8%B0%D8%A7%D8%A6%D9%8A%D8%A9/%D9%85%D9%86%D9%87%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D8%A8%D9%8A%D9%86%D9%8A-%D9%88-%D9%85%D9%86%D9%89-%D8%B9%D8%A7%D9%85%D8%B1-%D8%A3%D8%B4%D9%87%D8%B1-6-%D8%B4%D9%8A%D9%81%D8%A7%D8%AA-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-39067"}},
  {"name": "الشيف الشربيني", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["cooking"], "desc": "شيف مصري معروف بعبارة يا جمالو يا جمالو، وأكلات مصرية تقليدية بشكل جديد", "src": "https://www.foodtodayeg.com/Section-163/%D8%B5%D9%86%D8%A7%D8%B9%D8%A7%D8%AA-%D8%BA%D8%B0%D8%A7%D8%A6%D9%8A%D8%A9/%D9%85%D9%86%D9%87%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D8%A8%D9%8A%D9%86%D9%8A-%D9%88-%D9%85%D9%86%D9%89-%D8%B9%D8%A7%D9%85%D8%B1-%D8%A3%D8%B4%D9%87%D8%B1-6-%D8%B4%D9%8A%D9%81%D8%A7%D8%AA-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-39067"}},
  {"name": "غادة التلي", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["cooking"], "desc": "شيف أردنية مصرية، معروفة ببرنامج زعفران وفانيلا ووصفات سهلة", "src": "https://www.foodtodayeg.com/Section-163/%D8%B5%D9%86%D8%A7%D8%B9%D8%A7%D8%AA-%D8%BA%D8%B0%D8%A7%D8%A6%D9%8A%D8%A9/%D9%85%D9%86%D9%87%D9%85-%D8%A7%D9%84%D8%B4%D8%B1%D8%A8%D9%8A%D9%86%D9%8A-%D9%88-%D9%85%D9%86%D9%89-%D8%B9%D8%A7%D9%85%D8%B1-%D8%A3%D8%B4%D9%87%D8%B1-6-%D8%B4%D9%8A%D9%81%D8%A7%D8%AA-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-39067"}},
  {"name": "نادية السيد", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "instagram"], "content": ["cooking"], "desc": "شيف وصانعة محتوى طبخ سريع، وصفات بسيطة بمكونات موجودة في كل بيت", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "أم مكة", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok"], "content": ["cooking"], "desc": "بلوجر مصرية اشتهرت بمحتوى الفسيخ والأكل الشعبي", "age": "شاب", "src": "https://www.elbalad.news/6653088"}},
  {"name": "عائلة أبو زيزو", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube", "tiktok"], "content": ["family"], "desc": "محمد محمود عبد الحليم، يوتيوبر مصري محتواه عائلي مع أولاده الثلاثة", "src": "https://www.cairo24.com/1384986"}},
  {"name": "أم خالد", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok"], "content": ["family"], "desc": "بلوجر مصرية، محتواها عائلي وحياتها اليومية مع متابعينها", "src": "https://lite.almasryalyoum.com/extra/347479/"}},
  {"name": "دينا سامي", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "instagram"], "content": ["family", "fashion"], "desc": "موديل وبلوجر مصرية، معروفة بمحتوى عائلتها اللي اسمها العائلة الفرفوشة", "src": "https://cairo4.com/fashion/%D8%AF%D9%8A%D9%86%D8%A7-%D8%B3%D8%A7%D9%85%D9%8A-%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D9%88%D9%81%D8%A9-%D8%A8%D8%A7%D9%84%D8%B9%D8%A7%D8%A6%D9%84%D8%A9-%D8%A7%D9%84%D9%81%D8%B1%D9%81%D9%88%D8%B4%D8%A9/"}},
  {"name": "حمدي جابر", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["family"], "desc": "مؤسس قناة عائلة حمدي ووفاء، واحدة من أشهر قنوات العيلة على يوتيوب", "src": "https://www.alqiyady.com/%D8%AD%D9%85%D8%AF%D9%8A-%D8%AC%D8%A7%D8%A8%D8%B1-hamdy-gaber-%D9%85%D8%A4%D8%B3%D8%B3-%D9%82%D9%86%D8%A7%D8%A9-%D8%A7%D9%84%D9%8A%D9%88%D8%AA%D9%8A%D9%88%D8%A8-%D8%B9%D8%A7%D8%A6%D9%84%D8%A9-%D8%AD%D9%85%D8%AF%D9%8A-%D9%88%D9%88%D9%81%D8%A7%D8%A1-615959.html"}},
  {"name": "7amoda Gaming", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["gaming"], "desc": "أكبر قناة ألعاب مصرية على يوتيوب بأكتر من 15 مليون مشترك", "src": "https://dz.youtubers.me/egypt/gaming/top-gaming-youtube-channels"}},
  {"name": "EstubeGaming", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["gaming"], "desc": "يوتيوبر ألعاب مصري، من أكبر قنوات الجيمنج في مصر", "src": "https://dz.youtubers.me/egypt/gaming/top-gaming-youtube-channels"}},
  {"name": "عبده ماندو", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["gaming"], "desc": "يوتيوبر ألعاب مصري قدامه ملايين المشتركين", "src": "https://dz.youtubers.me/egypt/gaming/top-gaming-youtube-channels"}},
  {"name": "Mkamel GG", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["gaming"], "desc": "يوتيوبر ألعاب مصري من أكبر قنوات الجيمنج المصرية", "src": "https://dz.youtubers.me/egypt/gaming/top-gaming-youtube-channels"}},
  {"name": "نانسي زيدان", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["instagram", "tiktok"], "content": ["beauty"], "desc": "خبيرة مكياج مصرية، بترسم وشوش المشاهير وأميرات ديزني على وشها", "src": "https://www.almasryalyoum.com/news/details/1993330"}},
  {"name": "إسراء نبيل", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok"], "content": ["entertainment", "cooking"], "desc": "تيك توكر مصرية من أصل سوري، محتواها أكل وتجارب وحياة يومية", "src": "https://www.favikon.com/blog/top-tiktokers-egypt"}},
  {"name": "كابتن كماتشو", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["tiktok", "instagram"], "content": ["fitness"], "desc": "أشهر مدرب جيم مصري على السوشيال ميديا، تمارين وتغذية", "src": "https://www.almasryalyoum.com/news/details/3539992"}},
  {"name": "ضحى درغام", "cat": "person", "a": {"gender": "woman", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["instagram", "tiktok"], "content": ["fitness"], "desc": "مدربة لياقة بدنية مصرية وصانعة محتوى رياضي للمبتدئين", "src": "https://matrix219.net/doha-dargham/"}},
  {"name": "عمر عبد الكافي", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["religion"], "desc": "داعية مصري معروف، مشهور بالإعجاز العلمي في القرآن وأحاديث الدار الآخرة", "src": "https://ar.wikipedia.org/wiki/%D8%B9%D9%85%D8%B1_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%83%D8%A7%D9%81%D9%8A"}},
  {"name": "عبد الله رشدي", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["religion"], "desc": "إمام وخطيب بوزارة الأوقاف المصرية، ومهتم بمقارنة الأديان والمذاهب", "src": "https://ar.wikipedia.org/wiki/%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D9%84%D9%87_%D8%B1%D8%B4%D8%AF%D9%8A"}},
  {"name": "أحمد أبو زيد", "cat": "person", "a": {"gender": "man", "region": "egypt", "arab": true, "country": "مصر", "scope": "egypt", "field": ["influencer"], "platform": ["youtube"], "content": ["education"], "desc": "صانع محتوى تعليمي مصري ومؤسس قناة دروس أونلاين", "src": "https://al-ain.com/article/ahmed-abu-zeid-one-billion-followers"}},
  {"name": "أبو فلة", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "الكويت", "scope": "arab", "field": ["influencer"], "platform": ["youtube"], "content": ["gaming", "entertainment"], "desc": "يوتيوبر كويتي، قناته ألعاب ومقاطع ترفيهية وتحديات", "age": "شاب", "src": "https://ar.wikipedia.org/wiki/%D8%A3%D8%A8%D9%88_%D9%81%D9%84%D8%A9"}},
  {"name": "بشار عربي", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "السعودية", "scope": "arab", "field": ["influencer"], "platform": ["youtube", "tiktok"], "content": ["sports"], "desc": "لاعب كرة قدم وصانع محتوى سعودي، صاحب أكبر قناة رياضية عربية على يوتيوب", "src": "https://www.alhulmsa.com/%D9%85%D9%86-%D9%87%D9%88-%D8%A8%D8%B4%D8%A7%D8%B1-%D8%B9%D8%B1%D8%A8%D9%8A-%D8%B3%D9%8A%D8%B1%D8%A9-%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9-%D9%85%D9%81%D8%B5%D9%84%D8%A9/"}},
  {"name": "ميتو الشامسي", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "الإمارات", "scope": "arab", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["comedy"], "desc": "صانع محتوى كوميدي وممثل إماراتي مقيم في السعودية", "age": "شاب", "src": "https://tawthiq.org/people/mohammed-shamsi"}},
  {"name": "مرام بيكو", "cat": "person", "a": {"gender": "woman", "region": "arab", "arab": true, "country": "السعودية", "scope": "arab", "field": ["influencer"], "platform": ["youtube", "tiktok"], "content": ["entertainment", "fashion"], "desc": "صانعة محتوى سعودية، معروفة بلقب ملكة التريند", "src": "https://www.lahamag.com/article/210648-maram-beeko--%D9%85%D9%84%D9%83%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D9%8A%D9%86%D8%AF-%D8%AA%D8%AC%D8%B1%D8%A8%D8%A9-%D8%AE%D8%A7%D8%B5%D8%A9-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D8%B3%D9%88%D8%B4%D9%8A%D8%A7%D9%84-%D9%85%D9%8A%D8%AF%D9%8A%D8%A7"}},
  {"name": "حسن الغامدي", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "السعودية", "scope": "arab", "field": ["influencer"], "platform": ["tiktok", "youtube"], "content": ["entertainment"], "desc": "شاب سعودي معروف بعلاقته بالأسود والحياة البرية في أفريقيا", "src": "https://www.annahar.com/arabic/section/11-%D8%AD%D9%88%D9%84-%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85/333386/%D8%A7%D9%84%D8%B4%D8%A7%D8%A8-%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A-%D8%AD%D8%B3%D9%86-%D8%A7%D9%84%D8%BA%D8%A7%D9%85%D8%AF%D9%8A-%D8%B5%D8%AF%D9%8A%D9%82-%D8%A7%D9%84%D8%A3%D8%B3%D9%88%D8%AF-%D9%88%D8%B7%D8%A8%D9%8A%D8%B9%D8%AA%D9%87%D8%A7-%D8%A7%D9%84%D9%85%D9%81%D8%AA%D8%B1%D8%B3%D8%A9"}},
  {"name": "طلال إبراهيم", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "السعودية", "scope": "arab", "field": ["influencer"], "platform": ["tiktok", "instagram"], "content": ["cooking"], "desc": "صانع محتوى سعودي متخصص في تقييم الأطعمة وتجربة ترندات الأكل", "src": "https://shafaq-e.sa/471918.html"}},
  {"name": "غالية الشريف", "cat": "person", "a": {"gender": "woman", "region": "arab", "arab": true, "country": "السعودية", "scope": "arab", "field": ["influencer"], "platform": ["tiktok", "instagram"], "content": ["beauty", "fashion"], "desc": "مؤثرة جمال وموضة سعودية من جدة، وسفيرة لماركة سيفورا", "src": "https://www.arabnews.pk/node/2598396/lifestyle"}},
  {"name": "منال العالم", "cat": "person", "a": {"gender": "woman", "region": "arab", "arab": true, "country": "الأردن", "scope": "arab", "field": ["influencer"], "platform": ["youtube"], "content": ["cooking"], "desc": "شيف أردنية، من أشهر وجوه برامج الطبخ في العالم العربي", "src": "https://ar.wikipedia.org/wiki/%D9%85%D9%86%D8%A7%D9%84_%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85"}},
  {"name": "جو حطاب", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "الأردن", "scope": "arab", "field": ["influencer"], "platform": ["youtube"], "content": ["entertainment"], "desc": "يوتيوبر ورحالة أردني من أصل فلسطيني، مشهور بمحتوى السفر والثقافات", "src": "https://ar.wikipedia.org/wiki/%D8%AC%D9%88_%D8%AD%D8%B7%D8%A7%D8%A8"}},
  {"name": "أحمد أبو الرب", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "الأردن", "scope": "arab", "field": ["influencer"], "platform": ["youtube"], "content": ["comedy"], "desc": "يوتيوبر أردني، مشهور بالتعليق الكوميدي والحكايات", "src": "https://en.wikipedia.org/wiki/Aburob"}},
  {"name": "هدى قطان", "cat": "person", "a": {"gender": "woman", "region": "arab", "arab": true, "country": "العراق", "scope": "arab", "field": ["influencer"], "platform": ["youtube", "instagram"], "content": ["beauty"], "desc": "خبيرة تجميل عراقية-أمريكية، مؤسسة ماركة هدى بيوتي", "src": "https://ar.wikipedia.org/wiki/%D9%87%D8%AF%D9%89_%D9%82%D8%B7%D8%A7%D9%86"}},
  {"name": "ديستانكت", "cat": "person", "a": {"gender": "man", "region": "arab", "arab": true, "country": "المغرب", "scope": "arab", "field": ["influencer"], "platform": ["youtube", "instagram", "tiktok"], "content": ["entertainment"], "desc": "مغني مغربي-بلجيكي اسمه إلياس المنصوري، من أكتر الفنانين استماعًا في المنطقة", "age": "شاب", "src": "https://en.wikipedia.org/wiki/Dystinct"}},
  {"name": "لايك ناستيا", "cat": "person", "a": {"gender": "woman", "region": "europe", "arab": false, "country": "روسيا", "scope": "global", "field": ["influencer"], "platform": ["youtube"], "content": ["entertainment"], "desc": "يوتيوبر روسية-أمريكية صغيرة، بتدير قنوات أطفال بملايين المتابعين", "src": "https://ar.wikipedia.org/wiki/%D8%B3%D8%AA%D8%A7%D9%8A%D8%B3%D9%8A_(%D9%8A%D9%88%D8%AA%D9%8A%D9%88%D8%A8%D8%B1)"}},
  {"name": "جيفري ستار", "cat": "person", "a": {"gender": "man", "region": "north-america", "arab": false, "country": "الولايات المتحدة", "scope": "global", "field": ["influencer"], "platform": ["youtube"], "content": ["beauty"], "desc": "فنان مكياج أمريكي ومؤسس ماركة مستحضرات تجميل تحمل اسمه", "src": "https://ar.wikipedia.org/wiki/%D8%AC%D9%8A%D9%81%D8%B1%D9%8A_%D8%B3%D8%AA%D8%A7%D8%B1"}},
  {"name": "آيشوزبيد", "cat": "person", "a": {"gender": "man", "region": "north-america", "arab": false, "country": "الولايات المتحدة", "scope": "global", "field": ["influencer"], "platform": ["youtube", "twitch"], "content": ["gaming", "entertainment"], "desc": "ستريمر أمريكي معروف بطاقته العالية وردود فعله في البث المباشر", "age": "شاب", "src": "https://en.wikipedia.org/wiki/IShowSpeed"}},
  {"name": "دود بيرفكت", "cat": "person", "a": {"gender": "man", "region": "north-america", "arab": false, "country": "الولايات المتحدة", "scope": "global", "field": ["influencer"], "platform": ["youtube"], "content": ["sports", "entertainment"], "desc": "مجموعة من الشباب الأمريكي، مشهورين بتحديات رياضية وحيل مستحيلة", "src": "https://en.wikipedia.org/wiki/Dude_Perfect"}},
  {"name": "لوجان بول", "cat": "person", "a": {"gender": "man", "region": "north-america", "arab": false, "country": "الولايات المتحدة", "scope": "global", "field": ["influencer"], "platform": ["youtube"], "content": ["entertainment"], "desc": "يوتيوبر أمريكي، كمان ملاكم وممثل ومصارع", "age": "شاب", "src": "https://en.wikipedia.org/wiki/Logan_Paul"}},
  {"name": "KSI", "cat": "person", "a": {"gender": "man", "region": "europe", "arab": false, "country": "بريطانيا", "scope": "global", "field": ["influencer"], "platform": ["youtube"], "content": ["gaming", "entertainment"], "desc": "يوتيوبر بريطاني، مغني وملاكم سابق ومن مؤسسي فريق Sidemen", "age": "شاب", "src": "https://en.wikipedia.org/wiki/KSI"}}
];
