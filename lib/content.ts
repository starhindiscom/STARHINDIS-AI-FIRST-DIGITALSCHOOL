import type { Lesson, Subject } from "./types";

export const SUBJECTS: Subject[] = [
  { id: "math", emoji: "➗", name: { en: "Mathematics", te: "గణితం", hi: "गणित", ur: "ریاضی" } },
  { id: "science", emoji: "🌱", name: { en: "Science", te: "సైన్స్", hi: "विज्ञान", ur: "سائنس" } },
  { id: "ai", emoji: "🤖", name: { en: "AI and Computing", te: "AI మరియు కంప్యూటింగ్", hi: "AI और कंप्यूटिंग", ur: "اے آئی اور کمپیوٹنگ" } },
  { id: "english", emoji: "✍️", name: { en: "English", te: "ఇంగ్లీష్", hi: "अंग्रेज़ी", ur: "انگریزی" } },
];

export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id);

export const LESSONS: Lesson[] = [
  {
    id: "math-fractions",
    subjectId: "math",
    stage: "Middle",
    classLabel: "Class VII",
    minutes: 25,
    board: "AP State Board (sample)",
    reviewed: true,
    keywords: [
      "fraction", "fractions", "numerator", "denominator", "add", "compare", "equal", "parts",
      "భిన్నం", "भिन्न", "भिन्नों",
    ],
    title: {
      en: "Fractions made simple",
      te: "భిన్నాలు సులభంగా",
      hi: "भिन्न आसान भाषा में",
      ur: "کسر آسان زبان میں",
    },
    summary: {
      en: "Learn what the top and bottom numbers of a fraction mean, and how to add and compare fractions.",
      te: "భిన్నంలో పై మరియు కింది సంఖ్యల అర్థం, భిన్నాలను కలపడం మరియు పోల్చడం నేర్చుకోండి.",
      hi: "भिन्न के ऊपर और नीचे के अंकों का अर्थ, भिन्न जोड़ना और तुलना करना सीखें।",
      ur: "کسر کے اوپر اور نیچے کے اعداد کا مطلب، جمع اور موازنہ سیکھیں۔",
    },
    body: {
      en: [
        "A fraction shows a part of a whole. In 3/4, the bottom number 4 tells how many equal parts the whole is divided into. The top number 3 tells how many of those parts you take.",
        "To add fractions with the same bottom number, add the top numbers and keep the bottom number the same. Example: 1/4 + 2/4 = 3/4.",
        "To compare two fractions, make the bottom numbers the same, then compare the top numbers. Example: 2/3 and 3/5 become 10/15 and 9/15, so 2/3 is bigger.",
      ],
      te: [
        "భిన్నం మొత్తంలో ఒక భాగాన్ని చూపుతుంది. 3/4 లో, కింద ఉన్న 4 మొత్తాన్ని ఎన్ని సమాన భాగాలుగా విభజించారో చెబుతుంది. పైన ఉన్న 3 మీరు తీసుకునే భాగాల సంఖ్య.",
        "కింది సంఖ్య ఒకటే ఉన్న భిన్నాలను కలపడానికి, పై సంఖ్యలను కలపండి. ఉదా: 1/4 + 2/4 = 3/4.",
        "రెండు భిన్నాలను పోల్చడానికి కింది సంఖ్యలను సమానం చేసి, పై సంఖ్యలను పోల్చండి. ఉదా: 2/3 మరియు 3/5 లను 10/15 మరియు 9/15 గా మార్చండి. కాబట్టి 2/3 పెద్దది.",
      ],
      hi: [
        "भिन्न पूरे का एक भाग दिखाती है। 3/4 में नीचे का 4 बताता है कि पूरे को कितने बराबर भागों में बाँटा गया है। ऊपर का 3 बताता है कि आप कितने भाग लेते हैं।",
        "जिन भिन्नों का नीचे का अंक एक जैसा हो, उन्हें जोड़ने के लिए ऊपर के अंक जोड़ें। उदाहरण: 1/4 + 2/4 = 3/4।",
        "दो भिन्नों की तुलना के लिए नीचे के अंक बराबर करें, फिर ऊपर के अंक देखें। उदाहरण: 2/3 और 3/5 को 10/15 और 9/15 बनाएँ, इसलिए 2/3 बड़ी है।",
      ],
    },
    quiz: [
      {
        id: "mf-q1",
        prompt: {
          en: "In 3/4, what does the 4 tell you?",
          te: "3/4 లో, 4 ఏమి చెబుతుంది?",
          hi: "3/4 में 4 क्या बताता है?",
        },
        options: [
          { id: "a", text: { en: "The number of equal parts in the whole", te: "మొత్తంలోని సమాన భాగాల సంఖ్య", hi: "पूरे में बराबर भागों की संख्या" } },
          { id: "b", text: { en: "The number of parts you take", te: "మీరు తీసుకునే భాగాల సంఖ్య", hi: "आप कितने भाग लेते हैं" } },
          { id: "c", text: { en: "The total of two fractions", te: "రెండు భిన్నాల మొత్తం", hi: "दो भिन्नों का जोड़" } },
        ],
        answer: "a",
      },
      {
        id: "mf-q2",
        prompt: { en: "1/5 + 2/5 = ?", te: "1/5 + 2/5 = ?", hi: "1/5 + 2/5 = ?" },
        options: [
          { id: "a", text: { en: "3/10", te: "3/10", hi: "3/10" } },
          { id: "b", text: { en: "3/5", te: "3/5", hi: "3/5" } },
          { id: "c", text: { en: "2/5", te: "2/5", hi: "2/5" } },
        ],
        answer: "b",
      },
      {
        id: "mf-q3",
        prompt: {
          en: "Which fraction is bigger?",
          te: "ఏ భిన్నం పెద్దది?",
          hi: "कौन-सी भिन्न बड़ी है?",
        },
        options: [
          { id: "a", text: { en: "2/3", te: "2/3", hi: "2/3" } },
          { id: "b", text: { en: "3/5", te: "3/5", hi: "3/5" } },
          { id: "c", text: { en: "They are equal", te: "రెండూ సమానం", hi: "दोनों बराबर हैं" } },
        ],
        answer: "a",
      },
    ],
  },
  {
    id: "math-angles",
    subjectId: "math",
    stage: "Middle",
    classLabel: "Class VII",
    minutes: 20,
    board: "AP State Board (sample)",
    reviewed: true,
    interactive: "angles",
    // The English lesson is checked. The Urdu, Hindi and Telugu maths words are
    // written but not yet checked by a teacher, so the page says so.
    pendingTerminology: ["ur", "hi", "te"],
    keywords: [
      "angle", "angles", "degrees", "right", "acute", "obtuse", "triangle", "turn", "90", "180", "360",
      "కోణం", "कोण",
    ],
    title: {
      en: "Understanding angles",
      te: "కోణాలను అర్థం చేసుకోవడం",
      hi: "कोणों को समझना",
      ur: "زاویوں کو سمجھنا",
    },
    summary: {
      en: "Measure a turn in degrees and name angles by size.",
      te: "మలుపును డిగ్రీలలో కొలవండి, పరిమాణం ప్రకారం కోణాలకు పేర్లు పెట్టండి.",
      hi: "मोड़ को डिग्री में नापें और आकार के अनुसार कोणों के नाम रखें।",
      ur: "موڑ کو ڈگری میں ناپیں اور زاویوں کے نام جانیں۔",
    },
    body: {
      en: [
        "An angle is the amount of turn between two lines that meet at a point. We measure angles in degrees, written with the symbol °.",
        "A right angle is exactly 90°. A straight line is 180° and a full turn is 360°. An angle smaller than 90° is acute. An angle between 90° and 180° is obtuse. An angle between 180° and 360° is reflex.",
        "The three angles inside a triangle always add up to 180°. If two angles are 50° and 60°, the third angle is 70°.",
      ],
      ur: [
        "زاویہ ایک نقطے پر ملنے والی دو لکیروں کے درمیان موڑ کی مقدار ہے۔ ہم زاویوں کو ڈگری میں ناپتے ہیں، جس کا نشان ° ہے۔",
        "قائمہ زاویہ بالکل 90° ہوتا ہے۔ سیدھی لکیر 180° اور پورا چکر 360° ہوتا ہے۔ 90° سے چھوٹا زاویہ حادہ زاویہ ہے۔ 90° اور 180° کے درمیان کا زاویہ منفرجہ زاویہ ہے۔ 180° اور 360° کے درمیان کا زاویہ منعکسہ زاویہ ہے۔",
        "مثلث کے تین اندرونی زاویوں کا جوڑ ہمیشہ 180° ہوتا ہے۔ اگر دو زاویے 50° اور 60° ہوں تو تیسرا زاویہ 70° ہوگا۔",
      ],
      te: [
        "ఒక బిందువు వద్ద కలిసే రెండు రేఖల మధ్య మలుపు పరిమాణాన్ని కోణం అంటారు. కోణాలను డిగ్రీలలో (°) కొలుస్తారు.",
        "లంబ కోణం సరిగ్గా 90°. సరళ రేఖ 180°, పూర్తి మలుపు 360°. 90° కంటే చిన్న కోణం అల్ప కోణం. 90° నుండి 180° మధ్య కోణం అధిక కోణం. 180° నుండి 360° మధ్య కోణం ప్రతిఫల కోణం.",
        "త్రిభుజంలోని మూడు కోణాల మొత్తం ఎప్పుడూ 180°. రెండు కోణాలు 50° మరియు 60° అయితే, మూడవ కోణం 70°.",
      ],
      hi: [
        "एक बिंदु पर मिलने वाली दो रेखाओं के बीच के मोड़ को कोण कहते हैं। कोण डिग्री (°) में नापे जाते हैं।",
        "समकोण ठीक 90° होता है। सीधी रेखा 180° और पूरा घेरा 360° होता है। 90° से छोटा कोण न्यून कोण है। 90° से 180° के बीच का कोण अधिक कोण है। 180° से 360° के बीच का कोण प्रतिवर्ती कोण है।",
        "त्रिभुज के तीनों कोणों का जोड़ 180° होता है। यदि दो कोण 50° और 60° हैं, तो तीसरा कोण 70° है।",
      ],
    },
    quiz: [
      {
        id: "ma-q1",
        prompt: {
          en: "How many degrees are in a right angle?",
          te: "లంబ కోణంలో ఎన్ని డిగ్రీలు?",
          hi: "समकोण में कितनी डिग्री होती हैं?",
          ur: "قائمہ زاویے میں کتنی ڈگریاں ہوتی ہیں؟",
        },
        options: [
          { id: "a", text: { en: "90°", te: "90°", hi: "90°", ur: "90°" } },
          { id: "b", text: { en: "180°", te: "180°", hi: "180°", ur: "180°" } },
          { id: "c", text: { en: "360°", te: "360°", hi: "360°", ur: "360°" } },
        ],
        answer: "a",
      },
      {
        id: "ma-q2",
        prompt: {
          en: "An angle of 120° is…",
          te: "120° కోణం…",
          hi: "120° का कोण…",
          ur: "120° کا زاویہ…",
        },
        options: [
          { id: "a", text: { en: "Acute", te: "అల్ప కోణం", hi: "न्यून कोण", ur: "حادہ زاویہ" } },
          {
            id: "b",
            text: { en: "Obtuse", te: "అధిక కోణం", hi: "अधिक कोण", ur: "منفرجہ زاویہ" },
          },
          { id: "c", text: { en: "Right", te: "లంబ కోణం", hi: "समकोण", ur: "قائمہ زاویہ" } },
        ],
        answer: "b",
      },
      {
        id: "ma-q3",
        prompt: {
          en: "Two angles of a triangle are 50° and 60°. What is the third?",
          te: "త్రిభుజంలో రెండు కోణాలు 50° మరియు 60°. మూడవది ఎంత?",
          hi: "त्रिभुज के दो कोण 50° और 60° हैं। तीसरा कितना है?",
          ur: "مثلث کے دو زاویے 50° اور 60° ہیں۔ تیسرا کتنا ہے؟",
        },
        options: [
          { id: "a", text: { en: "70°", te: "70°", hi: "70°", ur: "70°" } },
          { id: "b", text: { en: "80°", te: "80°", hi: "80°", ur: "80°" } },
          { id: "c", text: { en: "110°", te: "110°", hi: "110°", ur: "110°" } },
        ],
        answer: "a",
      },
      {
        id: "ma-q4",
        prompt: {
          en: "A straight line makes an angle of how many degrees?",
          te: "సరళ రేఖ ఎన్ని డిగ్రీల కోణాన్ని చేస్తుంది?",
          hi: "सीधी रेखा कितनी डिग्री का कोण बनाती है?",
          ur: "سیدھی لکیر کتنے ڈگری کا زاویہ بناتی ہے؟",
        },
        options: [
          { id: "a", text: { en: "90°", te: "90°", hi: "90°", ur: "90°" } },
          { id: "b", text: { en: "180°", te: "180°", hi: "180°", ur: "180°" } },
          { id: "c", text: { en: "270°", te: "270°", hi: "270°", ur: "270°" } },
        ],
        answer: "b",
      },
      {
        id: "ma-q5",
        prompt: {
          en: "An angle of 250° is…",
          te: "250° కోణం…",
          hi: "250° का कोण…",
          ur: "250° کا زاویہ…",
        },
        options: [
          { id: "a", text: { en: "Acute", te: "అల్ప కోణం", hi: "न्यून कोण", ur: "حادہ زاویہ" } },
          {
            id: "b",
            text: { en: "Reflex", te: "ప్రతిఫల కోణం", hi: "प्रतिवर्ती कोण", ur: "منعکسہ زاویہ" },
          },
          {
            id: "c",
            text: { en: "Straight", te: "సరళ కోణం", hi: "ऋजु कोण", ur: "مستقیم زاویہ" },
          },
        ],
        answer: "b",
      },
      {
        id: "ma-q6",
        prompt: {
          en: "Two angles of a triangle are 90° and 45°. What is the third?",
          te: "త్రిభుజంలో రెండు కోణాలు 90° మరియు 45°. మూడవది ఎంత?",
          hi: "त्रिभुज के दो कोण 90° और 45° हैं। तीसरा कितना है?",
          ur: "مثلث کے دو زاویے 90° اور 45° ہیں۔ تیسرا کتنا ہے؟",
        },
        options: [
          { id: "a", text: { en: "30°", te: "30°", hi: "30°", ur: "30°" } },
          { id: "b", text: { en: "45°", te: "45°", hi: "45°", ur: "45°" } },
          { id: "c", text: { en: "90°", te: "90°", hi: "90°", ur: "90°" } },
        ],
        answer: "b",
      },
    ],
  },
  {
    id: "sci-photosynthesis",
    subjectId: "science",
    stage: "Middle",
    classLabel: "Class VII",
    minutes: 30,
    board: "AP State Board (sample)",
    reviewed: true,
    keywords: [
      "plant", "plants", "photosynthesis", "food", "leaf", "leaves", "glucose", "oxygen", "water",
      "carbon", "dioxide", "sunlight", "light", "stomata", "roots", "chlorophyll", "make",
      "మొక్క", "ఆహారం", "पौधे", "भोजन",
    ],
    title: {
      en: "How plants make food",
      te: "మొక్కలు ఆహారం ఎలా తయారు చేస్తాయి",
      hi: "पौधे भोजन कैसे बनाते हैं",
      ur: "پودے خوراک کیسے بناتے ہیں",
    },
    summary: {
      en: "Photosynthesis in simple steps: water, air, light and green leaves.",
      te: "కిరణజన్య సంయోగక్రియ సులభ దశలు: నీరు, గాలి, కాంతి మరియు ఆకుపచ్చ ఆకులు.",
      hi: "प्रकाश संश्लेषण सरल चरणों में: पानी, हवा, प्रकाश और हरी पत्तियाँ।",
      ur: "ضیائی تالیف آسان مراحل میں: پانی، ہوا، روشنی اور سبز پتے۔",
    },
    body: {
      en: [
        "Plants make their own food. This process is called photosynthesis. It happens mostly in the leaves.",
        "The plant takes water from the soil through its roots. It takes carbon dioxide from the air through small holes in the leaves called stomata. Sunlight gives the energy for the reaction.",
        "The plant uses water, carbon dioxide and light to make glucose, a sugar. It releases oxygen into the air. Chlorophyll, the green colour in the leaves, catches the light.",
      ],
      te: [
        "మొక్కలు తమ ఆహారాన్ని తామే తయారు చేసుకుంటాయి. ఈ ప్రక్రియను కిరణజన్య సంయోగక్రియ అంటారు. ఇది ఎక్కువగా ఆకులలో జరుగుతుంది.",
        "మొక్క వేర్ల ద్వారా నేల నుండి నీటిని తీసుకుంటుంది. ఆకులలోని సూక్ష్మ రంధ్రాల (స్టొమాటా) ద్వారా గాలి నుండి కార్బన్ డయాక్సైడ్ తీసుకుంటుంది. సూర్యకాంతి శక్తిని ఇస్తుంది.",
        "మొక్క నీరు, కార్బన్ డయాక్సైడ్ మరియు కాంతిని ఉపయోగించి గ్లూకోజ్ (చక్కెర) తయారు చేస్తుంది. ఆక్సిజన్‌ను గాలిలోకి విడుదల చేస్తుంది. ఆకుల్లోని పచ్చని క్లోరోఫిల్ కాంతిని పట్టుకుంటుంది.",
      ],
      hi: [
        "पौधे अपना भोजन खुद बनाते हैं। इस प्रक्रिया को प्रकाश संश्लेषण कहते हैं। यह ज़्यादातर पत्तियों में होता है।",
        "पौधा जड़ों से मिट्टी का पानी लेता है। पत्तियों के छोटे छिद्रों (स्टोमेटा) से हवा की कार्बन डाइऑक्साइड लेता है। सूर्य का प्रकाश ऊर्जा देता है।",
        "पौधा पानी, कार्बन डाइऑक्साइड और प्रकाश से ग्लूकोज़ (शर्करा) बनाता है और ऑक्सीजन हवा में छोड़ता है। पत्तियों का हरा क्लोरोफिल प्रकाश पकड़ता है।",
      ],
    },
    quiz: [
      {
        id: "sp-q1",
        prompt: {
          en: "Which gas do plants take in for photosynthesis?",
          te: "కిరణజన్య సంయోగక్రియకు మొక్క ఏ వాయువును తీసుకుంటుంది?",
          hi: "प्रकाश संश्लेषण के लिए पौधा कौन-सी गैस लेता है?",
        },
        options: [
          { id: "a", text: { en: "Oxygen", te: "ఆక్సిజన్", hi: "ऑक्सीजन" } },
          { id: "b", text: { en: "Carbon dioxide", te: "కార్బన్ డయాక్సైడ్", hi: "कार्बन डाइऑक्साइड" } },
          { id: "c", text: { en: "Nitrogen", te: "నైట్రోజన్", hi: "नाइट्रोजन" } },
        ],
        answer: "b",
      },
      {
        id: "sp-q2",
        prompt: {
          en: "Where does a plant get water for photosynthesis?",
          te: "కిరణజన్య సంయోగక్రియకు మొక్కకు నీరు ఎక్కడ నుండి వస్తుంది?",
          hi: "प्रकाश संश्लेषण के लिए पौधे को पानी कहाँ से मिलता है?",
        },
        options: [
          { id: "a", text: { en: "From the roots", te: "వేర్ల నుండి", hi: "जड़ों से" } },
          { id: "b", text: { en: "From the flowers", te: "పువ్వుల నుండి", hi: "फूलों से" } },
          { id: "c", text: { en: "From the oxygen", te: "ఆక్సిజన్ నుండి", hi: "ऑक्सीजन से" } },
        ],
        answer: "a",
      },
      {
        id: "sp-q3",
        prompt: {
          en: "What does photosynthesis release into the air?",
          te: "కిరణజన్య సంయోగక్రియ గాలిలోకి ఏమి విడుదల చేస్తుంది?",
          hi: "प्रकाश संश्लेषण हवा में क्या छोड़ता है?",
        },
        options: [
          { id: "a", text: { en: "Glucose", te: "గ్లూకోజ్", hi: "ग्लूकोज़" } },
          { id: "b", text: { en: "Carbon dioxide", te: "కార్బన్ డయాక్సైడ్", hi: "कार्बन डाइऑक्साइड" } },
          { id: "c", text: { en: "Oxygen", te: "ఆక్సిజన్", hi: "ऑक्सीजन" } },
        ],
        answer: "c",
      },
    ],
  },
  {
    id: "ai-patterns",
    subjectId: "ai",
    stage: "Middle",
    classLabel: "Class VII",
    minutes: 25,
    board: "Star Hindis AI curriculum (supplementary)",
    reviewed: true,
    keywords: [
      "ai", "artificial", "intelligence", "model", "machine", "learning", "pattern", "patterns",
      "train", "training", "data", "examples", "computer", "wrong", "label", "check",
      "कृत्रिम", "मशीन",
    ],
    title: {
      en: "How machines learn patterns",
      te: "యంత్రాలు నమూనాలు ఎలా నేర్చుకుంటాయి",
      hi: "मशीनें पैटर्न कैसे सीखती हैं",
      ur: "مشیں پیٹرن کیسے سیکھتی ہے",
    },
    summary: {
      en: "An AI model learns from examples and can be wrong. People must check its work.",
      te: "AI మోడల్ ఉదాహరణల నుండి నేర్చుకుంటుంది, తప్పు కూడా కావచ్చు. మనుషులు దాని పనిని తనిఖీ చేయాలి.",
      hi: "AI मॉडल उदाहरणों से सीखता है और ग़लत भी हो सकता है। लोगों को उसका काम जाँचना चाहिए।",
      ur: "اے آئی ماڈل مثالوں سے سیکھتا ہے اور غلط بھی ہو سکتا ہے۔ لوگوں کو اس کا کام جانچنا چاہیے۔",
    },
    body: {
      en: [
        "Artificial intelligence (AI) is a computer program that learns from examples. It does not think like a person and it has no feelings.",
        "A model is shown many examples, such as photos of cats and dogs with labels. It finds patterns in the numbers of the pictures. After training, it can guess the label of a new photo.",
        "A model can be wrong, especially when a new example is very different from its training data. People must check the results. In this school, a teacher reviews AI answers before they are used in class.",
      ],
      te: [
        "కృత్రిమ మేధస్సు (AI) అనేది ఉదాహరణల నుండి నేర్చుకునే కంప్యూటర్ ప్రోగ్రామ్. ఇది మనిషిలా ఆలోచించదు, భావాలు ఉండవు.",
        "మోడల్‌కు లేబుళ్లతో కూడిన పిల్లి, కుక్క ఫోటోల వంటి అనేక ఉదాహరణలు చూపుతారు. అది చిత్రాల సంఖ్యలలో నమూనాలను కనుగొంటుంది. శిక్షణ తర్వాత కొత్త ఫోటో లేబుల్‌ను ఊహించగలదు.",
        "మోడల్ తప్పు పడవచ్చు, ముఖ్యంగా కొత్త ఉదాహరణ శిక్షణ డేటాకు చాలా భిన్నంగా ఉన్నప్పుడు. మనుషులు ఫలితాలను తనిఖీ చేయాలి. ఈ పాఠశాలలో AI సమాధానాలను తరగతిలో ఉపయోగించే ముందు ఉపాధ్యాయుడు సమీక్షిస్తారు.",
      ],
      hi: [
        "कृत्रिम बुद्धिमत्ता (AI) एक कंप्यूटर प्रोग्राम है जो उदाहरणों से सीखता है। यह इंसान की तरह नहीं सोचता और इसकी भावनाएँ नहीं होतीं।",
        "मॉडल को लेबल के साथ बिल्ली और कुत्ते की कई तस्वीरें दिखाई जाती हैं। यह तस्वीरों के अंकों में पैटर्न ढूँढता है। प्रशिक्षण के बाद यह नई तस्वीर का लेबल अनुमान लगा सकता है।",
        "मॉडल ग़लत हो सकता है, ख़ासकर जब नया उदाहरण प्रशिक्षण डेटा से बहुत अलग हो। लोगों को परिणाम जाँचने चाहिए। इस स्कूल में AI उत्तर कक्षा में उपयोग से पहले शिक्षक जाँचते हैं।",
      ],
    },
    quiz: [
      {
        id: "ai-q1",
        prompt: {
          en: "What does an AI model learn from?",
          te: "AI మోడల్ ఏమి నుండి నేర్చుకుంటుంది?",
          hi: "AI मॉडल किससे सीखता है?",
        },
        options: [
          { id: "a", text: { en: "Many examples", te: "అనేక ఉదాహరణలు", hi: "कई उदाहरण" } },
          { id: "b", text: { en: "Rules typed by hand only", te: "చేతితో టైప్ చేసిన నియమాలు మాత్రమే", hi: "केवल हाथ से लिखे नियम" } },
          { id: "c", text: { en: "Nothing", te: "ఏమీ లేదు", hi: "कुछ नहीं" } },
        ],
        answer: "a",
      },
      {
        id: "ai-q2",
        prompt: {
          en: "Why can an AI model be wrong?",
          te: "AI మోడల్ ఎందుకు తప్పు పడవచ్చు?",
          hi: "AI मॉडल ग़लत क्यों हो सकता है?",
        },
        options: [
          { id: "a", text: { en: "New examples are very different from its training data", te: "కొత్త ఉదాహరణలు శిక్షణ డేటాకు చాలా భిన్నంగా ఉంటే", hi: "नए उदाहरण प्रशिक्षण डेटा से बहुत अलग हों" } },
          { id: "b", text: { en: "It is always wrong", te: "ఇది ఎప్పుడూ తప్పు", hi: "यह हमेशा ग़लत है" } },
          { id: "c", text: { en: "It can never be wrong", te: "ఇది ఎప్పుడూ తప్పు కాదు", hi: "यह कभी ग़लत नहीं हो सकता" } },
        ],
        answer: "a",
      },
      {
        id: "ai-q3",
        prompt: {
          en: "Who checks AI answers before class use in this school?",
          te: "ఈ పాఠశాలలో తరగతిలో ఉపయోగించే ముందు AI సమాధానాలను ఎవరు తనిఖీ చేస్తారు?",
          hi: "इस स्कूल में कक्षा में उपयोग से पहले AI उत्तर कौन जाँचता है?",
        },
        options: [
          { id: "a", text: { en: "A teacher", te: "ఉపాధ్యాయుడు", hi: "शिक्षक" } },
          { id: "b", text: { en: "The AI model", te: "AI మోడల్", hi: "AI मॉडल" } },
          { id: "c", text: { en: "No one", te: "ఎవరూ లేరు", hi: "कोई नहीं" } },
        ],
        answer: "a",
      },
    ],
  },
  {
    id: "eng-paragraph",
    subjectId: "english",
    stage: "Middle",
    classLabel: "Class VII",
    minutes: 20,
    board: "AP State Board (sample)",
    reviewed: true,
    keywords: [
      "paragraph", "writing", "sentence", "topic", "idea", "main", "example", "read", "aloud",
      "పేరా", "अनुच्छेद",
    ],
    title: {
      en: "Writing a clear paragraph",
      te: "స్పష్టమైన పేరా రాయడం",
      hi: "स्पष्ट अनुच्छेद लिखना",
      ur: "واضح پیراگراف لکھنا",
    },
    summary: {
      en: "One idea, a topic sentence, and two or three sentences that support it.",
      te: "ఒక ఆలోచన, ఒక ముఖ్య వాక్యం, దానిని బలపరిచే రెండు మూడు వాక్యాలు.",
      hi: "एक विचार, एक मुख्य वाक्य, और उसे सहारा देने वाले दो-तीन वाक्य।",
      ur: "ایک خیال، ایک مرکزی جملہ، اور دو تین جملے اس کی تائید میں۔",
    },
    body: {
      en: [
        "A paragraph is a group of sentences about one idea.",
        "Start with a topic sentence. It tells the reader the main idea. Then add two or three supporting sentences with details or examples.",
        "End with a closing sentence. Keep your sentences short. Read the paragraph aloud to check that it is clear.",
      ],
      te: [
        "ఒక ఆలోచన గురించిన వాక్యాల సమూహాన్ని పేరా అంటారు.",
        "ముఖ్య వాక్యంతో ప్రారంభించండి. అది పాఠకులకు ప్రధాన ఆలోచనను చెబుతుంది. తర్వాత వివరాలు లేదా ఉదాహరణలతో రెండు మూడు సహాయక వాక్యాలు జోడించండి.",
        "ముగింపు వాక్యంతో ఆపండి. వాక్యాలను చిన్నగా ఉంచండి. స్పష్టంగా ఉందో లేదో తెలుసుకోవడానికి పేరాను బయటకు చదవండి.",
      ],
      hi: [
        "एक विचार के बारे में लिखे वाक्यों के समूह को अनुच्छेद कहते हैं।",
        "मुख्य वाक्य से शुरू करें। यह पाठक को मुख्य विचार बताता है। फिर विवरण या उदाहरण के साथ दो-तीन सहायक वाक्य जोड़ें।",
        "अंत में समापन वाक्य लिखें। वाक्य छोटे रखें। स्पष्टता जाँचने के लिए अनुच्छेद को बोलकर पढ़ें।",
      ],
    },
    quiz: [
      {
        id: "ep-q1",
        prompt: { en: "What does the topic sentence do?", te: "ముఖ్య వాక్యం ఏమి చేస్తుంది?", hi: "मुख्य वाक्य क्या करता है?" },
        options: [
          { id: "a", text: { en: "It tells the main idea", te: "ప్రధాన ఆలోచనను చెబుతుంది", hi: "मुख्य विचार बताता है" } },
          { id: "b", text: { en: "It gives the last detail", te: "చివరి వివరం ఇస్తుంది", hi: "अंतिम विवरण देता है" } },
          { id: "c", text: { en: "It starts a new idea", te: "కొత్త ఆలోచన ప్రారంభిస్తుంది", hi: "नया विचार शुरू करता है" } },
        ],
        answer: "a",
      },
      {
        id: "ep-q2",
        prompt: {
          en: "How many main ideas should one paragraph have?",
          te: "ఒక పేరాలో ఎన్ని ప్రధాన ఆలోచనలు ఉండాలి?",
          hi: "एक अनुच्छेद में कितने मुख्य विचार होने चाहिए?",
        },
        options: [
          { id: "a", text: { en: "One", te: "ఒకటి", hi: "एक" } },
          { id: "b", text: { en: "Three", te: "మూడు", hi: "तीन" } },
          { id: "c", text: { en: "As many as possible", te: "వీలైనన్ని", hi: "जितने संभव हों" } },
        ],
        answer: "a",
      },
      {
        id: "ep-q3",
        prompt: {
          en: "How can you check that a paragraph is clear?",
          te: "పేరా స్పష్టంగా ఉందో ఎలా తనిఖీ చేయాలి?",
          hi: "अनुच्छेद स्पष्ट है या नहीं, यह कैसे जाँचें?",
        },
        options: [
          { id: "a", text: { en: "Read it aloud", te: "బయటకు చదవండి", hi: "बोलकर पढ़ें" } },
          { id: "b", text: { en: "Count the letters", te: "అక్షరాలను లెక్కించండి", hi: "अक्षर गिनें" } },
          { id: "c", text: { en: "Ask the AI to grade it", te: "AI కి మార్కులు వేయమని అడగండి", hi: "AI से अंक देने को कहें" } },
        ],
        answer: "a",
      },
    ],
  },
];

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
