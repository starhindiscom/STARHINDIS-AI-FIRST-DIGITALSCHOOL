import type { Lang, PartialText } from "./types";

export const LANGUAGES: { code: Lang; label: string; native: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", native: "English", dir: "ltr" },
  { code: "te", label: "Telugu", native: "తెలుగు", dir: "ltr" },
  { code: "hi", label: "Hindi", native: "हिन्दी", dir: "ltr" },
  { code: "ur", label: "Urdu", native: "اردو", dir: "rtl" },
];

export const dirFor = (lang: Lang): "ltr" | "rtl" =>
  LANGUAGES.find((l) => l.code === lang)?.dir ?? "ltr";

type Dict = {
  appName: string;
  tagline: string;
  heroIntro: string;
  pilot: string;
  signInTitle: string;
  signInNote: string;
  roleStudent: string;
  roleParent: string;
  roleTeacher: string;
  demoAccounts: string;
  language: string;

  navHome: string;
  navLessons: string;
  navTutor: string;
  navParent: string;
  navTeacher: string;
  signOut: string;

  greeting: string;
  lessonsDone: string;
  quizAverage: string;
  attendance: string;
  openQuestions: string;
  continueLearning: string;
  allLessons: string;
  start: string;
  resume: string;
  completed: string;
  notStarted: string;
  minutes: string;
  backToLessons: string;
  objective: string;
  practiceQuiz: string;
  question: string;
  submitAnswers: string;
  retryQuiz: string;
  yourScore: string;
  passed: string;
  needsPractice: string;
  correctAnswer: string;
  reviewedLesson: string;
  subject: string;
  classLabel: string;
  reviewInProgress: string;
  terminologyPending: string;

  angleExamples: string;
  angleExplorer: string;
  angleExplorerHint: string;
  angleSmaller: string;
  angleLarger: string;
  angleFigure: string;
  angleAcute: string;
  angleRight: string;
  angleObtuse: string;
  angleStraight: string;
  angleReflex: string;
  angleFullTurn: string;
  degreesLabel: string;
  quickPick: string;
  retryNote: string;

  tutorTitle: string;
  tutorIntro: string;
  tutorPlaceholder: string;
  send: string;
  thinking: string;
  source: string;
  confidence: string;
  high: string;
  medium: string;
  askTeacher: string;
  consentBlocked: string;
  escalationSent: string;
  tutorDisclaimer: string;
  suggested: string;
  notSure: string;

  teacherStudents: string;
  teacherWaiting: string;
  answer: string;
  sendAnswer: string;
  noWaiting: string;
  lastActivity: string;
  average: string;
  noResults: string;
  teacherNote: string;

  children: string;
  viewReport: string;
  consent: string;
  consentData: string;
  consentAI: string;
  requestDeletion: string;
  deletionDone: string;
  on: string;
  off: string;
  parentNote: string;
  noChildren: string;

  privacyNote: string;
  aiSafetyNote: string;
  notFound: string;
};

