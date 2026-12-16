import { LocationItem } from '../types';
import { ASSETS } from './assetManifest';

export const initialLocations: LocationItem[] = [
  {
    id: 'loc-1',
    order: 1,
    titleEn: '1. Al-Sayyida Nafisa Mosque',
    titleAr: '1. مسجد السيدة نفيسة',
    subtitleEn: 'Gateway of El Ashraf Street · Shrine of Nafisa al-Ilm',
    subtitleAr: 'بوابة شارع الأشراف · مقام نفيسة العلم',
    eraEn: 'Burial 208 AH / 824 CE · Current Edifice 1897 CE',
    eraAr: 'الدفن ٢٠٨ هـ / ٨٢٤ م · البناء القائم ١٨٩٧ م',
    patronEn: 'Governor Ubayd Allah ibn al-Sari (first tomb) · Khedive Abbas Helmy II (1897 rebuild)',
    patronAr: 'الوالي عبيد الله بن السري (أول بناء) · الخديوي عباس حلمي الثاني (إعادة البناء ١٨٩٧ م)',
    architectureEn: 'Neo-Mamluk ablaq striped stone facade, twin portal arches, historic shrine chamber',
    architectureAr: 'واجهة حجرية مشهرة بنظام الأبلق المملوكي الجديد، بوابة مزدوجة، ومقصورة ضريحية تاريخية',
    sourceNoteEn: 'Sources: Egyptian Ministry of Tourism & Antiquities · Ministry of Awqaf · Archnet',
    sourceNoteAr: 'المصادر: وزارة السياحة والآثار المصرية · وزارة الأوقاف · أركنت (Archnet)',
    descriptionEn: 'Sayyida Nafisa bint al-Hasan al-Anwar (762–824 CE), great-granddaughter of Imam al-Hasan ibn Ali and revered hadith scholar known as "Nafisa al-Ilm," settled in Cairo where Imam al-Shafi\'i studied under her. Following her passing in 824 CE, Abbasid governor Ubayd Allah ibn al-Sari erected the first mausoleum over her grave. Later restored by the Fatimids and Abd al-Rahman Katkhuda, the present mosque was reconstructed in 1897 CE under Khedive Abbas Helmy II, anchoring the southern start of El Ashraf Street.',
    descriptionAr: 'السيدة نفيسة بنت الحسن الأنور (١٤٥–٢٠٨ هـ / ٧٦٢–٨٢٤ م) سليلة الإمام الحسن بن علي والعالمة الزاهدة الملقبة بـ«نفيسة العلم»، وقد قدمت إلى مصر وتتلمذ وقرأ عليها الإمام الشافعي. بعد وفاتها سنة ٢٠٨ هـ بنى والي مصر العباسي عبيد الله بن السري أول ضريح على قبرها، ثم جُدد في العصر الفاطمي وعصر الأمير عبد الرحمن كتخدا، وأُعيد تشييد المسجد الحالي سنة ١٨٩٧ م في عهد الخديوي عباس حلمي الثاني ليكون نقطة البداية لمسار شارع الأشراف.',
    imageUrl: ASSETS.images.loc1,
    coordinates: { x: 50, y: 10 },
    quizzes: [
      {
        id: 'q1-1',
        questionEn: 'In which year did Sayyida Nafisa pass away in Cairo?',
        questionAr: 'في أي عام توفيت السيدة نفيسة رضي الله عنها في القاهرة؟',
        optionsEn: ['824 CE (208 AH)', '1133 CE (527 AH)', '1250 CE (648 AH)', '1867 CE (1284 AH)'],
        optionsAr: ['٨٢٤ م (٢٠٨ هـ)', '١١٣٣ م (٥٢٧ هـ)', '١٢٥٠ م (٦٤٨ هـ)', '١٨٦٧ م (١٢٨٤ هـ)'],
        correctIndex: 0,
        explanationEn: 'Historical sources record that Sayyida Nafisa died in Ramadan 208 AH (824 CE) and was buried in her residence in Cairo.',
        explanationAr: 'تُجمع المصادر التاريخية على وفاة السيدة نفيسة في رمضان سنة ٢٠٨ هـ (٨٢٤ م) ودفنها في دارها بالقاهرة.'
      },
      {
        id: 'q1-2',
        questionEn: 'Who erected the first documented mausoleum over Sayyida Nafisa\'s tomb?',
        questionAr: 'من الذي شيد أول بناء موثق على ضريح السيدة نفيسة؟',
        optionsEn: ['Abbasid governor Ubayd Allah ibn al-Sari', 'Sultan Qalawun', 'Sultana Shajarat al-Durr', 'Sultan Baybars'],
        optionsAr: ['الوالي العباسي عبيد الله بن السري', 'السلطان قلاوون', 'السلطانة شجرة الدر', 'السلطان بيبرس'],
        correctIndex: 0,
        explanationEn: 'Governor Ubayd Allah ibn al-Sari built the first formal structure over her grave in the 9th century CE after Egyptians asked that she remain buried in Cairo.',
        explanationAr: 'بنى الوالي العباسي عبيد الله بن السري أول قبة وضريح على قبرها في القرن الثالث الهجري استجابةً لرغبة أهل مصر في بقائها بالقاهرة.'
      },
      {
        id: 'q1-3',
        questionEn: 'Under whose reign was the current late-19th-century mosque complex rebuilt in 1897 CE?',
        questionAr: 'في عهد من أُعيد بناء المسجد الحالي عام ١٨٩٧ م؟',
        optionsEn: ['Khedive Abbas Helmy II', 'Caliph al-Hakim', 'Sultan Barquq', 'Muhammad Ali Pasha'],
        optionsAr: ['الخديوي عباس حلمي الثاني', 'الخليفة الحاكم بأمر الله', 'السلطان برقوق', 'محمد علي باشا'],
        correctIndex: 0,
        explanationEn: 'After a fire damaged the earlier Ottoman-era complex, Khedive Abbas Helmy II commissioned the comprehensive reconstruction completed in 1897 CE.',
        explanationAr: 'بعد تعرض المبنى القديم لحريق، أمر الخديوي عباس حلمي الثاني بإعادة تشييده بالكامل واكتمل البناء عام ١٨٩٧ م.'
      }
    ]
  },
  {
    id: 'loc-2',
    order: 2,
    titleEn: '2. Dome of Al-Ashraf Khalil ibn Qalawun',
    titleAr: '2. قبة الأشرف بن قلاوون',
    subtitleEn: 'Bahri Mamluk Royal Mausoleum · Namesake of El Ashraf Street',
    subtitleAr: 'ضريح مملوكي بحري · سبب تسمية شارع الأشراف',
    eraEn: 'Bahri Mamluk Era · 687 AH / 1288 CE',
    eraAr: 'العصر المملوكي البحري · ٦٨٧ هـ / ١٢٨٨ م',
    patronEn: 'Sultan Al-Ashraf Salah al-Din Khalil ibn Qalawun',
    patronAr: 'السلطان الأشرف صلاح الدين خليل بن قلاوون',
    architectureEn: 'Square cut-stone base with stepped crenellations, muqarnas pendentives, pierced octagonal brick drum, pointed dome',
    architectureAr: 'مربع حجري سفلي بشرفات مسننة، مقرنصات انتقالية، رقبة مثمنة من الآجر بنوافذ جصية مفرغة، وقبة مدببة',
    sourceNoteEn: 'Sources: Egyptian Ministry of Tourism & Antiquities · Athar Lina · Archnet',
    sourceNoteAr: 'المصادر: وزارة السياحة والآثار المصرية · مبادرة أثر لنا · أركنت (Archnet)',
    descriptionEn: 'Constructed in 687 AH (1288 CE), this royal funerary dome was built for Sultan al-Ashraf Salah al-Din Khalil ibn Qalawun—the Bahri Mamluk ruler who liberated Acre in 1291 CE and whose royal title gave El Ashraf Street its name. Rising above a finely dressed stone lower story crowned with stepped crenellations and an Arabic inscription band, its octagonal brick drum transitions via stone muqarnas into a stately pointed brick dome.',
    descriptionAr: 'شُيدت هذه القبة الضريحية الملكية عام ٦٨٧ هـ (١٢٨٨ م) للسلطان الأشرف صلاح الدين خليل بن قلاوون، سلطان المماليك البحرية الذي فتح عكا عام ١٢٩١ م وإليه يُنسب اسم «شارع الأشراف». تقوم القبة على قاعدة حجرية مربعة تتوجها شرفات مسننة وشريط كتابي حجري، وتعلوها رقبة مثمنة من الآجر تتخللها نوافذ جصية معشقة ومقرنصات تحمل القبة.',
    imageUrl: ASSETS.images.loc2,
    coordinates: { x: 30, y: 20 },
    quizzes: [
      {
        id: 'q2-1',
        questionEn: 'In what year was the Dome of Al-Ashraf Khalil built?',
        questionAr: 'في أي عام بُنيت قبة الأشرف خليل بن قلاوون؟',
        optionsEn: ['687 AH / 1288 CE', '527 AH / 1133 CE', '648 AH / 1250 CE', '1284 AH / 1867 CE'],
        optionsAr: ['٦٨٧ هـ / ١٢٨٨ م', '٥٢٧ هـ / ١١٣٣ م', '٦٤٨ هـ / ١٢٥٠ م', '١٢٨٤ هـ / ١٨٦٧ م'],
        correctIndex: 0,
        explanationEn: 'Foundation records date the Mausoleum of Al-Ashraf Khalil to 687 AH (1288 CE) during the Bahri Mamluk period.',
        explanationAr: 'تؤرخ الوثائق الأثرية بناء قبة الأشرف خليل بسنة ٦٨٧ هـ (١٢٨٨ م) في العصر المملوكي البحري.'
      },
      {
        id: 'q2-2',
        questionEn: 'What historic military milestone is Sultan Al-Ashraf Khalil renowned for?',
        questionAr: 'ما هو الحدث التاريخي الشهير المرتبط بالسلطان الأشرف خليل؟',
        optionsEn: ['Conquering Acre in 1291 CE', 'Building the Cairo Citadel', 'Founding Al-Azhar Mosque', 'Commissioning Sabil Umm Abbas'],
        optionsAr: ['فتح عكا عام ١٢٩١ م', 'بناء قلعة الجبل', 'تأسيس الجامع الأزهر', 'إنشاء سبيل أم عباس'],
        correctIndex: 0,
        explanationEn: 'Sultan Al-Ashraf Khalil led the decisive Mamluk campaign that captured Acre in 1291 CE, ending Crusader rule in the Levant.',
        explanationAr: 'قاد السلطان الأشرف خليل الحملة المملوكية التي حررت عكا عام ١٢٩١ م، وإلى لقبه «الأشرف» يرجع اسم شارع الأشراف.'
      },
      {
        id: 'q2-3',
        questionEn: 'Which architectural elements distinguish the drum and upper masonry of this mausoleum?',
        questionAr: 'ما أبرز العناصر المعمارية التي تميز بدن القبة ورقبتها؟',
        optionsEn: ['Stone crenellations and pierced geometric drum windows', 'Twin fluted white Fatimid domes', 'Ottoman marble water spouts', 'A nineteenth-century glass ceiling'],
        optionsAr: ['شرفات حجرية مسننة ورقبة مثمنة بنوافذ جصية هندسية', 'قببتان توأمان بيضاوان مضلعتان', 'شبابيك رخامية عثمانية للسبيل', 'سقف زجاجي من القرن التاسع عشر'],
        correctIndex: 0,
        explanationEn: 'Its lower stone box is topped with stepped crenellations and an octagonal brick drum pierced by intricate geometric stucco lattice windows.',
        explanationAr: 'تتميز القبة بشرفات حجرية مسننة فوق واجهة من الحجر المنحوت تعلوها رقبة مثمنة من الآجر تضم نوافذ جصية هندسية مفرغة.'
      }
    ]
  },
  {
    id: 'loc-3',
    order: 3,
    titleEn: '3. Dome of Fatima Khatun (Umm al-Salih)',
    titleAr: '3. قبة فاطمة خاتون',
    subtitleEn: 'Remains of Al-Madrasa al-Khatuniyya',
    subtitleAr: 'بقايا المدرسة الخاتونية المملوكية',
    eraEn: 'Bahri Mamluk Era · 682–683 AH / 1283–1284 CE',
    eraAr: 'العصر المملوكي البحري · ٦٨٢–٦٨٣ هـ / ١٢٨٣–١٢٨٤ م',
    patronEn: 'Sultan Al-Mansur Qalawun for his wife Fatima Khatun (Umm al-Salih)',
    patronAr: 'السلطان المنصور قلاوون لزوجته فاطمة خاتون (أم الصالح)',
    architectureEn: 'Brick square tomb chamber, octagonal drum with arched openings and circular oculus windows, surviving Mamluk minaret',
    architectureAr: 'ضريح مربع من الآجر، رقبة مثمنة بفتحات معقودة ونوافذ دائرية، وبقايا مئذنة مملوكية',
    sourceNoteEn: 'Sources: Egyptian Ministry of Tourism & Antiquities · Archnet · Athar Lina',
    sourceNoteAr: 'المصادر: وزارة السياحة والآثار المصرية · أركنت (Archnet) · مبادرة أثر لنا',
    descriptionEn: 'Built between 682 and 683 AH (1283–1284 CE) by Sultan al-Mansur Qalawun in memory of his wife Fatima Khatun—known as Umm al-Salih, mother of Prince al-Salih Ali—this brick mausoleum originally anchored a royal madrasa complex (al-Madrasa al-Khatuniyya). Its surviving octagonal brick drum with arched window bays and circular medallions, together with its nearby minaret, forms one of the key early Bahri Mamluk ensembles on El Ashraf Street.',
    descriptionAr: 'أُنشئت هذه القبة بين عامي ٦٨٢ و٦٨٣ هـ (١٢٨٣–١٢٨٤ م) بأمر السلطان المنصور قلاوون تخليداً لزوجته فاطمة خاتون المعروفة بـ«أم الصالح» (والدة الأمير الصالح علي)، وكانت جزءاً من «المدرسة الخاتونية» الكبرى. وتُعد بقايا المبنى الآجري برقبته المثمنة وفتحاته المعقودة ومئذنته المجاورة من أوائل العمائر المملوكية البحرية في شارع الأشراف.',
    imageUrl: ASSETS.images.loc3,
    coordinates: { x: 70, y: 30 },
    quizzes: [
      {
        id: 'q3-1',
        questionEn: 'Who commissioned the Mausoleum of Fatima Khatun in 1283–1284 CE?',
        questionAr: 'من الذي أمر ببناء قبة فاطمة خاتون عام ١٢٨٣–١٢٨٤ م؟',
        optionsEn: ['Sultan Al-Mansur Qalawun for his wife', 'Caliph al-Amir bi-Ahkam Allah', 'Khedive Abbas Helmy I', 'Imam al-Shafi\'i'],
        optionsAr: ['السلطان المنصور قلاوون لزوجته', 'الخليفة الآمر بأحكام الله', 'الخديوي عباس حلمي الأول', 'الإمام الشافعي'],
        correctIndex: 0,
        explanationEn: 'Sultan Al-Mansur Qalawun built the mausoleum and attached madrasa in 682–683 AH (1283–1284 CE) for his wife Fatima Khatun (Umm al-Salih).',
        explanationAr: 'أمر السلطان المنصور قلاوون ببناء القبة والمدرسة الملحقة بها عام ٦٨٢–٦٨٣ هـ لزوجته فاطمة خاتون (أم الصالح).'
      },
      {
        id: 'q3-2',
        questionEn: 'What historic educational complex was this mausoleum originally part of?',
        questionAr: 'بأي منشأة تعليمية تاريخية كانت قبة فاطمة خاتون متصلةً في الأصل؟',
        optionsEn: ['Al-Madrasa al-Khatuniyya', 'Al-Azhar University', 'Sabil-Kuttab of Umm Abbas', 'Qalawun Hospital at Bayn al-Qasrayn'],
        optionsAr: ['المدرسة الخاتونية', 'الجامع الأزهر', 'سبيل وكتاب أم عباس', 'بيمارستان قلاوون بالنحاسين'],
        correctIndex: 0,
        explanationEn: 'The mausoleum originally formed part of al-Madrasa al-Khatuniyya, of which the tomb drum and minaret survive.',
        explanationAr: 'كانت القبة جزءاً من المدرسة الخاتونية التي لم يبقَ منها سوى الضريح والمئذنة.'
      },
      {
        id: 'q3-3',
        questionEn: 'Which primary construction material characterizes the surviving octagonal drum of Fatima Khatun\'s tomb?',
        questionAr: 'ما المادة الإنشائية الأساسية الظاهرة في الرقبة المثمنة لضريح فاطمة خاتون؟',
        optionsEn: ['Baked brick', 'White Carrara marble', 'Polished granite', 'Cast concrete'],
        optionsAr: ['الآجر (الطوب المحروق)', 'الرخام الأبيض الإيطالي', 'الجرانيت المصقول', 'الخرسانة المسلحة'],
        correctIndex: 0,
        explanationEn: 'The surviving ruins showcase Mamluk baked-brick construction in the square walls, arched bays, and octagonal transition drum.',
        explanationAr: 'تظهر الأطلال الباقية البناء بالآجر (الطوب المحروق) في الجدران والفتحات المعقودة والرقبة المثمنة.'
      }
    ]
  },
  {
    id: 'loc-4',
    order: 4,
    titleEn: '4. Maqam Muhammad ibn Sirin',
    titleAr: '4. مقام محمد بن سيرين',
    subtitleEn: 'Commemorative Shrine · Ibn Sirin & Sidi Abd al-Ghani al-Balasi',
    subtitleAr: 'مقام رمزي ومزار تاريخي · سيدي عبد الغني البلاسي الملقب بابن سيرين',
    eraEn: 'Ottoman & Later Heritage Restoration · Honoring 8th-c. Tradition',
    eraAr: 'مزار تاريخي مجدد · إحياءً لسيرة الإمام ابن سيرين (ت ١١٠ هـ)',
    patronEn: 'Commemorative shrine linked to Sidi Abd al-Ghani Abd Allah al-Balasi and Imam Muhammad ibn Sirin',
    patronAr: 'مزار يجمع سيدي عبد الغني عبد الله البلاسي وتكريم الإمام محمد بن سيرين',
    architectureEn: 'Green-and-beige striped ablaq facade, carved muqarnas niche frieze, stone inscription tablet, pointed-arch iron grille window',
    architectureAr: 'واجهة حجرية مخططة بالأخضر والبيج، إفريز مقرنصات، لوحة تأسيسية حجرية، ونافذة معقودة بشبكة حديدية',
    sourceNoteEn: 'Sources: Egyptian Heritage & Awqaf Records · On-Site Shrine Plaque · Athar Lina',
    sourceNoteAr: 'المصادر: سجلات التراث والأوقاف المصرية · اللوحة الأثرية بالموقع · مبادرة أثر لنا',
    descriptionEn: 'Known along El Ashraf Street as the shrine of Imam Muhammad ibn Sirin—the famed 8th-century Basran scholar of hadith and dream interpretation (d. 110 AH / 728 CE)—historical Awqaf and heritage accounts note it houses the tomb of Sufi saint Sidi Abd al-Ghani Abd Allah al-Balasi, affectionately nicknamed "Ibn Sirin" out of devotion to his mother Sirin, as recorded on the shrine\'s entrance sign. Its facade features green-and-beige horizontal masonry bands and a sculpted muqarnas cornice.',
    descriptionAr: 'يُعرف هذا المقام في شارع الأشراف باسم «مقام سيدي محمد بن سيرين مفسر الأحلام» تكريماً للإمام البصري الجليل (ت ١١٠ هـ / ٧٢٨ م)، بينما توضح مصادر التراث والأوقاف واللوحة المثبتة على الواجهة أنه يضم أيضاً مقام سيدي «عبد الغني عبد الله البلاسي» الذي لُقّب بـ«ابن سيرين» تيمناً باسم والدته «سيرين». وتتميز واجهته بمداميك حجرية ملونة بالأخضر والبيج وإفريز مقرنصات منحوت فوق المدخل.',
    imageUrl: ASSETS.images.loc4,
    coordinates: { x: 40, y: 40 },
    quizzes: [
      {
        id: 'q4-1',
        questionEn: 'In Islamic scholarly history, what discipline is the Basran scholar Muhammad ibn Sirin (d. 728 CE) most celebrated for?',
        questionAr: 'بأي علم اشتهر الإمام البصري محمد بن سيرين (ت ١١٠ هـ) في التراث الإسلامي؟',
        optionsEn: ['Dream interpretation and hadith piety', 'Naval cartography', 'Observatory astronomy', 'Military fortification'],
        optionsAr: ['تفسير الرؤى والأحلام والرواية والورع', 'رسم الخرائط البحرية', 'رصد الكواكب والفلك', 'بناء الحصون العسكرية'],
        correctIndex: 0,
        explanationEn: 'Imam Muhammad ibn Sirin of Basra was a renowned Tabi\'i scholar celebrated for scrupulous piety, hadith transmission, and dream interpretation.',
        explanationAr: 'الإمام محمد بن سيرين من كبار التابعين في البصرة واشتهر بالورع ورواية الحديث وعلم تعبير الرؤى.'
      },
      {
        id: 'q4-2',
        questionEn: 'According to heritage records and the facade plaque, which local saint shares this shrine and carried the nickname "Ibn Sirin"?',
        questionAr: 'وفقاً للوحة المقام ومصادر التراث، من الولي المدفون بالمقام والذي لُقب بـ«ابن سيرين»؟',
        optionsEn: ['Sidi Abd al-Ghani Abd Allah al-Balasi', 'Sultan Al-Ashraf Khalil', 'Wali Muhammad Pasha Malak', 'Amir Abd al-Rahman Katkhuda'],
        optionsAr: ['سيدي عبد الغني عبد الله البلاسي', 'السلطان الأشرف خليل', 'الوالي محمد باشا ملك', 'الأمير عبد الرحمن كتخدا'],
        correctIndex: 0,
        explanationEn: 'As inscribed on the shrine plaque and documented by Awqaf sources, Sidi Abd al-Ghani al-Balasi earned the nickname Ibn Sirin out of devotion to his mother Sirin.',
        explanationAr: 'تذكر لوحة المقام ومراجع التراث أن المقام يضم سيدي عبد الغني عبد الله البلاسي الذي لُقب بابن سيرين حباً في والدته السيدة سيرين.'
      },
      {
        id: 'q4-3',
        questionEn: 'What architectural ornament sits directly beneath the painted green-and-beige bands on this facade?',
        questionAr: 'ما العنصر الزخرفي البارز أعلى واجهة مقام ابن سيرين بين المداميك الخضراء والبيج؟',
        optionsEn: ['A horizontal frieze of sculpted muqarnas niches', 'A bronze Ottoman sabil fountain', 'A fluted white Fatimid dome', 'Hexagonal stained-glass panels'],
        optionsAr: ['إفريز أفقي من المقرنصات والحنيات المنحوتة', 'شباك سبيل نحاسي عثماني', 'قبة فاطمية مضلعة بيضاء', 'زجاج ملون سداسي الأضلاع'],
        correctIndex: 0,
        explanationEn: 'The exterior wall displays a sculpted row of muqarnas-style niches paired with green and beige stone courses.',
        explanationAr: 'تتزين الواجهة بصف من المقرنصات والحنيات المحفورة مع مداميك حجرية خضراء وبيج.'
      }
    ]
  },
  {
    id: 'loc-5',
    order: 5,
    titleEn: '5. Mashhad of Al-Sayyida Ruqayya',
    titleAr: '5. مسجد السيدة رقية',
    subtitleEn: 'Fatimid Vision Shrine · Jewel of Carved Stucco',
    subtitleAr: 'مشهد فاطمي عريق · درة المحاريب الجصية',
    eraEn: 'Fatimid Era · 527 AH / 1133 CE',
    eraAr: 'العصر الفاطمي · ٥٢٧ هـ / ١١٣٣ م',
    patronEn: 'Sitt al-Qasr \'Alam al-Amiriyya (consort of Caliph al-Amir bi-Ahkam Allah)',
    patronAr: 'السيدة علم الآمرية (ست القصر، زوجة الخليفة الفاطمي الآمر بأحكام الله)',
    architectureEn: 'Elevated stone courtyard & staircases, Fatimid triple-arched portico, pioneering ribbed brick dome, famous carved stucco mihrab',
    architectureAr: 'فناء حجري مرتفع بسلالم، رواق فاطمي ثلاثي العقود، قبة آجرية مضلعة، ومحراب جصي فاطمي نادر',
    sourceNoteEn: 'Sources: Egyptian Ministry of Tourism & Antiquities · Museum With No Frontiers · Athar Lina',
    sourceNoteAr: 'المصادر: وزارة السياحة والآثار المصرية · متحف بلا حدود (MWNF) · أثر لنا',
    descriptionEn: 'Built in 527 AH (1133 CE) by \'Alam al-Amiriyya, consort of Fatimid Caliph al-Amir bi-Ahkam Allah, the Mashhad of Sayyida Ruqayya bint Ali ibn Abi Talib is one of Cairo\'s supreme Fatimid monuments. Accessed via a grand modern stone courtyard and terraced staircases, the shrine is celebrated in architectural history for its fluted brick dome, early muqarnas-precursor squinches, carved wooden maqsura, and Egypt\'s largest Fatimid carved stucco mihrab (now in the Museum of Islamic Art).',
    descriptionAr: 'بُني مشهد السيدة رقية بنت الإمام علي بن أبي طالب سنة ٥٢٧ هـ (١١٣٣ م) بأمر السيدة «علم الآمرية» زوجة الخليفة الفاطمي الآمر بأحكام الله، ويُعد من أبدع آثار العصر الفاطمي. يصعد الزائر إليه عبر فناء حجري حديث بسلالم رحبة، ويشتهر تاريخياً بقبته المضلعة، ومقرنصاته المبكرة، ومقصورته الخشبية، وبأضخم محراب جصي فاطمي مزخرف في مصر (محفوظ بمتحف الفن الإسلامي).',
    imageUrl: ASSETS.images.loc5,
    coordinates: { x: 60, y: 50 },
    quizzes: [
      {
        id: 'q5-1',
        questionEn: 'In what year and dynasty was the Mashhad of Sayyida Ruqayya founded?',
        questionAr: 'في أي عام وأي عصر أُنشئ مشهد السيدة رقية؟',
        optionsEn: ['527 AH / 1133 CE (Fatimid Era)', '687 AH / 1288 CE (Mamluk Era)', '1173 AH / 1760 CE (Ottoman Era)', '1897 CE (Khedivial Era)'],
        optionsAr: ['٥٢٧ هـ / ١١٣٣ م (العصر الفاطمي)', '٦٨٧ هـ / ١٢٨٨ م (العصر المملوكي)', '١١٧٣ هـ / ١٧٦٠ م (العصر العثماني)', '١٨٩٧ م (العصر الخديوي)'],
        correctIndex: 0,
        explanationEn: 'Built in 527 AH (1133 CE), the Mashhad of Sayyida Ruqayya is one of Cairo\'s most significant late Fatimid monuments.',
        explanationAr: 'أُنشئ مشهد السيدة رقية عام ٥٢٧ هـ (١١٣٣ م) في أواخر العصر الفاطمي.'
      },
      {
        id: 'q5-2',
        questionEn: 'Who commissioned the Fatimid Mashhad of Sayyida Ruqayya?',
        questionAr: 'من التي أمرت بتشييد مشهد السيدة رقية في العصر الفاطمي؟',
        optionsEn: ['\'Alam al-Amiriyya (consort of Caliph al-Amir)', 'Sultana Shajarat al-Durr', 'Princess Bamba Qadin', 'Fatima Khatun'],
        optionsAr: ['السيدة علم الآمرية (زوجة الخليفة الآمر بأحكام الله)', 'السلطانة شجرة الدر', 'الأميرة بمبة قادن', 'فاطمة خاتون'],
        correctIndex: 0,
        explanationEn: 'Inscriptions credit its patronage to \'Alam al-Amiriyya (also called Sitt al-Qasr), widow of Fatimid Caliph al-Amir.',
        explanationAr: 'تشير النقوش التأسيسية إلى أن السيدة علم الآمرية (ست القصر) زوجة الخليفة الآمر بأحكام الله هي التي أمرت ببنائه.'
      },
      {
        id: 'q5-3',
        questionEn: 'What renowned Fatimid masterpiece originally stood inside this shrine and is now preserved at Cairo\'s Museum of Islamic Art?',
        questionAr: 'ما التحفة الفاطمية الشهيرة التي كانت داخل هذا المشهد ونُقلت إلى متحف الفن الإسلامي بالقاهرة؟',
        optionsEn: ['The largest surviving carved stucco mihrab in Egypt', 'A marble Ottoman water basin', 'A crystal European chandelier', 'A bronze Mamluk cannon'],
        optionsAr: ['أضخم محراب جصي فاطمي مزخرف في مصر', 'حوض رخامي عثماني للمياه', 'ثريا كريستال أوروبية', 'مدفع مملوكي برونزي'],
        correctIndex: 0,
        explanationEn: 'Its monumental carved stucco portable mihrab, adorned with a fluted hood and the name "Ali," is one of the highlights of Fatimid art.',
        explanationAr: 'يُعد محرابه الجصي المزخرف بدقة فائقة أضخم وأجمل المحاريب الجصية الفاطمية الباقية في مصر.'
      }
    ]
  },
  {
    id: 'loc-6',
    order: 6,
    titleEn: '6. Twin Domes of Al-Ja\'fari & Sayyida \'Atika',
    titleAr: '6. قبتي الجعفري وعاتكة',
    subtitleEn: 'Earliest Fluted Fatimid Dome & Twin Vision Shrines',
    subtitleAr: 'أقدم قبة مضلعة في القاهرة · مشهدا الرؤية الفاطميان',
    eraEn: 'Fatimid Era · c. 514–516 AH / 1120–1122 CE',
    eraAr: 'العصر الفاطمي · قرابة ٥١٤–٥١٦ هـ / ١١٢٠–١١٢٢ م',
    patronEn: 'Fatimid state-sponsored vision shrines (Mashahid Ru\'ya)',
    patronAr: 'مشاهد رؤية فاطمية مبكرة لآل البيت',
    architectureEn: 'Adjacent twin masonry domes—smooth dome of Al-Ja\'fari paired with the earliest extant fluted (ribbed) dome of \'Atika above trefoil squinch arches',
    architectureAr: 'قببتان متجاورتان؛ ملساء لمحمد الجعفري، ومضلعة للسيدة عاتكة تُعد أقدم قبة خارجية مضلعة باقية في القاهرة',
    sourceNoteEn: 'Sources: Archnet · Athar Lina · Museum With No Frontiers',
    sourceNoteAr: 'المصادر: أركنت (Archnet) · مبادرة أثر لنا · متحف بلا حدود',
    descriptionEn: 'Dating to c. 514–516 AH (1120–1122 CE) in the Fatimid era, these side-by-side shrines commemorate Muhammad al-Ja\'fari (a descendant of Imam Ja\'far al-Sadiq) and Sayyida \'Atika (traditionally linked to Atika bint Zayd / the Prophet\'s family). Architecturally, Sayyida \'Atika\'s mausoleum holds the earliest surviving fluted exterior dome in Cairo, pairing with al-Ja\'fari\'s smooth dome and pioneering tiered squinch transitions that shaped later Egyptian muqarnas.',
    descriptionAr: 'تعود هاتان القببتان المتلاصقتان إلى قرابة ٥١٤–٥١٦ هـ (١١٢٠–١١٢٢ م) في العصر الفاطمي؛ وتُنسَب الأولى لمحمد الجعفري (من سلالة الإمام جعفر الصادق) والثانية للسيدة عاتكة. وتمثل قبة السيدة عاتكة معلمةً معمارية فارقة لكونها أقدم قبة خارجية مضلعة (مفصصة) باقية في القاهرة، وتجاورها قبة الجعفري الملساء فوق حنيات انتقالية أسست لتطور المقرنصات المصرية.',
    imageUrl: ASSETS.images.loc6,
    coordinates: { x: 35, y: 60 },
    quizzes: [
      {
        id: 'q6-1',
        questionEn: 'Around what period were the twin domes of Muhammad al-Ja\'fari and Sayyida \'Atika constructed?',
        questionAr: 'إلى أي حقبة يعود بناء قبتي الجعفري وعاتكة؟',
        optionsEn: ['Fatimid Era (c. 1120–1122 CE)', 'Ottoman Era (1867 CE)', 'Bahri Mamluk Era (1288 CE)', 'Abbasid Era (824 CE)'],
        optionsAr: ['العصر الفاطمي (قرابة ١١٢٠–١١٢٢ م)', 'العصر العثماني (١٨٦٧ م)', 'العصر المملوكي البحري (١٢٨٨ م)', 'العصر العباسي (٨٢٤ م)'],
        correctIndex: 0,
        explanationEn: 'Archaeological studies date both adjacent mashahid to the early 12th century (c. 1120–1122 CE) under Fatimid rule.',
        explanationAr: 'تؤرخ الدراسات الأثرية بناء القبتين في أوائل القرن السادس الهجري (قرابة ١١٢٠–١١٢٢ م) في العصر الفاطمي.'
      },
      {
        id: 'q6-2',
        questionEn: 'What architectural milestone makes Sayyida \'Atika\'s dome unique in Cairo\'s history?',
        questionAr: 'ما الريادة المعمارية التي تنفرد بها قبة السيدة عاتكة في تاريخ عمارة القاهرة؟',
        optionsEn: ['Earliest surviving fluted (ribbed) exterior dome in Cairo', 'First concrete dome in Africa', 'Tallest stone minaret in Cairo', 'First Ottoman marble sabil'],
        optionsAr: ['أقدم قبة خارجية مضلعة (مفصصة) باقية في القاهرة', 'أول قبة خرسانية في أفريقيا', 'أطول مئذنة حجرية في القاهرة', 'أول سبيل رخامي عثماني'],
        correctIndex: 0,
        explanationEn: 'Sayyida \'Atika\'s mausoleum features the earliest surviving fluted exterior dome in Cairo alongside al-Ja\'fari\'s smooth dome.',
        explanationAr: 'تحتفظ قبة السيدة عاتكة بأقدم تصميم لقبة خارجية مضلعة (مفصصة) باقية في عمارة القاهرة الإسلامية.'
      },
      {
        id: 'q6-3',
        questionEn: 'How can visitors visually distinguish the two adjacent domes from outside?',
        questionAr: 'كيف يميز الزائر بين القبتين المتلاصقتين من الخارج؟',
        optionsEn: ['One dome is smooth (Al-Ja\'fari) and the other is ribbed/fluted (\'Atika)', 'Both domes are made of green glass', 'Only one rectangular roof exists', 'They stand on separate opposite ends of Cairo'],
        optionsAr: ['إحداهما ملساء (الجعفري) والأخرى مضلعة مفصصة (عاتكة)', 'كلتاهما من الزجاج الأخضر', 'لهما سقف خرساني مسطح فقط', 'تقع كل منهما في حي مختلف بعيداً عن الأخرى'],
        correctIndex: 0,
        explanationEn: 'Standing side by side, Al-Ja\'fari\'s smooth dome contrasts cleanly with Sayyida \'Atika\'s fluted ribbed dome.',
        explanationAr: 'تتلاصق قبة الجعفري الملساء مع قبة السيدة عاتكة المضلعة في مشهد معماري فريد.'
      }
    ]
  },
  {
    id: 'loc-7',
    order: 7,
    titleEn: '7. Dome of Shajarat al-Durr',
    titleAr: '7. قبة شجرة الدر',
    subtitleEn: 'Ayyubid–Mamluk Transition · Mausoleum of Egypt\'s Sultana',
    subtitleAr: 'الانتقال الأيوبي المملوكي · ضريح أول سلطانة مسلمة لمصر',
    eraEn: 'Ayyubid–Early Mamluk Transition · 648 AH / 1250 CE',
    eraAr: 'الانتقال الأيوبي المملوكي · ٦٤٨ هـ / ١٢٥٠ م',
    patronEn: 'Sultana Shajarat al-Durr (widow of Sultan al-Salih Najm al-Din Ayyub)',
    patronAr: 'السلطانة شجرة الدر (زوجة السلطان الصالح نجم الدين أيوب)',
    architectureEn: 'Square plastered chamber with pointed/hexagonal-headed window openings, octagonal drum, rare wooden mihrab inlaid with glass mosaics',
    architectureAr: 'مربع ضريحي مكسو بالبياض بنوافذ مدببة التشكيل، رقبة مثمنة، ومحراب خشبي نادر مطعم بفسيفساء الزجاج المذهب',
    sourceNoteEn: 'Sources: Egyptian Ministry of Tourism & Antiquities · Archnet · Discover Islamic Art',
    sourceNoteAr: 'المصادر: وزارة السياحة والآثار المصرية · أركنت (Archnet) · الفن الإسلامي',
    descriptionEn: 'Built in 648 AH (1250 CE) by Sultana Shajarat al-Durr—the remarkable ruler who led Egypt at the pivotal transition from the Ayyubid to the Mamluk dynasty—this mausoleum stands near the Fatimid twin shrines on El Ashraf Street. Its plastered exterior rises through stepped tiers pierced by distinctive pointed-top windows to a smooth dome, while the interior preserves a priceless wooden mihrab decorated with shimmering blue-and-gold glass mosaics.',
    descriptionAr: 'أقامت السلطانة «شجرة الدر» هذا الضريح لنفسها سنة ٦٤٨ هـ (١٢٥٠ م) في المرحلة الفاصلة بين الدولتين الأيوبية والمملوكية، بعد أن أصبحت أول امرأة تتولى حكم مصر في العصر الإسلامي. يتميز المبنى بواجهته البيضاء ونوافذه المدببة الصاعدة نحو رقبة القبة، ويضم في داخله محراباً خشبياً نادراً يُعد من روائع الفسيفساء الزجاجية المذهبة والزرقاء في القاهرة.',
    imageUrl: ASSETS.images.loc7,
    coordinates: { x: 65, y: 70 },
    quizzes: [
      {
        id: 'q7-1',
        questionEn: 'In what year was the Mausoleum of Shajarat al-Durr built?',
        questionAr: 'في أي عام شُيدت قبة شجرة الدر؟',
        optionsEn: ['648 AH / 1250 CE', '527 AH / 1133 CE', '1195 AH / 1781 CE', '1284 AH / 1867 CE'],
        optionsAr: ['٦٤٨ هـ / ١٢٥٠ م', '٥٢٧ هـ / ١١٣٣ م', '١١٩٥ هـ / ١٧٨١ م', '١٢٨٤ هـ / ١٨٦٧ م'],
        correctIndex: 0,
        explanationEn: 'Shajarat al-Durr commissioned her mausoleum in 648 AH (1250 CE) during her historic reign.',
        explanationAr: 'شيدت شجرة الدر ضريحها سنة ٦٤٨ هـ (١٢٥٠ م) إبّان توليها حكم مصر.'
      },
      {
        id: 'q7-2',
        questionEn: 'What rare artistic treasure inside the mausoleum distinguishes it from standard stucco or marble shrines?',
        questionAr: 'ما التحفة الفنية النادرة داخل قبة شجرة الدر التي تميزها عن سائر الأضرحة؟',
        optionsEn: ['A wooden mihrab decorated with blue-and-gold glass mosaics', 'A brass astrolabe fountain', 'Porcelain tiles from Iznik', 'A giant granite sarcophagus'],
        optionsAr: ['محراب خشبي نادر مزين بفسيفساء الزجاج الأزرق والمذهب', 'نافورة نحاسية على هيئة أسطرلاب', 'بلاطات قاشاني من إزنيق', 'تابوت من الجرانيت الضخم'],
        correctIndex: 0,
        explanationEn: 'Its celebrated wooden mihrab features Byzantine/Syrian-inspired glass mosaics in blue and gold depicting a Tree of Life motif.',
        explanationAr: 'يضم الضريح محراباً خشبياً فريداً مرصعاً بفسيفساء الزجاج الأزرق والمذهب في تكوين نباتي بديع.'
      },
      {
        id: 'q7-3',
        questionEn: 'Which historical transition did Shajarat al-Durr\'s reign bridge in Egypt?',
        questionAr: 'أي مرحلتين تاريخيتين في مصر ربطت بينهما فترة حكم شجرة الدر؟',
        optionsEn: ['From the Ayyubid to the Mamluk Sultanate', 'From the Abbasid to the Fatimid Caliphate', 'From the Tulunid to the Ikhshidid dynasty', 'From the Ottoman to the British period'],
        optionsAr: ['من الدولة الأيوبية إلى سلطنة المماليك', 'من الخلافة العباسية إلى الفاطمية', 'من الطولونية إلى الإخشيدية', 'من العصر العثماني إلى الحماية البريطانية'],
        correctIndex: 0,
        explanationEn: 'Her 1250 CE reign directly bridged the fall of the Ayyubids and the rise of the Bahri Mamluk Sultanate.',
        explanationAr: 'شكّل حكمها عام ١٢٥٠ م الجسر التاريخي الفاصل بين نهاية الأيوبيين وبداية دولة المماليك البحرية.'
      }
    ]
  },
  {
    id: 'loc-8',
    order: 8,
    titleEn: '8. Mosque of Al-Sayyida Sakina',
    titleAr: '8. مسجد السيدة سكينة',
    subtitleEn: 'Shrine of Sakina bint al-Husayn · Restored 1173 AH',
    subtitleAr: 'مقام كريمة الإمام الحسين · تجديد ١١٧٣ هـ',
    eraEn: 'Fatimid Foundation · Rebuilt 1173 AH / 1759–1760 CE',
    eraAr: 'تأسيس فاطمي · إعادة البناء ١١٧٣ هـ / ١٧٥٩–١٧٦٠ م',
    patronEn: 'Al-Ma\'mun al-Bata\'ihi (Fatimid origin) · Amir Abd al-Rahman Katkhuda (1173 AH rebuild)',
    patronAr: 'المأمون البطائحي (الأصل الفاطمي) · الأمير عبد الرحمن كتخدا (تجديد ١١٧٣ هـ)',
    architectureEn: 'Carved Ottoman stone portal with Arabic foundation inscription (1173 AH), marble columns, bronze maqsura',
    architectureAr: 'مدخل حجري عثماني منقوش بتاريخ ١١٧٣ هـ، أعمدة رخامية، ومقصورة نحاسية مزخرفة',
    sourceNoteEn: 'Sources: Egyptian Ministry of Awqaf · Ministry of Tourism & Antiquities · Cairo Heritage Archives',
    sourceNoteAr: 'المصادر: وزارة الأوقاف المصرية · وزارة السياحة والآثار · أرشيف القاهرة التاريخية',
    descriptionEn: 'Dedicated to Sayyida Sakina, daughter of Imam al-Husayn ibn Ali, this beloved sanctuary began as a Fatimid mashhad under vizier al-Ma\'mun al-Bata\'ihi. The standing historical portal and mosque core were famously rebuilt in 1173 AH (1759–1760 CE) by the great Ottoman-Mamluk patron Abd al-Rahman Katkhuda—as commemorated in the inscription band above the doorway—before later 19th- and 20th-century restorations.',
    descriptionAr: 'مقام السيدة سكينة بنت الإمام الحسين بن علي رضي الله عنهما، وقد نشأ في العصر الفاطمي على يد الوزير المأمون البطائحي، ثم جدد الأمير العثماني «عبد الرحمن كتخدا» عمارة المسجد والمدخل التاريخي سنة ١١٧٣ هـ (١٧٥٩–١٧٦٠ م) كما يظهر على اللوحة التأسيسية المنقوشة أعلى الباب، وتوالت عليه التجديدات في العصر الخديوي والحديث.',
    imageUrl: ASSETS.images.loc8,
    coordinates: { x: 45, y: 80 },
    quizzes: [
      {
        id: 'q8-1',
        questionEn: 'In what Hijri year did Abd al-Rahman Katkhuda rebuild the Mosque of Sayyida Sakina, as inscribed at its entrance?',
        questionAr: 'في أي عام هجري جدد الأمير عبد الرحمن كتخدا مسجد السيدة سكينة كما هو مدون على مدخله؟',
        optionsEn: ['1173 AH (1759–1760 CE)', '687 AH (1288 CE)', '527 AH (1133 CE)', '208 AH (824 CE)'],
        optionsAr: ['١١٧٣ هـ (١٧٥٩–١٧٦٠ م)', '٦٨٧ هـ (١٢٨٨ م)', '٥٢٧ هـ (١١٣٣ م)', '٢٠٨ هـ (٨٢٤ م)'],
        correctIndex: 0,
        explanationEn: 'The carved stone portal and mosque signage explicitly commemorate Abd al-Rahman Katkhuda\'s 1173 AH (1759–1760 CE) reconstruction.',
        explanationAr: 'يؤرخ النقش التأسيسي واللافتة المعلقة أعلى المدخل لتجديد الأمير عبد الرحمن كتخدا سنة ١١٧٣ هـ.'
      },
      {
        id: 'q8-2',
        questionEn: 'Which Fatimid vizier is historically credited with establishing the earlier shrine on this site?',
        questionAr: 'من الوزير الفاطمي الذي تنسب إليه المصادر تأسيس المشهد الأول في هذا الموقع؟',
        optionsEn: ['Al-Ma\'mun al-Bata\'ihi', 'Ubayd Allah ibn al-Sari', 'Sultan Qalawun', 'Salah al-Din al-Ayyubi'],
        optionsAr: ['المأمون البطائحي', 'عبيد الله بن السري', 'السلطان قلاوون', 'صلاح الدين الأيوبي'],
        correctIndex: 0,
        explanationEn: 'Ministry of Awqaf and architectural records note that the Fatimid vizier al-Ma\'mun al-Bata\'ihi established the early mashhad.',
        explanationAr: 'تذكر وثائق وزارة الأوقاف والمؤرخون أن الوزير الفاطمي المأمون البطائحي هو من أسس المشهد الأول.'
      },
      {
        id: 'q8-3',
        questionEn: 'Who was Sayyida Sakina\'s father in Islamic history?',
        questionAr: 'من هو والد السيدة سكينة رضي الله عنها؟',
        optionsEn: ['Imam al-Husayn ibn Ali', 'Imam Ja\'far al-Sadiq', 'Muhammad ibn Sirin', 'Abbas Helmy I'],
        optionsAr: ['الإمام الحسين بن علي', 'الإمام جعفر الصادق', 'محمد بن سيرين', 'عباس حلمي الأول'],
        correctIndex: 0,
        explanationEn: 'Sayyida Sakina is revered as the daughter of Imam al-Husayn ibn Ali and great-granddaughter of Prophet Muhammad (PBUH).',
        explanationAr: 'هي السيدة سكينة بنت الإمام الحسين بن علي بن أبي طالب رضي الله عنهم.'
      }
    ]
  },
  {
    id: 'loc-9',
    order: 9,
    titleEn: '9. Mosque of Sidi Muhammad al-Anwar',
    titleAr: '9. مسجد سيدي محمد الأنور',
    subtitleEn: 'Fatimid Shrine · Inscription of Wali Muhammad Pasha Malak (1195 AH)',
    subtitleAr: 'مشهد فاطمي · لوحة الوالي محمد باشا ملك ١١٩٥ هـ',
    eraEn: 'Fatimid Tomb (Monument No. 68) · Restored 1190–1195 AH · Prayer Hall 1967 CE',
    eraAr: 'قبة فاطمية (أثر رقم ٦٨) · تجديد ١١٩٠–١١٩٥ هـ · المسجد الحديث ١٩٦٧ م',
    patronEn: 'Fatimid Foundation · Abd al-Rahman Katkhuda (1190 AH) & Muhammad Pasha Malak (1195 AH / 1781 CE)',
    patronAr: 'أصل فاطمي · الأمير عبد الرحمن كتخدا (١١٩٠ هـ) والوالي محمد باشا ملك (١١٩٥ هـ / ١٧٨١ م)',
    architectureEn: 'Stone entrance doorway with wooden double doors and blue marble poetic lintel dated 1195 AH above a historic Fatimid tomb',
    architectureAr: 'بوابة حجرية بمصراعين خشبيين تعلوها لوحة رخامية زرقاء منقوشة بشعر مؤرخ بسنة ١١٩٥ هـ وتؤدي للضريح الفاطمي',
    sourceNoteEn: 'Sources: Athar Lina · Monument No. 68 Registry · Egyptian Awqaf & Maspero Archives',
    sourceNoteAr: 'المصادر: مبادرة أثر لنا · سجل الآثار الإسلامية (أثر ٦٨) · أرشيف الأوقاف',
    descriptionEn: 'Registered as Islamic Monument No. 68 along El Ashraf Street, the shrine is dedicated to Muhammad al-Anwar (al-Asghar) ibn Zayd al-Ablaj ibn al-Hasan ibn Ali—noted by historians such as Ali Pasha Mubarak as the uncle of Sayyida Nafisa. Originating in the Fatimid era, the shrine was renovated by Abd al-Rahman Katkhuda (1190 AH / 1776 CE) and Ottoman governor Muhammad Pasha Malak in 1195 AH (1780–1781 CE), as recorded in the blue-and-white marble verse lintel above its wooden doorway; the adjacent prayer hall was built in 1967 CE.',
    descriptionAr: 'يُعد ضريح سيدي «محمد الأنور» (أثر مسجل رقم ٦٨) من محطات شارع الأشراف العريقة، وينتسب وفق المراجع التاريخية إلى محمد الأنور بن زيد الأبلج بن الحسن السبط (عم السيدة نفيسة رضي الله عنها). يرجع أصل القبة للعصر الفاطمي، وجدده عبد الرحمن كتخدا (١١٩٠ هـ) ثم الوالي العثماني «محمد باشا ملك» سنة ١١٩٥ هـ (١٧٨١ م) كما يوثق البيت الشعري المنقوش على اللوحة الرخامية الزرقاء أعلى الباب الخشبي، بينما أُقيم المصلى المجاور عام ١٩٦٧ م.',
    imageUrl: ASSETS.images.loc9,
    coordinates: { x: 55, y: 90 },
    quizzes: [
      {
        id: 'q9-1',
        questionEn: 'What does the poetic inscription on the blue marble lintel above the wooden doorway commemorate?',
        questionAr: 'ماذا يوثق البيت الشعري المنقوش على اللوحة الرخامية الزرقاء أعلى الباب الخشبي لمقام محمد الأنور؟',
        optionsEn: ['The 1195 AH (1780–1781 CE) restoration by Wali Muhammad Pasha Malak', 'The construction of Sabil Umm Abbas in 1867 CE', 'The conquest of Acre in 1291 CE', 'The 1897 CE fire of Sayyida Nafisa Mosque'],
        optionsAr: ['تجديد الوالي محمد باشا ملك للمشهد عام ١١٩٥ هـ (١٧٨٠–١٧٨١ م)', 'إنشاء سبيل أم عباس عام ١٨٦٧ م', 'فتح عكا عام ١٢٩١ م', 'إعادة بناء مسجد السيدة نفيسة ١٨٩٧ م'],
        correctIndex: 0,
        explanationEn: 'The marble lintel bears a poetic couplet naming "the son of Zayd, Muhammad al-Anwar" and dating Muhammad Pasha Malak\'s renewal to 1195 AH.',
        explanationAr: 'يحمل العتب الرخامي الأزرق بيت شعر: «مسجد حل فيه نجل زيد ذلك الأنور الأجل محمد ١١٩٥» توثيقاً لتجديد الوالي محمد باشا ملك.'
      },
      {
        id: 'q9-2',
        questionEn: 'According to historians such as Ali Pasha Mubarak, whose son was Sidi Muhammad al-Anwar?',
        questionAr: 'بحسب مؤرخي القاهرة مثل علي باشا مبارك، ابنُ مَن هو سيدي محمد الأنور؟',
        optionsEn: ['Zayd al-Ablaj ibn al-Hasan ibn Ali (making him uncle of Sayyida Nafisa)', 'Sultan Al-Mansur Qalawun', 'Imam Muhammad ibn Sirin', 'Khedive Abbas Helmy I'],
        optionsAr: ['زيد الأبلج بن الحسن بن علي (عم السيدة نفيسة)', 'السلطان المنصور قلاوون', 'الإمام محمد بن سيرين', 'الخديوي عباس حلمي الأول'],
        correctIndex: 0,
        explanationEn: 'Genealogical and Awqaf records identify him as Muhammad al-Anwar ibn Zayd al-Ablaj ibn al-Hasan al-Sibt.',
        explanationAr: 'تذكر كتب الأنساب وسجلات الأوقاف أنه محمد الأنور بن زيد الأبلج بن الحسن بن علي، شقيق والد السيدة نفيسة.'
      },
      {
        id: 'q9-3',
        questionEn: 'In what year was the adjacent modern prayer hall built beside the historic Monument No. 68 shrine?',
        questionAr: 'في أي عام بُني المسجد الحديث المجاور للضريح التاريخي (أثر رقم ٦٨)؟',
        optionsEn: ['1967 CE (1387 AH)', '1133 CE (527 AH)', '1250 CE (648 AH)', '1288 CE (687 AH)'],
        optionsAr: ['١٩٦٧ م (١٣٨٧ هـ)', '١١٣٣ م (٥٢٧ هـ)', '١٢٥٠ م (٦٤٨ هـ)', '١٢٨٨ م (٦٨٧ هـ)'],
        correctIndex: 0,
        explanationEn: 'While the shrine dates back to the Fatimid and Ottoman eras, the adjacent prayer hall under Awqaf was built in 1967 CE (1387 AH).',
        explanationAr: 'بينما يعود الضريح للعصرين الفاطمي والعثماني، أُقيم المصلى الملحق بإشراف الأوقاف عام ١٩٦٧ م (١٣٨٧ هـ).'
      }
    ]
  },
  {
    id: 'loc-10',
    order: 10,
    titleEn: '10. Sabil-Kuttab of Umm Abbas',
    titleAr: '10. سبيل أم عباس',
    subtitleEn: 'Grand Tour Finale · 19th-Century Ottoman–Baroque Pavilion',
    subtitleAr: 'ختام الجولة · تحفة رخامية عثمانية من القرن التاسع عشر',
    eraEn: 'Ottoman–Khedivial Era · 1284 AH / 1867 CE',
    eraAr: 'العصر العثماني الخديوي · ١٢٨٤ هـ / ١٨٦٧ م',
    patronEn: 'Princess Bamba Qadin (Umm Abbas, mother of Khedive Abbas Helmy I)',
    patronAr: 'الأميرة بمبة قادن (أم عباس، والدة الخديوي عباس حلمي الأول)',
    architectureEn: 'Rare octagonal white marble sabil clad in Baroque/Rococo floral reliefs, openwork bronze grilles, cantilevered painted wooden roof eaves, adjoining kuttab wing',
    architectureAr: 'سبيل مثمن نادر مكسو بالرخام الأبيض وزخارف الباروك والروكوكو النباتية، شبابيك نحاسية مصبوبة، ورفرف خشبي مزخرف عريض يتصل بجناح الكُتّاب',
    sourceNoteEn: 'Sources: Egyptian Ministry of Tourism & Antiquities (egymonuments.gov.eg) · Cairo Heritage Archives',
    sourceNoteAr: 'المصادر: وزارة السياحة والآثار المصرية · أرشيف القاهرة التاريخية',
    descriptionEn: 'Standing at the junction of Al-Saliba and Al-Siyufiyya near the northern end of our route, the Sabil-Kuttab of Umm Abbas was commissioned in 1284 AH (1867 CE) by Princess Bamba Qadin in memory of her son, Khedive Abbas Helmy I. Registered by Egypt\'s Ministry of Tourism and Antiquities for its exceptional craftsmanship, its rare octagonal pavilion pairs gleaming white marble and Ottoman calligraphy with European Baroque-Rococo floral carvings, cast bronze grilles, and wide painted wooden eaves.',
    descriptionAr: 'يقع «سبيل وكُتّاب أم عباس» عند ملتقى شارعي الصليبة والسيوفية ليمثل المحطة الختامية لجولتنا، وقد أنشأته الأميرة «بمبة قادن» (والدة الخديوي عباس حلمي الأول) عام ١٢٨٤ هـ (١٨٦٧ م) صدقةً جارية عن ابنها. ويُعد السبيل من روائع العمارة الخديوية العثمانية بتصميمه المثمن المكسو بالرخام الأبيض، وزخارف الباروك والروكوكو، والشبابيك النحاسية المصبوبة، والرفرف الخشبي المذهب العريض.',
    imageUrl: ASSETS.images.loc10,
    coordinates: { x: 50, y: 98 },
    quizzes: [
      {
        id: 'q10-1',
        questionEn: 'Who commissioned the Sabil-Kuttab of Umm Abbas and in what year?',
        questionAr: 'من التي أنشأت سبيل وكُتّاب أم عباس وفي أي عام؟',
        optionsEn: ['Princess Bamba Qadin in 1867 CE (1284 AH)', 'Sultana Shajarat al-Durr in 1250 CE', 'Fatima Khatun in 1283 CE', '\'Alam al-Amiriyya in 1133 CE'],
        optionsAr: ['الأميرة بمبة قادن عام ١٨٦٧ م (١٢٨٤ هـ)', 'السلطانة شجرة الدر عام ١٢٥٠ م', 'فاطمة خاتون عام ١٢٨٣ م', 'السيدة علم الآمرية عام ١١٣٣ م'],
        correctIndex: 0,
        explanationEn: 'Princess Bamba Qadin (Umm Abbas) built it in 1284 AH / 1867 CE in memory of her late son Khedive Abbas Helmy I.',
        explanationAr: 'أنشأته الأميرة بمبة قادن (أم عباس) عام ١٢٨٤ هـ / ١٨٦٧ م تخليداً لذكرى ابنها الخديوي عباس حلمي الأول.'
      },
      {
        id: 'q10-2',
        questionEn: 'What dual civic function did a "Sabil-Kuttab" serve in historic Cairo?',
        questionAr: 'ما الوظيفتان الخيريتان اللتان جمع بينهما «السبيل والكُتّاب» في القاهرة التاريخية؟',
        optionsEn: ['Free public drinking water (sabil) and elementary Quranic schooling (kuttab)', 'Royal cavalry stable and armory', 'Coin minting house and customs port', 'Astronomical observatory and spice market'],
        optionsAr: ['توزيع ماء الشرب المجاني للمارة (سبيل) وتعليم الأطفال القراءة والقرآن (كُتّاب)', 'إسطبل خيول ملكي ومخزن سلاح', 'دار سك عملة وميناء جمركي', 'مرصد فلكي وسوق توابل'],
        correctIndex: 0,
        explanationEn: 'A sabil-kuttab combined a ground-floor charity water dispensary for passersby with an adjacent or upper-floor school for children.',
        explanationAr: 'يجمع السبيل والكُتّاب بين توفير مياه الشرب النقية مجاناً للمارة في الطابق الأرضي وتعليم الأطفال في جناح الكُتّاب.'
      },
      {
        id: 'q10-3',
        questionEn: 'Which distinctive architectural combination characterizes the exterior of Sabil Umm Abbas?',
        questionAr: 'ما الطراز والتكوين المعماري المميز لواجهة سبيل أم عباس؟',
        optionsEn: ['Octagonal white marble facade with Baroque/Rococo carvings, bronze grilles, and wide wooden eaves', 'Baked red brick ruins without roof eaves', 'Fatimid fluted brick twin domes', 'Dark basalt Roman arches'],
        optionsAr: ['تصميم مثمن من الرخام الأبيض بزخارف الباروك والروكوكو وشبابيك نحاسية ورفرف خشبي عريض', 'طوب أحمر مملوكي بدون أسقف خشبية', 'قببتان فاطميتان مضلعتان', 'أقواس رومانية من البازلت الأسود'],
        correctIndex: 0,
        explanationEn: 'Unlike typical curved Ottoman sabils, Umm Abbas features a polygonal octagonal white marble pavilion richly carved with floral Baroque/Rococo reliefs.',
        explanationAr: 'يتميز سبيل أم عباس بتصميمه المثمن المغطى بالرخام الأبيض وزخارف الباروك والروكوكو والنحاس المفرغ تحت رفرف خشبي مزخرف.'
      }
    ]
  }
];

