import { LocationItem } from '../types';

export const initialLocations: LocationItem[] = [
  {
    id: 'loc-1',
    order: 1,
    titleEn: '1. Al Sayeda Nafisah Mosque',
    titleAr: '1. مسجد السيدة نفيسة',
    subtitleEn: 'The Start Point of El Ashraf Street Tour',
    subtitleAr: 'نقطة بداية جولة شارع الأشراف',
    descriptionEn: 'Al-Sayyida Nafisa bint Al-Hasan is a revered female scholar and descendant of Prophet Muhammad (PBUH). Her majestic shrine sits at the southern gateway of Cairo, marking the beginning of the legendary Avenue of the Descendants (Al-Ashraf Street).',
    descriptionAr: 'السيدة نفيسة بنت الحسن هي عالمة جليلة وسليلة بيت النبوة. يقع مسجدها الضخم في المدخل الجنوبي للقاهرة، ليشكل نقطة الانطلاق في طريق الأطهار (شارع الأشراف).',
    imageUrl: '/public/assets/aistudio/IMG-20261101-WA0019_b9ea31c7.jpg',
    coordinates: { x: 50, y: 10 },
    quizzes: [
      {
        id: 'q1-1',
        questionEn: 'Who is Al-Sayyida Nafisa related to?',
        questionAr: 'بمن ترتوي صلة القرابة للسيدة نفيسة؟',
        optionsEn: ['Prophet Muhammad (PBUH)', 'Caliph Omar', 'Sultan Qalawun', 'Salahuddin'],
        optionsAr: ['النبى محمد صلى الله عليه وسلم', 'الخليفة عمر بن الخطاب', 'السلطان قلاوون', 'صلاح الدين الأيوبي'],
        correctIndex: 0,
        explanationEn: 'She is a noble descendant of Prophet Muhammad through her grandfather Al-Hasan ibn Zayd.',
        explanationAr: 'هي سليلة آل بيت النبوة الشريف، وتنتسب للإمام الحسن بن زيد بن الحسن بن علي بن أبي طالب.'
      },
      {
        id: 'q1-2',
        questionEn: 'What position does this mosque hold on El Ashraf Street?',
        questionAr: 'ما هو موقع هذا المسجد في شارع الأشراف؟',
        optionsEn: ['The End Point', 'The Starting Point', 'The 5th Stop', 'The Middle Point'],
        optionsAr: ['نقطة النهاية', 'نقطة البداية', 'المحطة الخامسة', 'منتصف الشارع'],
        correctIndex: 1,
        explanationEn: 'It is the official starting point of the El Ashraf Street tour guide route.',
        explanationAr: 'هو نقطة البداية الرسمية لجولة شارع الأشراف.'
      },
      {
        id: 'q1-3',
        questionEn: 'Which famous Imam studied under her in Cairo?',
        questionAr: 'من هو الإمام الشهير الذي تلمذ على يدها في القاهرة؟',
        optionsEn: ['Imam Al-Shafi\'i', 'Imam Abu Hanifa', 'Imam Malik', 'Imam Ahmad'],
        optionsAr: ['الإمام الشافعي', 'الإمام أبو حنيفة', 'الإمام مالك', 'الإمام أحمد بن حنبل'],
        correctIndex: 0,
        explanationEn: 'Imam Al-Shafi\'i had a profound spiritual and scholarly bond with Al-Sayyida Nafisa.',
        explanationAr: 'كانت تربط الإمام الشافعي بالسيدة نفيسة رابطة علمية وروحية عظيمة.'
      }
    ]
  },
  {
    id: 'loc-2',
    order: 2,
    titleEn: '2. Dome of Ashraf Khalil Qalawun',
    titleAr: '2. قبة الأشرف قلاوون',
    subtitleEn: 'Mamluk Architectural Masterpiece',
    subtitleAr: 'تحفة معمارية مملوكية',
    descriptionEn: 'Built by Sultan Al-Ashraf Khalil son of Qalawun, this exquisite 13th-century funerary dome showcases remarkable stone carving, hexagonal windows, and Mamluk geometric genius.',
    descriptionAr: 'بناها السلطان الأشرف خليل بن قلاوون، وتعتبر هذه القبة الجنائزية الفريدة من القرن الثالث عشر تحفة في فنون العمارة والحجر والنقوش المملوكية.',
    imageUrl: '/public/assets/aistudio/IMG-20261101-WA0025_27895149.jpg',
    coordinates: { x: 30, y: 20 },
    quizzes: [
      {
        id: 'q2-1',
        questionEn: 'To which era does the Dome of Ashraf Khalil belong?',
        questionAr: 'إلى أي عصر تنتمي قبة الأشرف خليل؟',
        optionsEn: ['Mamluk Era', 'Fatimid Era', 'Ottoman Era', 'Umayyad Era'],
        optionsAr: ['العصر المملوكي', 'العصر الفاطمي', 'العصر العثماني', 'العصر الأموي'],
        correctIndex: 0,
        explanationEn: 'It belongs to the Mamluk Sultanate period known for intricate masonry.',
        explanationAr: 'تنتمي لعصر الدولة المملوكية الشهيرة ببراعة فنون البناء.'
      },
      {
        id: 'q2-2',
        questionEn: 'Who built this monument?',
        questionAr: 'من هو باني هذا الأثر؟',
        optionsEn: ['Al-Ashraf Khalil', 'Baybars', 'Barquq', 'Al-Nasir Muhammad'],
        optionsAr: ['الأشرف خليل', 'بيبرس', 'برقوق', 'الناصر محمد'],
        correctIndex: 0,
        explanationEn: 'It was commissioned by Sultan Al-Ashraf Khalil.',
        explanationAr: 'أمر ببنائها السلطان الأشرف خليل بن قلاوون.'
      },
      {
        id: 'q2-3',
        questionEn: 'What distinctive feature adorns its upper structure?',
        questionAr: 'ما هي الميزة البارزة في تكوينها العلوي؟',
        optionsEn: ['Hexagonal window patterns', 'A giant steel spire', 'Glass pyramid', 'Wooden minaret'],
        optionsAr: ['فتحات سداسية الشكل', 'برج فولاذي عملاق', 'هرم زجاجي', 'مئذنة خشبية'],
        correctIndex: 0,
        explanationEn: 'It features unique hexagonal windows arranged artistically across the facade.',
        explanationAr: 'تتميز بوجود فتحات نوافذ سداسية فريدة ومرتبة بدقة.'
      }
    ]
  },
  {
    id: 'loc-3',
    order: 3,
    titleEn: '3. Dome of Fatima Khatun',
    titleAr: '3. قبة فاطمة خاتون',
    subtitleEn: 'Royal Seljuk-Mamluk Mausoleum',
    subtitleAr: 'ضريح سلجوقي مملوكي ملكي',
    descriptionEn: 'Fatima Khatun was the wife of Sultan Al-Mansur Qalawun. Her mausoleum exhibits majestic double-domed architecture and serene courtyard staircases.',
    descriptionAr: 'فاطمة خاتون هي زوجة السلطان المنصور قلاوون. يضم ضريحها عمارة مزدوجة القباب وسلالم فناء ساحرة.',
    imageUrl: '/public/assets/aistudio/IMG-20261020-WA0027_e8883556.jpg',
    coordinates: { x: 70, y: 30 },
    quizzes: [
      {
        id: 'q3-1',
        questionEn: 'Who was Fatima Khatun to Sultan Qalawun?',
        questionAr: 'ما هي صلة فاطمة خاتون بالسلطان قلاوون؟',
        optionsEn: ['His Wife', 'His Sister', 'His Mother', 'His Daughter'],
        optionsAr: ['زوجته', 'أخته', 'والدته', 'ابنته'],
        correctIndex: 0,
        explanationEn: 'Fatima Khatun was the respected wife of Sultan Al-Mansur Qalawun.',
        explanationAr: 'فاطمة خاتون كانت زوجة السلطان المنصور قلاوون المحترمة.'
      },
      {
        id: 'q3-2',
        questionEn: 'What architectural style characterizes her mausoleum?',
        questionAr: 'ما هو الطراز المعماري المميز لضريحها؟',
        optionsEn: ['Seljuk-Mamluk transition', 'Modern Brutalism', 'Baroque', 'Gothic Revival'],
        optionsAr: ['الطراز السلجوقي المملوكي', 'الوحشية الحديثة', 'الباروك', 'القوطي الحديث'],
        correctIndex: 0,
        explanationEn: 'Her mausoleum reflects refined Seljuk-Mamluk architectural influences.',
        explanationAr: 'يعكس ضريحها التأثيرات المعمارية السلجوقية والمملوكية الرفيعة.'
      },
      {
        id: 'q3-3',
        questionEn: 'What surrounds the courtyard leading up to the structure?',
        questionAr: 'ما الذي يحيط بالفناء المؤدي إلى البناء؟',
        optionsEn: ['Grand stone staircases and planters', 'Modern elevators', 'Neon lights', 'Glass walls'],
        optionsAr: ['سلالم حجرية ضخمة وأحواض نباتات', 'مصاعد حديثة', 'أضواء نيون', 'جدران زجاجية'],
        correctIndex: 0,
        explanationEn: 'Graceful stone steps and verdant trees frame the entry courtyard.',
        explanationAr: 'تزين الدرجات الحجرية والأشجار الفناء المؤدي للموقع.'
      }
    ]
  },
  {
    id: 'loc-4',
    order: 4,
    titleEn: '4. Maqam Muhammad ibn Sirin',
    titleAr: '4. مقام محمد بن سيرين',
    subtitleEn: 'The Legendary Dream Interpreter',
    subtitleAr: 'مفسر الأحلام الشهير',
    descriptionEn: 'Muhammad ibn Sirin was a pious Muslim ascetic and renowned master of dream interpretation in Islamic tradition. His shrine on El Ashraf Street is a place of serene contemplation.',
    descriptionAr: 'محمد بن سيرين هو العالم الزاهد وإمام تفسير الأحلام في التراث الإسلامي. ضريحه في شارع الأشراف واحة للسكينة والتأمل.',
    imageUrl: '/public/assets/aistudio/IMG-20261101-WA0028_4643a064.jpg',
    coordinates: { x: 40, y: 40 },
    quizzes: [
      {
        id: 'q4-1',
        questionEn: 'What is Muhammad ibn Sirin most famous for in Islamic history?',
        questionAr: 'بماذا اشتهر محمد بن سيرين في التاريخ الإسلامي؟',
        optionsEn: ['Dream interpretation and piety', 'Naval warfare', 'Astronomy', 'Poetry'],
        optionsAr: ['تفسير الأحلام والورع', 'الحروب البحرية', 'علم الفلك', 'الشعر'],
        correctIndex: 0,
        explanationEn: 'He is universally renowned as the master of dream interpretation (Ta\'beer al-Ru\'ya).',
        explanationAr: 'اشتهر عالمياً بكونه إماماً في علم تفسير الرؤى والأحلام.'
      },
      {
        id: 'q4-2',
        questionEn: 'What color accents decorate the exterior facade of this maqam?',
        questionAr: 'ما هي الألوان التي تزين واجهة هذا المقام الخارجية؟',
        optionsEn: ['Green and beige stone stripes', 'Bright red and yellow', 'All black marble', 'Pink neon'],
        optionsAr: ['خطوط حجرية خضراء وبيج', 'أحمر وأصفر فاقع', 'رخام أسود بالكامل', 'نيون وردي'],
        correctIndex: 0,
        explanationEn: 'It features iconic green and beige horizontal stone bands.',
        explanationAr: 'تتميز واجهته بالخطوط الأفقية المميزة باللونين الأخضر والبيج.'
      },
      {
        id: 'q4-3',
        questionEn: 'Which street houses this revered maqam?',
        questionAr: 'أي شارع يضم هذا المقام المبارك؟',
        optionsEn: ['El Ashraf Street', 'Tahrir Street', 'Al-Muizz Street', 'Abbasia Street'],
        optionsAr: ['شارع الأشراف', 'شارع التحرير', 'شارع المعز', 'شارع العباسية'],
        correctIndex: 0,
        explanationEn: 'It is a key stop along the El Ashraf Street tour.',
        explanationAr: 'هو محطة أساسية على طول جولة شارع الأشراف.'
      }
    ]
  },
  {
    id: 'loc-5',
    order: 5,
    titleEn: '5. Al Sayeda Ruqayya Mosque',
    titleAr: '5. مسجد السيدة رقية',
    subtitleEn: 'Sanctuary of Peace and Devotion',
    subtitleAr: 'واحة السلام والتقديس',
    descriptionEn: 'Named after Sayyida Ruqayya, daughter of Ali ibn Abi Talib, this shrine features an imposing fluted brick dome and intricate woodwork.',
    descriptionAr: 'سُمي نسبة للسيدة رقية بنت علي بن أبي طالب رضي الله عنهما. يتميز بقبة ضخمة من الآجر المحزز وأعمال خشبية بديعة.',
    imageUrl: '/public/assets/aistudio/IMG-20261101-WA0016_73275067.jpg',
    coordinates: { x: 60, y: 50 },
    quizzes: [
      {
        id: 'q5-1',
        questionEn: 'Who is Al-Sayyida Ruqayya?',
        questionAr: 'من هي السيدة رقية؟',
        optionsEn: ['Daughter of Ali ibn Abi Talib', 'A Mamluk Queen', 'An Abbasid Princess', 'A Fatimid Poet'],
        optionsAr: ['ابنة علي بن أبي طالب', 'ملكة مملوكية', 'أميرة عباسية', 'شاعرة فاطمية'],
        correctIndex: 0,
        explanationEn: 'She is revered as the daughter of Imam Ali ibn Abi Talib.',
        explanationAr: 'هي ابنة الإمام علي بن أبي طالب رضي الله عنه.'
      },
      {
        id: 'q5-2',
        questionEn: 'What type of dome covers this sanctuary?',
        questionAr: 'ما نوع القبة التي تغطي هذا الضريح؟',
        optionsEn: ['Fluted brick ribbed dome', 'Glass geodesic dome', 'Copper pyramid', 'Concrete shell'],
        optionsAr: ['قبة أجرية محززة (مضلعة)', 'قبة جيوديسية زجاجية', 'هرم نحاسي', 'قشرة خرسانية'],
        correctIndex: 0,
        explanationEn: 'The sanctuary is crowned by a striking ribbed brick dome characteristic of medieval Cairo.',
        explanationAr: 'تتوج الضريح قبة أجرية مضلعة ومميزة تعود للعصور الوسيلة بالقاهرة.'
      },
      {
        id: 'q5-3',
        questionEn: 'What vibe does the courtyard impart to visitors?',
        questionAr: 'ما هو الانطباع الذي يتركه الفناء في نفوس الزوار؟',
        optionsEn: ['Serene spiritual contemplation', 'Busy noisy market', 'Industrial factory', 'Sports stadium'],
        optionsAr: ['تأمل روحي هادئ', 'سوق صاخب', 'مصنع صناعي', 'ملعب رياضي'],
        correctIndex: 0,
        explanationEn: 'Visitors experience deep peace and spiritual reflection.',
        explanationAr: 'يشعر الزوار بالسلام العميق والتأمل الروحي.'
      }
    ]
  },
  {
    id: 'loc-6',
    order: 6,
    titleEn: '6. Dome of Al-Ja\'fari and Atika',
    titleAr: '6. قبة الجعفري وعاتكة',
    subtitleEn: 'Twin Domes of Early Ahl al-Bayt',
    subtitleAr: 'القببتان التوأمان لآل البيت',
    descriptionEn: 'These twin brick domes shelter the shrines of Atika bint Zayd and Muhammad al-Ja\'fari, grandson of Imam Ja\'far al-Sadiq. They represent some of the oldest surviving shrines on the street.',
    descriptionAr: 'تضم هاتان القببتان ضريحي عاتكة بنت زيد ومحمد الجعفري حفيد الإمام جعفر الصادق. وتعد من أقدم الأضرحة الصامدة في الشارع.',
    imageUrl: '/public/assets/aistudio/IMG-20261101-WA0017_2f5e1c2e.jpg',
    coordinates: { x: 35, y: 60 },
    quizzes: [
      {
        id: 'q6-1',
        questionEn: 'Whose shrines are sheltered by these twin domes?',
        questionAr: 'من الضريحان اللذان تحميهما هاتان القببتان التوأمان؟',
        optionsEn: ['Atika bint Zayd and Muhammad al-Ja\'fari', 'Qalawun and Baybars', 'Ibn Battuta and Ibn Khaldun', 'Salahuddin and Al-Kamil'],
        optionsAr: ['عاتكة بنت زيد ومحمد الجعفري', 'قلاوون وبيبرس', 'ابن بطوطة وابن خلدون', 'صلاح الدين والكامل'],
        correctIndex: 0,
        explanationEn: 'They shelter Atika bint Zayd and Muhammad al-Ja\'fari.',
        explanationAr: 'تؤوي ضريحي عاتكة بنت زيد ومحمد الجعفري.'
      },
      {
        id: 'q6-2',
        questionEn: 'What material predominantly forms the exterior of these domes?',
        questionAr: 'ما هي المادة الأساسية لتكوين القباب من الخارج؟',
        optionsEn: ['Ancient baked brick', 'Polished chrome', 'Yellow plastic', 'Poured concrete'],
        optionsAr: ['الآجر المحروق القديم', 'الكروم المصقول', 'البلاستيك الأصفر', 'الخرسانة المسلحة'],
        correctIndex: 0,
        explanationEn: 'They are built from historic durable baked red brick.',
        explanationAr: 'بنيت من الآجر الأحمر التاريخي المتين.'
      },
      {
        id: 'q6-3',
        questionEn: 'How do these domes rank in age along El Ashraf Street?',
        questionAr: 'كيف تصنف هذه القباب من حيث القدم في شارع الأشراف؟',
        optionsEn: ['Among the oldest surviving structures', 'Built last year', 'Twentieth century modern', 'Ottoman revival only'],
        optionsAr: ['من أقدم الأبنية الباقية', 'بنيت العام الماضي', 'حديثة القرن العشرين', 'إحياء عثماني فقط'],
        correctIndex: 0,
        explanationEn: 'They are among the most ancient surviving historical landmarks on the avenue.',
        explanationAr: 'تعد من أقدم المعالم التاريخية الباقية على طول الشارع.'
      }
    ]
  },
  {
    id: 'loc-7',
    order: 7,
    titleEn: '7. Dome of Shajarat al-Durr',
    titleAr: '7. قبة شجرة الدر',
    subtitleEn: 'Mausoleum of the Sultana',
    subtitleAr: 'ضريح السلطانة الفريدة',
    descriptionEn: 'Shajarat al-Durr was the first female Muslim ruler of Egypt during the Mamluk transition. Her exquisite domed mausoleum features the famous wooden mihrab decorated with glass mosaics.',
    descriptionAr: 'شجرة الدر هي أول حاكمة مسلمة لمصر في عصر الانتقال للمماليك. يتميز ضريحها بمحراب خشبي فريد مرصع بفسيفساء الزجاج.',
    imageUrl: '/public/assets/aistudio/IMG-20261101-WA0018_3f872cb0.jpg',
    coordinates: { x: 65, y: 70 },
    quizzes: [
      {
        id: 'q7-1',
        questionEn: 'Who was Shajarat al-Durr in Egyptian history?',
        questionAr: 'من هي شجرة الدر في تاريخ مصر؟',
        optionsEn: ['The first female Muslim ruler of Egypt', 'A famous painter', 'An Andalusian traveler', 'A Fatimid caliph'],
        optionsAr: ['أول حاكمة مسلمة لمصر', 'رسامة شهيرة', 'رحالة أندلسية', 'خليفة فاطمي'],
        correctIndex: 0,
        explanationEn: 'Shajarat al-Durr ruled Egypt during a pivotal historical juncture.',
        explanationAr: 'حكمت شجرة الدر مصر في منعطف تاريخي حاسم.'
      },
      {
        id: 'q7-2',
        questionEn: 'What rare artistic treasure is found inside her mausoleum?',
        questionAr: 'ما هي التحفة الفنية النادرة الموجودة داخل ضريحها؟',
        optionsEn: ['A wooden mihrab with glass mosaics', 'A diamond throne', 'A gold sarcophagus', 'A silk carpet map'],
        optionsAr: ['محراب خشبي بفسيفساء الزجاج', 'عرش من الماس', 'تابوت من الذهب', 'خريطة من السجاد الحريري'],
        correctIndex: 0,
        explanationEn: 'Her mausoleum houses a celebrated wooden mihrab inlaid with glittering glass mosaics.',
        explanationAr: 'يضم ضريحها محراباً خشبياً شهيراً مطعماً بفسيفساء الزجاج المتلألئة.'
      },
      {
        id: 'q7-3',
        questionEn: 'Which dynasty\'s beginning did her reign coincide with?',
        questionAr: 'مع بداية أي دولة تزامن حكمها؟',
        optionsEn: ['The Mamluk Sultanate', 'The Umayyad Caliphate', 'The British Protectorate', 'The French Republic'],
        optionsAr: ['دولة المماليك', 'الخلافة الأموية', 'الحماية البريطانية', 'الجمهورية الفرنسية'],
        correctIndex: 0,
        explanationEn: 'Her rule marked the genesis of the Mamluk era in Egypt.',
        explanationAr: 'مثل حكمها بداية العصر المملوكي في مصر.'
      }
    ]
  },
  {
    id: 'loc-8',
    order: 8,
    titleEn: '8. Al Sayeda Sakina Mosque',
    titleAr: '8. مسجد السيدة سكينة',
    subtitleEn: 'Daughter of Al-Hussein',
    subtitleAr: 'كريمة الإمام الحسين عليه السلام',
    descriptionEn: 'Sayyida Sakina, daughter of Imam Al-Hussein and great-granddaughter of the Prophet, is celebrated for her wisdom, eloquence, and nobility. Her mosque is adorned with festive lights and banners.',
    descriptionAr: 'السيدة سكينة بنت الإمام الحسين وحفيدة النبي، عُرفت بالحكمة والفصاحة والشرف. يتزين مسجدها بالأنوار والرايات الاحتفالية.',
    imageUrl: '/public/assets/aistudio/IMG-20261020-WA0087_7b35a055.jpg',
    coordinates: { x: 45, y: 80 },
    quizzes: [
      {
        id: 'q8-1',
        questionEn: 'Whose daughter was Al-Sayyida Sakina?',
        questionAr: 'من هو والد السيدة سكينة؟',
        optionsEn: ['Imam Al-Hussein', 'Imam Ali', 'Caliph Uthman', 'Amr ibn al-Aas'],
        optionsAr: ['الإمام الحسين', 'الإمام علي', 'الخليفة عثمان', 'عمرو بن العاص'],
        correctIndex: 0,
        explanationEn: 'She was the beloved daughter of Imam Al-Hussein ibn Ali.',
        explanationAr: 'هي ابنة الإمام الحسين بن علي رضي الله عنهما.'
      },
      {
        id: 'q8-2',
        questionEn: 'What festive elements often decorate this mosque during mawlid seasons?',
        questionAr: 'ما هي العناصر الاحتفالية التي تزين هذا المسجد في مواسم الموالد؟',
        optionsEn: ['Hanging lanterns and colorful banners', 'Ice sculptures', 'Balloon arches', 'Digital LED screens'],
        optionsAr: ['فوانيس معلقة ورايات ملونة', 'منحوتات ثلجية', 'أقواس بالونات', 'شاشات إلكترونية'],
        correctIndex: 0,
        explanationEn: 'Traditional glowing lanterns, chandeliers, and banners create a vibrant spiritual atmosphere.',
        explanationAr: 'تضفي الفوانيس والشنابر والرايات جوًا روحانيًا نابضًا بالحياة.'
      },
      {
        id: 'q8-3',
        questionEn: 'What character trait was Sayyida Sakina renowned for?',
        questionAr: 'ما هي الصفة التي اشتهرت بها السيدة سكينة؟',
        optionsEn: ['Eloquence, dignity, and noble wisdom', 'Military generalship', 'Ship navigation', 'Architecture'],
        optionsAr: ['الفصاحة والوقار والحكمة النبيلة', 'القيادة العسكرية', 'الملاحة البحرية', 'الهندسة المعمارية'],
        correctIndex: 0,
        explanationEn: 'She was renowned across Arabia for her exceptional dignity, eloquence, and sharp intellect.',
        explanationAr: 'اشتهرت بوقارها وفصاحتها ورجاحة عقلها.'
      }
    ]
  },
  {
    id: 'loc-9',
    order: 9,
    titleEn: '9. Sidi Muhammad al-Anwar Mosque',
    titleAr: '9. مسجد سيدي محمد الأنور',
    subtitleEn: 'Brother of Al-Hasan Al-Anwar',
    subtitleAr: 'شقيق الإمام حسن الأنور',
    descriptionEn: 'Muhammad al-Anwar is a revered descendant of the Prophet\'s household. The mosque features traditional inscription boards and historic green-and-white facades.',
    descriptionAr: 'محمد الأنور هو أحد الأجلاء من سلالة آل البيت الطاهرين. يتميز المسجد بلوحات إرشادية تاريخية وواجهات خضراء وبيضاء.',
    imageUrl: '/public/assets/aistudio/IMG-20261031-WA0035_1fc42324.jpg',
    coordinates: { x: 55, y: 90 },
    quizzes: [
      {
        id: 'q9-1',
        questionEn: 'Who is Muhammad al-Anwar related to?',
        questionAr: 'بمن يتصل نسب سيدي محمد الأنور؟',
        optionsEn: ['The Prophetic household (Ahl al-Bayt)', 'The Roman Caesars', 'The Pharaohs', 'The Crusaders'],
        optionsAr: ['آل بيت النبوة الطاهرين', 'قياصرة الروم', 'الفراعنة', 'الصليبيين'],
        correctIndex: 0,
        explanationEn: 'He is a direct noble descendant of the Ahl al-Bayt.',
        explanationAr: 'هو سليل شريف من آل البيت الأطهار.'
      },
      {
        id: 'q9-2',
        questionEn: 'What color scheme highlights the exterior signage of this shrine?',
        questionAr: 'ما هي الألوان التي تبرزها اللوحة التعريفية الخارجية لهذا المقام؟',
        optionsEn: ['Green text on white marble boards', 'Neon pink on black', 'Yellow on orange', 'Silver on gold'],
        optionsAr: ['نصوص خضراء على ألواح رخامية بيضاء', 'نيون وردي على أسود', 'أصفر على برتقالي', 'فضي على ذهبي'],
        correctIndex: 0,
        explanationEn: 'Classic green calligraphy on white boards marks the entrance.',
        explanationAr: 'تتميز اللوحة الخارجية بخط عربي أخضر أصيل على خلفية بيضاء.'
      },
      {
        id: 'q9-3',
        questionEn: 'What is the general ambiance of the surrounding neighborhood?',
        questionAr: 'كيف تصف الأجواء العامة للحي المحيط؟',
        optionsEn: ['Historic, soulful, and deeply welcoming', 'Cold and industrial', 'Deserted wilderness', 'A modern tech park'],
        optionsAr: ['تاريخية عريقة وروحانية ودافئة', 'باردة وصناعية', 'برية مهجورة', 'منطقة تكنولوجية حديثة'],
        correctIndex: 0,
        explanationEn: 'The area exudes historic Cairene warmth and spiritual heritage.',
        explanationAr: 'تفيض المنطقة بالدفء القاهري التاريخي والتراث الروحي العريق.'
      }
    ]
  },
  {
    id: 'loc-10',
    order: 10,
    titleEn: '10. Sabil of Umm Abbas',
    titleAr: '10. سبيل أم عباس',
    subtitleEn: 'The Grand End Point of El Ashraf Street',
    subtitleAr: 'محطة الختام الكبرى لشارع الأشراف',
    descriptionEn: 'Commissioned by Boshlam Qadin (mother of Khedive Abbas Helmy I), this magnificent Ottoman-era sabil (public water dispensary) features exquisite marble carvings, ornate bronze grills, and rich Islamic motifs, marking the glorious end point of our tour.',
    descriptionAr: 'أمرت بنشائه بوشلام قادين (والدة الخديوي عباس حلمي الأول). يتميز هذا السبيل العثماني الفخم بنقوش رخامية بديعة وشرفات نحاسية مزخرفة، ليشكل محطة الختام المجيدة لجولتنا.',
    imageUrl: '/public/assets/aistudio/IMG-20261031-WA0049_9b2557d3.jpg',
    coordinates: { x: 50, y: 98 },
    quizzes: [
      {
        id: 'q10-1',
        questionEn: 'What is a "Sabil" in Islamic architecture?',
        questionAr: 'ما هو "السبيل" في العمارة الإسلامية؟',
        optionsEn: ['A public charity water dispensary', 'A cavalry stable', 'A royal fortress', 'A marketplace'],
        optionsAr: ['مبنى خيري لتسبيْل وتوزيع المياه على العامة', 'اسطبل خيول', 'قلعة ملكية', 'سوق تجاري'],
        correctIndex: 0,
        explanationEn: 'A sabil was a charitable institution established to provide free drinking water to travelers and the public.',
        explanationAr: 'السبيل هو مؤسسة خيرية أُنشئت لتوفير ماء الشرب المجاني للمارة والعموم.'
      },
      {
        id: 'q10-2',
        questionEn: 'Who commissioned the Sabil of Umm Abbas?',
        questionAr: 'من التي أمرت بإنشاء سبيل أم عباس؟',
        optionsEn: ['Boshlam Qadin (Mother of Abbas I)', 'Shajarat al-Durr', 'Queen Victoria', 'Cleopatra'],
        optionsAr: ['بوشلام قادين (والدة الخديوي عباس الأول)', 'شجرة الدر', 'الملكة فيكتوريا', 'كليوباترا'],
        correctIndex: 0,
        explanationEn: 'It was built by the mother of Khedive Abbas Helmy I in the 19th century.',
        explanationAr: 'أمرت ببنائه والدة الخديوي عباس حلمي الأول في القرن التاسع عشر.'
      },
      {
        id: 'q10-3',
        questionEn: 'What position does this monument hold on our tour route?',
        questionAr: 'ما هو موقع هذا الأثر في خط سير جولتنا؟',
        optionsEn: ['The grand final end point (Stop 10)', 'The starting point', 'The 3rd stop', 'An optional detour'],
        optionsAr: ['المحطة النهائية الكبرى (رقم 10)', 'نقطة البداية', 'المحطة الثالثة', 'محطة جانبية اختيارية'],
        correctIndex: 0,
        explanationEn: 'It marks the glorious final destination of El Ashraf Street tour.',
        explanationAr: 'يشكل المحطة الختامية المجيدة لرحلتنا في شارع الأشراف.'
      }
    ]
  }
];
