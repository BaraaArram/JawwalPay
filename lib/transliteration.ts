
// Comprehensive dictionary of common Arabic names and their standard English spellings
const commonNames: Record<string, string> = {
  // Males
  "محمد": "Mohammed", "أحمد": "Ahmed", "علي": "Ali", "عمر": "Omar", "خالد": "Khaled", "يوسف": "Yousef",
  "ابراهيم": "Ibrahim", "عبدالله": "Abdullah", "عبدالرحمن": "Abdulrahman", "محمود": "Mahmoud",
  "حسن": "Hassan", "حسين": "Hussein", "سعيد": "Saeed", "سالم": "Salem", "سلطان": "Sultan",
  "فهد": "Fahad", "سعود": "Saud", "فيصل": "Faisal", "بندر": "Bandar", "تركي": "Turki",
  "مشاري": "Meshari", "نواف": "Nawaf", "طلال": "Talal", "ماجد": "Majed", "سامي": "Sami",
  "وليد": "Waleed", "ياسر": "Yasser", "عمار": "Ammar", "زياد": "Ziad", "طارق": "Tariq",
  "هشام": "Hisham", "باسم": "Bassem", "جمال": "Jamal", "كمال": "Kamal", "عادل": "Adel",
  "عماد": "Emad", "عصام": "Essam", "وائل": "Wael", "رامي": "Rami", "شادي": "Shadi",
  "فادي": "Fadi", "إياد": "Iyad", "جهاد": "Jihad", "بلال": "Bilal", "حمزة": "Hamza",
  "مصطفى": "Mustafa", "أسامة": "Osama", "أنس": "Anas", "معاذ": "Moaz", "سهيل": "Suhail",
  "أيمن": "Ayman", "أمين": "Amin", "سمير": "Samir", "منير": "Munir", "نبيل": "Nabil",
  "كريم": "Karim", "هاني": "Hany", "مجدي": "Magdy", "وجدي": "Wagdy", "رمزي": "Ramzy",
  "صلاح": "Salah", "رائد": "Raed", "مازن": "Mazen", "غسان": "Ghassan", "مروان": "Marwan",
  "صفوان": "Safwan", "عدنان": "Adnan", "قاسم": "Qasim", "جعفر": "Jafar", "عباس": "Abbas",
  "هاشم": "Hashem", "زيد": "Zaid", "عمرو": "Amr", "سيف": "Saif", "نادر": "Nader",
  "تامر": "Tamer", "هيثم": "Haitham", "مهند": "Mohannad", "مؤيد": "Moayad", "فراس": "Firas",
  "بشار": "Bashar", "لؤي": "Loai", "قصي": "Qusai", "عدي": "Odai", "يزيد": "Yazeed",
  "نايف": "Nayef", "متعب": "Miteb", "منصور": "Mansour", "ناصر": "Nasser", "سليمان": "Sulaiman",
  "داود": "Dawood", "موسى": "Musa", "عيسى": "Isa", "يحيى": "Yahya", "زكريا": "Zakariya",
  "إسماعيل": "Ismail", "إسحاق": "Ishaq", "يعقوب": "Yaqoub", "هارون": "Haroon", "شعيب": "Shoaib",
  "صالح": "Saleh", "أيوب": "Ayoub", "يونس": "Younis", "لوط": "Lout", "نوح": "Noah",
  "آدم": "Adam", "إدريس": "Idris", "هود": "Hud", "عزير": "Uzair", "لقمان": "Luqman",
  "ذو الكفل": "Dhul-Kifl", "اليسع": "Al-Yasa", "إلياس": "Ilias", "جبريل": "Jibril", "ميكائيل": "Mikail",
  "إسرافيل": "Israfil", "عزرائيل": "Azrail", "رضوان": "Ridwan", "مالك": "Malik", "منكر": "Munkar",
  "نكير": "Nakir", "هاروت": "Harut", "ماروت": "Marut", "يأجوج": "Yajooj", "مأجوج": "Majooj",
  "قارون": "Qaroon", "هامان": "Haman", "جالوت": "Jalut", "طالوت": "Talut", "أبرهة": "Abraha",
  "فرعون": "Pharaoh", "نمرود": "Nimrod", "بختنصر": "Nebuchadnezzar", "كسرى": "Kisra", "قيصر": "Caesar",
  "النجاشي": "Negus", "المقوقس": "Muqawqis", "هرقل": "Heraclius", "أبو بكر": "Abu Bakr", "عثمان": "Uthman",
  "طلحة": "Talha", "الزبير": "Al-Zubair", "سعد": "Saad", "أبو عبيدة": "Abu Ubaidah",
  "مأمون": "Mamoon", "معتصم": "Mu'tasim", "واثق": "Wathiq",
  "متوكل": "Mutawakkil", "منتصر": "Muntasir", "مستعين": "Musta'in", "معتز": "Mu'tazz", "مهتدي": "Muhtadi",
  "معتمد": "Mu'tamid", "معتضد": "Mu'tadid", "مكتفي": "Muktafi", "مقتدر": "Muqtadir", "قاهر": "Qahir",
  "راضي": "Radi", "متقي": "Muttaqi", "مستكفي": "Mustakfi", "مطيع": "Muti", "طائع": "Ta'i",
  "قادر": "Qadir", "قائم": "Qa'im", "مقتدي": "Muqtadi", "مستظهر": "Mustazhir", "مسترشد": "Mustarshid",
  "راشد": "Rashid", "مقتفي": "Muqtafi", "مستنجد": "Mustanjid", "مستضيء": "Mustadi",
  "ظاهر": "Zahir", "مستنصر": "Mustansir", "مستعصم": "Musta'sim", "سفاح": "Saffah",
  "مهدي": "Mahdi", "هادي": "Hadi", "رشيد": "Rashid",

  // Females
  "فاطمة": "Fatima", "مريم": "Maryam", "سارة": "Sara", "نورة": "Noura", "عائشة": "Aisha",
  "زينب": "Zainab", "سلمى": "Salma", "ليلى": "Laila", "منى": "Mona", "هدى": "Huda",
  "ريم": "Reem", "أمل": "Amal", "ياسمين": "Yasmin", "سميرة": "Samira", "جميلة": "Jamila",
  "خديجة": "Khadija", "أسماء": "Asma", "هناء": "Hana", "رنا": "Rana", "دلال": "Dalal",
  "عبير": "Abeer", "نوال": "Nawal", "جواهر": "Jawaher", "العنود": "Alanoud", "الجوهرة": "Aljawhara",
  "مشاعل": "Mashael", "حنان": "Hanan", "إيمان": "Iman", "وفاء": "Wafaa", "منال": "Manal",
  "مها": "Maha", "نادية": "Nadia", "نجلاء": "Najla", "نهى": "Nuha", "هالة": "Hala",
  "هيفاء": "Haifa", "خلود": "Kholoud", "لمياء": "Lamia", "سهى": "Suha", "سمر": "Samar",
  "سحر": "Sahar", "رشا": "Rasha", "روان": "Rawan", "رغد": "Raghad", "رهف": "Rahaf",
  "شهد": "Shahd", "شروق": "Shuruq", "شيماء": "Shaima", "صفاء": "Safaa", "علا": "Ola",
  "غادة": "Ghada", "فاتن": "Faten", "فايزة": "Faiza", "لطيفة": "Latifa", "لولوة": "Lulwa",
  "مروة": "Marwa", "مي": "Mai", "نسرين": "Nisreen", "نور": "Noor", "هبة": "Heba",
  "يارا": "Yara", "يسرى": "Yusra", "بشرى": "Bushra", "تغريد": "Taghreed", "تهاني": "Tahani",
  "ثريا": "Thuraya", "جنى": "Jana", "حصة": "Hessa", "حلا": "Hala", "دانة": "Dana",
  "ديما": "Dima", "ذكرى": "Thikra", "رؤى": "Roa", "رباب": "Rabab", "رحاب": "Rehab",
  "رزان": "Razan", "ريهام": "Reham", "زهرة": "Zahra", "سعاد": "Suad", "سناء": "Sana",
  "سهام": "Siham", "سوسن": "Sawsan", "شادية": "Shadia", "شريفة": "Sharifa", "ضحى": "Doha",
  "عفاف": "Afaf", "عنود": "Anoud", "غيداء": "Ghaida", "فوزية": "Fawzia", "كوثر": "Kawthar",
  "لينا": "Lina", "مضاوي": "Madawi", "ملاك": "Malak", "منيرة": "Munira", "ميساء": "Maysaa",
  "نادرة": "Nadira", "نجاة": "Najat", "نجوى": "Najwa", "نهاية": "Nihaya", "نوف": "Nouf",
  "هاجر": "Hajar", "هديل": "Hadeel", "هلا": "Hala", "هند": "Hind", "وئام": "Wiam",
  "وجدان": "Wejdan", "وداد": "Widad", "ولاء": "Walaa", "وعد": "Waad", "يقين": "Yaqeen",

  // Compound Names (Abd...)
  "عبدالعزيز": "Abdulaziz", "عبداللطيف": "Abdullatif", "عبدالمجيد": "Abdulmajeed",
  "عبدالوهاب": "Abdulwahab", "عبدالاله": "Abdulelah", "عبدالكريم": "Abdulkarim",
  "عبدالرحيم": "Abdulrahim", "عبدالسلام": "Abdulsalam", "عبدالخالق": "Abdulkhaliq",
  "عبدالغني": "Abdulghani", "عبدالرزاق": "Abdulrazzaq", "عبدالفتاح": "Abdulfattah",
  "عبدالقادر": "Abdulkader", "عبدالمحسن": "Abdulmohsen", "عبدالمنعم": "Abdulmonem",
  "عبدالهادي": "Abdulhadi", "عبدالواحد": "Abdulwahed", "عبدالجبار": "Abduljabbar",
  "عبدالستار": "Abdulsattar", "عبدالناصر": "Abdulnasser", "عبدالمعطي": "Abdulmoati",
  "عبدالرؤوف": "Abdulraouf", "عبدالحميد": "Abdulhamid", "عبدالحليم": "Abdulhalim",
  "عبدالحفيظ": "Abdulhafiz", "عبدالحكيم": "Abdulhakim", "عبدالعظيم": "Abdulazim",
  "عبدالعليم": "Abdulalim", "عبدالودود": "Abdulwadood", "عبدالولي": "Abdulwali",
  "عبدالنور": "Abdulnour", "عبدالباري": "Abdulbari", "عبدالباسط": "Abdulbasit",
  "عبدالتواب": "Abdultawwab", "عبدالجليل": "Abduljalil", "عبدالحسيب": "Abdulhasib",
  "عبدالخبير": "Abdulkhabir", "عبدالرافع": "Abdulrafi", "عبدالرشيد": "Abdulrashid",
  "عبدالسميع": "Abdulsami", "عبدالشكور": "Abdulshakoor", "عبدالصبور": "Abdulsabour",
  "عبدالظاهر": "Abdulzahir", "عبدالعلي": "Abdulali", "عبدالغفار": "Abdulghaffar",
  "عبدالغفور": "Abdulghafour", "عبدالقوي": "Abdulqawi", "عبدالقيوم": "Abdulqayyum",
  "عبدالماجد": "Abdulmajid", "عبدالمالك": "Abdulmalik", "عبدالمجيب": "Abdulmujib",
  "عبدالمصور": "Abdulmusawwir", "عبدالمعيد": "Abdulmuid", "عبدالمقتدر": "Abdulmuqtadir",
  "عبدالملك": "Abdulmalik", "عبدالمهيمن": "Abdulmuhaymin", "عبدالمؤمن": "Abdulmumin",
  "عبدالنافع": "Abdulnafi", "عبدالنصير": "Abdulnasir", "عبدالواجد": "Abdulwajid",
  "عبدالوكيل": "Abdulwakil", "عبدالهاد": "Abdulhadi", "عبداليقين": "Abdulyaqin",
  "عبدالبر": "Abdulbarr", "عبدالباقي": "Abdulbaqi", "عبدالبديع": "Abdulbadi",
  "عبدالبعيث": "Abdulbaith", "عبدالحق": "Abdulhaqq", "عبدالحي": "Abdulhayy",
  "عبدالشهيد": "Abdulshahid", "عبدالصمد": "Abdulsamad", "عبدالعفو": "Abdulafu",
  "عبدالقاهر": "Abdulqahir", "عبدالقدوس": "Abdulquddus", "عبدالقدير": "Abdulqadir",
  "عبدالكبير": "Abdulkabir", "عبدالمانع": "Abdulmani", "عبدالمبين": "Abdulmubin",
  "عبدالمتعل": "Abdulmutaal", "عبدالمتين": "Abdulmatin", "عبدالمحصي": "Abdulmuhsi",
  "عبدالمحيي": "Abdulmuhyi", "عبدالمذل": "Abdulmudhill", "عبدالمعز": "Abdulmuizz",
  "عبدالمغني": "Abdulmughni", "عبدالمقدم": "Abdulmuqaddim", "عبدالمقسط": "Abdulmuqsit",
  "عبدالمقيت": "Abdulmuqit", "عبدالمنتقم": "Abdulmuntaqim", "عبدالمنان": "Abdulmannan",
  "عبدالمؤخر": "Abdulmuakhkhir", "عبدالوارث": "Abdulwarith", "عبدالواسع": "Abdulwasi",
  "عبدالوالي": "Abdulwali",
};

