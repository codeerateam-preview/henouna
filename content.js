/* هنونة — content model.
   Every word, price and image reference on the site comes from this one file.
   Placeholder data: phone, address and prices are for the demo and must be
   replaced with the client's real ones before the site goes live. */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HENOUNA = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    meta: {
      name: { ar: 'هنونة', en: 'Henouna' },
      full: { ar: 'هنونة · مطبخ بلدي على أصوله', en: 'Henouna · Country Kitchen' },
      tagline: { ar: 'مطبخ بلدي على أصوله', en: 'Real country cooking' },
      heroSub: {
        ar: 'مشاوي على الفحم، طواجن من الفرن الفلاحي، ومحشي ملفوف بإيد الستات.',
        en: 'Charcoal grill, village-oven tagines, and stuffed vegetables rolled by hand.'
      },
      statement: {
        ar: 'مِنْ طِينٍ وَحَطَبٍ وَسَمْنَةٍ بَلَدِيَّةٍ، طَلَعَ طَعْمٌ لَهُ أَصْلٌ وَاسْم.',
        en: 'Out of clay, firewood and country ghee came a taste with a name.'
      }
    },

    contact: {
      phone: '01012345678',
      phoneIntl: '+201012345678',
      whatsapp: '201012345678',
      email: 'info@henouna.com',
      address: { ar: 'شارع الهرم، الجيزة، مصر', en: 'Haram Street, Giza, Egypt' },
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Haram+Street+Giza+Egypt'
    },

    hours: {
      tz: 'Africa/Cairo',
      note: {
        ar: 'الدخول بأسبقية الحضور، من غير حجز.',
        en: 'Walk-ins only, no reservations.'
      },
      schedule: [
        { days: [6, 0, 1, 2, 3, 4], open: '12:00', close: '01:00', label: { ar: 'السبت – الخميس', en: 'Sat – Thu' } },
        { days: [5], open: '13:00', close: '02:00', label: { ar: 'الجمعة', en: 'Friday' } }
      ]
    },

    menu: {
      updated: '2026-12-13',
      tax: {
        ar: 'الأسعار بالجنيه المصري وشاملة ضريبة القيمة المضافة · يضاف رسم خدمة ١٢٪ داخل الصالة',
        en: 'Prices in Egyptian pounds, VAT included · 12% service charge for dine-in'
      },
      sections: [
        {
          id: 'grill', photo: 'dish-grill.svg',
          title: { ar: 'مشاوي عالفحم', en: 'Charcoal Grill' },
          items: [
            { ar: 'كفتة بلدي (ربع كيلو)', en: 'Country Kofta, quarter kilo', price: 210 },
            { ar: 'كفتة ضاني سبيشيال (ربع كيلو)', en: 'Special Lamb Kofta, quarter kilo', price: 265, badge: 'special' },
            { ar: 'كباب بلدي (ربع كيلو)', en: 'Country Kebab, quarter kilo', price: 320 },
            { ar: 'كباب ضاني (ربع كيلو)', en: 'Lamb Kebab, quarter kilo', price: 375 },
            { ar: 'ريش ضاني (ربع كيلو)', en: 'Lamb Chops, quarter kilo', price: 480 },
            { ar: 'شيش طاووق (ربع كيلو)', en: 'Shish Tawook, quarter kilo', price: 195 },
            { ar: 'نص فرخة مشوية', en: 'Half Grilled Chicken', price: 230 },
            { ar: 'سجق بلدي (ربع كيلو)', en: 'Country Sausage, quarter kilo', price: 225 },
            { ar: 'كبدة بلدي (ربع كيلو)', en: 'Country Liver, quarter kilo', price: 255 },
            { ar: 'حواوشي بلدي', en: 'Country Hawawshi', price: 110 },
            { ar: 'صينية هنونة (نص كيلو مشكل)', en: 'Henouna Platter, half kilo mixed', price: 1450, note: { ar: 'كباب، كفتة، سجق، كبدة، شيش', en: 'Kebab, kofta, sausage, liver, shish' } },
            { ar: 'صينية اللمة (كيلو مشكل)', en: 'Family Platter, one kilo mixed', price: 2750, note: { ar: 'مع رز فرح وسلطات', en: 'With wedding rice and salads' } }
          ]
        },
        {
          id: 'tagine', photo: 'dish-tagine.svg',
          title: { ar: 'طواجن الفرن', en: 'Oven Tagines' },
          items: [
            { ar: 'طاجن بامية باللحمة', en: 'Okra Tagine with Beef', price: 285 },
            { ar: 'طاجن عكاوي', en: 'Trotters Tagine', price: 465 },
            { ar: 'طاجن بصلية', en: 'Onion Tagine', price: 275 },
            { ar: 'طاجن فريك باللحمة', en: 'Green Wheat Tagine with Beef', price: 295 },
            { ar: 'طاجن سجق بلدي', en: 'Country Sausage Tagine', price: 255 },
            { ar: 'طاجن كوارع', en: 'Cow Feet Tagine', price: 395 },
            { ar: 'طاجن رقبة ضاني', en: 'Lamb Neck Tagine', price: 475, badge: 'new' },
            { ar: 'طاجن بطاطس باللحمة', en: 'Potato and Beef Tagine', price: 310 }
          ]
        },
        {
          id: 'mahshi', photo: 'dish-mahshi.svg',
          title: { ar: 'المحشي', en: 'Stuffed Vegetables' },
          items: [
            { ar: 'ورق عنب', en: 'Stuffed Vine Leaves', price: 95 },
            { ar: 'كرنب', en: 'Stuffed Cabbage', price: 85 },
            { ar: 'بتنجان وفلفل', en: 'Stuffed Aubergine and Pepper', price: 95 },
            { ar: 'كوسة', en: 'Stuffed Courgette', price: 95 },
            { ar: 'ممبار', en: 'Mombar', price: 125 },
            { ar: 'سرفيس محشي مشكل', en: 'Mixed Mahshi Platter', price: 250 },
            { ar: 'محشي محمر بالسمنة البلدية', en: 'Mahshi Fried in Country Ghee', price: 145, badge: 'special' }
          ]
        },
        {
          id: 'rice', photo: 'dish-fatta.svg',
          title: { ar: 'الرز والفتة', en: 'Rice and Fattah' },
          items: [
            { ar: 'رز أبيض', en: 'Plain Rice', price: 50 },
            { ar: 'رز شعيرية', en: 'Rice with Vermicelli', price: 50 },
            { ar: 'رز فرح بالزبيب والمكسرات', en: 'Wedding Rice with Raisins and Nuts', price: 100 },
            { ar: 'فتة لحمة', en: 'Fattah with Beef', price: 295 },
            { ar: 'فتة موزة', en: 'Fattah with Shank', price: 495, badge: 'special' },
            { ar: 'فتة كوارع', en: 'Fattah with Trotters', price: 335 },
            { ar: 'فتة نخاع', en: 'Fattah with Bone Marrow', price: 240 },
            { ar: 'فتة رقبة ضاني', en: 'Fattah with Lamb Neck', price: 475 }
          ]
        },
        {
          id: 'oven', photo: 'dish-bread.svg',
          title: { ar: 'الفرن الفلاحي', en: 'Village Oven' },
          items: [
            { ar: 'عيش بلدي من الفرن', en: 'Baladi Bread from the Oven', price: 10 },
            { ar: 'رقاق باللحمة', en: 'Roqaq with Beef', price: 195 },
            { ar: 'رقاق بالقشطة والزبد', en: 'Roqaq with Cream and Butter', price: 210 },
            { ar: 'أرز معمر باللبن والقشطة', en: 'Baked Rice with Milk and Cream', price: 165 },
            { ar: 'فطير مشلتت', en: 'Meshaltet Pastry', price: 120 }
          ]
        },
        {
          id: 'breakfast', photo: 'dish-bread.svg',
          title: { ar: 'الفطار البلدي', en: 'Country Breakfast' },
          items: [
            { ar: 'فول مدمس بالسمنة', en: 'Fava Beans in Country Ghee', price: 45 },
            { ar: 'طعمية (أربع حتت)', en: 'Taameya, four pieces', price: 30 },
            { ar: 'بسطرمة بالبيض', en: 'Basturma with Eggs', price: 95 },
            { ar: 'جبنة قريش بالزيت والزيتون', en: 'Cottage Cheese with Oil and Olives', price: 75 },
            { ar: 'بيض مقلي بالسمنة', en: 'Eggs Fried in Ghee', price: 40 },
            { ar: 'شكشوكة بلدي', en: 'Country Shakshuka', price: 70 },
            { ar: 'عسل نحل وقشطة', en: 'Honey and Cream', price: 85 }
          ]
        },
        {
          id: 'pigeon', photo: null,
          title: { ar: 'الحمام والبط', en: 'Pigeon and Duck' },
          items: [
            { ar: 'حمام محشي', en: 'Stuffed Pigeon', price: 210 },
            { ar: 'حمام بالقشطة', en: 'Pigeon with Cream', price: 235 },
            { ar: 'نص بطة', en: 'Half Duck', price: 445 },
            { ar: 'نص بطة ورق عنب', en: 'Half Duck with Vine Leaves', price: 530 },
            { ar: 'برام برج الحمام', en: 'Pigeon Tower Pot', price: 245, note: { ar: 'حمام ورز ومكسرات', en: 'Pigeon, rice and nuts' } }
          ]
        },
        {
          id: 'soup', photo: null,
          title: { ar: 'الشوربة', en: 'Soup' },
          items: [
            { ar: 'شوربة لسان عصفور', en: 'Orzo Soup', price: 45 },
            { ar: 'شوربة كوارع', en: 'Trotters Soup', price: 95 },
            { ar: 'شوربة عدس', en: 'Lentil Soup', price: 40 },
            { ar: 'شوربة فريك', en: 'Green Wheat Soup', price: 60 }
          ]
        },
        {
          id: 'salads', photo: null,
          title: { ar: 'السلطات والمخللات', en: 'Salads and Pickles' },
          items: [
            { ar: 'سلطة بلدي', en: 'Country Salad', price: 40 },
            { ar: 'طحينة', en: 'Tahini', price: 35 },
            { ar: 'بابا غنوج', en: 'Baba Ghanoush', price: 45 },
            { ar: 'سلطة خضراء', en: 'Green Salad', price: 40 },
            { ar: 'مخلل مشكل', en: 'Mixed Pickles', price: 25 },
            { ar: 'زيتون متبل', en: 'Marinated Olives', price: 35 }
          ]
        },
        {
          id: 'sweets', photo: 'dish-dessert.svg',
          title: { ar: 'حلو الست', en: 'Sweets' },
          items: [
            { ar: 'أم علي', en: 'Om Ali', price: 110, badge: 'special' },
            { ar: 'بسبوسة بالقشطة', en: 'Basbousa with Cream', price: 95 },
            { ar: 'رز بلبن', en: 'Rice Pudding', price: 60 },
            { ar: 'مهلبية بالمكسرات', en: 'Muhallebi with Nuts', price: 70 },
            { ar: 'كنافة بالقشطة', en: 'Konafa with Cream', price: 120 }
          ]
        },
        {
          id: 'drinks', photo: null,
          title: { ar: 'المشروبات', en: 'Drinks' },
          items: [
            { ar: 'شاي بلدي', en: 'Tea', price: 25 },
            { ar: 'شاي بالنعناع', en: 'Tea with Mint', price: 30 },
            { ar: 'قهوة تركي', en: 'Turkish Coffee', price: 35 },
            { ar: 'كركديه', en: 'Hibiscus', price: 30 },
            { ar: 'تمر هندي', en: 'Tamarind', price: 30 },
            { ar: 'عصير قصب', en: 'Sugarcane Juice', price: 35 },
            { ar: 'لبن رايب', en: 'Buttermilk', price: 30 }
          ]
        },
        {
          id: 'kids', photo: null,
          title: { ar: 'وجبة الأطفال', en: 'Kids Meal' },
          items: [
            { ar: 'وجبة كفتة مع رز وعصير', en: 'Kofta with Rice and Juice', price: 150 },
            { ar: 'وجبة فراخ مع بطاطس', en: 'Chicken with Fries', price: 140 }
          ]
        }
      ]
    },

    featured: [
      { photo: 'dish-grill.svg', price: 210, name: { ar: 'كفتة بلدي', en: 'Country Kofta' }, desc: { ar: 'لحمة مفرومة بالسكين، على الفحم، من غير أي حشو', en: 'Hand-chopped beef over charcoal, nothing added' } },
      { photo: 'dish-tagine.svg', price: 285, name: { ar: 'طاجن بامية', en: 'Okra Tagine' }, desc: { ar: 'بامية صغيرة وطماطم بلدي، تتشوى في الطين على نار هادية', en: 'Baby okra and country tomatoes, slow-cooked in clay' } },
      { photo: 'dish-mahshi.svg', price: 250, name: { ar: 'سرفيس محشي', en: 'Mixed Mahshi' }, desc: { ar: 'ورق عنب وكوسة وبتنجان، ملفوفين على الطريقة البلدية', en: 'Vine leaves, courgette and aubergine, rolled the village way' } },
      { photo: 'dish-fatta.svg', price: 495, name: { ar: 'فتة موزة', en: 'Fattah with Shank' }, desc: { ar: 'موزة ضاني مستوية في فرن الطين، على رز وعيش محمص', en: 'Lamb shank from the clay oven over rice and toasted bread' } },
      { photo: 'dish-bread.svg', price: 10, name: { ar: 'عيش من الفرن', en: 'Oven Bread' }, desc: { ar: 'عجين بيتخمر طول الليل، وبيتخبز قدامك في الفرن', en: 'Dough proved overnight, baked in front of you' } },
      { photo: 'dish-dessert.svg', price: 110, name: { ar: 'أم علي', en: 'Om Ali' }, desc: { ar: 'بالقشطة والمكسرات، من الفرن الفلاحي على طول', en: 'Cream and nuts, straight out of the village oven' } }
    ],

    gallery: [
      { photo: 'visit.svg', caption: { ar: 'الحوش بالليل', en: 'The courtyard at night' } },
      { photo: 'dish-grill.svg', caption: { ar: 'الشوي على الفحم', en: 'Over the charcoal' } },
      { photo: 'story.svg', caption: { ar: 'فرن الطين', en: 'The clay oven' } },
      { photo: 'dish-mahshi.svg', caption: { ar: 'سرفيس المحشي', en: 'The mahshi platter' } },
      { photo: 'dish-fatta.svg', caption: { ar: 'فتة الموزة', en: 'Shank fattah' } },
      { photo: 'dish-tagine.svg', caption: { ar: 'طاجن البامية', en: 'Okra tagine' } }
    ],

    i18n: {
      ar: {
        nav_menu: 'المنيو', nav_story: 'حكايتنا', nav_gallery: 'من عندنا', nav_visit: 'زورونا',
        btn_menu: 'شوف المنيو', btn_visit: 'مكاننا',
        h_menu: 'المنيو', h_story: 'حكايتنا', h_gallery: 'من عندنا', h_visit: 'زورونا',
        h_featured: 'أشهر أكلاتنا',
        menu_index: 'منيو هنونة', menu_updated: 'آخر تحديث',
        badge_new: 'جديد', badge_special: 'سبيشيال',
        story: [
          'من قرية صغيرة على طرف الدلتا، خرجت هنونة بوصفة واحدة بس: مفيش طعم بيتغيّر. الفرن اللي بنت فيه جدتها لسه واقف في نفس الحوش، وبيتولّع كل يوم بدري، والعجين بيتخمر طول الليل زي ما كان.',
          'اللي بيتقدّم على السفرة هو نفس اللي بيتقدّم في البيوت: لحمة بتتفرم بالسكين مش بالمكنة، سمنة بلدية مش زيت، وخضار بتتشتري من السوق الصبح ومبتتخزنش.',
          'مفيش حاجة هنا بتتعمل بسرعة. الطاجن بيقعد على النار ساعتين، والفتة بتتحمص حتة حتة، والعيش بيتخبز قدامك. لو استعجلنا، الطعم بيتغيّر، وده الحاجة الوحيدة اللي مبنسمحش بيها.'
        ],
        why_title: 'ليه هنونة',
        why: [
          { t: 'نار فحم، مش غاز', d: 'الشوي على الفحم البطيء، عشان الطعم يفضل جوه اللحمة.' },
          { t: 'سمنة بلدية', d: 'بنحمر وبنطبخ بالسمنة البلدي، زي بيوت البلد.' },
          { t: 'عجين كل يوم', d: 'العيش والرقاق بيتعملوا في الفرن الفلاحي كل يوم الصبح.' }
        ],
        story_sign: 'هنونة',
        story_sign_note: 'صاحبة المطبخ',
        gallery_hint: 'دوس على أي صورة تكبر',
        v_address: 'العنوان', v_hours: 'مواعيدنا', v_contact: 'للطلب والاستفسار',
        v_maps: 'افتح على الخريطة', v_whatsapp: 'اطلب على واتساب', v_call: 'اتصل بينا',
        open_now: 'مفتوح دلوقتي', closed_now: 'مقفول دلوقتي',
        closes_at: 'بيقفل', opens_at: 'بيفتح',
        hours_note: 'الدخول بأسبقية الحضور، من غير حجز.',
        footer_rights: '© 2026 هنونة. جميع الحقوق محفوظة.',
        footer_credits: 'مصادر الصور',
        lang_toggle: 'English',
        skip: 'اتخطى للمحتوى',
        menu_open: 'القايمة',
        close: 'قفل',
        currency: 'ج.م',
        item_badge_special: 'سبيشيال',
        updated_label: 'آخر تحديث للمنيو'
      },
      en: {
        nav_menu: 'Menu', nav_story: 'Our story', nav_gallery: 'Gallery', nav_visit: 'Visit us',
        btn_menu: 'See the menu', btn_visit: 'Find us',
        h_menu: 'Menu', h_story: 'Our story', h_gallery: 'Gallery', h_visit: 'Visit us',
        h_featured: 'Our famous dishes',
        menu_index: 'Henouna menu', menu_updated: 'Updated',
        badge_new: 'New', badge_special: 'Special',
        story: [
          'From a small village at the edge of the Delta, Henouna came out with one rule: the taste does not change. The clay oven her grandmother built still stands in the same yard, lit early every morning, with dough proved overnight the way it always was.',
          'What reaches the table is what reaches the table at home: beef chopped by knife rather than machine, country ghee rather than oil, vegetables bought at the market in the morning and never stored.',
          'Nothing here is rushed. The tagine sits on the fire for two hours, the fattah is toasted piece by piece, the bread is baked in front of you. Rushing it changes the taste, and that is the one thing we do not allow.'
        ],
        why_title: 'Why Henouna',
        why: [
          { t: 'Charcoal, not gas', d: 'Slow grilling over charcoal so the flavour stays inside the meat.' },
          { t: 'Country ghee', d: 'We fry and cook in country ghee, the way village kitchens do.' },
          { t: 'Fresh dough daily', d: 'Bread and roqaq are made in the village oven every morning.' }
        ],
        story_sign: 'Henouna',
        story_sign_note: 'The kitchen',
        gallery_hint: 'Tap a photo to enlarge it',
        v_address: 'Address', v_hours: 'Opening hours', v_contact: 'Order and enquiries',
        v_maps: 'Open in maps', v_whatsapp: 'Order on WhatsApp', v_call: 'Call us',
        open_now: 'Open now', closed_now: 'Closed now',
        closes_at: 'closes', opens_at: 'opens',
        hours_note: 'Walk-ins only, no reservations.',
        footer_rights: '© 2026 Henouna. All rights reserved.',
        footer_credits: 'Image credits',
        lang_toggle: 'العربية',
        skip: 'Skip to content',
        menu_open: 'Menu',
        close: 'Close',
        currency: 'EGP',
        item_badge_special: 'Special',
        updated_label: 'Menu updated'
      }
    }
  };
});
