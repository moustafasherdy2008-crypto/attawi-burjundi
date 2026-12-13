/* ============================================================
   بنك الأسئلة - أسئلة نعم/لا
   ============================================================
   كل سؤال:
     { id: "معرف", q: "نص السؤال", attr: "الخاصية", val: القيمة, w: الوزن }

   - attr: اسم الخاصية في data/items.js (أو cat لنوع الحاجة)
   - val: القيمة اللي بنسأل عليها (لو بولياني بنكتب true أو بنسيبه)
   - w: أهمية السؤال (2 = سؤال مصيري زي النوع، 1 = عادي)
   ============================================================ */

window.QUESTIONS = [
  /* النوع */
  { id: "cat_fruit",  q: "هل هي فاكهة؟",                 attr: "cat", val: "fruit",  w: 2 },
  { id: "cat_veg",    q: "هل هي خضار؟",                  attr: "cat", val: "veg",    w: 2 },
  { id: "cat_animal", q: "هل هي حيوان؟",                 attr: "cat", val: "animal", w: 2 },
  { id: "cat_person", q: "هل هو شخص مشهور؟",             attr: "cat", val: "person", w: 2 },
  { id: "cat_thing",  q: "هل هو شيء (جماد)؟",            attr: "cat", val: "thing",  w: 2 },

  /* أساسيات */
  { id: "edible",  q: "هل بتتاكل؟",                      attr: "edible",  w: 1.6 },
  { id: "alive",   q: "هل هي كائن حي؟",                  attr: "alive",   w: 1.6 },
  { id: "famous",  q: "هل هو مشهور؟",                    attr: "famous",  w: 1.4 },

  /* ألوان */
  { id: "c_red",    q: "هل لونها أحمر؟",                 attr: "color", val: "red",    w: 1 },
  { id: "c_green",  q: "هل لونها أخضر؟",                 attr: "color", val: "green",  w: 1 },
  { id: "c_yellow", q: "هل لونها أصفر؟",                 attr: "color", val: "yellow", w: 1 },
  { id: "c_orange", q: "هل لونها برتقالي؟",              attr: "color", val: "orange", w: 1 },
  { id: "c_white",  q: "هل لونها أبيض؟",                 attr: "color", val: "white",  w: 1 },
  { id: "c_black",  q: "هل لونها أسود؟",                 attr: "color", val: "black",  w: 1 },
  { id: "c_brown",  q: "هل لونها بني؟",                  attr: "color", val: "brown",  w: 1 },
  { id: "c_purple", q: "هل لونها بنفسجي؟",               attr: "color", val: "purple", w: 1 },

  /* شكل وطعم */
  { id: "round", q: "هل شكلها مدوّر؟",                   attr: "round", w: 1 },
  { id: "sweet", q: "هل طعمها حلو؟",                     attr: "sweet", w: 1.2 },
  { id: "size_small", q: "هل حجمها صغير؟",               attr: "size", val: "small", w: 1 },
  { id: "size_big",   q: "هل حجمها كبير؟",               attr: "size", val: "big",   w: 1 },

  /* زرع */
  { id: "tree",        q: "هل بتنمو على شجرة؟",          attr: "tree",        w: 1 },
  { id: "underground", q: "هل بتنمو تحت الأرض؟",         attr: "underground", w: 1 },
  { id: "kitchen",     q: "هل بتستخدمها في المطبخ؟",     attr: "kitchen",     w: 1 },

  /* حيوانات */
  { id: "mammal",  q: "هل هي من الثدييات؟",              attr: "klass", val: "mammal",  w: 1.4 },
  { id: "bird",    q: "هل هي طائر؟",                     attr: "klass", val: "bird",    w: 1.4 },
  { id: "fish",    q: "هل هي سمكة؟",                     attr: "klass", val: "fish",    w: 1.4 },
  { id: "reptile", q: "هل هي من الزواحف؟",               attr: "klass", val: "reptile", w: 1.4 },
  { id: "insect",  q: "هل هي حشرة؟",                     attr: "klass", val: "insect",  w: 1.4 },
  { id: "flies",   q: "هل بتطير؟",                       attr: "flies",    w: 1.2 },
  { id: "water",   q: "هل بتعيش في الماء؟",              attr: "water",    w: 1.2 },
  { id: "legs4",   q: "هل عندها 4 رجلين؟",               attr: "legs", val: 4, w: 1.2 },
  { id: "legs0",   q: "هل ماعندهاش رجلين خالص؟",         attr: "legs", val: 0, w: 1 },
  { id: "domestic",  q: "هل بتتربى في البيت؟",           attr: "domestic",  w: 1.2 },
  { id: "dangerous", q: "هل هي خطيرة؟",                  attr: "dangerous", w: 1 },

  /* مشاهير */
  { id: "man",   q: "هل هو راجل؟",                       attr: "gender", val: "man",   w: 1.6 },
  { id: "woman", q: "هل هي ست؟",                         attr: "gender", val: "woman", w: 1.6 },
  { id: "f_football", q: "هل هو مشهور في كرة القدم؟",    attr: "field", val: "football", w: 1.6 },
  { id: "f_acting",   q: "هل هو ممثل؟",                  attr: "field", val: "acting",   w: 1.4 },
  { id: "f_singing",  q: "هل هو مطرب؟",                  attr: "field", val: "singing",  w: 1.4 },
  { id: "f_politics", q: "هل هو من عالم السياسة؟",       attr: "field", val: "politics", w: 1.4 },
  { id: "f_science",  q: "هل هو عالم أو دكتور مشهور؟",   attr: "field", val: "science",  w: 1.4 },
  { id: "r_egypt",    q: "هل هو من مصر؟",                attr: "region", val: "egypt",    w: 1.6 },
  { id: "r_arab",     q: "هل هو من بلد عربي؟",           attr: "region", val: "arab",     w: 1.2 },
  { id: "r_europe",   q: "هل هو من أوروبا؟",             attr: "region", val: "europe",   w: 1.4 },
  { id: "r_namerica", q: "هل هو من أمريكا الشمالية؟",    attr: "region", val: "north-america", w: 1.4 },
  { id: "r_samerica", q: "هل هو من أمريكا الجنوبية؟",    attr: "region", val: "south-america", w: 1.4 },

  /* أشياء */
  { id: "electronic", q: "هل بيشتغل بالكهرباء؟",         attr: "electronic", w: 1.4 },
  { id: "wearable",   q: "هل بتلبسه؟",                   attr: "wearable",   w: 1.3 },
  { id: "vehicle",    q: "هل هو وسيلة مواصلات؟",         attr: "vehicle",    w: 1.4 },
  { id: "liquid",     q: "هل هو سائل؟",                  attr: "liquid",     w: 1.2 },
  { id: "hand",       q: "هل بتمسكه بإيدك؟",             attr: "hand",       w: 1.2 },
  { id: "daily",      q: "هل بتستخدمه كل يوم؟",          attr: "daily",      w: 1.1 },
  { id: "f_internet", q: "هل هو مشهور من الإنترنت (يوتيوبر أو تيك توكر أو ستريمر)؟", attr: "field", val: "influencer", w: 1.8 },
  { id: "arab_person", q: "هل هو عربي؟",                 attr: "arab", w: 1.4 },
  { id: "p_tiktok",    q: "هل بيعمل فيديوهات على تيك توك؟", attr: "platform", val: "tiktok", w: 1.4 },
  { id: "p_youtube",   q: "هل عنده قناة على يوتيوب؟",     attr: "platform", val: "youtube", w: 1.4 },
  { id: "p_instagram", q: "هل مشهور على إنستجرام؟",       attr: "platform", val: "instagram", w: 1.2 },
  { id: "p_twitch",    q: "هل بيبث مباشر على تويتش؟",     attr: "platform", val: "twitch", w: 1.2 },
  { id: "k_comedy",    q: "هل محتواه كوميدي؟",            attr: "content", val: "comedy", w: 1.4 },
  { id: "k_education", q: "هل محتواه تعليمي؟",            attr: "content", val: "education", w: 1.4 },
  { id: "k_gaming",    q: "هل محتواه ألعاب؟",             attr: "content", val: "gaming", w: 1.4 },
  { id: "k_fashion",   q: "هل محتواه موضة وستايل؟",       attr: "content", val: "fashion", w: 1.2 },
  { id: "k_sports",    q: "هل محتواه رياضة؟",             attr: "content", val: "sports", w: 1.2 },
  { id: "k_cooking",   q: "هل محتواه طبخ؟",               attr: "content", val: "cooking", w: 1.2 },
  { id: "k_entertain", q: "هل محتواه ترفيهي وتحديات؟",    attr: "content", val: "entertainment", w: 1.2 },
  { id: "k_dance",     q: "هل محتواه رقص؟",               attr: "content", val: "dance", w: 1.1 },

  { id: "f_bodybuilding", q: "هل هو بطل كمال أجسام؟",     attr: "field", val: "bodybuilding", w: 1.6 },
  { id: "mr_olympia",     q: "هل كسب مستر أوليمبيا؟",      attr: "mr_olympia", w: 1.3 },

  /* ---------- دفعة البحث (مشاهير السوشيال ميديا) ---------- */
  {"id": "k_pranks", "q": "هل محتواه مقالب وتحديات؟", "attr": "content", "val": "pranks", "w": 1.4},
  {"id": "k_food", "q": "هل محتواه أكل وتقييم مطاعم؟", "attr": "content", "val": "cooking", "w": 1.2},
  {"id": "k_beauty", "q": "هل محتواه مكياج وتجميل؟", "attr": "content", "val": "beauty", "w": 1.2},
  {"id": "k_family", "q": "هل محتواه عائلي مع أهله وأولاده؟", "attr": "content", "val": "family", "w": 1.2},
  {"id": "k_fitness", "q": "هل محتواه لياقة بدنية وجيم؟", "attr": "content", "val": "fitness", "w": 1.2},
  {"id": "k_religion", "q": "هل محتواه ديني؟", "attr": "content", "val": "religion", "w": 1.4},
  {"id": "scope_global", "q": "هل هو مشهور عالميًا ومش من العالم العربي؟", "attr": "scope", "val": "global", "w": 1.4},
  {"id": "country_sa", "q": "هل هو من السعودية؟", "attr": "country", "val": "السعودية", "w": 1.2},
  {"id": "country_ae", "q": "هل هو من الإمارات؟", "attr": "country", "val": "الإمارات", "w": 1.1},
  {"id": "country_jo", "q": "هل هو من الأردن؟", "attr": "country", "val": "الأردن", "w": 1.1},
  {"id": "country_kw", "q": "هل هو من الكويت؟", "attr": "country", "val": "الكويت", "w": 1.1},
  {"id": "country_iq", "q": "هل هو من العراق؟", "attr": "country", "val": "العراق", "w": 1.1},
  {"id": "country_ma", "q": "هل هو من المغرب؟", "attr": "country", "val": "المغرب", "w": 1.1},
  {"id": "age_young", "q": "هل هو شاب صغير في العشرينات؟", "attr": "age", "val": "شاب", "w": 1},
  {"id": "age_senior", "q": "هل هو كبير في السن؟", "attr": "age", "val": "كبير", "w": 1}
];