const STORAGE_KEY = 'el_ashraf_locations';
const DATA_VERSION_KEY = 'el_ashraf_photo_lineup_version';
const CURRENT_DATA_VERSION = '2026-12-16-verified-v3';

export function loadStoredLocations(): LocationItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(DATA_VERSION_KEY, CURRENT_DATA_VERSION);
      return initialLocations;
    }

    const parsed: LocationItem[] = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return initialLocations;
    }

    const currentVersion = localStorage.getItem(DATA_VERSION_KEY);
    if (currentVersion === CURRENT_DATA_VERSION) {
      return parsed;
    }

    // Upgrade built-in locations (loc-1..loc-10) to verified sources & 1-to-1 photos while keeping custom stops
    const defaultById = new Map(initialLocations.map(item => [item.id, item]));
    const synced = parsed.map(item => {
      const defaults = defaultById.get(item.id);
      if (!defaults) {
        return item;
      }

      const isBundledUrl =
        !item.imageUrl ||
        item.imageUrl.startsWith('/public/assets/') ||
        item.imageUrl.startsWith('/assets/');

      return {
        ...defaults,
        imageUrl: isBundledUrl ? defaults.imageUrl : item.imageUrl
      };
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(synced));
    localStorage.setItem(DATA_VERSION_KEY, CURRENT_DATA_VERSION);
    return synced;
  } catch {
    return initialLocations;
  }
}

export function saveStoredLocations(updated: LocationItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    localStorage.setItem(DATA_VERSION_KEY, CURRENT_DATA_VERSION);
  } catch {}
}