const dict: Record<keyof Dict, Record<Lang, string>> = {
  appName: {
    en: "Star Hindis Digital School",
    te: "స్టార్ హిందీస్ డిజిటల్ స్కూల్",
    hi: "स्टार हिंदीस डिजिटल स्कूल",
    ur: "اسٹار ہندیس ڈیجیٹل اسکول",
  },
  tagline: {
    en: "Every Student. Every Language. Every Opportunity.",
    te: "ప్రతి విద్యార్థి. ప్రతి భాష. ప్రతి అవకాశం.",
    hi: "हर विद्यार्थी। हर भाषा। हर अवसर।",
    ur: "ہر طالبِ علم۔ ہر زبان۔ ہر موقع۔",
  },
  heroIntro: {
    en: "Learn in your own language with reviewed lessons, an AI tutor that cites its source, and a teacher who checks every result.",
    te: "సమీక్షించిన పాఠాలు, మూలాన్ని చూపే AI ట్యూటర్ మరియు ప్రతి ఫలితాన్ని పరిశీలించే ఉపాధ్యాయుడితో మీ భాషలో నేర్చుకోండి.",
    hi: "समीक्षित पाठ, स्रोत बताने वाला AI ट्यूटर और हर परिणाम जाँचने वाले शिक्षक के साथ अपनी भाषा में सीखें।",
    ur: "جائزہ شدہ اسباق، ماخذ بتانے والا اے آئی ٹیوٹر اور ہر نتیجہ جانچنے والے استاد کے ساتھ اپنی زبان میں سیکھیں۔",
  },
  pilot: {
    en: "Pilot: Vijayawada, Andhra Pradesh",
    te: "పైలట్: విజయవాడ, ఆంధ్రప్రదేశ్",
    hi: "पायलट: विजयवाड़ा, आंध्र प्रदेश",
    ur: "پائلٹ: وجئے واڑہ، آندھرا پردیش",
  },
  signInTitle: {
    en: "Sign in to your learning account",
    te: "మీ లెర్నింగ్ ఖాతాలో సైన్ ఇన్ చేయండి",
    hi: "अपने लर्निंग खाते में साइन इन करें",
    ur: "اپنے لرننگ اکاؤنٹ میں سائن اِن کریں",
  },
  signInNote: {
    en: "This is the MVP demo. Choose a demo account to see what each role can do.",
    te: "ఇది MVP డెమో. ప్రతి పాత్ర ఏమి చేయగలదో చూడటానికి ఒక డెమో ఖాతాను ఎంచుకోండి.",
    hi: "यह MVP डेमो है। हर भूमिका क्या कर सकती है, यह देखने के लिए एक डेमो खाता चुनें।",
    ur: "یہ MVP ڈیمو ہے۔ ہر کردار کیا کر سکتا ہے، یہ دیکھنے کے لیے ایک ڈیمو اکاؤنٹ منتخب کریں۔",
  },
  roleStudent: { en: "Student", te: "విద్యార్థి", hi: "विद्यार्थी", ur: "طالبِ علم" },
  roleParent: { en: "Parent", te: "తల్లిదండ్రులు", hi: "अभिभावक", ur: "والدین" },
  roleTeacher: { en: "Teacher", te: "ఉపాధ్యాయుడు", hi: "शिक्षक", ur: "استاد" },
  demoAccounts: {
    en: "Demo accounts",
    te: "డెమో ఖాతాలు",
    hi: "डेमो खाते",
    ur: "ڈیمو اکاؤنٹس",
  },
  language: { en: "Language", te: "భాష", hi: "भाषा", ur: "زبان" },

  navHome: { en: "My learning", te: "నా లెర్నింగ్", hi: "मेरी पढ़ाई", ur: "میری تعلیم" },
  navLessons: { en: "Lessons", te: "పాఠాలు", hi: "पाठ", ur: "اسباق" },
  navTutor: { en: "AI Tutor", te: "AI ట్యూటర్", hi: "AI ट्यूटर", ur: "اے آئی ٹیوٹر" },
  navParent: { en: "My children", te: "నా పిల్లలు", hi: "मेरे बच्चे", ur: "میرے بچے" },
  navTeacher: { en: "My class", te: "నా తరగతి", hi: "मेरी कक्षा", ur: "میری کلاس" },
  signOut: { en: "Sign out", te: "సైన్ అవుట్", hi: "साइन आउट", ur: "سائن آؤٹ" },

  greeting: { en: "Hello, {name}", te: "నమస్కారం, {name}", hi: "नमस्ते, {name}", ur: "سلام، {name}" },
  lessonsDone: { en: "Lessons done", te: "పూర్తయిన పాఠాలు", hi: "पूरे हुए पाठ", ur: "مکمل اسباق" },
  quizAverage: { en: "Quiz average", te: "క్విజ్ సగటు", hi: "क्विज़ औसत", ur: "کوئز اوسط" },
  attendance: { en: "Attendance", te: "హాజరు", hi: "उपस्थिति", ur: "حاضری" },
  openQuestions: { en: "Open questions", te: "పెండింగ్ ప్రశ్నలు", hi: "खुले सवाल", ur: "کھلے سوالات" },
  continueLearning: {
    en: "Continue learning",
    te: "నేర్చుకోవడం కొనసాగించండి",
    hi: "पढ़ाई जारी रखें",
    ur: "تعلیم جاری رکھیں",
  },
  allLessons: { en: "All lessons", te: "అన్ని పాఠాలు", hi: "सभी पाठ", ur: "تمام اسباق" },
  start: { en: "Start", te: "ప్రారంభించు", hi: "शुरू करें", ur: "شروع کریں" },
  resume: { en: "Resume", te: "కొనసాగించు", hi: "जारी रखें", ur: "جاری رکھیں" },
  completed: { en: "Completed", te: "పూర్తయింది", hi: "पूरा हुआ", ur: "مکمل" },
  notStarted: { en: "Not started", te: "ప్రారంభం కాలేదు", hi: "शुरू नहीं हुआ", ur: "شروع نہیں ہوا" },
  minutes: { en: "min", te: "నిమి", hi: "मिनट", ur: "منٹ" },
  backToLessons: { en: "Back to lessons", te: "పాఠాలకు తిరిగి", hi: "पाठों पर वापस", ur: "اسباق پر واپس" },
  objective: { en: "What you will learn", te: "మీరు నేర్చుకునేది", hi: "आप क्या सीखेंगे", ur: "آپ کیا سیکھیں گے" },
  practiceQuiz: { en: "Practice quiz", te: "సాధన క్విజ్", hi: "अभ्यास क्विज़", ur: "مشاقی کوئز" },
  question: { en: "Question", te: "ప్రశ్న", hi: "प्रश्न", ur: "سوال" },
  submitAnswers: { en: "Submit answers", te: "సమాధానాలు పంపండి", hi: "उत्तर भेजें", ur: "جوابات جمع کریں" },
  retryQuiz: { en: "Try again", te: "మళ్లీ ప్రయత్నించండి", hi: "फिर से कोशिश करें", ur: "دوبارہ کوشش کریں" },
  yourScore: { en: "Your score", te: "మీ స్కోరు", hi: "आपका स्कोर", ur: "آپ کا اسکور" },
  passed: { en: "Well done. Keep going.", te: "బాగుంది. కొనసాగించండి.", hi: "शाबाश। आगे बढ़ें।", ur: "بہت خوب۔ جاری رکھیں۔" },
  needsPractice: {
    en: "Good try. Read the lesson again, then ask your teacher for help.",
    te: "మంచి ప్రయత్నం. పాఠం మళ్లీ చదవండి, తర్వాత ఉపాధ్యాయుడిని అడగండి.",
    hi: "अच्छी कोशिश। पाठ फिर पढ़ें, फिर शिक्षक से मदद माँगें।",
    ur: "اچھی کوشش۔ سبق دوبارہ پڑھیں، پھر استاد سے مدد لیں۔",
  },
  correctAnswer: { en: "Correct answer", te: "సరైన సమాధానం", hi: "सही उत्तर", ur: "درست جواب" },
  reviewedLesson: { en: "Reviewed lesson", te: "సమీక్షించిన పాఠం", hi: "समीक्षित पाठ", ur: "جائزہ شدہ سبق" },
  subject: { en: "Subject", te: "సబ్జెక్ట్", hi: "विषय", ur: "مضمون" },
  classLabel: { en: "Class", te: "తరగతి", hi: "कक्षा", ur: "کلاس" },
  reviewInProgress: {
    en: "This translation is in review. The English text is shown.",
    te: "ఈ అనువాదం సమీక్షలో ఉంది. ఇంగ్లీష్ వచనం చూపబడుతోంది.",
    hi: "इस अनुवाद की समीक्षा चल रही है। अंग्रेज़ी पाठ दिखाया जा रहा है।",
    ur: "اس ترجمے کا جائزہ جاری ہے۔ انگریزی متن دکھایا جا رہا ہے۔",
  },

  terminologyPending: {
    en: "The maths words in this language are still being checked by a teacher. Read them with care until the check is done.",
    te: "ఈ భాషలోని గణిత పదాలు ఇంకా ఉపాధ్యాయుడి పరిశీలనలో ఉన్నాయి. పరిశీలన పూర్తయ్యే వరకు జాగ్రత్తగా చదవండి.",
    hi: "इस भाषा के गणित के शब्द अभी शिक्षक की जाँच में हैं। जाँच पूरी होने तक ध्यान से पढ़ें।",
    ur: "اس زبان کے ریاضی کے الفاظ ابھی استاد کی جانچ میں ہیں۔ جانچ مکمل ہونے تک احتیاط سے پڑھیں۔",
  },

  angleExamples: {
    en: "Types of angles",
    te: "కోణాల రకాలు",
    hi: "कोणों के प्रकार",
    ur: "زاویوں کی اقسام",
  },
  angleExplorer: {
    en: "Angle explorer",
    te: "కోణ అన్వేషకం",
    hi: "कोण अन्वेषक",
    ur: "زاویہ دریافت کریں",
  },
  angleExplorerHint: {
    en: "Move the slider or press the arrow keys to change the angle. The drawing and the name change with it.",
    te: "కోణాన్ని మార్చడానికి స్లైడర్ కదిలించండి లేదా బాణం గుర్తులను నొక్కండి. చిత్రం మరియు పేరు మారుతాయి.",
    hi: "कोण बदलने के लिए स्लाइडर खिसकाएँ या तीर की कुंजियाँ दबाएँ। चित्र और नाम बदल जाएगा।",
    ur: "زاویہ بدلنے کے لیے سلائیڈر ہلائیں یا تیر کے بٹن دبائیں۔ تصویر اور نام بدل جائے گا۔",
  },
  angleSmaller: {
    en: "Make the angle smaller",
    te: "కోణాన్ని చిన్నగా చేయండి",
    hi: "कोण छोटा करें",
    ur: "زاویہ چھوٹا کریں",
  },
  angleLarger: {
    en: "Make the angle larger",
    te: "కోణాన్ని పెద్దగా చేయండి",
    hi: "कोण बड़ा करें",
    ur: "زاویہ بڑا کریں",
  },
  angleFigure: {
    en: "Drawing of a {kind}, {deg} degrees",
    te: "{kind}, {deg} డిగ్రీల చిత్రం",
    hi: "{kind}, {deg} डिग्री का चित्र",
    ur: "{kind}، {deg} ڈگری کی تصویر",
  },
  angleAcute: { en: "acute angle", te: "అల్ప కోణం", hi: "न्यून कोण", ur: "حادہ زاویہ" },
  angleRight: { en: "right angle", te: "లంబ కోణం", hi: "समकोण", ur: "قائمہ زاویہ" },
  angleObtuse: { en: "obtuse angle", te: "అధిక కోణం", hi: "अधिक कोण", ur: "منفرجہ زاویہ" },
  angleStraight: {
    en: "straight angle",
    te: "సరళ కోణం",
    hi: "ऋजु कोण",
    ur: "مستقیم زاویہ",
  },
  angleReflex: {
    en: "reflex angle",
    te: "ప్రతిఫల కోణం",
    hi: "प्रतिवर्ती कोण",
    ur: "منعکسہ زاویہ",
  },
  angleFullTurn: {
    en: "full turn",
    te: "పూర్తి మలుపు",
    hi: "पूरा घेरा",
    ur: "پورا چکر",
  },
  degreesLabel: { en: "Degrees", te: "డిగ్రీలు", hi: "डिग्री", ur: "ڈگری" },
  quickPick: { en: "Quick pick", te: "త్వరిత ఎంపిక", hi: "तुरंत चुनें", ur: "جلدی چنیں" },
  retryNote: {
    en: "You can try the quiz again. Only your best score for this lesson is kept.",
    te: "మీరు క్విజ్ మళ్లీ ప్రయత్నించవచ్చు. ఈ పాఠానికి మీ బెస్ట్ స్కోరు మాత్రమే ఉంచబడుతుంది.",
    hi: "आप क्विज़ फिर आज़मा सकते हैं। इस पाठ का केवल आपका सबसे अच्छा स्कोर रखा जाता है।",
    ur: "آپ کوئز دوبارہ آزما سکتے ہیں۔ اس سبق کا صرف آپ کا بہترین اسکور رکھا جاتا ہے۔",
  },

  tutorTitle: { en: "AI Tutor", te: "AI ట్యూటర్", hi: "AI ट्यूटर", ur: "اے آئی ٹیوٹر" },
  tutorIntro: {
    en: "Ask a question about your lessons. The tutor answers only from reviewed lesson material, in your language.",
    te: "మీ పాఠాల గురించి ప్రశ్న అడగండి. ట్యూటర్ సమీక్షించిన పాఠ్యాంశాల నుండి మాత్రమే, మీ భాషలో సమాధానం ఇస్తుంది.",
    hi: "अपने पाठों के बारे में सवाल पूछें। ट्यूटर केवल समीक्षित पाठ सामग्री से, आपकी भाषा में उत्तर देता है।",
    ur: "اپنے اسباق کے بارے میں سوال پوچھیں۔ ٹیوٹر صرف جائزہ شدہ سبق سے، آپ کی زبان میں جواب دیتا ہے۔",
  },
  tutorPlaceholder: {
    en: "For example: How do plants make food?",
    te: "ఉదా: మొక్కలు ఆహారం ఎలా తయారు చేస్తాయి?",
    hi: "उदाहरण: पौधे भोजन कैसे बनाते हैं?",
    ur: "مثال: پودے خوراک کیسے بناتے ہیں؟",
  },
  send: { en: "Send", te: "పంపు", hi: "भेजें", ur: "بھیجیں" },
  thinking: { en: "Checking reviewed lessons…", te: "సమీక్షించిన పాఠాలు చూస్తోంది…", hi: "समीक्षित पाठ देख रहा है…", ur: "جائزہ شدہ اسباق دیکھے جا رہے ہیں…" },
  source: { en: "Source", te: "మూలం", hi: "स्रोत", ur: "ماخذ" },
  confidence: { en: "Confidence", te: "విశ్వాసం", hi: "विश्वास", ur: "اعتماد" },
  high: { en: "High", te: "అధికం", hi: "उच्च", ur: "زیادہ" },
  medium: { en: "Medium", te: "మధ్యస్థం", hi: "मध्यम", ur: "درمیانہ" },
  consentBlocked: {
    en: "Your guardian has not turned on the AI tutor for this account. Ask your guardian to turn it on.",
    te: "మీ తల్లిదండ్రులు ఈ ఖాతాకు AI ట్యూటర్ ఆన్ చేయలేదు. ఆన్ చేయమని అడగండి.",
    hi: "आपके अभिभावक ने इस खाते के लिए AI ट्यूटर चालू नहीं किया है। उनसे चालू करने को कहें।",
    ur: "آپ کے والدین نے اس اکاؤنٹ کے لیے اے آئی ٹیوٹر آن نہیں کیا۔ ان سے کہیں کہ آن کریں۔",
  },
  askTeacher: { en: "Ask a teacher instead", te: "బదులుగా ఉపాధ్యాయుడిని అడగండి", hi: "इसके बजाय शिक्षक से पूछें", ur: "اس کے بجائے استاد سے پوچھیں" },
  escalationSent: { en: "Sent to your teacher. You will get a reply here.", te: "మీ ఉపాధ్యాయుడికి పంపబడింది. ఇక్కడే సమాధానం వస్తుంది.", hi: "आपके शिक्षक को भेजा गया। जवाब यहीं मिलेगा।", ur: "آپ کے استاد کو بھیج دیا گیا۔ جواب یہیں ملے گا۔" },
  tutorDisclaimer: {
    en: "The tutor gives hints and does not grade students. A teacher decides all results and promotion.",
    te: "ట్యూటర్ సూచనలు మాత్రమే ఇస్తుంది, మార్కులు వేయదు. ఫలితాలు మరియు ప్రమోషన్ ఉపాధ్యాయుడే నిర్ణయిస్తారు.",
    hi: "ट्यूटर केवल संकेत देता है, अंक नहीं देता। परिणाम और प्रमोशन शिक्षक तय करते हैं।",
    ur: "ٹیوٹر صرف اشارے دیتا ہے، نمبر نہیں دیتا۔ نتائج اور ترقی کا فیصلہ استاد کرتا ہے۔",
  },
  suggested: { en: "Try asking", te: "ఇలా అడగండి", hi: "यह पूछें", ur: "یہ پوچھیں" },
  notSure: {
    en: "I do not have a reviewed lesson that answers this. Ask your teacher.",
    te: "దీనికి సమాధానం ఇచ్చే సమీక్షించిన పాఠం నా దగ్గర లేదు. మీ ఉపాధ్యాయుడిని అడగండి.",
    hi: "इसका उत्तर देने वाला समीक्षित पाठ मेरे पास नहीं है। अपने शिक्षक से पूछें।",
    ur: "اس کا جواب دینے والا جائزہ شدہ سبق میرے پاس نہیں۔ اپنے استاد سے پوچھیں۔",
  },

  teacherStudents: { en: "Students", te: "విద్యార్థులు", hi: "विद्यार्थी", ur: "طلبہ" },
  teacherWaiting: { en: "Students waiting for a teacher", te: "ఉపాధ్యాయుడి కోసం ఎదురుచూస్తున్న విద్యార్థులు", hi: "शिक्षक की प्रतीक्षा करते विद्यार्थी", ur: "استاد کا انتظار کرنے والے طلبہ" },
  answer: { en: "Your answer", te: "మీ సమాధానం", hi: "आपका उत्तर", ur: "آپ کا جواب" },
  sendAnswer: { en: "Send answer", te: "సమాధానం పంపండి", hi: "उत्तर भेजें", ur: "جواب بھیجیں" },
  noWaiting: { en: "No open questions right now.", te: "ఇప్పుడు పెండింగ్ ప్రశ్నలు లేవు.", hi: "अभी कोई खुला सवाल नहीं है।", ur: "ابھی کوئی کھلا سوال نہیں۔" },
  lastActivity: { en: "Last activity", te: "చివరి కార్యకలాపం", hi: "पिछली गतिविधि", ur: "آخری سرگرمی" },
  average: { en: "Average", te: "సగటు", hi: "औसत", ur: "اوسط" },
  noResults: { en: "No quiz results yet", te: "ఇంకా క్విజ్ ఫలితాలు లేవు", hi: "अभी कोई क्विज़ परिणाम नहीं", ur: "ابھی کوئی کوئز نتیجہ نہیں" },
  teacherNote: {
    en: "AI questions from students appear here for a teacher to answer. AI never decides results.",
    te: "విద్యార్థుల AI ప్రశ్నలు ఉపాధ్యాయుడు సమాధానం ఇవ్వడానికి ఇక్కడ కనిపిస్తాయి. AI ఫలితాలు నిర్ణయించదు.",
    hi: "विद्यार्थियों के AI सवाल शिक्षक के उत्तर देने के लिए यहाँ दिखते हैं। AI परिणाम तय नहीं करता।",
    ur: "طلبہ کے اے آئی سوالات استاد کے جواب کے لیے یہاں آتے ہیں۔ اے آئی نتائج کا فیصلہ نہیں کرتا۔",
  },

  children: { en: "Children", te: "పిల్లలు", hi: "बच्चे", ur: "بچے" },
  viewReport: { en: "View report", te: "నివేదిక చూడండి", hi: "रिपोर्ट देखें", ur: "رپورٹ دیکھیں" },
  consent: { en: "Consent and privacy", te: "అనుమతి మరియు గోప్యత", hi: "सहमति और गोपनीयता", ur: "اجازت اور رازداری" },
  consentData: { en: "Data processing", te: "డేటా ప్రాసెసింగ్", hi: "डेटा प्रोसेसिंग", ur: "ڈیٹا پروسیسنگ" },
  consentAI: { en: "AI tutor use", te: "AI ట్యూటర్ వాడకం", hi: "AI ट्यूटर का उपयोग", ur: "اے آئی ٹیوٹر کا استعمال" },
  requestDeletion: { en: "Request data deletion", te: "డేటా తొలగింపు కోరండి", hi: "डेटा हटाने का अनुरोध करें", ur: "ڈیٹا حذف کرنے کی درخواست کریں" },
  deletionDone: { en: "Request sent. The data team will contact you.", te: "అభ్యర్థన పంపబడింది. డేటా బృందం మిమ్మల్ని సంప్రదిస్తుంది.", hi: "अनुरोध भेजा गया। डेटा टीम आपसे संपर्क करेगी।", ur: "درخواست بھیج دی گئی۔ ڈیٹا ٹیم آپ سے رابطہ کرے گی۔" },
  on: { en: "On", te: "ఆన్", hi: "चालू", ur: "آن" },
  off: { en: "Off", te: "ఆఫ్", hi: "बंद", ur: "آف" },
  parentNote: {
    en: "You can see only your own children. AI never decides marks or promotion.",
    te: "మీరు మీ పిల్లలను మాత్రమే చూడగలరు. మార్కులు లేదా ప్రమోషన్ AI నిర్ణయించదు.",
    hi: "आप केवल अपने बच्चों को देख सकते हैं। अंक या प्रमोशन AI तय नहीं करता।",
    ur: "آپ صرف اپنے بچوں کو دیکھ سکتے ہیں۔ نمبر یا ترقی کا فیصلہ اے آئی نہیں کرتا۔",
  },
  noChildren: { en: "No child linked to this account.", te: "ఈ ఖాతాకు పిల్లలు లింక్ కాలేదు.", hi: "इस खाते से कोई बच्चा जुड़ा नहीं है।", ur: "اس اکاؤنٹ سے کوئی بچہ منسلک نہیں۔" },

  privacyNote: {
    en: "Student data stays with the guardian and the school. No advertising is shown to children.",
    te: "విద్యార్థి డేటా తల్లిదండ్రులు మరియు పాఠశాలతో మాత్రమే ఉంటుంది. పిల్లలకు ప్రకటనలు చూపబడవు.",
    hi: "विद्यार्थी डेटा अभिभावक और स्कूल के पास रहता है। बच्चों को विज्ञापन नहीं दिखाए जाते।",
    ur: "طلبہ کا ڈیٹا والدین اور اسکول کے پاس رہتا ہے۔ بچوں کو اشتہارات نہیں دکھائے جاتے۔",
  },
  aiSafetyNote: {
    en: "Demo content only. Lesson text is a sample, not an official board curriculum.",
    te: "ఇది డెమో కంటెంట్ మాత్రమే. పాఠ్యాంశం నమూనా; అధికారిక బోర్డు పాఠ్యప్రణాళిక కాదు.",
    hi: "यह केवल डेमो सामग्री है। पाठ नमूना है, आधिकारिक बोर्ड पाठ्यक्रम नहीं।",
    ur: "یہ صرف ڈیمو مواد ہے۔ سبق نمونہ ہے، سرکاری بورڈ نصاب نہیں۔",
  },
  notFound: { en: "Page not found", te: "పేజీ కనబడలేదు", hi: "पेज नहीं मिला", ur: "صفحہ نہیں ملا" },
};

export type TKey = keyof Dict;

export function t(lang: Lang, key: TKey, vars?: Record<string, string>): string {
  let text = dict[key][lang] ?? dict[key].en;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, v);
  }
  return text;
}

/** Get a text field in the chosen language, falling back to English. */
export function pick(lang: Lang, text: PartialText | undefined): string {
  if (!text) return "";
  return text[lang] ?? text.en ?? "";
}

export function pickLines(lang: Lang, text: Partial<Record<Lang, string[]>> | undefined): string[] {
  if (!text) return [];
  return text[lang] ?? text.en ?? [];
}

export function hasTranslation(
  lang: Lang,
  text: Partial<Record<Lang, unknown>> | undefined,
): boolean {
  return Boolean(text && text[lang]);
}