// Reverse map for En -> Ar
const commonNamesRev: Record<string, string> = {};
Object.entries(commonNames).forEach(([ar, en]) => {
  commonNamesRev[en.toLowerCase()] = ar;
});

export const transliterateArToEn = (text: string): string => {
  if (!text) return "";
  
  // Check dictionary first
  if (commonNames[text]) return commonNames[text];

  // Fallback to improved character mapping
  let result = text;
  
  // Replace common prefixes/suffixes
  result = result.replace(/^ال/, 'Al');
  result = result.replace(/ة$/, 'a');

  const map: { [key: string]: string } = {
    'ا': 'a', 'أ': 'a', 'إ': 'e', 'آ': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h', 'خ': 'kh',
    'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z',
    'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w',
    'ي': 'y', 'ى': 'a', 'ة': 'a', ' ': ' ', 'ء': ''
  };

  return result.split('').map(char => map[char] || char).join('');
};

export const transliterateEnToAr = (text: string): string => {
  if (!text) return "";
  const lower = text.toLowerCase();
  
  // Check dictionary first
  if (commonNamesRev[lower]) return commonNamesRev[lower];

  // Fallback to improved character mapping
  let result = lower;
  
  // Handle digraphs first
  result = result.replace(/kh/g, 'خ');
  result = result.replace(/sh/g, 'ش');
  result = result.replace(/th/g, 'ث'); // or dh depending on context, but th is safer default
  result = result.replace(/gh/g, 'غ');
  result = result.replace(/ph/g, 'ف');
  result = result.replace(/ee/g, 'ي');
  result = result.replace(/oo/g, 'و');
  result = result.replace(/ou/g, 'و');
  
  const map: { [key: string]: string } = {
    'a': 'ا', 'b': 'ب', 'c': 'ك', 'd': 'د', 'e': 'ي', 'f': 'ف', 'g': 'ج', 'h': 'ه', 'i': 'ي', 'j': 'ج', 
    'k': 'ك', 'l': 'ل', 'm': 'م', 'n': 'ن', 'o': 'و', 'p': 'ب', 'q': 'ك', 'r': 'ر', 's': 'س', 't': 'ت', 
    'u': 'و', 'v': 'ف', 'w': 'و', 'x': 'كس', 'y': 'ي', 'z': 'ز', ' ': ' '
  };

  return result.split('').map(char => map[char] || char).join('');
};
