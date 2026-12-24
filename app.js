const nepaliDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
// Chrome has no Nepali date names, so toLocaleDateString("ne-NP") would answer in English.
const nepaliWeekdays = ["आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहीबार", "शुक्रबार", "शनिबार"];
const nepaliShortWeekdays = ["आइत", "सोम", "मंगल", "बुध", "बिही", "शुक्र", "शनि"];
const nepaliAdMonths = ["जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर"];
// One painting for each month, in order, in art/month-NAME.webp.
const monthPaintings = [
  ["baisakh", "The Bisket Jatra chariot pulled through Bhaktapur", "भक्तपुरमा बिस्केट जात्राको रथ"],
  ["jestha", "Sagarmatha, a yak and a stupa under prayer flags", "सगरमाथा, याक र लुङ्दरमुनिको स्तूप"],
  ["asar", "Planting rice in the rain", "असारे झरीमा रोपाइँ"],
  ["saun", "A rhino in the Tarai monsoon", "तराईको वर्षामा गैंडा"],
  ["bhadau", "Women dancing at Teej", "तीजमा नाच्दै महिलाहरू"],
  ["asoj", "A Dashain swing and kites", "दशैंको पिङ र चङ्गा"],
  ["kartik", "Tihar lights, a rangoli and a garlanded dog", "तिहारका दियो, रङ्गोली र माला लगाएको कुकुर"],
  ["mangsir", "A wedding procession in Janakpur", "जनकपुरमा विवाहको जन्ती"],
  ["poush", "Yomari Punhi in an old city square", "पुरानो सहरको चोकमा योमरी पुन्हि"],
  ["magh", "A Maghe Sankranti meal in the sun", "घाममा माघे सङ्क्रान्तिको भोजन"],
  ["fagun", "Boating on a lake as the rhododendrons bloom", "गुराँस फुल्दा तालमा डुङ्गा"],
  ["chait", "Holi colours in the Tarai", "तराईमा होलीका रङ"]
];
// Pages that sit under each item of the main navigation.
const sectionGroups = {
  prices: [["rates", "navRates"], ["gold-silver", "navGoldSilver"], ["market", "navMarket"], ["fuel", "navFuel"]],
  tools: [["tools", "navAllTools"], ["date-converter", "navDateConverter"], ["land-converter", "navLand"], ["loan-calculator", "navFinance"]],
  panchang: [["panchang", "navPanchang"], ["shubha-sait", "navShubhaSait"], ["horoscope", "navHoroscope"]]
};
const toolDrawings = { converter: "converter", land: "land", loan: "finance", gold: "gold", sait: "sait", panchang: "panchang", horoscope: "horoscope", market: "market", fuel: "fuel" };
// The drawing for a festival, by its Nepali name. The first match is used, and other dates get a marigold.
const festivalDrawings = [
  [/योमरी/, "yomari"], [/क्रिसमस/, "star"], [/ल्होसार/, "lhosar"], [/पृथ्वी जयन्ती/, "khukuri"],
  [/माघे संक्रान्ति/, "feast"], [/शहीद|लक्ष्मी/, "diyo"], [/श्रीपञ्चमी|शिक्षा|साक्षरता|गुरु|भानु|कानून/, "book"],
  [/शिवरात्रि|साउन सोमबार|गोसाइकुण्ड/, "trishul"], [/फागु|होली/, "colours"], [/घटस्थापना|दशमी|भाइटीका/, "tika"],
  [/फूलपाती|अष्टमी \/ गौरा|संविधान|गणतन्त्र|प्रजातन्त्र|नारी/, "guras"], [/महाअष्टमी|महानवमी/, "kite"], [/जनै/, "thread"],
  [/गाई|गोवर्धन/, "cow"], [/तीज/, "bangles"], [/नयाँ वर्ष|इन्द्रजात्रा/, "rath"], [/बुद्ध/, "stupa"], [/कृष्ण/, "flute"],
  [/एकादशी|प्रदोष|चौथी|पूर्णिमा|औंसी|ईद/, "moon"], [/छठ|संक्रान्ति|योग/, "sun"], [/वातावरण|विविधता|सिमसार|धान/, "tree"]
];
const currencyNames = { USD: "अमेरिकी डलर", CNY: "चिनियाँ युआन", EUR: "युरो", GBP: "पाउन्ड स्टर्लिङ", JPY: "जापानी येन", AUD: "अस्ट्रेलियन डलर", CAD: "क्यानेडियन डलर" };
const placeNames = { "Kathmandu, Pokhara, Dipayal": "काठमाडौं, पोखरा, दिपायल", "Nationwide domestic cylinder": "देशभर, घरायसी सिलिन्डर" };
const timeWindowTranslations = {
  "Rahu Kaal": "राहु काल", Yamaganda: "यमगण्ड", "Gulika Kaal": "गुलिक काल", "Dur Muhurat": "दुर्मुहूर्त",
  "Brahma Muhurta": "ब्रह्म मुहूर्त", "Abhijit Muhurat": "अभिजित मुहूर्त", "Vijaya Muhurat": "विजय मुहूर्त", "Godhuli Muhurat": "गोधूलि मुहूर्त", "Amrit Kaal": "अमृत काल",
  "Avoid new starts and major commitments": "नयाँ सुरुवात र ठूला प्रतिबद्धता नगर्नुहोस्",
  "Avoid departure and sensitive conversations": "यात्रा र संवेदनशील कुराकानी नगर्नुहोस्",
  "Use caution for new financial or legal work": "नयाँ आर्थिक वा कानुनी काममा सावधानी अपनाउनुहोस्",
  "Avoid ceremony-level starts": "ठूला संस्कारको सुरुवात नगर्नुहोस्",
  "Prayer, mantra, study": "प्रार्थना, मन्त्र, अध्ययन", "Important starts": "महत्त्वपूर्ण सुरुवात", "Travel, official work": "यात्रा, कार्यालयको काम",
  "Puja, family rituals": "पूजा, पारिवारिक विधि", "Spiritual work": "आध्यात्मिक काम",
  "Daily puja": "दैनिक पूजा", "New work": "नयाँ काम", Travel: "यात्रा", "Griha puja": "गृह पूजा", Avoid: "नगर्नुहोस्",
  "Best quiet window for japa, study and sankalpa.": "जप, अध्ययन र सङ्कल्पका लागि शान्त समय।",
  "General-purpose shubha window when no specific muhurat is available.": "अरू मुहूर्त नभएको बेला सबै कामका लागि शुभ समय।",
  "Good for departures, paperwork and formal visits.": "प्रस्थान, कागजी काम र औपचारिक भेटका लागि राम्रो।",
  "Gentle evening window for household rituals.": "घरायसी विधिका लागि साँझको समय।",
  "Avoid starting new ventures unless unavoidable.": "अत्यावश्यक नभए नयाँ काम सुरु नगर्नुहोस्।"
};
const monthSeed = [
  {
    name: "वैशाख",
    year: 2083,
    days: 31,
    englishStart: "2026-04-14",
    events: {
      1: "नयाँ वर्ष",
      4: "मातातीर्थ औंसी",
      18: "मजदुर दिवस / बुद्ध जयन्ती / उभौली पर्व",
      22: "मंगलचौथी व्रत",
      24: "किराँत समाज सुधार दिवस",
      25: "विश्व रेडक्रस दिवस",
      26: "कानून दिवस",
      30: "अपरा एकादशी व्रत",
      31: "प्रदोष व्रत"
    }
  },
  {
    name: "जेठ",
    year: 2083,
    days: 31,
    events: {
      1: "वृष संक्रान्ति",
      2: "बटसावित्री व्रत",
      3: "गोसाइकुण्ड स्नान आरम्भ",
      8: "जैविक विविधता दिवस",
      14: "बकर ईद",
      15: "गणतन्त्र दिवस",
      22: "विश्व वातावरण दिवस",
      29: "प्रदोष व्रत",
      31: "विश्व रक्तदाता दिवस"
    }
  },
  {
    name: "असार",
    year: 2083,
    days: 32,
    events: {
      1: "मिथुन संक्रान्ति",
      7: "योग दिवस",
      11: "निर्जला एकादशी",
      15: "धान दिवस / दहीचिउरा",
      20: "सहकारी दिवस",
      29: "भानु जयन्ती"
    }
  },
  {
    name: "साउन",
    year: 2083,
    days: 31,
    events: {
      1: "साउने संक्रान्ति",
      4: "साउन सोमबार",
      11: "साउन सोमबार",
      13: "गुरु पूर्णिमा",
      18: "साउन सोमबार",
      25: "साउन सोमबार"
    }
  },
  {
    name: "भदौ",
    year: 2083,
    days: 31,
    events: {
      1: "नाग पञ्चमी",
      3: "विश्व फोटोग्राफी दिवस",
      12: "जनै पूर्णिमा / रक्षा बन्धन",
      13: "गाईजात्रा",
      19: "श्रीकृष्ण जन्माष्टमी / गौरा पर्व",
      23: "विश्व साक्षरता दिवस",
      26: "कुशे औंसी",
      29: "हरितालिका तीज"
    }
  },
  {
    name: "आश्विन",
    year: 2083,
    days: 31,
    events: {
      3: "संविधान दिवस",
      5: "विश्व शान्ति दिवस",
      9: "इन्द्रजात्रा / विश्व फार्मासिस्ट दिवस",
      11: "विश्व पर्यटन दिवस",
      18: "जितिया पर्व",
      25: "घटस्थापना",
      31: "फूलपाती"
    }
  },
  {
    name: "कार्तिक",
    year: 2083,
    days: 30,
    events: {
      1: "महाअष्टमी",
      3: "महानवमी",
      4: "विजया दशमी",
      8: "कोजाग्रत पूर्णिमा",
      22: "लक्ष्मी पूजा",
      23: "गाई तिहार",
      24: "गोवर्धन पूजा",
      25: "भाइटीका / फाल्गुनन्द जयन्ती",
      29: "छठ पर्व"
    }
  },
  {
    name: "मंसिर",
    year: 2083,
    days: 29,
    events: {
      1: "मंसिर संक्रान्ति",
      8: "पूर्णिमा / गुरु नानक जयन्ती",
      17: "अन्तर्राष्ट्रिय अपाङ्गता दिवस",
      24: "मानव अधिकार दिवस"
    }
  },
  {
    name: "पुष",
    year: 2083,
    days: 30,
    events: {
      1: "पुष संक्रान्ति",
      9: "उधौली पर्व / योमरी पुन्हि",
      10: "क्रिसमस डे",
      15: "तमु ल्होसार",
      27: "पृथ्वी जयन्ती"
    }
  },
  {
    name: "माघ",
    year: 2083,
    days: 29,
    events: {
      1: "माघे संक्रान्ति",
      10: "अन्तर्राष्ट्रिय शिक्षा दिवस",
      16: "शहीद दिवस",
      17: "विश्व कुष्ठरोग दिवस",
      19: "विश्व सिमसार दिवस",
      21: "विश्व क्यान्सर दिवस",
      24: "सोनाम ल्होसार",
      28: "श्रीपञ्चमी"
    }
  },
  {
    name: "फागुन",
    year: 2083,
    days: 30,
    events: {
      7: "प्रजातन्त्र दिवस",
      22: "महाशिवरात्रि",
      24: "नारी दिवस",
      25: "ग्याल्पो ल्होसार"
    }
  },
  {
    name: "चैत",
    year: 2083,
    days: 30,
    events: {
      1: "चैत संक्रान्ति",
      7: "फागु पूर्णिमा",
      8: "तराई होली",
      23: "घोडे जात्रा",
      30: "वर्ष अन्त्य"
    }
  },
  {
    name: "वैशाख",
    year: 2084,
    days: 31,
    provisional: true,
    events: {
      1: "नयाँ वर्ष",
      2: "राम नवमी",
      18: "मजदुर दिवस",
      23: "मातातीर्थ औंसी",
      24: "किराँत समाज सुधार दिवस",
      25: "विश्व रेडक्रस दिवस",
      26: "कानून दिवस"
    }
  },
  {
    name: "जेठ",
    year: 2084,
    days: 32,
    provisional: true,
    events: {
      1: "वृष संक्रान्ति",
      6: "बुद्ध जयन्ती / उभौली पर्व",
      8: "जैविक विविधता दिवस",
      15: "गणतन्त्र दिवस",
      22: "विश्व वातावरण दिवस",
      31: "विश्व रक्तदाता दिवस"
    }
  },
  {
    name: "असार",
    year: 2084,
    days: 31,
    provisional: true,
    events: {
      1: "मिथुन संक्रान्ति",
      6: "योग दिवस",
      15: "धान दिवस / दहीचिउरा",
      18: "सहकारी दिवस",
      29: "भानु जयन्ती"
    }
  },
  {
    name: "साउन",
    year: 2084,
    days: 32,
    provisional: true,
    events: {
      1: "साउने संक्रान्ति",
      2: "गुरु पूर्णिमा",
      3: "साउन सोमबार",
      10: "साउन सोमबार",
      17: "साउन सोमबार",
      21: "नाग पञ्चमी",
      24: "साउन सोमबार",
      31: "साउन सोमबार",
      32: "जनै पूर्णिमा / रक्षा बन्धन"
    }
  },
  {
    name: "भदौ",
    year: 2084,
    days: 31,
    provisional: true,
    events: {
      1: "गाईजात्रा",
      2: "विश्व फोटोग्राफी दिवस",
      8: "श्रीकृष्ण जन्माष्टमी",
      14: "कुशे औंसी",
      17: "हरितालिका तीज",
      22: "विश्व साक्षरता दिवस",
      28: "इन्द्रजात्रा"
    }
  },
  {
    name: "आश्विन",
    year: 2084,
    days: 30,
    provisional: true,
    events: {
      3: "संविधान दिवस",
      4: "विश्व शान्ति दिवस",
      8: "विश्व फार्मासिस्ट दिवस",
      10: "विश्व पर्यटन दिवस",
      13: "घटस्थापना",
      19: "फूलपाती",
      20: "महाअष्टमी",
      21: "महानवमी",
      22: "विजया दशमी",
      27: "कोजाग्रत पूर्णिमा"
    }
  },
  {
    name: "कार्तिक",
    year: 2084,
    days: 30,
    provisional: true,
    events: {
      12: "लक्ष्मी पूजा",
      13: "गोवर्धन पूजा",
      14: "भाइटीका",
      18: "छठ पर्व",
      25: "फाल्गुनन्द जयन्ती",
      28: "पूर्णिमा / गुरु नानक जयन्ती"
    }
  },
  {
    name: "मंसिर",
    year: 2084,
    days: 30,
    provisional: true,
    events: {
      1: "मंसिर संक्रान्ति",
      17: "अन्तर्राष्ट्रिय अपाङ्गता दिवस",
      24: "मानव अधिकार दिवस",
      27: "उधौली पर्व / योमरी पुन्हि"
    }
  },
  {
    name: "पुष",
    year: 2084,
    days: 29,
    provisional: true,
    events: {
      1: "पुष संक्रान्ति",
      9: "क्रिसमस डे",
      15: "तमु ल्होसार",
      27: "पृथ्वी जयन्ती"
    }
  },
  {
    name: "माघ",
    year: 2084,
    days: 29,
    provisional: true,
    events: {
      1: "माघे संक्रान्ति",
      10: "अन्तर्राष्ट्रिय शिक्षा दिवस",
      13: "सोनाम ल्होसार",
      16: "शहीद दिवस / विश्व कुष्ठरोग दिवस",
      18: "श्रीपञ्चमी",
      19: "विश्व सिमसार दिवस",
      21: "विश्व क्यान्सर दिवस"
    }
  },
  {
    name: "फागुन",
    year: 2084,
    days: 30,
    provisional: true,
    events: {
      7: "प्रजातन्त्र दिवस",
      11: "महाशिवरात्रि",
      14: "ग्याल्पो ल्होसार",
      25: "नारी दिवस",
      27: "फागु पूर्णिमा",
      28: "तराई होली"
    }
  },
  {
    name: "चैत",
    year: 2084,
    days: 31,
    provisional: true,
    events: {
      1: "चैत संक्रान्ति",
      12: "घोडे जात्रा",
      31: "वर्ष अन्त्य"
    }
  }
];

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getNepalDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const lookup = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${lookup.year}-${lookup.month}-${lookup.day}`;
}

function formatNepalTime(date = new Date()) {
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    hour: "numeric",
    minute: "2-digit",
    ...(appLanguage === "ne" ? { hourCycle: "h23" } : { hour12: true })
  }).format(date);
  return appLanguage === "ne" ? toNepaliNumber(time) : time;
}

function buildMonths(seed) {
  let start = new Date(`${seed[0].englishStart}T00:00:00`);
  return seed.map((month) => {
    const englishStart = formatDateKey(start);
    const end = addDays(start, month.days - 1);
    const englishRange = `${start.toLocaleDateString("en-US", { month: "long" })} - ${end.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`;
    const built = {
      ...month,
      englishStart,
      englishRange,
      startOffset: start.getDay()
    };
    start = addDays(start, month.days);
    return built;
  });
}

const months = buildMonths(monthSeed);

const holidayDetails = {
  "नयाँ वर्ष": {
    type: "public",
    en: "National new year holiday and the first day of the Bikram Sambat calendar year.",
    ne: "विक्रम संवत् पात्रो वर्षको पहिलो दिन र राष्ट्रिय सार्वजनिक बिदा।"
  },
  "मजदुर दिवस / बुद्ध जयन्ती / उभौली पर्व": {
    type: "public",
    en: "A combined national holiday for Labour Day, Buddha Jayanti and Ubhauli Parva in BS 2083.",
    ne: "वि.सं. २०८३ मा मजदुर दिवस, बुद्ध जयन्ती र उभौली पर्वसँग जोडिएको राष्ट्रिय बिदा।"
  },
  "मातातीर्थ औंसी": {
    type: "special",
    en: "Mother-honouring day, traditionally marked by blessings, remembrance and family visits.",
    ne: "आमाप्रति सम्मान, आशीर्वाद, सम्झना र पारिवारिक भेटघाटसँग जोडिएको दिन।"
  },
  "बकर ईद": {
    type: "public",
    en: "Muslim community festival and listed public holiday where applicable.",
    ne: "मुस्लिम समुदायको पर्व र लागू हुने ठाउँमा सार्वजनिक बिदा।"
  },
  "गणतन्त्र दिवस": {
    type: "public",
    en: "National Republic Day public holiday.",
    ne: "राष्ट्रिय गणतन्त्र दिवसको सार्वजनिक बिदा।"
  },
  "धान दिवस / दहीचिउरा": {
    type: "special",
    en: "National Paddy Day, widely marked with rice planting and dahi-chiura.",
    ne: "रोपाइँ र दही-चिउरासँग जोडिएको राष्ट्रिय धान दिवस।"
  },
  "गुरु पूर्णिमा": {
    type: "festival",
    en: "A day to honor teachers, gurus and spiritual lineages.",
    ne: "गुरु, शिक्षक र आध्यात्मिक परम्पराप्रति सम्मान गर्ने दिन।"
  },
  "साउने संक्रान्ति": {
    type: "festival",
    en: "Start of Shrawan, a month associated with Shiva worship, fasting and seasonal rituals.",
    ne: "शिव आराधना, व्रत र मौसमी संस्कारसँग जोडिएको साउन महिनाको सुरुवात।"
  },
  "साउन सोमबार": {
    type: "fasting",
    en: "Monday vrata in Shrawan, commonly observed with Shiva worship and fasting.",
    ne: "साउन महिनाको सोमबार व्रत, शिव आराधना र उपवाससँग जोडिएको दिन।"
  },
  "जनै पूर्णिमा / रक्षा बन्धन": {
    type: "public",
    en: "Sacred-thread renewal and Raksha Bandhan observance; listed as a public holiday in BS 2083.",
    ne: "जनै फेर्ने र रक्षा बन्धन मनाउने दिन; वि.सं. २०८३ मा सार्वजनिक बिदा।"
  },
  "गाईजात्रा": {
    type: "public",
    en: "Newar community festival, especially observed in Kathmandu Valley.",
    ne: "काठमाडौं उपत्यका केन्द्रित नेवार समुदायको महत्वपूर्ण पर्व।"
  },
  "श्रीकृष्ण जन्माष्टमी / गौरा पर्व": {
    type: "public",
    en: "Krishna Janmashtami and Gaura observance; marked as a major religious festival period.",
    ne: "श्रीकृष्ण जन्माष्टमी र गौरा पर्वसँग जोडिएको महत्वपूर्ण धार्मिक पर्व।"
  },
  "हरितालिका तीज": {
    type: "public",
    en: "Women’s fasting festival dedicated to Shiva-Parvati worship.",
    ne: "शिव-पार्वती आराधना र व्रतसँग जोडिएको महिलाहरूको प्रमुख पर्व।"
  },
  "संविधान दिवस": {
    type: "public",
    en: "National Constitution Day.",
    ne: "राष्ट्रिय संविधान दिवस।"
  },
  "घटस्थापना": {
    type: "public",
    en: "Beginning of Dashain rituals with Jamara sowing.",
    ne: "जमरा राख्ने र दशैं पूजा सुरु गर्ने दिन।"
  },
  "फूलपाती": {
    type: "public",
    en: "Dashain festival day associated with bringing Fulpati into the home or temple.",
    ne: "घर वा मन्दिरमा फूलपाती भित्र्याउने दशैंको विशेष दिन।"
  },
  "महाअष्टमी": {
    type: "public",
    en: "Major Dashain worship day dedicated to Durga.",
    ne: "दुर्गा आराधनासँग जोडिएको दशैंको प्रमुख पूजा दिन।"
  },
  "महानवमी": {
    type: "public",
    en: "Ninth day of Dashain, associated with Durga and vehicle/tool worship.",
    ne: "दुर्गा पूजा, सवारी तथा औजार पूजासँग जोडिएको दशैंको नवौं दिन।"
  },
  "विजया दशमी": {
    type: "public",
    en: "Main Dashain tika day for blessings from elders.",
    ne: "अग्रजबाट टीका-जमरा र आशीर्वाद लिने दशैंको मुख्य दिन।"
  },
  "लक्ष्मी पूजा": {
    type: "public",
    en: "Tihar evening dedicated to worship of Goddess Lakshmi.",
    ne: "देवी लक्ष्मीको आराधनासँग जोडिएको तिहारको विशेष साँझ।"
  },
  "गाई तिहार": {
    type: "public",
    en: "Tihar day honoring cows.",
    ne: "गाईको पूजा र सम्मान गर्ने तिहारको दिन।"
  },
  "गोवर्धन पूजा": {
    type: "public",
    en: "Tihar day associated with Govardhan, Mha Puja and community traditions.",
    ne: "गोवर्धन, म्हपूजा र समुदायगत परम्परासँग जोडिएको तिहारको दिन।"
  },
  "भाइटीका / फाल्गुनन्द जयन्ती": {
    type: "public",
    en: "Bhai Tika, the sibling blessing day of Tihar, alongside Falgunanda Jayanti.",
    ne: "दिदीबहिनी-दाजुभाइको आशीर्वादसँग जोडिएको भाइटीका र फाल्गुनन्द जयन्ती।"
  },
  "छठ पर्व": {
    type: "public",
    en: "Sun worship festival, especially important in the Terai and Mithila communities.",
    ne: "सूर्य उपासनासँग जोडिएको तराई तथा मिथिला समुदायको प्रमुख पर्व।"
  },
  "उधौली पर्व / योमरी पुन्हि": {
    type: "festival",
    en: "Udhauli and Yomari Punhi observances, tied to seasonal and Newar traditions.",
    ne: "मौसमी परम्परा र नेवार संस्कृतिसँग जोडिएका उधौली र योमरी पुन्हि।"
  },
  "तमु ल्होसार": {
    type: "public",
    en: "Gurung community new year festival.",
    ne: "गुरुङ समुदायको नयाँ वर्ष पर्व।"
  },
  "पृथ्वी जयन्ती": {
    type: "public",
    en: "National Unity Day and Prithvi Jayanti.",
    ne: "राष्ट्रिय एकता दिवस तथा पृथ्वी जयन्ती।"
  },
  "माघे संक्रान्ति": {
    type: "public",
    en: "Winter seasonal festival marked with til, chaku, yam and family rituals.",
    ne: "तिल, चाकु, तरुल र पारिवारिक संस्कारसँग जोडिएको मौसमी पर्व।"
  },
  "शहीद दिवस": {
    type: "public",
    en: "Martyrs’ Day, honoring those who sacrificed for the country.",
    ne: "देशका लागि बलिदान दिने शहीदहरूको सम्झना गर्ने दिन।"
  },
  "सोनाम ल्होसार": {
    type: "public",
    en: "Tamang community new year festival.",
    ne: "तामाङ समुदायको नयाँ वर्ष पर्व।"
  },
  "श्रीपञ्चमी": {
    type: "special",
    en: "Saraswati Puja, especially important for students, learning and arts.",
    ne: "विद्यार्थी, विद्या र कलासँग जोडिएको सरस्वती पूजा।"
  },
  "प्रजातन्त्र दिवस": {
    type: "public",
    en: "National Democracy Day.",
    ne: "राष्ट्रिय प्रजातन्त्र दिवस।"
  },
  "महाशिवरात्रि": {
    type: "public",
    en: "Major Shiva worship night, observed with fasting and temple visits.",
    ne: "शिव आराधना, व्रत र मन्दिर दर्शनसँग जोडिएको प्रमुख पर्व।"
  },
  "ग्याल्पो ल्होसार": {
    type: "public",
    en: "Himalayan Buddhist community new year festival.",
    ne: "हिमाली बौद्ध समुदायको नयाँ वर्ष पर्व।"
  },
  "फागु पूर्णिमा": {
    type: "public",
    en: "Holi festival in hill regions.",
    ne: "पहाडी क्षेत्रमा मनाइने होली पर्व।"
  },
  "तराई होली": {
    type: "public",
    en: "Holi festival observed in the Terai region.",
    ne: "तराई क्षेत्रमा मनाइने होली पर्व।"
  },
  "घोडे जात्रा": {
    type: "public",
    en: "Kathmandu Valley festival and public holiday.",
    ne: "काठमाडौं उपत्यकाको जात्रा र सार्वजनिक बिदा।"
  }
};

const tools = [
  {
    icon: "⇄",
    iconKey: "converter",
    title: "Nepali <> English Date Converter",
    category: "Date",
    description: "Quickly convert BS and AD dates",
    preview: [["BS date", "वैशाख २२, २०८३"], ["AD date", "May 5, 2026"], ["Mode", "Approximate local seed"]]
  },
  {
    icon: "▣",
    iconKey: "land",
    title: "Nepali Land Metrics Converter",
    category: "Property",
    description: "Convert Ropani, Bigha, Kattha, Dhur, sq.ft and sq.m",
    preview: [["1 Ropani", "5,476 sq.ft"], ["1 Bigha", "72,900 sq.ft"], ["1 Kattha", "3,645 sq.ft"]]
  },
  {
    icon: "₨",
    iconKey: "loan",
    title: "Finance Calculators",
    category: "Finance",
    description: "EMI, affordability, SIP, RD and fixed deposit calculators",
    preview: [["EMI", "Monthly installment"], ["SIP/RD", "Investment planning"], ["FD", "Cumulative and payout"], ["Compare", "Two loan options"]]
  },
  {
    icon: "Au",
    iconKey: "gold",
    title: "Gold & Silver Rate",
    category: "Rates",
    description: "Daily bullion market snapshot",
    preview: [
      ["Gold Hallmark - tola", "Nrs. 298,600.00"],
      ["Gold Tajabi - tola", "Nrs. 0.00"],
      ["Silver - tola", "Nrs. 5,155.00"],
      ["Gold Hallmark - 10g", "Nrs. 256,000.00"],
      ["Silver - 10g", "Nrs. 4,420.00"],
      ["Last updated", "Thursday, May 07, 2026 - 10:45 AM"]
    ]
  },
  {
    icon: "ॐ",
    iconKey: "sait",
    title: "Shubha Sait",
    category: "Patro",
    description: "Auspicious time finder",
    preview: [["Good window", "11:42 AM - 1:18 PM"], ["Rahu kaal", "3:10 PM - 4:45 PM"], ["Direction", "पूर्व"]]
  },
  {
    icon: "प",
    iconKey: "panchang",
    title: "Nepali Panchang",
    category: "Patro",
    description: "Tithi, nakshatra, yoga and karana",
    preview: [["Tithi", "कृष्ण चतुर्थी"], ["Nakshatra", "अनुराधा"], ["Yoga", "परिधि"]]
  },
  {
    icon: "♈",
    iconKey: "horoscope",
    title: "Nepali Horoscope for the month",
    category: "Astrology",
    description: "Monthly rashi overview",
    preview: [["Rashi", "मेष"], ["Lucky color", "Crimson"], ["Focus", "Work and decisions"]]
  },
  {
    icon: "₨",
    iconKey: "market",
    title: "Vegetable and Fruit wholesale rates",
    category: "Market",
    description: "Kalimati daily wholesale snapshot",
    market: true,
    preview: [
      ["Published", "बैशाख २४, २०८३"],
      ["गोलभेडा ठूलो (भारतीय)", "के.जी. · रू ८५.०० - ९५.०० · औसत रू ९०.००"],
      ["गोलभेडा सानो (लोकल)", "के.जी. · रू ५०.०० - ६५.०० · औसत रू ५८.००"],
      ["गोलभेडा सानो (भारतीय)", "के.जी. · रू ४५.०० - ५०.०० · औसत रू ४७.५०"],
      ["गोलभेडा सानो (तराई)", "के.जी. · रू ४०.०० - ५०.०० · औसत रू ४५.००"],
      ["आलु रातो", "के.जी. · रू २२.०० - २८.०० · औसत रू २४.२५"],
      ["आलु रातो (भारतीय)", "के.जी. · रू २०.०० - २४.०० · औसत रू २२.२५"],
      ["प्याज सुकेको (भारतीय)", "के.जी. · रू ३९.०० - ४२.०० · औसत रू ४०.५०"],
      ["गाजर (लोकल)", "के.जी. · रू ४५.०० - ६०.०० · औसत रू ५२.५०"],
      ["गाजर (तराई)", "के.जी. · रू २८.०० - ४०.०० · औसत रू ३४.००"],
      ["बन्दा (लोकल)", "के.जी. · रू ३०.०० - ४०.०० · औसत रू ३३.३३"],
      ["बन्दा (नरिवल)", "के.जी. · रू २०.०० - ३०.०० · औसत रू २५.००"],
      ["काउली स्थानिय", "के.जी. · रू ४०.०० - ५०.०० · औसत रू ४५.००"],
      ["स्थानीय काउली (ज्यापु)", "के.जी. · रू ५०.०० - ६०.०० · औसत रू ५५.००"],
      ["सेतो मूला (हाइब्रीड)", "के.जी. · रू १५.०० - २०.०० · औसत रू १७.५०"],
      ["भन्टा लाम्चो", "के.जी. · रू ५०.०० - ६५.०० · औसत रू ५९.१७"],
      ["भन्टा डल्लो", "के.जी. · रू ६०.०० - ८०.०० · औसत रू ७०.००"],
      ["बोडी (तने)", "के.जी. · रू १००.०० - १२०.०० · औसत रू ११०.००"],
      ["मकै बोडी", "के.जी. · रू ८०.०० - ९०.०० · औसत रू ८५.००"],
      ["मटरकोशा", "के.जी. · रू ५०.०० - ६०.०० · औसत रू ५५.००"],
      ["घिउ सिमी (लोकल)", "के.जी. · रू ७०.०० - ९०.०० · औसत रू ८०.००"],
      ["घिउ सिमी (हाइब्रीड)", "के.जी. · रू ८०.०० - ९०.०० · औसत रू ८५.००"],
      ["घिउ सिमी (राजमा)", "के.जी. · रू ८०.०० - १००.०० · औसत रू ९०.००"],
      ["भटमासकोशा", "के.जी. · रू १५०.०० - १७०.०० · औसत रू १६२.५०"],
      ["तितो करेला", "के.जी. · रू ३०.०० - ५०.०० · औसत रू ३८.३३"],
      ["लौका", "के.जी. · रू ४५.०० - ६०.०० · औसत रू ५१.६७"],
      ["परवर (लोकल)", "के.जी. · रू ७०.०० - ८०.०० · औसत रू ७५.००"],
      ["परवर (तराई)", "के.जी. · रू ६०.०० - ७०.०० · औसत रू ६५.००"],
      ["घिरौला", "के.जी. · रू ६०.०० - ७५.०० · औसत रू ६८.००"],
      ["झिगूनी", "के.जी. · रू ७०.०० - ८०.०० · औसत रू ७५.००"],
      ["फर्सी पाकेको", "के.जी. · रू ५०.०० - ६०.०० · औसत रू ५५.००"],
      ["फर्सी हरियो (लाम्चो)", "के.जी. · रू ४०.०० - ५०.०० · औसत रू ४५.००"],
      ["हरियो फर्सी (डल्लो)", "के.जी. · रू ३०.०० - ५०.०० · औसत रू ३९.२९"],
      ["भिण्डी", "के.जी. · रू ७०.०० - ८०.०० · औसत रू ७५.००"],
      ["सखरखण्ड", "के.जी. · रू ६५.०० - ७५.०० · औसत रू ७०.००"],
      ["पिंडालू", "के.जी. · रू ४०.०० - ५०.०० · औसत रू ४५.००"],
      ["स्कूस", "के.जी. · रू ५०.०० - ६०.०० · औसत रू ५५.००"],
      ["रायो साग", "के.जी. · रू ७०.०० - ८०.०० · औसत रू ७५.००"],
      ["पालूगो साग", "के.जी. · रू ९०.०० - १००.०० · औसत रू ९५.००"],
      ["चमसूरको साग", "के.जी. · रू १००.०० - १२०.०० · औसत रू ११०.००"],
      ["तोरीको साग", "के.जी. · रू २५.०० - ३५.०० · औसत रू ३०.००"],
      ["मेथीको साग", "के.जी. · रू ९०.०० - १००.०० · औसत रू ९५.००"],
      ["प्याज हरियो", "के.जी. · रू १००.०० - १५०.०० · औसत रू १२३.३३"],
      ["च्याउ (कन्य)", "के.जी. · रू २३०.०० - २६०.०० · औसत रू २४८.००"],
      ["च्याउ (डल्ले)", "के.जी. · रू ३५०.०० - ४००.०० · औसत रू ३७५.००"],
      ["राजा च्याउ", "के.जी. · रू ३००.०० - ३२०.०० · औसत रू ३१०.००"],
      ["सिताके च्याउ", "के.जी. · रू ८००.०० - १,०००.०० · औसत रू ९००.००"],
      ["कुरीलो", "के.जी. · रू ४००.०० - ५००.०० · औसत रू ४५०.००"],
      ["न्यूरो", "के.जी. · रू ८०.०० - १००.०० · औसत रू ९०.००"],
      ["ब्रोकाउली", "के.जी. · रू ९०.०० - ११०.०० · औसत रू १००.००"],
      ["चुकुन्दर", "के.जी. · रू ५५.०० - ६५.०० · औसत रू ५८.७५"],
      ["सजिवन", "के.जी. · रू १३०.०० - १५०.०० · औसत रू १४०.००"],
      ["कोइरालो", "के.जी. · रू ३००.०० - ३५०.०० · औसत रू ३२५.००"],
      ["रातो बन्दा", "के.जी. · रू ४०.०० - ६०.०० · औसत रू ५०.००"],
      ["जिरीको साग", "के.जी. · रू ९०.०० - १००.०० · औसत रू ९५.००"],
      ["सेलरी", "के.जी. · रू १००.०० - १२०.०० · औसत रू ११०.००"],
      ["पार्सले", "के.जी. · रू २५०.०० - ३००.०० · औसत रू २७५.००"],
      ["सौफको साग", "के.जी. · रू ९०.०० - १००.०० · औसत रू ९५.००"],
      ["पुदीना", "के.जी. · रू ९०.०० - ११०.०० · औसत रू १००.००"],
      ["गान्टे मूला", "के.जी. · रू ४०.०० - ५०.०० · औसत रू ४५.००"],
      ["इमली", "के.जी. · रू १७०.०० - १८०.०० · औसत रू १७५.००"],
      ["तामा", "के.जी. · रू १३०.०० - १५०.०० · औसत रू १४०.००"],
      ["तोफु", "के.जी. · रू १३०.०० - १५०.०० · औसत रू १४०.००"],
      ["गुन्दुक", "के.जी. · रू २५०.०० - ३००.०० · औसत रू २७५.००"],
      ["स्याउ (झोले)", "के.जी. · रू २२०.०० - २५०.०० · औसत रू २३५.००"],
      ["स्याउ (फूजी)", "के.जी. · रू २५०.०० - ३००.०० · औसत रू २७५.००"],
      ["केरा", "दर्जन · रू १८०.०० - २२०.०० · औसत रू २००.००"],
      ["कागती", "के.जी. · रू ३७०.०० - ३८०.०० · औसत रू ३७५.००"],
      ["अनार", "के.जी. · रू ४००.०० - ४५०.०० · औसत रू ४२५.००"],
      ["अंगुर (हरियो)", "के.जी. · रू २५०.०० - ३००.०० · औसत रू २७५.००"],
      ["अंगुर (कालो)", "के.जी. · रू ४००.०० - ४५०.०० · औसत रू ४२५.००"],
      ["तरबुजा (हरियो)", "के.जी. · रू ३५.०० - ४५.०० · औसत रू ४०.००"],
      ["भुई कटहर", "प्रति गोटा · रू २३०.०० - २५०.०० · औसत रू २४०.००"],
      ["काक्रो (लोकल)", "के.जी. · रू ६०.०० - ७०.०० · औसत रू ६५.००"],
      ["काक्रो (हाइब्रीड)", "के.जी. · रू ४०.०० - ५०.०० · औसत रू ४६.२५"],
      ["काक्रो (लोकल क्रस)", "के.जी. · रू ६०.०० - ८०.०० · औसत रू ७१.२५"],
      ["रुख कटहर", "के.जी. · रू ६०.०० - ७०.०० · औसत रू ६५.००"],
      ["नासपाती (चाइनिज)", "के.जी. · रू २२०.०० - २५०.०० · औसत रू २३५.००"],
      ["मेवा (नेपाली)", "के.जी. · रू ७०.०० - ८०.०० · औसत रू ७५.००"],
      ["मेवा (भारतीय)", "के.जी. · रू ८०.०० - ९०.०० · औसत रू ८५.००"],
      ["आभोकाडो", "के.जी. · रू ७००.०० - ८००.०० · औसत रू ७५०.००"],
      ["अदुवा", "के.जी. · रू ८०.०० - १००.०० · औसत रू ९०.००"],
      ["खु्र्सानी सुकेको", "के.जी. · रू ४००.०० - ४५०.०० · औसत रू ४२५.००"],
      ["खु्र्सानी हरियो", "के.जी. · रू १००.०० - १२०.०० · औसत रू १११.६७"],
      ["खुर्सानी हरियो (माछे)", "के.जी. · रू ५०.०० - ६०.०० · औसत रू ५५.००"],
      ["खुर्सानी हरियो (अकबरे)", "के.जी. · रू ५००.०० - ६००.०० · औसत रू ५५०.००"],
      ["भेडे खु्र्सानी", "के.जी. · रू ५०.०० - ७०.०० · औसत रू ६२.००"],
      ["लसुन हरियो", "के.जी. · रू १९०.०० - २००.०० · औसत रू १९५.००"],
      ["हरियो धनिया", "के.जी. · रू ५०.०० - ८०.०० · औसत रू ६०.००"],
      ["लसुन सुकेको चाइनिज", "के.जी. · रू १७०.०० - १९०.०० · औसत रू १८०.००"],
      ["लसुन सुकेको नेपाली", "के.जी. · रू ८०.०० - ९०.०० · औसत रू ८५.००"]
    ]
  },
  {
    icon: "⛽",
    iconKey: "fuel",
    title: "Fuel Prices",
    category: "Rates",
    description: "Petrol, diesel and LP gas rates",
    preview: [["Petrol", "NRs 200.0/L"], ["Applies to", "Kathmandu, Pokhara, Dipayal"], ["Updated", "2026-09-01"]]
  }
];

let exchangeRates = [
  ["USD", "U.S. Dollar", "1", "150.51", "151.11"],
  ["CNY", "Chinese Yuan", "1", "22.13", "22.22"],
  ["EUR", "European Euro", "1", "177.07", "177.77"],
  ["GBP", "UK Pound Sterling", "1", "204.87", "205.68"],
  ["JPY", "Japanese Yen", "10", "9.63", "9.66"],
  ["AUD", "Australian Dollar", "1", "109.21", "109.65"],
  ["CAD", "Canadian Dollar", "1", "110.45", "110.89"]
];

let fuelRows = [
  ["Petrol", "NRs 200.0/L", "Kathmandu, Pokhara, Dipayal"],
  ["Diesel", "NRs 200.0/L", "Kathmandu, Pokhara, Dipayal"],
  ["LP Gas", "NRs 2060.0/cyl", "Nationwide domestic cylinder"]
];

let fuelUpdatedAt = window.NEPAL_PATRO_DAILY_DATA?.fuel?.updatedAt || "2026-09-01";
let marketRows = tools.find((tool) => tool.market)?.preview || [];
let marketUpdatedAt = window.NEPAL_PATRO_DAILY_DATA?.market?.updatedAt || "बैशाख २४, २०८३";
let panchangReference = window.NEPAL_PATRO_DAILY_DATA?.panchang || null;
let horoscopeReference = window.NEPAL_PATRO_DAILY_DATA?.horoscope || null;
const horoscopeData = {
  mesh: {
    ne: "मेष", en: "Mesh", icon: "♈", color: "Orange", number: "2", mantra: "ॐ हनुमते नमः", dasha: "Mars discipline",
    briefEn: "Career improves with steady follow-through and courageous decisions.",
    briefNe: "निरन्तरता र साहसी निर्णयले करियरमा सुधार ल्याउँछ।",
    monthlyEn: "This month favors decisive work, pending approvals and direct conversations. Avoid reacting too fast in family matters. Money improves through practical follow-up, not speculation.",
    monthlyNe: "यो महिना निर्णायक काम, अड्किएका स्वीकृति र स्पष्ट संवादका लागि उपयोगी छ। पारिवारिक विषयमा हतारो प्रतिक्रिया नगर्नुहोस्। अनुमानभन्दा व्यवहारिक फलोअपले पैसा सुधार्छ।",
    yearlyEn: "A year for building authority. Study, leadership and land or vehicle planning can move forward if anger and impatience are controlled.",
    yearlyNe: "अधिकार र प्रतिष्ठा बनाउने वर्ष। रिस र अधैर्य नियन्त्रण भए अध्ययन, नेतृत्व, जग्गा वा सवारी योजना अघि बढ्न सक्छ।",
    focusEn: "Leadership, debt cleanup, physical stamina", focusNe: "नेतृत्व, ऋण व्यवस्थापन, शारीरिक ऊर्जा",
    remedyEn: "Offer red flowers on Tuesday, keep a consistent exercise rhythm, and avoid harsh words after sunset.",
    remedyNe: "मंगलबार रातो फूल चढाउनुहोस्, व्यायाम नियमित राख्नुहोस् र सूर्यास्तपछि कठोर बोलीबाट बच्नुहोस्।"
  },
  brish: {
    ne: "वृष", en: "Brish", icon: "♉", color: "White", number: "6", mantra: "ॐ शुक्राय नमः", dasha: "Venus stability",
    briefEn: "Family, savings and comfort improve through steady routines.",
    briefNe: "परिवार, बचत र आराम स्थिर दिनचर्याले सुधार्छ।",
    monthlyEn: "Finance and home matters are central. Choose quality over show. Good for food, design, clothing, land and family discussions. Watch throat, sugar and sleep.",
    monthlyNe: "आर्थिक र घरायसी विषय प्रमुख छन्। देखावाभन्दा गुणस्तर रोज्नुहोस्। खाना, डिजाइन, कपडा, जग्गा र पारिवारिक छलफलका लागि राम्रो। घाँटी, चिनी र निद्रामा ध्यान दिनुहोस्।",
    yearlyEn: "A practical year for assets and skill growth. Slow gains compound strongly if you avoid stubborn decisions.",
    yearlyNe: "सम्पत्ति र सीप वृद्धिका लागि व्यवहारिक वर्ष। जिद्दी निर्णयबाट बच्दा बिस्तारै आएको लाभ मजबुत हुन्छ।",
    focusEn: "Savings, family peace, skill monetization", focusNe: "बचत, पारिवारिक शान्ति, सीपबाट आम्दानी",
    remedyEn: "Donate white food on Friday and keep your bedroom and wallet clutter-free.",
    remedyNe: "शुक्रबार सेतो खानेकुरा दान गर्नुहोस् र शयनकक्ष तथा पर्स सफा राख्नुहोस्।"
  },
  mithun: {
    ne: "मिथुन", en: "Mithun", icon: "♊", color: "Green", number: "5", mantra: "ॐ बुधाय नमः", dasha: "Mercury clarity",
    briefEn: "Learning, writing and networking bring momentum.",
    briefNe: "अध्ययन, लेखन र नेटवर्किङले गति दिन्छ।",
    monthlyEn: "Calls, short trips, trade and study are highlighted. Keep records clean and confirm details twice. A sibling or close friend can be useful.",
    monthlyNe: "फोन, छोटो यात्रा, व्यापार र अध्ययन सक्रिय रहन्छ। कागजपत्र सफा राख्नुहोस् र विवरण दुई पटक पुष्टि गर्नुहोस्। दाजुभाइ/दिदीबहिनी वा नजिकका साथी उपयोगी हुन सक्छन्।",
    yearlyEn: "A year to build communication authority. Digital work, exams, teaching and sales benefit from consistency.",
    yearlyNe: "सञ्चारमा अधिकार बनाउने वर्ष। डिजिटल काम, परीक्षा, अध्यापन र बिक्रीमा निरन्तरताले लाभ दिन्छ।",
    focusEn: "Communication, learning, documentation", focusNe: "सञ्चार, अध्ययन, कागजपत्र",
    remedyEn: "Read or write before noon on Wednesday and avoid gossip.",
    remedyNe: "बुधबार दिउँसोअघि पढ्ने/लेख्ने गर्नुहोस् र गफगाफ/निन्दाबाट बच्नुहोस्।"
  },
  karkat: {
    ne: "कर्कट", en: "Karkat", icon: "♋", color: "Cream", number: "7", mantra: "ॐ सोमाय नमः", dasha: "Moon balance",
    briefEn: "Emotional balance protects money and relationships.",
    briefNe: "भावनात्मक सन्तुलनले पैसा र सम्बन्ध जोगाउँछ।",
    monthlyEn: "Expenses may rise, especially for home or health. Speak gently and sleep on time. Good for caring roles, food, property and family healing.",
    monthlyNe: "घर वा स्वास्थ्यका कारण खर्च बढ्न सक्छ। नरम बोली र समयमा निद्रा आवश्यक। सेवा, खाना, सम्पत्ति र पारिवारिक मिलापका लागि राम्रो।",
    yearlyEn: "A year of emotional maturity. Property, education and family decisions stabilize after careful planning.",
    yearlyNe: "भावनात्मक परिपक्वताको वर्ष। योजना बनाएपछि सम्पत्ति, शिक्षा र पारिवारिक निर्णय स्थिर हुन्छन्।",
    focusEn: "Home, health, emotional discipline", focusNe: "घर, स्वास्थ्य, भावनात्मक अनुशासन",
    remedyEn: "Offer water to Shiva on Monday and reduce late-night screen use.",
    remedyNe: "सोमबार शिवलाई जल अर्पण गर्नुहोस् र राति ढिलो स्क्रीन प्रयोग घटाउनुहोस्।"
  },
  singha: {
    ne: "सिंह", en: "Singha", icon: "♌", color: "Gold", number: "1", mantra: "ॐ सूर्याय नमः", dasha: "Sun authority",
    briefEn: "Visibility rises when ego becomes service.",
    briefNe: "अहंकार सेवा बनेपछि प्रतिष्ठा बढ्छ।",
    monthlyEn: "Leadership, interviews and public work are favorable. Delegate instead of controlling everything. Father, seniors or government matters need respectful handling.",
    monthlyNe: "नेतृत्व, अन्तर्वार्ता र सार्वजनिक काम अनुकूल। सबै नियन्त्रण गर्नुभन्दा जिम्मेवारी बाँड्नुहोस्। पिता, वरिष्ठ वा सरकारी विषयमा सम्मानपूर्ण व्यवहार गर्नुहोस्।",
    yearlyEn: "A year to strengthen reputation. Good for promotion, entrepreneurship and authority if humility remains.",
    yearlyNe: "प्रतिष्ठा मजबुत बनाउने वर्ष। नम्रता रहे पदोन्नति, उद्यम र अधिकारमा लाभ।",
    focusEn: "Recognition, leadership, public trust", focusNe: "पहिचान, नेतृत्व, सार्वजनिक भरोसा",
    remedyEn: "Offer water to the rising sun and keep promises precise.",
    remedyNe: "उदयमान सूर्यलाई जल चढाउनुहोस् र वाचा स्पष्ट तथा सीमित राख्नुहोस्।"
  },
  kanya: {
    ne: "कन्या", en: "Kanya", icon: "♍", color: "Navy", number: "4", mantra: "ॐ बुधाय नमः", dasha: "Mercury refinement",
    briefEn: "Systems, health and accounts need small daily care.",
    briefNe: "प्रणाली, स्वास्थ्य र हिसाबकिताबमा दैनिक सानो ध्यान चाहिन्छ।",
    monthlyEn: "Excellent for planning, editing, audits and health routines. Do not over-criticize loved ones. Clean data and clear schedules are your luck.",
    monthlyNe: "योजना, सम्पादन, लेखापरीक्षण र स्वास्थ्य दिनचर्याका लागि उत्कृष्ट। आफन्तलाई अत्यधिक आलोचना नगर्नुहोस्। सफा डाटा र स्पष्ट तालिका नै भाग्य हो।",
    yearlyEn: "A year of craft and correction. Certifications, service work and operations improve strongly.",
    yearlyNe: "सीप र सुधारको वर्ष। प्रमाणपत्र, सेवा र व्यवस्थापनमा राम्रो वृद्धि।",
    focusEn: "Health, operations, precision", focusNe: "स्वास्थ्य, व्यवस्थापन, सूक्ष्मता",
    remedyEn: "Donate green vegetables on Wednesday and simplify your to-do list.",
    remedyNe: "बुधबार हरियो तरकारी दान गर्नुहोस् र कामको सूची सरल बनाउनुहोस्।"
  },
  tula: {
    ne: "तुला", en: "Tula", icon: "♎", color: "Pink", number: "6", mantra: "ॐ शुक्राय नमः", dasha: "Venus harmony",
    briefEn: "Partnerships improve through fairness and boundaries.",
    briefNe: "न्याय र सीमा राख्दा साझेदारी सुधार्छ।",
    monthlyEn: "Relationships, contracts and design work are highlighted. Avoid pleasing everyone. Good month to renegotiate terms and restore balance.",
    monthlyNe: "सम्बन्ध, सम्झौता र डिजाइन काम प्रमुख। सबैलाई खुसी पार्ने प्रयास नगर्नुहोस्। शर्त पुनः छलफल र सन्तुलन फर्काउन राम्रो महिना।",
    yearlyEn: "A relationship-defining year. Marriage, business partnership and public image need conscious choices.",
    yearlyNe: "सम्बन्ध परिभाषित गर्ने वर्ष। विवाह, व्यापार साझेदारी र सार्वजनिक छविमा सचेत निर्णय चाहिन्छ।",
    focusEn: "Partnership, balance, aesthetics", focusNe: "साझेदारी, सन्तुलन, सौन्दर्य",
    remedyEn: "Light a fragrant diya on Friday and keep agreements written.",
    remedyNe: "शुक्रबार सुगन्धित बत्ती बाल्नुहोस् र सम्झौता लिखित राख्नुहोस्।"
  },
  brischik: {
    ne: "वृश्चिक", en: "Brischik", icon: "♏", color: "Maroon", number: "9", mantra: "ॐ केतवे नमः", dasha: "Ketu depth",
    briefEn: "Quiet strategy works better than force.",
    briefNe: "बलभन्दा शान्त रणनीतिले राम्रो काम गर्छ।",
    monthlyEn: "Research, repayment, hidden matters and healing are active. Do not test people emotionally. Excellent for deep work and financial cleanup.",
    monthlyNe: "अनुसन्धान, ऋण तिर्ने योजना, गोप्य विषय र उपचार सक्रिय। भावनात्मक रूपमा मानिसलाई परीक्षण नगर्नुहोस्। गहिरो काम र आर्थिक सफाइका लागि उत्कृष्ट।",
    yearlyEn: "A transformation year. Let old fears, debt patterns and unhealthy attachments end.",
    yearlyNe: "रूपान्तरणको वर्ष। पुराना डर, ऋणको ढाँचा र अस्वस्थ आसक्ति छोड्नुहोस्।",
    focusEn: "Research, healing, financial detox", focusNe: "अनुसन्धान, उपचार, आर्थिक सफाइ",
    remedyEn: "Meditate on Tuesday evening and avoid secrecy in close relationships.",
    remedyNe: "मंगलबार साँझ ध्यान गर्नुहोस् र नजिकका सम्बन्धमा अनावश्यक गोप्यता नराख्नुहोस्।"
  },
  dhanu: {
    ne: "धनु", en: "Dhanu", icon: "♐", color: "Yellow", number: "3", mantra: "ॐ बृहस्पतये नमः", dasha: "Jupiter expansion",
    briefEn: "Study, travel and advice open doors.",
    briefNe: "अध्ययन, यात्रा र सल्लाहले ढोका खोल्छ।",
    monthlyEn: "Teachers, mentors, legal papers and travel plans are favorable. Avoid preaching. Good for exams, publishing and spiritual commitments.",
    monthlyNe: "गुरु, सल्लाहकार, कानुनी कागज र यात्रा योजना अनुकूल। उपदेश दिने शैली घटाउनुहोस्। परीक्षा, प्रकाशन र आध्यात्मिक संकल्पका लागि राम्रो।",
    yearlyEn: "A growth year through dharma, education and long-distance connections.",
    yearlyNe: "धर्म, शिक्षा र टाढाका सम्बन्धबाट वृद्धि हुने वर्ष।",
    focusEn: "Education, travel, ethics", focusNe: "शिक्षा, यात्रा, नीति",
    remedyEn: "Offer yellow food on Thursday and keep one learning promise.",
    remedyNe: "बिहीबार पहेंलो खानेकुरा चढाउनुहोस् र एउटा अध्ययन वाचा पूरा गर्नुहोस्।"
  },
  makar: {
    ne: "मकर", en: "Makar", icon: "♑", color: "Blue", number: "8", mantra: "ॐ शनैश्चराय नमः", dasha: "Saturn structure",
    briefEn: "Career rewards patience, process and senior support.",
    briefNe: "धैर्य, प्रक्रिया र वरिष्ठ सहयोगले करियरमा फल दिन्छ।",
    monthlyEn: "Workload grows, but so does authority. Keep knees, bones and rest in balance. Good for promotion files and long-term planning.",
    monthlyNe: "कामको भार बढ्छ तर अधिकार पनि बढ्छ। घुँडा, हड्डी र आराममा सन्तुलन राख्नुहोस्। पदोन्नति कागज र दीर्घकालीन योजनाका लागि राम्रो।",
    yearlyEn: "A career-building year. Slow commitments become permanent assets.",
    yearlyNe: "करियर बनाउने वर्ष। बिस्तारै गरिएको प्रतिबद्धता स्थायी सम्पत्ति बन्छ।",
    focusEn: "Career, structure, responsibility", focusNe: "करियर, संरचना, जिम्मेवारी",
    remedyEn: "Serve elders on Saturday and do not delay essential paperwork.",
    remedyNe: "शनिबार वृद्धजनको सेवा गर्नुहोस् र आवश्यक कागजपत्र ढिला नगर्नुहोस्।"
  },
  kumbha: {
    ne: "कुम्भ", en: "Kumbha", icon: "♒", color: "Sky blue", number: "4", mantra: "ॐ शनैश्चराय नमः", dasha: "Saturn innovation",
    briefEn: "Ideas need structure before they become luck.",
    briefNe: "विचार भाग्य बन्नुअघि संरचना चाहिन्छ।",
    monthlyEn: "Friends, networks, technology and community work are active. Keep unusual ideas practical. Good for systems, apps and social causes.",
    monthlyNe: "साथी, नेटवर्क, प्रविधि र समुदायका काम सक्रिय। असामान्य विचारलाई व्यवहारिक बनाउनुहोस्। प्रणाली, एप र सामाजिक कामका लागि राम्रो।",
    yearlyEn: "A year for innovation with discipline. Groups and long-term income streams matter.",
    yearlyNe: "अनुशासनसहित नवप्रवर्तनको वर्ष। समूह र दीर्घकालीन आम्दानी स्रोत महत्वपूर्ण।",
    focusEn: "Networks, systems, innovation", focusNe: "नेटवर्क, प्रणाली, नवप्रवर्तन",
    remedyEn: "Donate black sesame on Saturday and keep digital boundaries healthy.",
    remedyNe: "शनिबार कालो तिल दान गर्नुहोस् र डिजिटल सीमा स्वस्थ राख्नुहोस्।"
  },
  meen: {
    ne: "मीन", en: "Meen", icon: "♓", color: "Sea green", number: "7", mantra: "ॐ नमो भगवते वासुदेवाय", dasha: "Jupiter intuition",
    briefEn: "Intuition is strong; protect energy and choose steady gains.",
    briefNe: "अन्तर्ज्ञान बलियो छ; ऊर्जा जोगाएर स्थिर लाभ रोज्नुहोस्।",
    monthlyEn: "This is a reflective but useful month. Spiritual practice, creative work and quiet planning bring the best results. Avoid emotional spending and unclear promises. Sleep, water intake and boundaries are your medicine.",
    monthlyNe: "यो आत्मचिन्तनशील तर उपयोगी महिना हो। आध्यात्मिक अभ्यास, सिर्जनात्मक काम र शान्त योजना सबैभन्दा फलदायी। भावनात्मक खर्च र अस्पष्ट वाचा नगर्नुहोस्। निद्रा, पानी र सीमा नै औषधि हुन्।",
    yearlyEn: "A year of inner strengthening and financial maturity. Education, healing, foreign links and devotional practice can bring meaningful progress.",
    yearlyNe: "आन्तरिक मजबुती र आर्थिक परिपक्वताको वर्ष। शिक्षा, उपचार, विदेश सम्बन्ध र भक्तिपूर्ण अभ्यासले अर्थपूर्ण प्रगति ल्याउन सक्छ।",
    focusEn: "Spirituality, finance, rest, creativity", focusNe: "आध्यात्म, पैसा, आराम, सिर्जना",
    remedyEn: "Chant Vishnu mantra on Thursday, donate yellow lentils, and keep one day weekly for quiet reset.",
    remedyNe: "बिहीबार विष्णु मन्त्र जप्नुहोस्, पहेंलो दाल दान गर्नुहोस् र हप्तामा एक दिन शान्त पुनर्स्थापनाका लागि राख्नुहोस्।"
  }
};

const saitEventProfiles = {
  purchase: {
    icon: "bag",
    labelEn: "Purchase",
    labelNe: "खरिद",
    windowKey: "abhijit",
    window: "Abhijit Muhurat",
    windowNe: "अभिजित मुहूर्त",
    preferredWeekdays: [1, 3, 4, 5],
    preferredTithi: [2, 3, 5, 7, 10, 11, 13],
    preferredNakshatra: [1, 4, 5, 8, 12, 13, 15, 21],
    focusEn: "Durable goods, vehicles, electronics, household items",
    focusNe: "दिगो सामान, सवारी, इलेक्ट्रोनिक्स र घरायसी सामग्री"
  },
  investment: {
    icon: "chart",
    labelEn: "Investment",
    labelNe: "लगानी",
    windowKey: "abhijit",
    window: "Abhijit Muhurat",
    windowNe: "अभिजित मुहूर्त",
    preferredWeekdays: [1, 3, 4, 5],
    preferredTithi: [2, 5, 7, 10, 11, 13],
    preferredNakshatra: [4, 5, 8, 12, 13, 15, 21, 22],
    focusEn: "Banking, long-term saving, documents, business starts",
    focusNe: "बैंकिङ, दीर्घकालीन बचत, कागजात र व्यवसाय सुरु"
  },
  study: {
    icon: "book",
    labelEn: "Study",
    labelNe: "अध्ययन",
    windowKey: "brahma",
    window: "Brahma Muhurta",
    windowNe: "ब्रह्म मुहूर्त",
    preferredWeekdays: [0, 1, 3, 4, 5],
    preferredTithi: [2, 3, 5, 7, 10, 11, 13],
    preferredNakshatra: [1, 5, 7, 12, 13, 17, 20, 22],
    focusEn: "Exams, new courses, reading plans, mantra practice",
    focusNe: "परीक्षा, नयाँ कोर्स, पढाइ योजना र मन्त्र अभ्यास"
  },
  travel: {
    icon: "route",
    labelEn: "Travel",
    labelNe: "यात्रा",
    windowKey: "vijaya",
    window: "Vijaya Muhurat",
    windowNe: "विजय मुहूर्त",
    preferredWeekdays: [1, 3, 4, 5, 0],
    preferredTithi: [2, 3, 5, 7, 10, 11, 13],
    preferredNakshatra: [1, 4, 6, 7, 12, 15, 20, 22],
    focusEn: "Departures, visa work, formal visits, pilgrimages",
    focusNe: "प्रस्थान, भिसा काम, औपचारिक भेट र तीर्थयात्रा"
  },
  grihaPuja: {
    icon: "home",
    labelEn: "Griha puja",
    labelNe: "गृह पूजा",
    windowKey: "godhuli",
    window: "Godhuli Muhurat",
    windowNe: "गोधूलि मुहूर्त",
    preferredWeekdays: [1, 3, 4, 5],
    preferredTithi: [2, 3, 5, 7, 10, 11, 13, 15],
    preferredNakshatra: [1, 4, 5, 8, 12, 13, 15, 21],
    focusEn: "Household worship, vastu sankalpa, family rituals",
    focusNe: "घर पूजा, वास्तु संकल्प र पारिवारिक अनुष्ठान"
  }
};

const tithiCycle = [
  "Shukla Pratipada", "Shukla Dwitiya", "Shukla Tritiya", "Shukla Chaturthi", "Shukla Panchami",
  "Shukla Shasthi", "Shukla Saptami", "Shukla Ashtami", "Shukla Nawami", "Shukla Dashami",
  "Shukla Ekadashi", "Shukla Dwadashi", "Shukla Trayodashi", "Shukla Chaturdashi", "Purnima",
  "Krishna Pratipada", "Krishna Dwitiya", "Krishna Tritiya", "Krishna Chaturthi", "Krishna Panchami",
  "Krishna Shasthi", "Krishna Saptami", "Krishna Ashtami", "Krishna Nawami", "Krishna Dashami",
  "Krishna Ekadashi", "Krishna Dwadashi", "Krishna Trayodashi", "Krishna Chaturdashi", "Aunsi"
];

const nakshatraCycle = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
  "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha",
  "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
];

const yogaCycle = ["Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyana", "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti"];

const avoidLabels = {
  rahu: { en: "Rahu Kaal", ne: "राहु काल" },
  yamaganda: { en: "Yamaganda", ne: "यमगण्ड" },
  gulika: { en: "Gulika Kaal", ne: "गुलिक काल" },
  rikta: { en: "Rikta tithi", ne: "रिक्ता तिथि" },
  saturday: { en: "Saturday starts", ne: "शनिबार सुरु" }
};

const saitSignalTranslations = {
  "Shukla Pratipada": "शुक्ल प्रतिपदा",
  "Shukla Dwitiya": "शुक्ल द्वितीया",
  "Shukla Tritiya": "शुक्ल तृतीया",
  "Shukla Chaturthi": "शुक्ल चतुर्थी",
  "Shukla Panchami": "शुक्ल पञ्चमी",
  "Shukla Shasthi": "शुक्ल षष्ठी",
  "Shukla Saptami": "शुक्ल सप्तमी",
  "Shukla Ashtami": "शुक्ल अष्टमी",
  "Shukla Nawami": "शुक्ल नवमी",
  "Shukla Dashami": "शुक्ल दशमी",
  "Shukla Ekadashi": "शुक्ल एकादशी",
  "Shukla Dwadashi": "शुक्ल द्वादशी",
  "Shukla Trayodashi": "शुक्ल त्रयोदशी",
  "Shukla Chaturdashi": "शुक्ल चतुर्दशी",
  Purnima: "पूर्णिमा",
  "Krishna Pratipada": "कृष्ण प्रतिपदा",
  "Krishna Dwitiya": "कृष्ण द्वितीया",
  "Krishna Tritiya": "कृष्ण तृतीया",
  "Krishna Chaturthi": "कृष्ण चतुर्थी",
  "Krishna Panchami": "कृष्ण पञ्चमी",
  "Krishna Shasthi": "कृष्ण षष्ठी",
  "Krishna Saptami": "कृष्ण सप्तमी",
  "Krishna Ashtami": "कृष्ण अष्टमी",
  "Krishna Nawami": "कृष्ण नवमी",
  "Krishna Dashami": "कृष्ण दशमी",
  "Krishna Ekadashi": "कृष्ण एकादशी",
  "Krishna Dwadashi": "कृष्ण द्वादशी",
  "Krishna Trayodashi": "कृष्ण त्रयोदशी",
  "Krishna Chaturdashi": "कृष्ण चतुर्दशी",
  Aunsi: "औंसी",
  Ashwini: "अश्विनी",
  Bharani: "भरणी",
  Krittika: "कृत्तिका",
  Rohini: "रोहिणी",
  Mrigashira: "मृगशिरा",
  Ardra: "आर्द्रा",
  Punarvasu: "पुनर्वसु",
  Pushya: "पुष्य",
  Ashlesha: "आश्लेषा",
  Magha: "मघा",
  "Purva Phalguni": "पूर्वाफाल्गुनी",
  "Uttara Phalguni": "उत्तराफाल्गुनी",
  Hasta: "हस्त",
  Chitra: "चित्रा",
  Swati: "स्वाती",
  Vishakha: "विशाखा",
  Anuradha: "अनुराधा",
  Jyeshtha: "ज्येष्ठा",
  Mula: "मूल",
  "Purva Ashadha": "पूर्वाषाढा",
  "Uttara Ashadha": "उत्तराषाढा",
  Shravana: "श्रवण",
  Dhanishta: "धनिष्ठा",
  Shatabhisha: "शतभिषा",
  "Purva Bhadrapada": "पूर्वभाद्रपदा",
  "Uttara Bhadrapada": "उत्तराभाद्रपदा",
  Revati: "रेवती",
  Vishkambha: "विष्कम्भ",
  Priti: "प्रीति",
  Ayushman: "आयुष्मान",
  Saubhagya: "सौभाग्य",
  Shobhana: "शोभन",
  Atiganda: "अतिगण्ड",
  Sukarma: "सुकर्मा",
  Dhriti: "धृति",
  Shula: "शूल",
  Ganda: "गण्ड",
  Vriddhi: "वृद्धि",
  Dhruva: "ध्रुव",
  Vyaghata: "व्याघात",
  Harshana: "हर्षण",
  Vajra: "वज्र",
  Siddhi: "सिद्धि",
  Vyatipata: "व्यतीपात",
  Variyana: "वरीयान",
  Parigha: "परिघ",
  Shiva: "शिव",
  Siddha: "सिद्ध",
  Sadhya: "साध्य",
  Shubha: "शुभ",
  Shukla: "शुक्ल",
  Brahma: "ब्रह्म",
  Indra: "इन्द्र",
  Vaidhriti: "वैधृति",
  Bava: "बव",
  Balava: "बालव",
  Kaulava: "कौलव",
  Taitila: "तैतिल",
  Gara: "गर",
  Vanija: "वणिज",
  Vishti: "विष्टि",
  Shakuni: "शकुनि",
  Chatushpada: "चतुष्पद",
  Naga: "नाग",
  Kimstughna: "किंस्तुघ्न"
};

const karanaNames = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti", "Shakuni", "Chatushpada", "Naga", "Kimstughna"];
const moonSigns = ["मेष", "वृष", "मिथुन", "कर्कट", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुम्भ", "मीन"];

const bsMonthNames = ["वैशाख", "जेठ", "असार", "साउन", "भदौ", "आश्विन", "कार्तिक", "मंसिर", "पुष", "माघ", "फागुन", "चैत"];
const converterStartYear = 1975;
const converterEndYear = 2099;
const converterMinAdDate = new Date("1918-04-13T00:00:00");
const converterMaxAdDate = new Date("2043-04-13T00:00:00");
const converterAnchor = {
  bsYear: 2083,
  bsMonth: 1,
  bsDay: 1,
  adDate: new Date("2026-04-14T00:00:00")
};

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const storedLanguage = localStorage.getItem("nepalPatro:language");
const storedCalendarMode = localStorage.getItem("nepalPatro:calendarMode");
const storedTheme = localStorage.getItem("nepalPatro:theme");

let activeMonthIndex = 0;
let activeDay = null;
let activeRashi = "meen";
let marketSearchQuery = "";
let appLanguage = ["en", "ne"].includes(storedLanguage) ? storedLanguage : "en";
let calendarMode = ["bs", "ad"].includes(storedCalendarMode) ? storedCalendarMode : "bs";
let appTheme = ["light", "dark"].includes(storedTheme) ? storedTheme : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
let sidebarConverterMode = "bs";
let activeHoroscopePeriod = "daily";
let dayModalReturnFocus = null;
let toolModalReturnFocus = null;
let commandModalReturnFocus = null;

const calendarGrid = document.querySelector("#calendarGrid");
const monthLabel = document.querySelector("#monthLabel");
const monthSubLabel = document.querySelector("#monthSubLabel");
const monthSelect = document.querySelector("#monthSelect");
const modalBackdrop = document.querySelector("#modalBackdrop");
const toolBackdrop = document.querySelector("#toolBackdrop");
const noteBox = document.querySelector("#personalNote");
const navLinks = document.querySelectorAll(".main-nav a");
const sectionLinks = document.querySelectorAll("[data-section-link]");
const appSections = document.querySelectorAll(".page");
const languageButtons = document.querySelectorAll("[data-language]");
const calendarModeButtons = document.querySelectorAll("[data-calendar-mode]");
const themeToggle = document.querySelector("#themeToggle");
const horoscopePeriodButtons = document.querySelectorAll("[data-horoscope-period]");
const commandBackdrop = document.querySelector("#commandBackdrop");
const commandSearch = document.querySelector("#commandSearch");
const commandList = document.querySelector("#commandList");
const validSections = ["calendar", "events", "tools", "rates", "gold-silver", "market", "fuel", "horoscope", "horoscope-detail", "date-converter", "land-converter", "loan-calculator", "panchang", "shubha-sait"];
const dailyDataKey = "nepalPatro:dailyDataCheckedAt:v2";
const dailyDataVersionKey = "nepalPatro:dailyDataVersion:v2";
const dailyDataCacheKey = "nepalPatro:dailyDataCache:v2";
const incompleteDataRetryMs = 30 * 60 * 1000;
const dataSourceStatusKey = "nepalPatro:dailyDataSource";
let dailyDataSnapshot = window.NEPAL_PATRO_DAILY_DATA || null;
let goldSilverRows = window.NEPAL_PATRO_DAILY_DATA?.gold?.preview || tools.find((tool) => tool.title === "Gold & Silver Rate")?.preview || [];
let goldUpdatedAt = window.NEPAL_PATRO_DAILY_DATA?.gold?.updatedAt || "Thursday, May 07, 2026 - 10:45 AM";
const liveDataUrl = "https://nepal-patro.vercel.app/api/daily-data";

const translations = {
  en: {
    nextMonth: "Next month",
    previousMonth: "Previous month",
    sourceCode: "Source code",
    footerNote: "Free, with no login and no tracking. For religious, legal or money decisions, confirm with an official source.",
    day: "Day",
    month: "Month",
    year: "Year",
    yearInPaintings: "{year} in twelve paintings",
    festivalsIn: "Festivals and holidays in {month}",
    petrolLitre: "Petrol, 1 litre",
    fineGoldTola: "Fine gold, 1 tola",
    abhijitTime: "Abhijit muhurat",
    today: "Today",
    adShort: "AD",
    bsShort: "BS",
    navFinance: "Loans and savings",
    navLand: "Land units",
    navAllTools: "All tools",
    navPrices: "Prices",
    brandName: "Nepal Patro",
    navCalendar: "Calendar",
    navEvents: "Festivals",
    navTools: "Tools",
    navRates: "Exchange rates",
    navGoldSilver: "Gold and silver",
    navMarket: "Vegetables and fruit",
    navFuel: "Fuel",
    navHoroscope: "Rashifal",
    navDateConverter: "Date converter",
    navPanchang: "Panchang",
    navShubhaSait: "Shubha sait",
    more: "More",
    searchShort: "Search",
    quickJump: "Quick jump",
    searchNepalPatro: "Search Nepal Patro",
    commandPlaceholder: "Search pages, tools, rashi...",
    noCommandMatches: "No matching destination",
    jumpToToday: "Jump to today",
    allRashi: "All rashi",
    todayInNepal: "Today in Nepal",
    nepalTime: "in Nepal",
    nextEvent: "Next festival",
    quickView: "At a glance",
    thisMonth: "This month",
    monthlyPublicHolidays: "Public holidays and special days",
    monthlyHolidayIntro: "A quick list of this month’s public holidays, festivals, fasting days, and observances with short context.",
    monthlyHolidayEmpty: "No major public holiday is listed for this month yet. Check the Events page for smaller observances.",
    publicHoliday: "Public holiday",
    specialDay: "Special day",
    festivalDay: "Festival",
    fastingDay: "Fasting day",
    observanceDay: "Observance",
    openDayDetails: "Open day details",
    bsAdShort: "BS ⇄ AD",
    twoDaysAway: "2 days away",
    shubhaSait: "Shubha sait",
    planner: "Planner",
    savedNotes: "Your notes",
    noSavedNotes: "Open any day in the calendar to write a note. It stays on this device.",
    liveData: "Live data",
    freshness: "When this was last updated",
    freshToday: "Fresh today",
    cachedToday: "Cached today",
    fallbackData: "Fallback data",
    sourceNeedsReview: "Saved copy, not live",
    sourceStale: "Published data is stale",
    savedPrices: "Saved prices, not live",
    sourceVia: "via",
    skipToContent: "Skip to main content",
    verifiedRangeShort: "Verified: BS 1975 - 2099",
    advisory: "Advisory",
    calendarProvisionalNotice: "BS 2084 dates are expected dates. The government has not published the 2084 holiday list yet, so festivals, holidays and some BS dates can still move by a day. Eid is not listed because it depends on sighting the moon.",
    expectedDate: "Expected date",
    calendarReliabilityNotice: "Major 2083 public holidays are aligned with Nepal's Ministry of Home Affairs notice where available. Panchanga and lunar-festival detail is still advisory and should be confirmed with an official patro for religious decisions.",
    panchangNotice: "Panchang values are calculated for Kathmandu and include tithi, nakshatra, yoga, karana, vara, paksha and muhurat windows for planning context. Use an official patro or priest for muhurat, samskar, fasting, and religious decisions.",
    horoscopeNotice: "Advisory Vedic guide. Verify personal decisions with a qualified astrologer.",
    sourceStatus: "Source status",
    liveReference: "Live reference",
    sourceReference: "Reference",
    officialAuthority: "Official authority",
    licensedContent: "Licensed content",
    openSource: "Open source",
    advisoryOnly: "Advisory only",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    sourceLive: "Live source checked",
    sourceFallback: "Offline fallback",
    noLicensedHoroscope: "Full third-party rashifal text needs publisher permission. This app shows original advisory guidance and links to the source.",
    freeHoroscopeNotice: "English daily, weekly and monthly forecasts use the free API when available. Nepali and yearly guidance stay original advisory content.",
    liveForecast: "Live forecast",
    refreshedToday: "Refreshed today",
    panchangAuthorityNote: "Nepal Panchang Nirnayak Bikas Samiti-approved patro should override app guidance for religious decisions.",
    converterNotice: "Converter uses the MIT-licensed @remotemerge/nepali-date-converter table for BS 1975-2099. Confirm official records for legal documents.",
    exportCalendar: "Export calendar",
    exported: "Exported",
    searchMarket: "Search market rates",
    searchMarketPlaceholder: "Search vegetables, fruits, spices...",
    noMarketMatches: "No matching market rates",
    refreshed: "Updated just now",
    refreshFailed: "Refresh failed. Showing saved data.",
    bestWindow: "Best window starts",
    gold: "Gold",
    fineGold: "Fine gold per tola",
    fuel: "Fuel",
    fuelArea: "KTM/Pokhara/Dipayal petrol",
    dateConverter: "Date converter",
    preview: "Preview",
    nepaliDate: "Nepali date",
    englishDate: "English date",
    openFullConverter: "Open full converter",
    upcoming: "Upcoming",
    nextDates: "Upcoming festivals",
    exchangeRates: "Nepal exchange rates",
    forexSnapshot: "Exchange rates",
    currency: "Currency",
    unit: "Unit",
    buy: "Buy",
    sell: "Sell",
    refreshData: "Refresh",
    dailyBullion: "Daily bullion",
    goldSilverPrice: "Gold and silver prices",
    marketRates: "Kalimati wholesale",
    vegetableFruitRates: "Wholesale vegetable and fruit prices",
    fuelPrices: "Nepal Oil Corporation",
    fuelPricesTitle: "Fuel prices",
    kathmandu: "Kathmandu",
    priceNotListed: "Not listed today",
    perLitre: "per litre",
    perCylinder: "per cylinder",
    monthlyRashifal: "Monthly Rashifal",
    nepaliHoroscope: "Rashifal",
    selectRashi: "Select rashi",
    dailyHoroscope: "Daily",
    weeklyHoroscope: "Weekly",
    monthlyHoroscope: "Monthly",
    yearlyHoroscope: "Yearly",
    periodSummary: "Period summary",
    actionPlan: "Action plan",
    doNext: "Do next",
    avoidThis: "Avoid this",
    bestDays: "Best days",
    yearlyStrategy: "Yearly strategy",
    whatItMeans: "What it means",
    howToUseThis: "How to use this",
    remedySteps: "Remedy steps",
    careerMove: "Career move",
    moneyMove: "Money move",
    wellnessMove: "Wellness move",
    relationshipMove: "Relationship move",
    todayForecast: "Today",
    weekForecast: "This week",
    monthForecast: "This month",
    yearForecast: "This year",
    timingAndLuck: "Timing and luck",
    practicalRemedy: "Practical remedy",
    moneyCareer: "Money and career",
    relationshipsHealth: "Relationships and health",
    recommendation: "Recommendation",
    bestUse: "Best use",
    luckyWindow: "Lucky window",
    openRashi: "Open rashi",
    jumpTo: "Jump to",
    page: "Page",
    tool: "Tool",
    convertDates: "Date converter",
    bsToAd: "Nepali to English",
    adToBs: "English to Nepali",
    landTools: "Land tools",
    landConverterTitle: "Land converter",
    landConverterNotice: "Use this for everyday land-area conversion. Verify legal documents with the official survey map or land-revenue office.",
    ropaniSystem: "Ropani System",
    bighaSystem: "Bigha System",
    sqSystem: "Sq.Ft/M System",
    value: "Value",
    ropani: "Ropani",
    aana: "Aana",
    paisa: "Paisa",
    daam: "Daam",
    bigha: "Bigha",
    kattha: "Kattha",
    dhur: "Dhur",
    sqft: "Sq.Ft",
    sqm: "Sq.M",
    financeTools: "Finance tools",
    financeCalculatorsTitle: "Finance calculators",
    loanCalculatorTitle: "Loan EMI Calculator",
    loanCalculatorNotice: "Estimate monthly installments, interest cost, payoff date, comparisons, amendment impact, SIP, RD and fixed deposit returns. Confirm bank fees and repayment terms with your lender.",
    emiInputs: "Loan details",
    loanAmount: "Loan amount",
    interestRate: "Interest rate %",
    tenureYears: "Tenure years",
    tenureMonths: "Tenure months",
    startDate: "Start date",
    monthlyEmi: "EMI per month",
    totalInterest: "Total interest",
    totalPayable: "Total amount",
    emiEndDate: "EMI end date",
    compareInstallments: "Compare monthly installments",
    optionA: "Option A",
    optionB: "Option B",
    amendmentImpact: "Amendment impact",
    currentLoan: "Current loan",
    changedLoan: "Changed loan",
    principal: "Principal",
    remainingMonths: "Remaining months",
    emiChange: "EMI change",
    interestChange: "Interest change",
    totalChange: "Total change",
    optionBMore: "Option B costs {amount} more per month.",
    optionBSaves: "Option B saves {amount} per month.",
    emiShort: "EMI",
    affordability: "Affordability",
    compare: "Compare",
    amendment: "Amendment",
    loanAffordabilityTitle: "Loan affordability",
    affordableEmi: "Affordable EMI",
    affordableLoanAmount: "Affordable loan amount",
    totalInterestPayable: "Total interest payable",
    sipCalculatorTitle: "SIP Calculator",
    rdCalculatorTitle: "RD Calculator",
    fdCalculatorsTitle: "Fixed deposit calculators",
    cumulativeFdTitle: "Cumulative FD",
    payoutFdTitle: "Payout FD",
    investmentAmount: "Investment amount",
    monthlyInvestment: "Monthly investment",
    frequency: "Frequency",
    monthly: "Monthly",
    quarterly: "Quarterly",
    yearly: "Yearly",
    durationYears: "Duration in years",
    durationMonths: "Duration months",
    expectedRate: "Expected rate %",
    maturityAmount: "Maturity amount",
    totalInvestedAmount: "Total invested amount",
    expectedReturns: "Expected returns",
    maturityDate: "Maturity date",
    compoundingFrequency: "Compounding frequency",
    payoutFrequency: "Payout frequency",
    payoutAmount: "Payout amount",
    financeProfilesTitle: "Finance profiles",
    financeProfilesNotice: "Save one local snapshot on this device for quick follow-up. Do not store sensitive banking details.",
    saveCurrentSnapshot: "Save current snapshot",
    clearSnapshot: "Clear snapshot",
    savedSnapshot: "Saved snapshot",
    noSavedSnapshot: "No saved snapshot yet.",
    principalBackAtMaturity: "Principal back at maturity",
    expectedNotGuaranteed: "Expected return, not guaranteed",
    openTool: "Open",
    convert: "Convert",
    quickTools: "Quick tools",
    dailyUtilities: "Tools",
    publicReady: "Public ready",
    shareNepalPatro: "Share Nepal Patro",
    shareNepalPatroText: "A no-login Nepali calendar and daily utility toolkit for family, work, travel, and planning.",
    shareTool: "Share",
    privacyNote: "Privacy",
    linkCopied: "Link copied",
    shareFailed: "Unable to share",
    panchang: "Panchang",
    saveNote: "Save note",
    saved: "Saved",
    chooseMonth: "Choose month",
    noFestival: "No major festival",
    eventNote: "is highlighted for this date. Use this panel to review panchang, market signals and your personal reminder without leaving the calendar.",
    cleanDayNote: "A clean day view for panchang, rashi, market hints and personal notes.",
    todaysSignals: "Today's panchang",
    tithi: "Tithi",
    nakshatra: "Nakshatra",
    yoga: "Yoga",
    karana: "Karana",
    vara: "Vara",
    goodTime: "Good time",
    sunrise: "Sunrise",
    sunset: "Sunset",
    moonTimes: "Moonrise / Moonset",
    paksha: "Paksha",
    krishnaPaksha: "Krishna Paksha",
    inauspiciousTimes: "Avoid starting new work",
    dailyGuidance: "Daily guidance",
    panchangCoverage: "Panchanga coverage",
    panchangFiveLimbs: "Five limbs",
    panchangFiveLimbsNote: "Tithi, vara, nakshatra, yoga and karana are shown for Kathmandu.",
    panchangTimeWindows: "Time windows",
    panchangTimeWindowsNote: "Sunrise, sunset, moonrise, moonset, Rahu Kaal, Yamaganda, Gulika, Dur Muhurat and shubha windows appear when calculated.",
    calendarEventsCoverage: "Calendar events",
    calendarEventsCoverageNote: "Major 2083 public holidays are MoHA-aligned where available; full lunar festival authority requires an official patro.",
    auspiciousPlanner: "Auspicious time planner",
    findAuspiciousDays: "Find auspicious days",
    saitPlannerIntro: "Choose a start date, event type, and avoid filters to see the strongest upcoming planning windows.",
    fromDate: "From date",
    eventType: "Event type",
    planningHorizon: "Planning horizon",
    next30Days: "Next 30 days",
    next60Days: "Next 60 days",
    next120Days: "Next 4 months",
    avoidWindows: "Avoid options",
    avoidRahu: "Rahu Kaal",
    avoidYamaganda: "Yamaganda",
    avoidGulika: "Gulika Kaal",
    avoidRikta: "Rikta tithi",
    avoidSaturday: "Saturday starts",
    eventPurchase: "Purchase",
    eventInvestment: "Investment",
    eventStudy: "Study",
    eventTravel: "Travel",
    eventGrihaPuja: "Griha puja",
    strongestUpcoming: "Strongest upcoming days",
    monthOutlook: "Month outlook",
    noSaitMatches: "No strong matches with the current filters. Try a longer horizon or fewer avoid options.",
    excellent: "Excellent",
    good: "Good",
    usable: "Usable",
    recommendedWindow: "Recommended window",
    matchedSignals: "Matched signals",
    avoidedSignals: "Avoided signals",
    topMonth: "Top month",
    saitCorrected: "This page has been corrected. Dates it suggested before 23 December 2026 did not follow the real tithi and nakshatra. If you chose one of them, please check it again.",
    saitNotice: "For marriage, bratabandha, griha prabesh and other sanskar-level decisions, confirm with a family priest or official patro before finalizing.",
    toolPreview: "Tool preview",
    overview: "Overview",
    notes: "Notes",
    festival: "Festival",
    rashi: "Rashi",
    luckyColor: "Lucky color",
    personalNote: "Personal note",
    notePlaceholder: "Add a reminder for this day"
  },
  ne: {
    nextMonth: "अर्को महिना",
    previousMonth: "अघिल्लो महिना",
    sourceCode: "सोर्स कोड",
    footerNote: "निःशुल्क, लगइन र ट्र्याकिङ बिना। धार्मिक, कानुनी वा आर्थिक निर्णयअघि आधिकारिक स्रोतसँग पुष्टि गर्नुहोस्।",
    day: "दिन",
    month: "महिना",
    year: "वर्ष",
    yearInPaintings: "बाह्र चित्रमा {year}",
    festivalsIn: "{month} का चाडपर्व र बिदा",
    petrolLitre: "पेट्रोल, १ लिटर",
    fineGoldTola: "छापावाल सुन, १ तोला",
    abhijitTime: "अभिजित मुहूर्त",
    today: "आज",
    adShort: "ई.सं.",
    bsShort: "वि.सं.",
    navFinance: "ऋण र बचत",
    navLand: "जग्गा नाप",
    navAllTools: "सबै टुल्स",
    navPrices: "मूल्य",
    brandName: "नेपाली पात्रो",
    navCalendar: "पात्रो",
    navEvents: "चाडपर्व",
    navTools: "टुल्स",
    navRates: "विनिमय दर",
    navGoldSilver: "सुनचाँदी",
    navMarket: "तरकारी र फलफूल",
    navFuel: "इन्धन",
    navHoroscope: "राशिफल",
    navDateConverter: "मिति परिवर्तन",
    navPanchang: "पञ्चाङ्ग",
    navShubhaSait: "शुभ साइत",
    more: "थप",
    searchShort: "खोज",
    quickJump: "छिटो जानुहोस्",
    searchNepalPatro: "नेपाल पात्रो खोज्नुहोस्",
    commandPlaceholder: "पेज, टुल, राशि खोज्नुहोस्...",
    noCommandMatches: "मिल्दो गन्तव्य भेटिएन",
    jumpToToday: "आजमा जानुहोस्",
    allRashi: "सबै राशि",
    todayInNepal: "आज नेपालमा",
    nepalTime: "नेपाल समय",
    nextEvent: "आउँदो पर्व",
    quickView: "एक नजरमा",
    thisMonth: "यो महिना",
    monthlyPublicHolidays: "सार्वजनिक बिदा र विशेष दिन",
    monthlyHolidayIntro: "यो महिनाका सार्वजनिक बिदा, चाडपर्व, व्रत र विशेष दिनहरूको छोटो विवरण।",
    monthlyHolidayEmpty: "यो महिनाका लागि प्रमुख सार्वजनिक बिदा सूचीकृत छैन। साना अवसरका लागि Events पेज हेर्नुहोस्।",
    publicHoliday: "सार्वजनिक बिदा",
    specialDay: "विशेष दिन",
    festivalDay: "पर्व",
    fastingDay: "व्रत",
    observanceDay: "अवसर",
    openDayDetails: "दिनको विवरण खोल्नुहोस्",
    bsAdShort: "वि.सं. ⇄ ई.सं.",
    twoDaysAway: "२ दिन बाँकी",
    shubhaSait: "शुभ साइत",
    planner: "योजना",
    savedNotes: "तपाईंका नोट",
    noSavedNotes: "पात्रोको कुनै दिन खोलेर नोट लेख्नुहोस्। नोट यही उपकरणमा मात्र रहन्छ।",
    liveData: "लाइभ डाटा",
    freshness: "पछिल्लो अपडेट",
    freshToday: "आजको ताजा",
    cachedToday: "आजको क्यास",
    fallbackData: "बैकल्पिक डाटा",
    sourceNeedsReview: "सुरक्षित प्रति, लाइभ होइन",
    sourceStale: "प्रकाशित डाटा पुरानो छ",
    savedPrices: "सुरक्षित गरिएको मूल्य, लाइभ होइन",
    sourceVia: "स्रोत:",
    skipToContent: "मुख्य सामग्रीमा जानुहोस्",
    verifiedRangeShort: "प्रमाणित: वि.सं. १९७५ - २०९९",
    advisory: "सल्लाह",
    calendarProvisionalNotice: "वि.सं. २०८४ का मितिहरू अनुमानित हुन्। सरकारले २०८४ को बिदा सूची अझै प्रकाशित गरेको छैन, त्यसैले चाडपर्व, बिदा र केही मिति एक दिन तलमाथि हुन सक्छन्। चन्द्रमा देखिएपछि मात्र तय हुने भएकाले ईद समावेश छैन।",
    expectedDate: "अनुमानित मिति",
    calendarReliabilityNotice: "उपलब्ध ठाउँमा प्रमुख २०८३ सार्वजनिक बिदा नेपाल सरकार गृह मन्त्रालयको सूचनासँग मिलाइएको छ। पञ्चाङ्ग र चन्द्रमाससँग जोडिएका चाडपर्व विवरण सल्लाहात्मक छन्; धार्मिक निर्णयका लागि आधिकारिक पात्रोसँग पुष्टि गर्नुहोस्।",
    panchangNotice: "पञ्चाङ्ग संकेत काठमाडौंका लागि गणना गरिन्छ र तिथि, नक्षत्र, योग, करण, वार, पक्ष र मुहूर्त झ्याल समेट्छ। मुहूर्त, संस्कार, व्रत र धार्मिक निर्णयका लागि आधिकारिक पात्रो वा पुरोहितसँग पुष्टि गर्नुहोस्।",
    horoscopeNotice: "यो वैदिक ज्योतिष मार्गदर्शन सल्लाह मात्र हो। व्यक्तिगत निर्णयका लागि योग्य ज्योतिषीसँग पुष्टि गर्नुहोस्।",
    sourceStatus: "स्रोत अवस्था",
    liveReference: "लाइभ सन्दर्भ",
    sourceReference: "सन्दर्भ",
    officialAuthority: "आधिकारिक निकाय",
    licensedContent: "लाइसेन्स सामग्री",
    openSource: "स्रोत खोल्नुहोस्",
    advisoryOnly: "सल्लाह मात्र",
    switchToDark: "डार्क मोड खोल्नुहोस्",
    switchToLight: "लाइट मोड खोल्नुहोस्",
    sourceLive: "लाइभ स्रोत जाँच भयो",
    sourceFallback: "अफलाइन वैकल्पिक",
    noLicensedHoroscope: "तेस्रो पक्षको पूरा राशिफल पुनःप्रकाशन गर्न प्रकाशकको अनुमति चाहिन्छ। यो एपले आफ्नै सल्लाहात्मक मार्गदर्शन र स्रोत लिङ्क देखाउँछ।",
    freeHoroscopeNotice: "अंग्रेजी दैनिक, साप्ताहिक र मासिक फलादेश उपलब्ध हुँदा निःशुल्क API बाट आउँछ। नेपाली र वार्षिक मार्गदर्शन आफ्नै सल्लाहात्मक सामग्री हो।",
    liveForecast: "लाइभ फलादेश",
    refreshedToday: "आज रिफ्रेस भयो",
    panchangAuthorityNote: "धार्मिक निर्णयका लागि नेपाल पञ्चाङ्ग निर्णायक विकास समितिबाट स्वीकृत पात्रोलाई प्राथमिकता दिनुहोस्।",
    converterNotice: "मिति परिवर्तनले MIT-licensed @remotemerge/nepali-date-converter तालिका प्रयोग गर्छ: वि.सं. १९७५-२०९९। कानूनी कागजातका लागि आधिकारिक रेकर्डसँग पुष्टि गर्नुहोस्।",
    exportCalendar: "क्यालेन्डर एक्सपोर्ट",
    exported: "एक्सपोर्ट भयो",
    searchMarket: "बजार दर खोज्नुहोस्",
    searchMarketPlaceholder: "तरकारी, फलफूल, मसला खोज्नुहोस्...",
    noMarketMatches: "मिल्दो बजार दर भेटिएन",
    refreshed: "अहिले अद्यावधिक भयो",
    refreshFailed: "रिफ्रेस असफल भयो। सेभ डाटा देखाइयो।",
    bestWindow: "उत्तम समय सुरु",
    gold: "सुन",
    fineGold: "प्रतितोला छापावाल",
    fuel: "इन्धन",
    fuelArea: "काठमाडौं/पोखरा/दिपायल पेट्रोल",
    dateConverter: "मिति परिवर्तन",
    preview: "हेर्नुहोस्",
    nepaliDate: "नेपाली मिति",
    englishDate: "अंग्रेजी मिति",
    openFullConverter: "पूरा मिति परिवर्तक खोल्नुहोस्",
    upcoming: "आउँदै",
    nextDates: "आउँदा चाडपर्व",
    exchangeRates: "नेपाल विनिमय दर",
    forexSnapshot: "विदेशी मुद्राको दर",
    currency: "मुद्रा",
    unit: "इकाई",
    buy: "खरिद",
    sell: "बिक्री",
    refreshData: "रिफ्रेस",
    dailyBullion: "दैनिक सुनचाँदी",
    goldSilverPrice: "सुन र चाँदीको मूल्य",
    marketRates: "कालीमाटी थोक",
    vegetableFruitRates: "तरकारी र फलफूलको थोक मूल्य",
    fuelPrices: "नेपाल आयल निगम",
    fuelPricesTitle: "इन्धनको मूल्य",
    kathmandu: "काठमाडौं",
    priceNotListed: "आज सूचीमा छैन",
    perLitre: "प्रति लिटर",
    perCylinder: "प्रति सिलिन्डर",
    monthlyRashifal: "मासिक राशिफल",
    nepaliHoroscope: "राशिफल",
    selectRashi: "राशि छान्नुहोस्",
    dailyHoroscope: "दैनिक",
    weeklyHoroscope: "साप्ताहिक",
    monthlyHoroscope: "मासिक",
    yearlyHoroscope: "वार्षिक",
    periodSummary: "अवधि सारांश",
    actionPlan: "कार्य योजना",
    doNext: "अब गर्नुहोस्",
    avoidThis: "यसबाट बच्नुहोस्",
    bestDays: "उत्तम दिन",
    yearlyStrategy: "वार्षिक रणनीति",
    whatItMeans: "यसको अर्थ",
    howToUseThis: "कसरी प्रयोग गर्ने",
    remedySteps: "उपायका चरण",
    careerMove: "करियर कदम",
    moneyMove: "आर्थिक कदम",
    wellnessMove: "स्वास्थ्य कदम",
    relationshipMove: "सम्बन्ध कदम",
    todayForecast: "आज",
    weekForecast: "यो हप्ता",
    monthForecast: "यो महिना",
    yearForecast: "यो वर्ष",
    timingAndLuck: "समय र शुभ संकेत",
    practicalRemedy: "व्यावहारिक उपाय",
    moneyCareer: "धन र करियर",
    relationshipsHealth: "सम्बन्ध र स्वास्थ्य",
    recommendation: "सिफारिस",
    bestUse: "उत्तम उपयोग",
    luckyWindow: "शुभ समय",
    openRashi: "राशि खोल्नुहोस्",
    jumpTo: "जानुहोस्",
    page: "पेज",
    tool: "टुल",
    convertDates: "मिति परिवर्तन",
    bsToAd: "नेपालीबाट अंग्रेजी",
    adToBs: "अंग्रेजीबाट नेपाली",
    landTools: "जग्गा टुल्स",
    landConverterTitle: "जग्गा नाप परिवर्तन",
    landConverterNotice: "दैनिक जग्गा क्षेत्रफल रूपान्तरणका लागि प्रयोग गर्नुहोस्। कानूनी कागजातका लागि आधिकारिक नापी नक्सा वा मालपोत कार्यालयसँग पुष्टि गर्नुहोस्।",
    ropaniSystem: "रोपनी प्रणाली",
    bighaSystem: "बिघा प्रणाली",
    sqSystem: "वर्ग फिट/मिटर प्रणाली",
    value: "मान",
    ropani: "रोपनी",
    aana: "आना",
    paisa: "पैसा",
    daam: "दाम",
    bigha: "बिघा",
    kattha: "कट्ठा",
    dhur: "धुर",
    sqft: "वर्ग फिट",
    sqm: "वर्ग मिटर",
    financeTools: "वित्तीय टुल्स",
    financeCalculatorsTitle: "वित्तीय क्याल्कुलेटर",
    loanCalculatorTitle: "लोन ईएमआई क्याल्कुलेटर",
    loanCalculatorNotice: "मासिक किस्ता, ब्याज लागत, अन्तिम किस्ता मिति, तुलना, ऋण परिवर्तन, SIP, RD र FD प्रतिफल अनुमान गर्नुहोस्। बैंक शुल्क र सर्तहरू ऋणदातासँग पुष्टि गर्नुहोस्।",
    emiInputs: "ऋण विवरण",
    loanAmount: "ऋण रकम",
    interestRate: "ब्याजदर %",
    tenureYears: "अवधि वर्ष",
    tenureMonths: "अवधि महिना",
    startDate: "सुरु मिति",
    monthlyEmi: "मासिक ईएमआई",
    totalInterest: "कुल ब्याज",
    totalPayable: "कुल रकम",
    emiEndDate: "ईएमआई अन्त्य मिति",
    compareInstallments: "मासिक किस्ता तुलना",
    optionA: "विकल्प A",
    optionB: "विकल्प B",
    amendmentImpact: "परिवर्तनको प्रभाव",
    currentLoan: "हालको ऋण",
    changedLoan: "परिवर्तित ऋण",
    principal: "साँवा",
    remainingMonths: "बाँकी महिना",
    emiChange: "ईएमआई परिवर्तन",
    interestChange: "ब्याज परिवर्तन",
    totalChange: "कुल परिवर्तन",
    optionBMore: "विकल्प B मा प्रतिमहिना {amount} बढी पर्छ।",
    optionBSaves: "विकल्प B ले प्रतिमहिना {amount} बचत गर्छ।",
    emiShort: "ईएमआई",
    affordability: "क्षमता",
    compare: "तुलना",
    amendment: "परिवर्तन",
    loanAffordabilityTitle: "ऋण क्षमता",
    affordableEmi: "तिर्न सकिने ईएमआई",
    affordableLoanAmount: "लिन सकिने ऋण रकम",
    totalInterestPayable: "तिर्नुपर्ने कुल ब्याज",
    sipCalculatorTitle: "SIP क्याल्कुलेटर",
    rdCalculatorTitle: "RD क्याल्कुलेटर",
    fdCalculatorsTitle: "फिक्स्ड डिपोजिट क्याल्कुलेटर",
    cumulativeFdTitle: "क्युमुलेटिभ FD",
    payoutFdTitle: "पayout FD",
    investmentAmount: "लगानी रकम",
    monthlyInvestment: "मासिक लगानी",
    frequency: "आवृत्ति",
    monthly: "मासिक",
    quarterly: "त्रैमासिक",
    yearly: "वार्षिक",
    durationYears: "अवधि वर्षमा",
    durationMonths: "अवधि महिना",
    expectedRate: "अपेक्षित दर %",
    maturityAmount: "परिपक्व रकम",
    totalInvestedAmount: "कुल लगानी रकम",
    expectedReturns: "अपेक्षित प्रतिफल",
    maturityDate: "परिपक्व मिति",
    compoundingFrequency: "कम्पाउन्ड आवृत्ति",
    payoutFrequency: "भुक्तानी आवृत्ति",
    payoutAmount: "भुक्तानी रकम",
    financeProfilesTitle: "वित्तीय प्रोफाइल",
    financeProfilesNotice: "छिटो हेर्नका लागि यो उपकरणमा एउटा स्थानीय स्न्यापसट सेभ गर्नुहोस्। संवेदनशील बैंक विवरण नराख्नुहोस्।",
    saveCurrentSnapshot: "हालको स्न्यापसट सेभ",
    clearSnapshot: "स्न्यापसट हटाउनुहोस्",
    savedSnapshot: "सेभ गरिएको स्न्यापसट",
    noSavedSnapshot: "अहिलेसम्म स्न्यापसट छैन।",
    principalBackAtMaturity: "साँवा परिपक्वतामा फिर्ता",
    expectedNotGuaranteed: "अपेक्षित प्रतिफल, ग्यारेन्टी होइन",
    openTool: "खोल्नुहोस्",
    convert: "परिवर्तन",
    quickTools: "दैनिक टुल्स",
    dailyUtilities: "उपयोगी साधन",
    publicReady: "सार्वजनिक प्रयोगका लागि",
    shareNepalPatro: "नेपाल पात्रो सेयर गर्नुहोस्",
    shareNepalPatroText: "परिवार, काम, यात्रा र योजनाका लागि लगइन नचाहिने नेपाली पात्रो र दैनिक उपयोगी टुलकिट।",
    shareTool: "सेयर",
    privacyNote: "गोपनीयता",
    linkCopied: "लिङ्क कपी भयो",
    shareFailed: "सेयर गर्न सकिएन",
    panchang: "पञ्चाङ्ग",
    saveNote: "नोट राख्नुहोस्",
    saved: "सेभ भयो",
    chooseMonth: "महिना छान्नुहोस्",
    noFestival: "मुख्य पर्व छैन",
    eventNote: "यो मितिमा विशेष रूपमा देखाइएको छ। पात्रो नछोडी पञ्चाङ्ग, बजार संकेत र आफ्नो रिमाइन्डर हेर्न सक्नुहुन्छ।",
    cleanDayNote: "पञ्चाङ्ग, राशि, बजार संकेत र व्यक्तिगत नोटका लागि सफा दिन विवरण।",
    todaysSignals: "आजको पञ्चाङ्ग",
    tithi: "तिथि",
    nakshatra: "नक्षत्र",
    yoga: "योग",
    karana: "करण",
    vara: "वार",
    goodTime: "शुभ समय",
    sunrise: "सूर्योदय",
    sunset: "सूर्यास्त",
    moonTimes: "चन्द्रोदय / चन्द्रास्त",
    paksha: "पक्ष",
    krishnaPaksha: "कृष्ण पक्ष",
    inauspiciousTimes: "नयाँ काम सुरु नगर्ने समय",
    dailyGuidance: "दैनिक मार्गदर्शन",
    panchangCoverage: "पञ्चाङ्ग समेटिएको विवरण",
    panchangFiveLimbs: "पाँच अङ्ग",
    panchangFiveLimbsNote: "काठमाडौंका लागि तिथि, वार, नक्षत्र, योग र करण देखाइन्छ।",
    panchangTimeWindows: "समय झ्याल",
    panchangTimeWindowsNote: "गणना उपलब्ध हुँदा सूर्योदय, सूर्यास्त, चन्द्रोदय, चन्द्रास्त, राहु काल, यमगण्ड, गुलिक, दुर मुहूर्त र शुभ समय देखिन्छ।",
    calendarEventsCoverage: "क्यालेन्डर घटना",
    calendarEventsCoverageNote: "प्रमुख २०८३ सार्वजनिक बिदा उपलब्ध ठाउँमा गृह मन्त्रालयसँग मिलाइएको छ; पूर्ण चन्द्रमास चाडपर्व अधिकारका लागि आधिकारिक पात्रो आवश्यक हुन्छ।",
    auspiciousPlanner: "शुभ समय योजना",
    findAuspiciousDays: "शुभ दिन खोज्नुहोस्",
    saitPlannerIntro: "सुरु मिति, कामको प्रकार र नकार्ने समय छानेर आउँदा शुभ योजना झ्यालहरू हेर्नुहोस्।",
    fromDate: "सुरु मिति",
    eventType: "कामको प्रकार",
    planningHorizon: "योजना अवधि",
    next30Days: "आउँदा ३० दिन",
    next60Days: "आउँदा ६० दिन",
    next120Days: "आउँदा ४ महिना",
    avoidWindows: "नगर्ने विकल्प",
    avoidRahu: "राहु काल",
    avoidYamaganda: "यमगण्ड",
    avoidGulika: "गुलिक काल",
    avoidRikta: "रिक्ता तिथि",
    avoidSaturday: "शनिबार सुरु",
    eventPurchase: "खरिद",
    eventInvestment: "लगानी",
    eventStudy: "अध्ययन",
    eventTravel: "यात्रा",
    eventGrihaPuja: "गृह पूजा",
    strongestUpcoming: "उत्तम आउँदा दिनहरू",
    monthOutlook: "महिना दृष्टि",
    noSaitMatches: "हालका फिल्टरसँग बलियो दिन भेटिएन। लामो अवधि वा कम नकार्ने विकल्प प्रयोग गर्नुहोस्।",
    excellent: "उत्कृष्ट",
    good: "राम्रो",
    usable: "प्रयोगयोग्य",
    recommendedWindow: "सिफारिस समय",
    matchedSignals: "मिलेका संकेत",
    avoidedSignals: "नगर्ने संकेत",
    topMonth: "उत्तम महिना",
    saitCorrected: "यो पृष्ठ सच्याइएको छ। २०८३ पुष ८ अघि यहाँ सुझाइएका मितिहरू वास्तविक तिथि र नक्षत्रसँग मिल्दैनथे। तीमध्ये कुनै मिति छान्नुभएको छ भने कृपया फेरि जाँच्नुहोस्।",
    saitNotice: "विवाह, ब्रतबन्ध, गृह प्रवेश र अन्य संस्कारका लागि अन्तिम निर्णय गर्नुअघि पारिवारिक पुरोहित वा आधिकारिक पात्रो पुष्टि गर्नुहोस्।",
    toolPreview: "टुल पूर्वावलोकन",
    overview: "सारांश",
    notes: "नोट",
    festival: "पर्व",
    rashi: "राशि",
    luckyColor: "शुभ रङ",
    personalNote: "व्यक्तिगत नोट",
    notePlaceholder: "यो दिनको लागि रिमाइन्डर थप्नुहोस्"
  }
};

const eventTranslations = {
  "नयाँ वर्ष": "Nepali New Year",
  "लोकतन्त्र दिवस": "Democracy Day",
  "मातातीर्थ औंसी": "Matatirtha Aunsi",
  "मजदुर दिवस": "Labour Day",
  "मजदुर दिवस / बुद्ध जयन्ती / उभौली पर्व": "Labour Day / Buddha Jayanti / Ubhauli Parva",
  "बुद्ध जयन्ती": "Buddha Jayanti",
  "उभौली पर्व": "Ubhauli Parva",
  "मंगलचौथी व्रत": "Mangal Chauthi Brata",
  "किराँत समाज सुधार दिवस": "Kirat Social Reform Day",
  "विश्व रेडक्रस दिवस": "World Red Cross Day",
  "कानून दिवस": "Law Day",
  "अपरा एकादशी व्रत": "Apara Ekadashi Brata",
  "प्रदोष व्रत": "Pradosh Brata",
  "वृष संक्रान्ति": "Vrish Sankranti",
  "बटसावित्री व्रत": "Bata Savitri Brata",
  "गोसाइकुण्ड स्नान आरम्भ": "Gosaikunda Bathing Begins",
  "जैविक विविधता दिवस": "Biodiversity Day",
  "गङ्गादशहरा व्रत": "Ganga Dashahara Brata",
  "बकर ईद": "Bakar Eid",
  "गणतन्त्र दिवस": "Republic Day",
  "विश्व वातावरण दिवस": "World Environment Day",
  "विश्व रक्तदाता दिवस": "World Blood Donor Day",
  "मिथुन संक्रान्ति": "Mithun Sankranti",
  "योग दिवस": "Yoga Day",
  "निर्जला एकादशी": "Nirjala Ekadashi",
  "धान दिवस / दहीचिउरा": "National Paddy Day / Dahi Chiura",
  "सहकारी दिवस": "Cooperative Day",
  "गुरु पूर्णिमा": "Guru Purnima",
  "भानु जयन्ती": "Bhanu Jayanti",
  "साउने संक्रान्ति": "Saune Sankranti",
  "साउन सोमबार": "Sawan Somwar",
  "विश्व फोटोग्राफी दिवस": "World Photography Day",
  "जनै पूर्णिमा / रक्षा बन्धन": "Janai Purnima / Raksha Bandhan",
  "जनै पूर्णिमा": "Janai Purnima",
  "गाईजात्रा": "Gaijatra",
  "श्रीकृष्ण जन्माष्टमी / गौरा पर्व": "Shree Krishna Janmashtami / Gaura Parva",
  "श्रीकृष्ण जन्माष्टमी": "Shree Krishna Janmashtami",
  "गौरा पर्व": "Gaura Parva",
  "हरितालिका तीज": "Haritalika Teej",
  "विश्व साक्षरता दिवस": "International Literacy Day",
  "संविधान दिवस": "Constitution Day",
  "विश्व शान्ति दिवस": "World Peace Day",
  "विश्व फार्मासिस्ट दिवस": "World Pharmacists Day",
  "विश्व पर्यटन दिवस": "World Tourism Day",
  "घटस्थापना": "Ghatasthapana",
  "फूलपाती": "Fulpati",
  "महाअष्टमी": "Maha Ashtami",
  "महानवमी": "Maha Nawami",
  "विजया दशमी": "Vijaya Dashami",
  "कोजाग्रत पूर्णिमा": "Kojagrat Purnima",
  "कुकुर तिहार": "Kukur Tihar",
  "लक्ष्मी पूजा": "Laxmi Puja",
  "गोवर्धन पूजा": "Govardhan Puja",
  "गाई तिहार": "Gai Tihar",
  "भाइटीका / फाल्गुनन्द जयन्ती": "Bhai Tika / Falgunanda Jayanti",
  "भाइटीका": "Bhai Tika",
  "फाल्गुनन्द जयन्ती": "Falgunanda Jayanti",
  "छठ पर्व": "Chhath Parva",
  "मंसिर संक्रान्ति": "Mangsir Sankranti",
  "पूर्णिमा / गुरु नानक जयन्ती": "Purnima / Guru Nanak Jayanti",
  "पूर्णिमा": "Purnima",
  "गुरु नानक जयन्ती": "Guru Nanak Jayanti",
  "अन्तर्राष्ट्रिय अपाङ्गता दिवस": "International Day of Persons with Disabilities",
  "मानव अधिकार दिवस": "Human Rights Day",
  "पुष संक्रान्ति": "Poush Sankranti",
  "उधौली पर्व / योमरी पुन्हि": "Udhauli Parva / Yomari Punhi",
  "क्रिसमस डे": "Christmas Day",
  "तमु ल्होसार": "Tamu Lhosar",
  "पृथ्वी जयन्ती": "Prithvi Jayanti",
  "माघे संक्रान्ति": "Maghe Sankranti",
  "अन्तर्राष्ट्रिय शिक्षा दिवस": "International Day of Education",
  "विश्व कुष्ठरोग दिवस": "World Leprosy Day",
  "शहीद दिवस": "Martyrs' Day",
  "विश्व सिमसार दिवस": "World Wetlands Day",
  "विश्व क्यान्सर दिवस": "World Cancer Day",
  "सोनाम ल्होसार": "Sonam Lhosar",
  "श्रीपञ्चमी": "Shree Panchami",
  "प्रजातन्त्र दिवस": "Democracy Day",
  "महाशिवरात्रि": "Maha Shivaratri",
  "ग्याल्पो ल्होसार": "Gyalpo Lhosar",
  "फागु पूर्णिमा": "Fagu Purnima",
  "तराई होली": "Terai Holi",
  "घोडे जात्रा": "Ghode Jatra",
  "चैत संक्रान्ति": "Chaitra Sankranti",
  "नारी दिवस": "Women's Day",
  "राम नवमी": "Ram Nawami",
  "वर्ष अन्त्य": "Year End",
  "नाग पञ्चमी": "Nag Panchami",
  "कुशे औंसी": "Kushe Aunsi / Father's Day",
  "इन्द्रजात्रा": "Indra Jatra",
  "जितिया पर्व": "Jitiya Parva",
  "रक्षा बन्धन": "Raksha Bandhan",
  "धान दिवस": "National Paddy Day",
  "दहीचिउरा": "Dahi Chiura",
  "उधौली पर्व": "Udhauli Parva",
  "योमरी पुन्हि": "Yomari Punhi"
};

const monthTranslations = {
  "वैशाख": "Baisakh",
  "जेठ": "Jestha",
  "असार": "Asar",
  "साउन": "Shrawan",
  "भदौ": "Bhadra",
  "आश्विन": "Ashwin",
  "कार्तिक": "Kartik",
  "मंसिर": "Mangsir",
  "पुष": "Poush",
  "माघ": "Magh",
  "फागुन": "Falgun",
  "चैत": "Chaitra"
};

const tithiTranslations = {
  "कृष्ण प्रतिपदा": "Krishna Pratipada",
  "कृष्ण द्वितीया": "Krishna Dwitiya",
  "कृष्ण तृतिया": "Krishna Tritiya",
  "कृष्ण चतुर्थी": "Krishna Chaturthi",
  "कृष्ण पञ्चमी": "Krishna Panchami",
  "कृष्ण षष्ठी": "Krishna Shasthi",
  "कृष्ण सप्तमी": "Krishna Saptami",
  "कृष्ण अष्टमी": "Krishna Ashtami",
  "कृष्ण नवमी": "Krishna Nawami",
  "कृष्ण दशमी": "Krishna Dashami",
  "कृष्ण एकादशी": "Krishna Ekadashi",
  "कृष्ण द्वादशी": "Krishna Dwadashi",
  "कृष्ण त्रयोदशी": "Krishna Trayodashi",
  "कृष्ण चतुर्दशी": "Krishna Chaturdashi",
  "औंसी": "Aunsi",
  "शुक्ल प्रतिपदा": "Shukla Pratipada",
  "शुक्ल द्वितीया": "Shukla Dwitiya",
  "शुक्ल तृतिया": "Shukla Tritiya",
  "शुक्ल चतुर्थी": "Shukla Chaturthi",
  "शुक्ल पञ्चमी": "Shukla Panchami",
  "शुक्ल षष्ठी": "Shukla Shasthi",
  "शुक्ल सप्तमी": "Shukla Saptami",
  "शुक्ल अष्टमी": "Shukla Ashtami",
  "शुक्ल नवमी": "Shukla Nawami",
  "शुक्ल दशमी": "Shukla Dashami",
  "शुक्ल एकादशी": "Shukla Ekadashi",
  "शुक्ल द्वादशी": "Shukla Dwadashi",
  "शुक्ल त्रयोदशी": "Shukla Trayodashi",
  "शुक्ल चतुर्दशी": "Shukla Chaturdashi",
  "पूर्णिमा": "Purnima"
};

const termTranslations = {
  ...tithiTranslations,
  "अनुराधा": "Anuradha",
  "ज्येष्ठा": "Jyeshtha",
  "मूल": "Mula",
  "पूर्वाषाढा": "Purva Ashadha",
  "उत्तराषाढा": "Uttara Ashadha",
  "श्रवण": "Shravana",
  "धनिष्ठा": "Dhanishta",
  "परिधि": "Paridhi",
  "शिव": "Shiva",
  "सिद्ध": "Siddha",
  "साध्य": "Sadhya",
  "शुभ": "Shubha",
  "शुक्ल": "Shukla",
  "ब्रह्म": "Brahma",
  "वणिज": "Vanija",
  "विष्टि": "Vishti",
  "बव": "Bava",
  "बालव": "Balava",
  "कौलव": "Kaulava",
  "तैतिल": "Taitila",
  "गर": "Gara",
  "मेष": "Aries",
  "वृष": "Taurus",
  "मिथुन": "Gemini",
  "कर्कट": "Cancer",
  "सिंह": "Leo",
  "कन्या": "Virgo",
  "तुला": "Libra",
  "वृश्चिक": "Scorpio",
  "धनु": "Sagittarius",
  "मकर": "Capricorn",
  "कुम्भ": "Aquarius",
  "मीन": "Pisces"
};

Object.entries(saitSignalTranslations).forEach(([english, nepali]) => {
  termTranslations[nepali] = termTranslations[nepali] || english;
});

const panchangNepaliTerms = {
  Monday: "सोमबार",
  Tuesday: "मंगलबार",
  Wednesday: "बुधबार",
  Thursday: "बिहीबार",
  Friday: "शुक्रबार",
  Saturday: "शनिबार",
  Sunday: "आइतबार",
  Krishna: "कृष्ण पक्ष",
  Shukla: "शुक्ल पक्ष"
};

const toolTranslations = {
  "Nepali <> English Date Converter": "नेपाली <> अंग्रेजी मिति परिवर्तन",
  "Quickly convert BS and AD dates": "वि.सं. र ई.सं. मिति छिटो परिवर्तन",
  "Nepali Land Metrics Converter": "नेपाली जग्गा मापन परिवर्तक",
  "Convert Ropani, Bigha, Kattha, Dhur, sq.ft and sq.m": "रोपनी, बिघा, कट्ठा, धुर, वर्ग फिट र वर्ग मिटर परिवर्तन",
  "Finance Calculators": "वित्तीय क्याल्कुलेटर",
  "Loan EMI Calculator": "लोन ईएमआई क्याल्कुलेटर",
  "Calculate EMI, compare installments and model loan changes": "ईएमआई गणना, किस्ता तुलना र ऋण परिवर्तनको प्रभाव",
  "EMI, affordability, SIP, RD and fixed deposit calculators": "ईएमआई, ऋण क्षमता, SIP, RD र FD क्याल्कुलेटर",
  "EMI": "ईएमआई",
  "Monthly installment": "मासिक किस्ता",
  "SIP/RD": "SIP/RD",
  "Investment planning": "लगानी योजना",
  "FD": "FD",
  "Cumulative and payout": "क्युमुलेटिभ र payout",
  "Compare": "तुलना",
  "Two loan options": "दुई ऋण विकल्प",
  "Amendments": "परिवर्तन",
  "Principal, rate and tenure impact": "साँवा, ब्याजदर र अवधिको प्रभाव",
  "Date": "मिति",
  "Property": "सम्पत्ति",
  "Finance": "वित्त",
  "Rates": "दर",
  "Patro": "पात्रो",
  "Astrology": "ज्योतिष",
  "Market": "बजार",
  "Forex": "विदेशी मुद्रा",
  "Gold": "सुन",
  "Fuel": "इन्धन",
  "Panchang": "पञ्चाङ्ग",
  "Rashifal": "राशिफल",
  "1 Ropani": "१ रोपनी",
  "1 Bigha": "१ बिघा",
  "1 Kattha": "१ कट्ठा",
  "Gold & Silver Rate": "सुनचाँदी दर",
  "Daily bullion market snapshot": "दैनिक सुनचाँदी बजार संकेत",
  "Shubha Sait": "शुभ साइत",
  "Auspicious time finder": "शुभ समय खोजी",
  "Nepali Panchang": "नेपाली पञ्चाङ्ग",
  "Tithi, nakshatra, yoga and karana": "तिथि, नक्षत्र, योग र करण",
  "Nepali Horoscope for the month": "मासिक नेपाली राशिफल",
  "Monthly rashi overview": "मासिक राशि संकेत",
  "Vegetable and Fruit wholesale rates": "तरकारी तथा फलफूल थोक दर",
  "Kalimati daily wholesale snapshot": "कालीमाटी दैनिक थोक मूल्य",
  "Fuel Prices": "इन्धन मूल्य",
  "Petrol, diesel and LP gas rates": "पेट्रोल, डिजेल र एलपी ग्यास दर",
  "BS date": "वि.सं. मिति",
  "AD date": "ई.सं. मिति",
  "Mode": "मोड",
  "Fine gold": "छापावाल सुन",
  "Tejabi gold": "तेजाबी सुन",
  "Silver": "चाँदी",
  "Gold Hallmark - tola": "छापावाल सुन - तोला",
  "Gold Tajabi - tola": "तेजाबी सुन - तोला",
  "Silver - tola": "चाँदी - तोला",
  "Gold Hallmark - 10g": "छापावाल सुन - १० ग्राम",
  "Silver - 10g": "चाँदी - १० ग्राम",
  "Last updated": "अन्तिम अद्यावधिक",
  "Good window": "शुभ समय",
  "Rahu kaal": "राहु काल",
  "Direction": "दिशा",
  "Tithi": "तिथि",
  "Nakshatra": "नक्षत्र",
  "Yoga": "योग",
  "Rashi": "राशि",
  "Lucky color": "शुभ रङ",
  "Focus": "केन्द्र",
  "Petrol": "पेट्रोल",
  "Diesel": "डिजेल",
  "LP Gas": "एलपी ग्यास",
  "Applies to": "लागू हुने क्षेत्र",
  "Updated": "अद्यावधिक",
  "Lucky number": "शुभ अंक"
};

const marketLabelTranslations = {
  "Published": "Published",
  "गोलभेडा ठूलो (भारतीय)": "Large tomato (Indian)",
  "गोलभेडा सानो (लोकल)": "Small tomato (Local)",
  "गोलभेडा सानो (भारतीय)": "Small tomato (Indian)",
  "गोलभेडा सानो (तराई)": "Small tomato (Terai)",
  "आलु रातो": "Red potato",
  "आलु रातो (भारतीय)": "Red potato (Indian)",
  "प्याज सुकेको (भारतीय)": "Dry onion (Indian)",
  "गाजर (लोकल)": "Carrot (Local)",
  "गाजर (तराई)": "Carrot (Terai)",
  "बन्दा (लोकल)": "Cabbage (Local)",
  "बन्दा (नरिवल)": "Cabbage (Nariwal)",
  "काउली स्थानिय": "Cauliflower (Local)",
  "स्थानीय काउली (ज्यापु)": "Cauliflower (Jyapu)",
  "सेतो मूला (हाइब्रीड)": "White radish (Hybrid)",
  "भन्टा लाम्चो": "Long eggplant",
  "भन्टा डल्लो": "Round eggplant",
  "बोडी (तने)": "Long bean",
  "मकै बोडी": "Corn bean",
  "मटरकोशा": "Green peas",
  "घिउ सिमी (लोकल)": "Flat bean (Local)",
  "घिउ सिमी (हाइब्रीड)": "Flat bean (Hybrid)",
  "घिउ सिमी (राजमा)": "Flat bean (Rajma)",
  "भटमासकोशा": "Soybean pods",
  "तितो करेला": "Bitter gourd",
  "लौका": "Bottle gourd",
  "परवर (लोकल)": "Pointed gourd (Local)",
  "परवर (तराई)": "Pointed gourd (Terai)",
  "घिरौला": "Ridge gourd",
  "झिगूनी": "Sponge gourd",
  "फर्सी पाकेको": "Ripe pumpkin",
  "फर्सी हरियो (लाम्चो)": "Green pumpkin (Long)",
  "हरियो फर्सी (डल्लो)": "Green pumpkin (Round)",
  "भिण्डी": "Okra",
  "सखरखण्ड": "Sweet potato",
  "पिंडालू": "Taro root",
  "स्कूस": "Chayote squash",
  "रायो साग": "Mustard greens",
  "पालूगो साग": "Spinach",
  "चमसूरको साग": "Chamsur greens",
  "तोरीको साग": "Mustard greens",
  "मेथीको साग": "Fenugreek greens",
  "प्याज हरियो": "Spring onion",
  "च्याउ (कन्य)": "Oyster mushroom",
  "च्याउ (डल्ले)": "Button mushroom",
  "राजा च्याउ": "King mushroom",
  "सिताके च्याउ": "Shiitake mushroom",
  "कुरीलो": "Asparagus",
  "न्यूरो": "Fiddlehead fern",
  "ब्रोकाउली": "Broccoli",
  "चुकुन्दर": "Beetroot",
  "सजिवन": "Drumstick",
  "कोइरालो": "Koiralo flower",
  "रातो बन्दा": "Red cabbage",
  "जिरीको साग": "Dill greens",
  "सेलरी": "Celery",
  "पार्सले": "Parsley",
  "सौफको साग": "Fennel greens",
  "पुदीना": "Mint",
  "गान्टे मूला": "Knob radish",
  "इमली": "Tamarind",
  "तामा": "Bamboo shoot",
  "तोफु": "Tofu",
  "गुन्दुक": "Gundruk",
  "स्याउ (झोले)": "Apple (Jhole)",
  "स्याउ (फूजी)": "Apple (Fuji)",
  "केरा": "Banana",
  "कागती": "Lemon",
  "अनार": "Pomegranate",
  "अंगुर (हरियो)": "Green grapes",
  "अंगुर (कालो)": "Black grapes",
  "तरबुजा (हरियो)": "Watermelon",
  "भुई कटहर": "Pineapple",
  "काक्रो (लोकल)": "Cucumber (Local)",
  "काक्रो (हाइब्रीड)": "Cucumber (Hybrid)",
  "काक्रो (लोकल क्रस)": "Cucumber (Local cross)",
  "रुख कटहर": "Jackfruit",
  "नासपाती (चाइनिज)": "Pear (Chinese)",
  "मेवा (नेपाली)": "Papaya (Nepali)",
  "मेवा (भारतीय)": "Papaya (Indian)",
  "आभोकाडो": "Avocado",
  "अदुवा": "Ginger",
  "खु्र्सानी सुकेको": "Dry chili",
  "खु्र्सानी हरियो": "Green chili",
  "खुर्सानी हरियो (माछे)": "Green chili (Mache)",
  "खुर्सानी हरियो (अकबरे)": "Akabare chili",
  "भेडे खु्र्सानी": "Capsicum",
  "लसुन हरियो": "Green garlic",
  "हरियो धनिया": "Coriander",
  "लसुन सुकेको चाइनिज": "Dry garlic (Chinese)",
  "लसुन सुकेको नेपाली": "Dry garlic (Nepali)"
};

function t(key) {
  return translations[appLanguage][key] || translations.en[key] || key;
}

function localizeEvent(value) {
  if (appLanguage !== "en" || !value) return value;
  return eventTranslations[value] || value.split(" / ").map((part) => eventTranslations[part] || part).join(" / ");
}

function localizeMonthName(value) {
  return appLanguage === "en" ? monthTranslations[value] || value : value;
}

function formatBsNumber(value) {
  return appLanguage === "en" ? String(value) : toNepaliNumber(value);
}

function formatBsDate(month, day) {
  return `${localizeMonthName(month.name)} ${formatBsNumber(day)}, ${formatBsNumber(month.year)}`;
}

function formatBsMonthYear(month) {
  return `${localizeMonthName(month.name)} ${formatBsNumber(month.year)}`;
}

function localizeTerm(value) {
  return appLanguage === "en" ? termTranslations[value] || value : value;
}

function localizePanchangTerm(value) {
  return appLanguage === "ne" ? panchangNepaliTerms[value] || value : termTranslations[value] || value;
}

function localizeToolText(value) {
  return appLanguage === "ne" ? toolTranslations[value] || value : value;
}

function localizeToolPreviewValue(value) {
  if (appLanguage === "ne") {
    return toolTranslations[value] || value;
  }
  if (value === "वैशाख २२, २०८३") return "Baisakh 22, 2083";
  if (value === "पूर्व") return "East";
  if (value === "मेष") return "Aries";
  return localizeTerm(value);
}

function toEnglishNumber(value) {
  return String(value).replace(/[०-९]/g, (digit) => String(nepaliDigits.indexOf(digit)));
}

function localizeNepaliDateText(value) {
  return toEnglishNumber(value).replace(/वैशाख|बैशाख/g, "Baisakh")
    .replace(/जेठ/g, "Jestha")
    .replace(/असार/g, "Asar")
    .replace(/साउन/g, "Shrawan")
    .replace(/भदौ/g, "Bhadra")
    .replace(/आश्विन/g, "Ashwin")
    .replace(/कार्तिक/g, "Kartik")
    .replace(/मंसिर/g, "Mangsir")
    .replace(/पुष/g, "Poush")
    .replace(/माघ/g, "Magh")
    .replace(/फागुन/g, "Falgun")
    .replace(/चैत/g, "Chaitra");
}

function localizeMarketLabel(label) {
  if (appLanguage === "ne") {
    return label;
  }
  const normalized = String(label).replace(/\s*\(/g, " (").trim();
  return marketLabelTranslations[normalized] || marketLabelTranslations[label] || label;
}

function localizeMarketValue(value, label) {
  if (appLanguage === "ne") {
    return value;
  }
  if (label === "Published") {
    return localizeNepaliDateText(value);
  }
  return toEnglishNumber(value)
    .replaceAll("के.जी.", "kg")
    .replaceAll("केजी", "kg")
    .replaceAll("के जी", "kg")
    .replaceAll("दर्जन", "dozen")
    .replaceAll("प्रति गोटा", "each")
    .replaceAll("रू", "Rs")
    .replaceAll("औसत", "avg");
}

function getTodayKey() {
  return getNepalDateKey();
}

function updateToolPreview(title, preview) {
  const tool = tools.find((item) => item.title === title);
  if (tool && Array.isArray(preview)) {
    tool.preview = preview;
  }
}

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text !== undefined && text !== null) {
    element.textContent = String(text);
  }
  return element;
}

// A small ink drawing. It repeats the words beside it, so screen readers skip it.
function makeDrawing(name) {
  const image = makeElement("img", "drawing");
  image.src = `art/${name}.webp`;
  image.alt = "";
  image.width = 240;
  image.height = 240;
  image.loading = "lazy";
  return image;
}

function makeEmptyState(text) {
  const box = makeElement("div", "wide-empty");
  const image = makeDrawing("page-empty");
  image.width = 600;
  image.height = 400;
  box.append(image, makeElement("p", "", text));
  return box;
}

function getFestivalDrawing(title) {
  return festivalDrawings.find(([pattern]) => pattern.test(title))?.[1] || "marigold";
}

function localizeDigits(value) {
  return appLanguage === "ne" ? String(value).replace(/\d/g, (digit) => nepaliDigits[digit]) : String(value);
}

// "Nrs. 299,900.00" and "NRs 200.0/L" become "Rs 299,900" and "Rs 200". A price of zero means the source lists none.
function formatPrice(value) {
  const match = String(value).replace(/,/g, "").match(/\d+(\.\d+)?/);
  if (!match) return localizeToolPreviewValue(value);
  const amount = Number(match[0]);
  if (!amount) return t("priceNotListed");
  const number = new Intl.NumberFormat("en-US", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2 }).format(amount);
  return `${appLanguage === "ne" ? "रु" : "Rs"} ${localizeDigits(number)}`;
}

function localizePlace(value) {
  return appLanguage === "ne" ? placeNames[value] || value : value;
}

function localizeWindowText(value) {
  return appLanguage === "ne" ? timeWindowTranslations[value] || value : value;
}

function roundLandValue(value) {
  if (!Number.isFinite(value)) return "";
  return Number(value.toFixed(value >= 1000 ? 2 : value >= 10 ? 3 : 4));
}

function formatLandValue(value) {
  const rounded = roundLandValue(value);
  return rounded === "" ? "" : new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(rounded);
}

function renderLandConverter(sourceUnit = "ropani") {
  const inputs = document.querySelectorAll("[data-land-unit]");
  if (!inputs.length) {
    return;
  }
  const sourceInput = document.querySelector(`[data-land-unit="${sourceUnit}"]`) || document.querySelector("[data-land-unit='ropani']");
  const sourceValue = Number(sourceInput.value || 0);
  const sqft = Math.max(0, sourceValue) * landUnitSqft[sourceUnit];
  inputs.forEach((input) => {
    input.closest("label")?.classList.toggle("active", input === sourceInput);
    if (input === sourceInput && document.activeElement === sourceInput) {
      return;
    }
    const unit = input.dataset.landUnit;
    // A number input shows nothing if its value has commas.
    input.value = roundLandValue(sqft / landUnitSqft[unit]);
  });
  const summary = document.querySelector("#landSummary");
  if (summary) {
    summary.textContent = `${formatLandValue(sqft)} sq.ft = ${formatLandValue(sqft / landUnitSqft.sqm)} sq.m · ${formatLandValue(sqft / landUnitSqft.ropani)} ropani · ${formatLandValue(sqft / landUnitSqft.bigha)} bigha`;
  }
}

function formatMoney(value) {
  const amount = Number.isFinite(value) ? value : 0;
  return `NPR ${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  }).format(Math.round(amount))}`;
}

function signedMoney(value) {
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${formatMoney(Math.abs(value))}`;
}

function addMonths(date, monthsToAdd) {
  const next = new Date(date);
  const originalDay = next.getDate();
  next.setMonth(next.getMonth() + monthsToAdd);
  if (next.getDate() < originalDay) {
    next.setDate(0);
  }
  return next;
}

function getNumberValue(id) {
  return Number(document.querySelector(`#${id}`)?.value || 0);
}

function getFinanceDateValue(id) {
  const input = document.querySelector(`#${id}`);
  if (!input) {
    return getNepalDateKey();
  }
  if (!input.value || input.value === "2026-05-12" || input.value === "2026-08-09") {
    input.value = getNepalDateKey();
  }
  return input.value;
}

function renderLoanCalculator() {
  const amount = getNumberValue("loanAmount");
  const rate = getNumberValue("loanRate");
  const tenureMonths = (getNumberValue("loanYears") * 12) + getNumberValue("loanMonths");
  const startInput = document.querySelector("#loanStartDate");
  if (startInput && (!startInput.value || startInput.value === "2026-05-12")) {
    startInput.value = getNepalDateKey();
  }
  const base = calculateEmi(amount, rate, tenureMonths);
  const startDate = new Date(`${startInput?.value || getNepalDateKey()}T00:00:00`);
  const endDate = addMonths(startDate, Math.max(0, base.months - 1));
  document.querySelector("#loanEmi").textContent = formatMoney(base.emi);
  document.querySelector("#loanInterest").textContent = formatMoney(base.interest);
  document.querySelector("#loanTotal").textContent = formatMoney(base.total);
  document.querySelector("#loanEndDate").textContent = formatFullAdDate(endDate);
  document.querySelector("#loanHeroEmi").textContent = formatMoney(base.emi);
  document.querySelector("#loanHeroInterest").textContent = formatMoney(base.interest);
  document.querySelector("#loanHeroEndDate").textContent = formatFullAdDate(endDate);

  const optionA = calculateEmi(getNumberValue("compareAAmount"), getNumberValue("compareARate"), getNumberValue("compareAMonths"));
  const optionB = calculateEmi(getNumberValue("compareBAmount"), getNumberValue("compareBRate"), getNumberValue("compareBMonths"));
  document.querySelector("#compareAEmi").textContent = formatMoney(optionA.emi);
  document.querySelector("#compareBEmi").textContent = formatMoney(optionB.emi);
  const diff = optionB.emi - optionA.emi;
  document.querySelector("#compareSummary").textContent = diff >= 0
    ? t("optionBMore").replace("{amount}", formatMoney(diff))
    : t("optionBSaves").replace("{amount}", formatMoney(Math.abs(diff)));

  const current = calculateEmi(getNumberValue("amendCurrentAmount"), getNumberValue("amendCurrentRate"), getNumberValue("amendCurrentMonths"));
  const changed = calculateEmi(getNumberValue("amendNewAmount"), getNumberValue("amendNewRate"), getNumberValue("amendNewMonths"));
  document.querySelector("#amendEmiChange").textContent = signedMoney(changed.emi - current.emi);
  document.querySelector("#amendInterestChange").textContent = signedMoney(changed.interest - current.interest);
  document.querySelector("#amendTotalChange").textContent = signedMoney(changed.total - current.total);

  const affordableMonths = (getNumberValue("affordableYears") * 12) + getNumberValue("affordableMonths");
  const affordablePrincipal = calculateAffordablePrincipal(getNumberValue("affordableEmi"), getNumberValue("affordableRate"), affordableMonths);
  const affordableTotal = getNumberValue("affordableEmi") * Math.max(1, affordableMonths);
  document.querySelector("#affordableAmount").textContent = formatMoney(affordablePrincipal);
  document.querySelector("#affordableInterest").textContent = formatMoney(Math.max(0, affordableTotal - affordablePrincipal));

  const sipFrequency = document.querySelector("#sipFrequency")?.value === "quarterly" ? 4 : 12;
  const sipPeriods = Math.max(0, getNumberValue("sipYears") * sipFrequency);
  const sip = calculateRecurringFutureValue(getNumberValue("sipAmount"), getNumberValue("sipRate"), sipPeriods, sipFrequency);
  const sipStart = new Date(`${getFinanceDateValue("sipStartDate")}T00:00:00`);
  document.querySelector("#sipMaturity").textContent = formatMoney(sip.maturity);
  document.querySelector("#sipInvested").textContent = formatMoney(sip.invested);
  document.querySelector("#sipReturns").textContent = formatMoney(sip.returns);
  document.querySelector("#sipMaturityDate").textContent = formatFullAdDate(addMonths(sipStart, Math.max(0, Math.round(12 * getNumberValue("sipYears")))));

  const rdMonths = Math.max(1, getNumberValue("rdMonths"));
  const rd = calculateRecurringFutureValue(getNumberValue("rdAmount"), getNumberValue("rdRate"), rdMonths, 12);
  const rdStart = new Date(`${getFinanceDateValue("rdStartDate")}T00:00:00`);
  document.querySelector("#rdMaturity").textContent = formatMoney(rd.maturity);
  document.querySelector("#rdInvested").textContent = formatMoney(rd.invested);
  document.querySelector("#rdReturns").textContent = formatMoney(rd.returns);
  document.querySelector("#rdMaturityDate").textContent = formatFullAdDate(addMonths(rdStart, rdMonths));

  const cfd = calculateCumulativeFd(getNumberValue("cfdAmount"), getNumberValue("cfdRate"), getNumberValue("cfdMonths"), Number(document.querySelector("#cfdFrequency")?.value || 4));
  const cfdStart = new Date(`${getFinanceDateValue("cfdStartDate")}T00:00:00`);
  document.querySelector("#cfdMaturity").textContent = formatMoney(cfd.maturity);
  document.querySelector("#cfdDetails").textContent = `${t("expectedReturns")}: ${formatMoney(cfd.returns)} · ${t("maturityDate")}: ${formatFullAdDate(addMonths(cfdStart, cfd.months))}`;

  const pfd = calculatePayoutFd(getNumberValue("pfdAmount"), getNumberValue("pfdRate"), getNumberValue("pfdMonths"), Number(document.querySelector("#pfdFrequency")?.value || 12));
  const pfdStart = new Date(`${getFinanceDateValue("pfdStartDate")}T00:00:00`);
  document.querySelector("#pfdPayout").textContent = formatMoney(pfd.payout);
  document.querySelector("#pfdDetails").textContent = `${t("expectedReturns")}: ${formatMoney(pfd.totalInterest)} · ${t("maturityDate")}: ${formatFullAdDate(addMonths(pfdStart, pfd.months))} · ${t("principalBackAtMaturity")}`;
  renderFinanceProfileSummary();
}

function getFinanceSnapshot() {
  return {
    emi: document.querySelector("#loanEmi")?.textContent || formatMoney(0),
    interest: document.querySelector("#loanInterest")?.textContent || formatMoney(0),
    endDate: document.querySelector("#loanEndDate")?.textContent || "-",
    sip: document.querySelector("#sipMaturity")?.textContent || formatMoney(0),
    rd: document.querySelector("#rdMaturity")?.textContent || formatMoney(0),
    savedAt: formatFullAdDate(new Date())
  };
}

function getSavedFinanceSnapshot() {
  try {
    return JSON.parse(localStorage.getItem("nepalPatro:financeProfile") || "null");
  } catch {
    return null;
  }
}

function renderFinanceProfileSummary() {
  const host = document.querySelector("#financeProfileSummary");
  if (!host) {
    return;
  }
  clearNode(host);
  const profile = getSavedFinanceSnapshot();
  if (!profile) {
    host.append(makeElement("div", "wide-empty", t("noSavedSnapshot")));
    return;
  }
  [
    [t("monthlyEmi"), profile.emi],
    [t("totalInterest"), profile.interest],
    [t("emiEndDate"), profile.endDate],
    [t("sipCalculatorTitle"), profile.sip],
    [t("rdCalculatorTitle"), profile.rd],
    [t("savedSnapshot"), profile.savedAt]
  ].forEach(([label, value]) => {
    const card = makeElement("div");
    card.append(makeElement("span", "", label));
    card.append(makeElement("strong", "", value));
    host.append(card);
  });
}

function getCachedDailyData() {
  try {
    const cached = JSON.parse(localStorage.getItem(dailyDataCacheKey) || "null");
    return cached?.data || null;
  } catch {
    return null;
  }
}

function setCachedDailyData(data) {
  localStorage.setItem(dailyDataCacheKey, JSON.stringify({
    checkedAt: getTodayKey(),
    savedAt: Date.now(),
    data
  }));
}

function getSameDayCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(dailyDataCacheKey) || "null");
    return cached?.checkedAt === getTodayKey() && cached.data ? cached : null;
  } catch {
    return null;
  }
}

function isSameDayCacheUsable() {
  const cached = getSameDayCache();
  if (!cached) {
    return false;
  }
  const health = Object.values(cached.data.sourceHealth || {});
  if (health.length && health.every((item) => item?.status === "live")) {
    return true;
  }
  // Some prices were saved ones, so check again soon instead of keeping them all day.
  const age = Date.now() - (cached.savedAt || 0);
  return age >= 0 && age < incompleteDataRetryMs;
}

function applyDailyData(data) {
  if (!data) {
    return;
  }

  dailyDataSnapshot = data;

  if (data.gold) {
    updateToolPreview("Gold & Silver Rate", data.gold.preview);
    goldSilverRows = data.gold.preview || goldSilverRows;
    goldUpdatedAt = data.gold.updatedAt || data.gold.lastUpdated || data.updatedAt || goldUpdatedAt;
    document.querySelector("#goldInsightValue").textContent = data.gold.insight || goldSilverRows[0]?.[1] || "";
  }

  if (data.fuel) {
    updateToolPreview("Fuel Prices", data.fuel.preview);
    fuelRows = data.fuel.rows || data.fuel.preview || fuelRows;
    fuelUpdatedAt = data.fuel.updatedAt || data.updatedAt || fuelUpdatedAt;
    document.querySelector("#fuelInsightValue").textContent = data.fuel.insight || fuelRows[0]?.[1] || "";
  }

  if (data.market?.preview) {
    updateToolPreview("Vegetable and Fruit wholesale rates", data.market.preview);
    marketRows = data.market.preview;
    marketUpdatedAt = data.market.updatedAt || data.updatedAt || marketUpdatedAt;
  }

  if (data.panchang) {
    panchangReference = data.panchang;
  }

  if (data.horoscope?.items) {
    Object.entries(data.horoscope.items).forEach(([key, value]) => {
      if (!horoscopeData[key] || !value || typeof value !== "object") {
        return;
      }
      horoscopeData[key] = {
        ...horoscopeData[key],
        ...value
      };
    });
  }

  if (data.horoscope) {
    horoscopeReference = data.horoscope;
  }

  if (data.forex?.rates) {
    exchangeRates = data.forex.rates;
  }
}

async function getDailyData(options = {}) {
  const force = Boolean(options.force);
  if (!force && isSameDayCacheUsable()) {
    return getCachedDailyData();
  }

  if (window.location.protocol === "file:") {
    try {
      const liveResponse = await fetch(`${liveDataUrl}${force ? `?refresh=${Date.now()}` : ""}`, { cache: "no-store" });
      if (liveResponse.ok) {
        localStorage.setItem(dataSourceStatusKey, "live-api");
        return liveResponse.json();
      }
    } catch {
      localStorage.setItem(dataSourceStatusKey, "embedded-fallback");
    }
    return window.NEPAL_PATRO_DAILY_DATA || null;
  }

  try {
    const apiResponse = await fetch(`/api/daily-data${force ? `?refresh=${Date.now()}` : ""}`, { cache: "no-store" });
    if (apiResponse.ok) {
      localStorage.setItem(dataSourceStatusKey, "api");
      return apiResponse.json();
    }
  } catch {
    localStorage.setItem(dataSourceStatusKey, "fallback");
  }

  const sameDayCache = getSameDayCache();
  if (sameDayCache) {
    if (force) {
      throw new Error("Daily data refresh failed");
    }
    return sameDayCache.data;
  }

  const response = await fetch("data/daily-data.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Daily data unavailable");
  }
  return response.json();
}

async function forceRefreshDailyData() {
  try {
    const data = await getDailyData({ force: true });
    applyDailyData(data);
    if (data) {
      setCachedDailyData(data);
      localStorage.setItem(dailyDataKey, getTodayKey());
      if (data.updatedAt) {
        localStorage.setItem(dailyDataVersionKey, data.updatedAt);
      }
    }
    renderAll();
    document.querySelector("#refreshStatus").textContent = t("refreshed");
  } catch (error) {
    console.warn(error);
    document.querySelector("#refreshStatus").textContent = t("refreshFailed");
  }
}

async function refreshDailyDataOncePerDay() {
  const today = getTodayKey();
  const checkedToday = localStorage.getItem(dailyDataKey) === today;

  if (checkedToday && isSameDayCacheUsable()) {
    applyDailyData(getCachedDailyData());
    renderAll();
    return;
  }

  try {
    const data = await getDailyData();
    applyDailyData(data);
    if (data) {
      setCachedDailyData(data);
    }
    localStorage.setItem(dailyDataKey, today);
    if (data?.updatedAt) {
      localStorage.setItem(dailyDataVersionKey, data.updatedAt);
    }
    renderAll();
  } catch (error) {
    console.warn(error);
  }
}

function toNepaliNumber(value) {
  return String(value).replace(/\d/g, (digit) => nepaliDigits[Number(digit)]);
}

function formatEnglishDate(month, day) {
  const date = new Date(`${month.englishStart}T00:00:00`);
  date.setDate(date.getDate() + day - 1);
  return date;
}

function getWeekdayName(date) {
  return appLanguage === "ne" ? nepaliWeekdays[date.getDay()] : date.toLocaleDateString("en-US", { weekday: "long" });
}

function formatReadableDate(date) {
  return `${getWeekdayName(date)}, ${formatFullAdDate(date)}`;
}

function formatCompactAdDate(date) {
  return appLanguage === "ne"
    ? `${nepaliAdMonths[date.getMonth()]} ${toNepaliNumber(date.getDate())}`
    : date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatFullAdDate(date) {
  return appLanguage === "ne"
    ? `${toNepaliNumber(date.getDate())} ${nepaliAdMonths[date.getMonth()]} ${toNepaliNumber(date.getFullYear())}`
    : date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function formatAdMonthYear(date) {
  return appLanguage === "ne"
    ? `${nepaliAdMonths[date.getMonth()]} ${toNepaliNumber(date.getFullYear())}`
    : date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function formatAdMonthRange(month) {
  const start = formatEnglishDate(month, 1);
  const end = formatEnglishDate(month, month.days);
  const from = start.getFullYear() === end.getFullYear()
    ? formatAdMonthYear(start).replace(/ \S+$/, "")
    : formatAdMonthYear(start);
  return `${from} ${appLanguage === "ne" ? "देखि" : "to"} ${formatAdMonthYear(end)}`;
}

function getVerifiedMonth(year, month) {
  const name = bsMonthNames[month - 1];
  return monthSeed.find((item) => item.year === year && item.name === name) || null;
}

function clampVerifiedBsDate(year, month, day) {
  let boundedYear = Math.max(converterStartYear, Math.min(converterEndYear, year || converterAnchor.bsYear));
  let boundedMonth = Math.max(1, Math.min(12, month || converterAnchor.bsMonth));
  const maxDay = getBsMonthDays(boundedYear, boundedMonth);
  return {
    year: boundedYear,
    month: boundedMonth,
    day: Math.max(1, Math.min(maxDay, day || converterAnchor.bsDay))
  };
}

function getConverterMaxAdDate() {
  return converterMaxAdDate;
}

function getBsMonthDays(year, month) {
  const verified = getVerifiedMonth(year, month);
  if (verified) {
    return verified.days;
  }
  if (!window.DateConverter) {
    return 32;
  }
  for (let day = 32; day >= 28; day -= 1) {
    try {
      const result = new window.DateConverter(`${year}-${month}-${day}`).toAd();
      if (result?.year) return day;
    } catch {
      // Try the next lower day.
    }
  }
  return 30;
}

function convertBsToAd(year, month, day) {
  const bounded = clampVerifiedBsDate(year, month, day);
  if (window.DateConverter) {
    try {
      const converted = new window.DateConverter(`${bounded.year}-${bounded.month}-${bounded.day}`).toAd();
      return {
        year: bounded.year,
        month: bounded.month,
        day: bounded.day,
        date: new Date(`${converted.year}-${String(converted.month).padStart(2, "0")}-${String(converted.date).padStart(2, "0")}T00:00:00`)
      };
    } catch {
      return convertBsToAd(bounded.year, bounded.month, getBsMonthDays(bounded.year, bounded.month));
    }
  }
  const offset = Math.round((bounded.year - converterAnchor.bsYear) * 365.25)
    + monthSeed.slice(0, Math.max(0, bounded.month - 1)).reduce((sum, item) => sum + item.days, 0)
    + bounded.day - converterAnchor.bsDay;
  return {
    year: bounded.year,
    month: bounded.month,
    day: bounded.day,
    date: addDays(converterAnchor.adDate, offset)
  };
}

function convertAdToBs(date) {
  const rawTarget = new Date(`${formatDateKey(date)}T00:00:00`);
  const target = rawTarget < converterMinAdDate ? converterMinAdDate : rawTarget > converterMaxAdDate ? converterMaxAdDate : rawTarget;
  if (window.DateConverter) {
    const converted = new window.DateConverter(formatDateKey(target)).toBs();
    return { year: converted.year, month: converted.month, day: converted.date };
  }
  return { year: converterAnchor.bsYear, month: converterAnchor.bsMonth, day: converterAnchor.bsDay };
}

function formatConverterBsDate(year, month, day) {
  const name = localizeMonthName(bsMonthNames[month - 1]);
  return `${name} ${formatBsNumber(day)}, ${formatBsNumber(year)}`;
}

function getCurrentCalendarDay() {
  const todayKey = getNepalDateKey();
  for (let index = 0; index < months.length; index += 1) {
    const month = months[index];
    const start = new Date(`${month.englishStart}T00:00:00`);
    const end = addDays(start, month.days - 1);
    if (todayKey >= formatDateKey(start) && todayKey <= formatDateKey(end)) {
      const day = Math.round((new Date(`${todayKey}T00:00:00`) - start) / (24 * 60 * 60 * 1000)) + 1;
      return { monthIndex: index, day };
    }
  }
  return { monthIndex: 0, day: 22 };
}

function getUpcomingEvents(limit = 8) {
  const todayKey = getNepalDateKey();
  return months.flatMap((month, monthIndex) => Object.entries(month.events).map(([day, title]) => {
    const eventDate = formatEnglishDate(month, Number(day));
    return {
      month,
      monthIndex,
      day: Number(day),
      title,
      date: eventDate,
      dateKey: formatDateKey(eventDate)
    };
  }))
    .filter((item) => item.dateKey >= todayKey)
    .sort((a, b) => a.date - b.date)
    .slice(0, limit);
}

function getDaysUntil(date) {
  const today = new Date(`${getNepalDateKey()}T00:00:00`);
  return Math.max(0, Math.round((date - today) / (24 * 60 * 60 * 1000)));
}

function formatCountdown(days) {
  if (days === 0) return appLanguage === "ne" ? "आज" : "Today";
  if (days === 1) return appLanguage === "ne" ? "१ दिन बाँकी" : "1 day away";
  return appLanguage === "ne" ? `${formatBsNumber(days)} दिन बाँकी` : `${days} days away`;
}

function getSavedNotes() {
  return Object.keys(localStorage)
    .filter((key) => key.startsWith("note:") && localStorage.getItem(key)?.trim())
    .map((key) => {
      const [, year, monthName, day] = key.match(/^note:(\d+)-(.+)-(\d+)$/) || [];
      const month = months.find((item) => String(item.year) === year && item.name === monthName);
      if (!month) return null;
      const date = formatEnglishDate(month, Number(day));
      return {
        key,
        month,
        day: Number(day),
        date,
        dateKey: formatDateKey(date),
        note: localStorage.getItem(key).trim()
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.date - b.date);
}

function downloadTextFile(filename, text, type = "text/plain") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function toIcsDate(date) {
  return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
}

function escapeIcsText(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function exportUpcomingEvents() {
  const events = getUpcomingEvents(16);
  const body = events.map((item) => {
    const end = addDays(item.date, 1);
    return [
      "BEGIN:VEVENT",
      `UID:nepal-patro-${item.month.year}-${item.month.name}-${item.day}@bugwhisperer`,
      `DTSTAMP:${toIcsDate(new Date())}T000000Z`,
      `DTSTART;VALUE=DATE:${toIcsDate(item.date)}`,
      `DTEND;VALUE=DATE:${toIcsDate(end)}`,
      `SUMMARY:${escapeIcsText(localizeEvent(item.title))}`,
      `DESCRIPTION:${escapeIcsText(`${formatBsDate(item.month, item.day)} · ${formatReadableDate(item.date)}${item.month.provisional && item.day !== 1 ? ` · ${t("expectedDate")}` : ""}`)}`,
      "END:VEVENT"
    ].join("\r\n");
  }).join("\r\n");
  downloadTextFile("nepal-patro-upcoming-events.ics", `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//BugWhisperer//Nepal Patro//EN\r\nCALSCALE:GREGORIAN\r\n${body}\r\nEND:VCALENDAR\r\n`, "text/calendar");
}

// Real values at Kathmandu sunrise from data/panchang-days.js, or null outside the calculated range.
function getPanchangDay(date) {
  const days = NEPAL_PATRO_PANCHANG_DAYS;
  const index = Math.round((Date.parse(`${formatDateKey(date)}T00:00:00Z`) - Date.parse(`${days.start}T00:00:00Z`)) / 86400000);
  if (index < 1 || index >= days.tithi.length) {
    return null;
  }
  const value = (name) => parseInt(days[name][index], 36);
  return {
    tithiIndex: value("tithi"),
    nakshatraIndex: value("nakshatra"),
    tithi: tithiCycle[value("tithi")],
    nakshatra: nakshatraCycle[value("nakshatra")],
    yoga: yogaCycle[value("yoga")],
    karana: karanaNames[value("karana")],
    rashi: moonSigns[value("rashi")],
    sunrise: days.sunrise[index],
    sunset: days.sunset[index],
    windows: calculateDayWindows(days.sunrise[index], days.sunset[index], days.sunset[index - 1], date.getDay())
  };
}

function formatMinutes(minutes) {
  const padded = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  return appLanguage === "ne" ? toNepaliNumber(padded) : padded;
}

function formatWindow([start, end]) {
  return `${formatMinutes(start)} - ${formatMinutes(end)}`;
}

function getDayData(month, day) {
  const date = formatEnglishDate(month, day);
  const panchang = getPanchangDay(date);
  const term = (name) => (panchang ? saitSignalTranslations[panchang[name]] : "");
  return {
    day,
    nepaliDay: toNepaliNumber(day),
    englishDay: date.getDate(),
    englishDate: formatReadableDate(date),
    weekday: date.getDay(),
    event: month.events[day] || "",
    provisional: Boolean(month.provisional && month.events[day] && day !== 1),
    tithi: term("tithi"),
    nakshatra: term("nakshatra"),
    yoga: term("yoga"),
    karana: term("karana"),
    rashi: panchang?.rashi || ""
  };
}

function getBsMonthNumber(name) {
  return bsMonthNames.indexOf(name) + 1;
}

function getAdjacentBsMonth(month, direction) {
  let monthNumber = getBsMonthNumber(month.name) + direction;
  let year = month.year;
  if (monthNumber < 1) {
    monthNumber = 12;
    year -= 1;
  }
  if (monthNumber > 12) {
    monthNumber = 1;
    year += 1;
  }
  return { year, monthNumber };
}

function findMonthByBs(year, monthNumber) {
  return months.find((item) => item.year === year && getBsMonthNumber(item.name) === monthNumber) || null;
}

function buildVirtualMonth(year, monthNumber) {
  const name = bsMonthNames[monthNumber - 1];
  const days = getBsMonthDays(year, monthNumber);
  const englishStart = formatDateKey(convertBsToAd(year, monthNumber, 1).date);
  const start = new Date(`${englishStart}T00:00:00`);
  const end = addDays(start, days - 1);
  return {
    name,
    year,
    days,
    englishStart,
    englishRange: `${start.toLocaleDateString("en-US", { month: "long" })} - ${end.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
    startOffset: start.getDay(),
    events: {}
  };
}

function getDisplayAdjacentMonth(month, direction) {
  const adjacent = getAdjacentBsMonth(month, direction);
  return findMonthByBs(adjacent.year, adjacent.monthNumber) || buildVirtualMonth(adjacent.year, adjacent.monthNumber);
}

function renderCalendarDayCell(month, day, options = {}) {
  const data = getDayData(month, day);
  const button = makeElement("button", "day-cell");
  button.type = "button";
  button.setAttribute("role", "gridcell");
  button.tabIndex = -1;
  const spoken = [formatBsDate(month, day), data.englishDate, localizeEvent(data.event), localizeTerm(data.tithi)];

  if (options.outside) {
    button.classList.add("outside-month");
  }

  const current = getCurrentCalendarDay();
  const currentMonth = months[current.monthIndex];
  if (currentMonth && month.year === currentMonth.year && month.name === currentMonth.name && day === current.day) {
    button.classList.add("today");
    button.setAttribute("aria-current", "date");
  }

  if (data.weekday === 6) {
    button.classList.add("weekend");
  }

  if (localStorage.getItem(`note:${month.year}-${month.name}-${day}`)) {
    button.classList.add("has-note");
    spoken.push(t("savedNotes"));
  }
  button.setAttribute("aria-label", spoken.filter(Boolean).join(", "));

  const dayTop = makeElement("span", "day-top");
  dayTop.append(makeElement("span", "nepali-day", calendarMode === "ad" ? data.englishDay : formatBsNumber(day)));
  dayTop.append(makeElement("span", "english-day", calendarMode === "ad" ? formatBsNumber(day) : data.englishDay));
  button.append(dayTop);

  if (data.event) {
    button.classList.add("has-event");
    button.append(makeElement("span", "day-event", localizeEvent(data.event)));
  }

  button.append(makeElement("span", "tithi", localizeTerm(data.tithi)));

  button.addEventListener("click", () => openDayModal(month, data));
  return button;
}

function renderWeekdayRow() {
  const row = makeElement("div", "calendar-row weekday-row");
  row.setAttribute("role", "row");
  for (let day = 0; day < 7; day += 1) {
    // 2 August 2026 was a Sunday.
    const date = new Date(2026, 7, 2 + day);
    const cell = makeElement("span", day === 6 ? "weekday weekend" : "weekday", appLanguage === "ne" ? nepaliShortWeekdays[day] : date.toLocaleDateString("en-US", { weekday: "short" }));
    cell.setAttribute("role", "columnheader");
    cell.setAttribute("aria-label", getWeekdayName(date));
    row.append(cell);
  }
  return row;
}

// Keeps one day in the tab order, so Tab passes the grid in one step and the arrow keys move inside it.
function setGridFocus(cell, focus = true) {
  calendarGrid.querySelectorAll(".day-cell").forEach((item) => {
    item.tabIndex = item === cell ? 0 : -1;
  });
  if (focus) {
    cell.focus();
  }
}

function setMonthPainting(image, name, size) {
  image.src = `art/month-${name}${size}.webp`;
}

function renderMonthPainting(month) {
  const [name, en, ne] = monthPaintings[getBsMonthNumber(month.name) - 1];
  document.querySelector("#monthPaintingPhone").srcset = `art/month-${name}-phone.webp`;
  const image = document.querySelector("#monthPainting");
  setMonthPainting(image, name, "");
  image.alt = appLanguage === "ne" ? ne : en;
}

function renderYearPaintings(month) {
  document.querySelector("#yearStripTitle").textContent = t("yearInPaintings").replace("{year}", formatBsNumber(month.year));
  const container = document.querySelector("#yearPaintings");
  clearNode(container);
  monthPaintings.forEach(([name, en, ne], index) => {
    const target = findMonthByBs(month.year, index + 1);
    if (!target) return;
    const button = makeElement("button", "year-painting");
    button.type = "button";
    if (target === month) {
      button.setAttribute("aria-current", "true");
    }
    const image = document.createElement("img");
    image.loading = "lazy";
    image.width = 352;
    image.height = 216;
    image.alt = "";
    setMonthPainting(image, name, "-small");
    button.append(image, makeElement("strong", "", localizeMonthName(target.name)), makeElement("span", "", appLanguage === "ne" ? ne : en));
    button.addEventListener("click", () => {
      syncMonthView(months.indexOf(target));
      document.querySelector("#calendar").scrollIntoView({ block: "start" });
      setGridFocus(calendarGrid.querySelector("[tabindex='0']"));
    });
    container.append(button);
  });
}

function renderCalendar() {
  const month = months[activeMonthIndex];
  monthLabel.textContent = calendarMode === "ad" ? formatAdMonthRange(month) : formatBsMonthYear(month);
  monthSubLabel.textContent = calendarMode === "ad" ? formatBsMonthYear(month) : formatAdMonthRange(month);
  document.querySelector("#calendarNotice").textContent = month.provisional ? t("calendarProvisionalNotice") : t("calendarReliabilityNotice");
  monthSelect.value = String(activeMonthIndex);
  monthSelect.setAttribute("aria-label", t("chooseMonth"));
  clearNode(calendarGrid);

  const cells = [];
  const previousMonth = getDisplayAdjacentMonth(month, -1);
  for (let day = previousMonth.days - month.startOffset + 1; day <= previousMonth.days; day += 1) {
    cells.push(renderCalendarDayCell(previousMonth, day, { outside: true }));
  }
  for (let day = 1; day <= month.days; day += 1) {
    cells.push(renderCalendarDayCell(month, day));
  }
  const trailingCount = (7 - (cells.length % 7)) % 7;
  const nextMonth = getDisplayAdjacentMonth(month, 1);
  for (let day = 1; day <= trailingCount; day += 1) {
    cells.push(renderCalendarDayCell(nextMonth, day, { outside: true }));
  }

  calendarGrid.append(renderWeekdayRow());
  for (let index = 0; index < cells.length; index += 7) {
    const row = makeElement("div", "calendar-row");
    row.setAttribute("role", "row");
    row.append(...cells.slice(index, index + 7));
    calendarGrid.append(row);
  }
  setGridFocus(cells.find((cell) => cell.matches(".today:not(.outside-month)")) || cells[month.startOffset], false);
  renderMonthPainting(month);
  renderMonthlyHolidays(month);
  renderYearPaintings(month);
}

function getHolidayTypeLabel(type) {
  if (type === "public") return t("publicHoliday");
  if (type === "festival") return t("festivalDay");
  if (type === "fasting") return t("fastingDay");
  if (type === "special") return t("specialDay");
  return t("observanceDay");
}

function getHolidayDetail(title) {
  const knownPart = title.split(" / ").find((part) => holidayDetails[part]);
  return holidayDetails[title] || holidayDetails[knownPart] || {
    type: "observance",
    en: "",
    ne: ""
  };
}

function renderMonthlyHolidays(month = months[activeMonthIndex]) {
  const list = document.querySelector("#monthlyHolidayList");
  if (!list || !month) return;
  document.querySelector("#monthlyHolidayTitle").textContent = t("festivalsIn").replace("{month}", localizeMonthName(month.name));
  clearNode(list);
  const rows = Object.entries(month.events || {})
    .map(([day, title]) => ({
      day: Number(day),
      title,
      detail: getHolidayDetail(title),
      date: formatEnglishDate(month, Number(day))
    }))
    .sort((a, b) => a.day - b.day);
  if (!rows.length) {
    list.append(makeElement("p", "empty-state wide-empty", t("monthlyHolidayEmpty")));
    return;
  }
  rows.forEach((item) => {
    const card = makeElement("button", "monthly-holiday-card");
    card.type = "button";
    card.setAttribute("aria-label", `${t("openDayDetails")}: ${localizeEvent(item.title)}`);
    const dateBadge = makeElement("span", "holiday-date-badge");
    dateBadge.append(makeElement("strong", "", calendarMode === "ad" ? String(item.date.getDate()) : formatBsNumber(item.day)));
    const body = makeElement("span", "holiday-card-body");
    const top = makeElement("span", "holiday-card-top");
    top.append(makeElement("strong", "", localizeEvent(item.title)));
    top.append(makeElement("em", `holiday-type holiday-type-${item.detail.type || "observance"}`, getHolidayTypeLabel(item.detail.type)));
    body.append(top);
    body.append(makeElement("span", "holiday-card-meta", `${formatReadableDate(item.date)}${month.provisional && item.day !== 1 ? `. ${t("expectedDate")}` : ""}`));
    const detail = appLanguage === "ne" ? item.detail.ne : item.detail.en;
    if (detail) {
      body.append(makeElement("span", "holiday-card-detail", detail));
    }
    card.append(dateBadge, body);
    card.addEventListener("click", () => openDayModal(month, getDayData(month, item.day)));
    list.append(card);
  });
}

function renderMonthPicker() {
  clearNode(monthSelect);
  months.forEach((month, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = calendarMode === "ad" ? formatAdMonthRange(month) : formatBsMonthYear(month);
    monthSelect.append(option);
  });
}

function renderTools() {
  const toolList = document.querySelector("#toolList");
  clearNode(toolList);
  tools.forEach((tool, index) => {
    const button = makeElement("button", "tool-link");
    button.type = "button";
    button.dataset.toolIndex = String(index);
    const icon = makeDrawing(`tool-${toolDrawings[tool.iconKey]}`);
    const textWrap = document.createElement("span");
    textWrap.append(makeElement("strong", "", localizeToolText(tool.title)));
    textWrap.append(makeElement("span", "", localizeToolText(tool.description)));
    button.append(icon, textWrap);
    toolList.append(button);
  });

  toolList.querySelectorAll(".tool-link").forEach((button) => {
    button.addEventListener("click", () => {
      const tool = tools[Number(button.dataset.toolIndex)];
      const route = {
        "Nepali <> English Date Converter": "date-converter",
        "Nepali Land Metrics Converter": "land-converter",
        "Finance Calculators": "loan-calculator",
        "Gold & Silver Rate": "gold-silver",
        "Shubha Sait": "shubha-sait",
        "Nepali Panchang": "panchang",
        "Nepali Horoscope for the month": "horoscope",
        "Vegetable and Fruit wholesale rates": "market",
        "Fuel Prices": "fuel"
      }[tool.title];
      if (route) {
        navigateToSection(route);
      } else {
        openToolModal(tool);
      }
    });
  });
}

async function shareApp() {
  const button = document.querySelector("#shareAppButton");
  const originalText = button.textContent;
  const appUrl = window.location.origin && window.location.origin !== "null"
    ? `${window.location.origin}${window.location.pathname}`
    : "https://nepal-patro.vercel.app/";
  const shareData = {
    title: "Nepal Patro",
    text: t("shareNepalPatroText"),
    url: appUrl
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(appUrl);
      button.textContent = t("linkCopied");
      setTimeout(() => {
        button.textContent = originalText;
      }, 1400);
    } else {
      throw new Error("Share APIs unavailable");
    }
  } catch {
    button.textContent = t("shareFailed");
    setTimeout(() => {
      button.textContent = originalText;
    }, 1400);
  }
}

function renderUpdatedText(selector, text, sourceKey) {
  const node = document.querySelector(selector);
  const health = (dailyDataSnapshot || window.NEPAL_PATRO_DAILY_DATA)?.sourceHealth?.[sourceKey];
  clearNode(node);
  node.append(document.createTextNode(health?.via ? `${text} · ${t("sourceVia")} ${health.via}` : text));
  if (health?.status === "fallback" || health?.status === "stale") {
    node.append(makeElement("span", "saved-price-note", t(health.status === "stale" ? "sourceStale" : "savedPrices")));
  }
}

function renderRates() {
  const forex = (dailyDataSnapshot || window.NEPAL_PATRO_DAILY_DATA)?.forex;
  const forexDate = String(forex?.badge || forex?.updatedAt || "").replace(/^Updated\s*/i, "");
  renderUpdatedText("#forexUpdatedBadge", `${localizeToolText("Last updated")}: ${localizeDigits(forexDate)}`, "forex");
  const rateList = document.querySelector("#exchangeRates");
  clearNode(rateList);
  exchangeRates.forEach(([code, label, unit, buy, sell]) => {
    const row = document.createElement("tr");
    const currencyCell = document.createElement("td");
    const labelRow = makeElement("strong", "currency-label");
    labelRow.append(makeElement("span", "", code));
    currencyCell.append(labelRow);
    currencyCell.append(makeElement("span", "", appLanguage === "ne" ? currencyNames[code] || label : label));
    row.append(currencyCell);
    row.append(makeElement("td", "", localizeDigits(unit)));
    row.append(makeElement("td", "numeric", localizeDigits(buy)));
    row.append(makeElement("td", "numeric", localizeDigits(sell)));
    rateList.append(row);
  });
}

function renderGoldSilver() {
  const rows = document.querySelector("#goldSilverRows");
  clearNode(rows);
  goldSilverRows.forEach(([label, value]) => {
    if (/last updated/i.test(label)) {
      goldUpdatedAt = value;
      return;
    }
    const row = makeElement("div", "price-row");
    row.append(makeElement("span", "", localizeToolText(label)));
    row.append(makeElement("strong", "", formatPrice(value)));
    rows.append(row);
  });

  renderUpdatedText("#goldUpdatedText", `${localizeToolText("Last updated")}: ${localizeToolPreviewValue(goldUpdatedAt)}`, "gold");
}

function renderMarket() {
  const container = document.querySelector("#marketRows");
  clearNode(container);
  renderUpdatedText("#marketUpdatedText", `${localizeToolText("Last updated")}: ${localizeMarketValue(marketUpdatedAt, "Published")}`, "market");
  const query = marketSearchQuery.trim().toLowerCase();
  const rows = marketRows
    .filter(([label]) => label !== "Published")
    .filter(([label, value]) => !query || `${label} ${localizeMarketLabel(label)} ${value}`.toLowerCase().includes(query));
  document.querySelector("#marketCountBadge").textContent = appLanguage === "ne" ? `${formatBsNumber(rows.length)} वस्तु` : `${rows.length} items`;
  if (!rows.length) {
    container.append(makeEmptyState(t("noMarketMatches")));
    return;
  }
  rows.forEach(([label, value]) => {
    const card = makeElement("article", "market-card");
    card.append(makeElement("strong", "", localizeMarketLabel(label)));
    card.append(makeElement("p", "", localizeMarketValue(value, label)));
    container.append(card);
  });
}

function renderFuel() {
  const container = document.querySelector("#fuelRows");
  clearNode(container);
  renderUpdatedText("#fuelUpdatedText", `${localizeToolText("Last updated")}: ${localizeDigits(fuelUpdatedAt)}`, "fuel");
  fuelRows.filter(([label]) => !["Applies to", "Updated"].includes(label)).forEach(([label, value, area]) => {
    const card = makeElement("article", "fuel-card");
    card.append(makeElement("strong", "", localizeToolText(label)));
    card.append(makeElement("p", "", formatPrice(value)));
    card.append(makeElement("small", "", t(label === "LP Gas" ? "perCylinder" : "perLitre")));
    card.append(makeElement("small", "", localizePlace(area || "Kathmandu, Pokhara, Dipayal")));
    container.append(card);
  });
}

function renderDailyOverview() {
  const [nextEvent] = getUpcomingEvents(1);
  if (!nextEvent) return;
  document.querySelector("#nextEventTitle").textContent = localizeEvent(nextEvent.title);
  document.querySelector("#nextEventCountdown").textContent = formatCountdown(getDaysUntil(nextEvent.date));
}

function renderNepalClock() {
  document.querySelector("#nepalClock").textContent = formatNepalTime();
}

function renderSavedNotes() {
  const container = document.querySelector("#savedNotesList");
  clearNode(container);
  const notes = getSavedNotes().slice(0, 3);
  if (!notes.length) {
    container.append(makeElement("p", "empty-state", t("noSavedNotes")));
    return;
  }
  notes.forEach((item) => {
    const button = makeElement("button", "saved-note-row");
    button.type = "button";
    button.append(makeElement("strong", "", calendarMode === "ad" ? formatCompactAdDate(item.date) : formatBsDate(item.month, item.day)));
    button.append(makeElement("span", "", item.note));
    button.addEventListener("click", () => {
      syncMonthView(months.indexOf(item.month));
      openDayModal(item.month, getDayData(item.month, item.day));
    });
    container.append(button);
  });
}

function renderFreshness() {
  const container = document.querySelector("#freshnessGrid");
  clearNode(container);
  const source = localStorage.getItem(dataSourceStatusKey) || "embedded";
  const today = localStorage.getItem(dailyDataKey) === getTodayKey();
  const health = dailyDataSnapshot?.sourceHealth || {};
  const rows = [
    ["Forex", dailyDataSnapshot?.forex?.badge || dailyDataSnapshot?.forex?.updatedAt || dailyDataSnapshot?.updatedAt || "", health.forex],
    ["Gold", goldUpdatedAt, health.gold],
    ["Market", marketUpdatedAt, health.market],
    ["Fuel", fuelUpdatedAt, health.fuel],
    ["Panchang", panchangReference?.updatedAt || "", health.panchang],
    ["Rashifal", horoscopeReference?.updatedAt || "", health.horoscope]
  ];
  rows.forEach(([label, value, sourceHealth]) => {
    const healthClass = sourceHealth?.status === "fallback" ? "needs-review" : sourceHealth?.status === "stale" ? "is-stale" : "";
    const item = makeElement("div", `freshness-item ${healthClass}`.trim());
    item.append(makeElement("span", "", localizeToolText(label)));
    const valueText = label === "Market" && value ? localizeMarketValue(value, "Published") : value ? localizeToolPreviewValue(value) : today ? t("cachedToday") : t("fallbackData");
    const healthMessage = sourceHealth?.status === "fallback"
      ? t("sourceNeedsReview")
      : sourceHealth?.status === "stale"
        ? t("sourceStale")
        : "";
    item.append(makeElement("strong", "", valueText));
    if (healthMessage) {
      item.lastChild.append(makeElement("span", "saved-price-note", healthMessage));
    }
    container.append(item);
  });
  const hasFallbackSource = Object.values(health).some((item) => item?.status === "fallback");
  const hasStaleSource = Object.values(health).some((item) => item?.status === "stale");
  const status = hasFallbackSource
    ? t("sourceNeedsReview")
    : hasStaleSource
      ? t("sourceStale")
      : source.includes("api") || source === "live-api"
        ? t("freshToday")
        : today ? t("cachedToday") : t("fallbackData");
  document.querySelector("#refreshStatus").textContent = status;
}

function renderSourcePanel(targetId, rows) {
  const panel = document.querySelector(targetId);
  if (!panel) {
    return;
  }
  clearNode(panel);
  rows.filter(Boolean).forEach((row) => {
    const healthClass = row.status === "fallback" ? "needs-review" : row.status === "stale" ? "is-stale" : "";
    const card = makeElement("article", `source-card ${healthClass}`.trim());
    const text = document.createElement("div");
    text.append(makeElement("span", "eyebrow", row.label));
    text.append(makeElement("strong", "", row.title));
    if (row.note) {
      text.append(makeElement("p", "", row.note));
    }
    card.append(text);
    if (row.url) {
      const link = makeElement("a", "source-link", t("openSource"));
      link.href = row.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.append(link);
    }
    panel.append(card);
  });
}

function getLocalizedRashi(data) {
  return appLanguage === "ne" ? `${data.ne} राशि` : `${data.en} Rashi`;
}

function getHoroscopePeriodText(data, period) {
  const focus = appLanguage === "ne" ? data.focusNe : data.focusEn;
  const daily = appLanguage === "ne" ? data.dailyNe : data.dailyEn;
  const weekly = appLanguage === "ne" ? data.weeklyNe : data.weeklyEn;
  const monthly = appLanguage === "ne" ? data.monthlyNe : data.monthlyEn;
  const yearly = appLanguage === "ne" ? data.yearlyNe : data.yearlyEn;
  const remedy = appLanguage === "ne" ? data.remedyNe : data.remedyEn;
  if (period === "weekly") {
    if (weekly) return weekly;
    return appLanguage === "ne"
      ? `${focus}लाई प्राथमिकता दिनुहोस्। यो हप्ता अधुरा काम टुंग्याउने, संवाद स्पष्ट गर्ने र स्वास्थ्य लय मिलाउने समय हो।`
      : `Prioritize ${focus.toLowerCase()}. This week favors closing loose ends, clarifying conversations, and resetting health rhythm.`;
  }
  if (period === "monthly") {
    return monthly;
  }
  if (period === "yearly") {
    return yearly;
  }
  if (daily) return daily;
  return appLanguage === "ne"
    ? `आज ${focus}मा सानो तर ठोस कदम राम्रो। हतारो प्रतिक्रिया घटाउनुहोस्। ${remedy}`
    : `Today rewards one small, concrete move around ${focus.toLowerCase()}. Reduce reactive choices. ${remedy}`;
}

function getHoroscopeActionPlan(data, period) {
  const focus = appLanguage === "ne" ? data.focusNe : data.focusEn;
  const color = localizeToolText(data.color);
  const dasha = appLanguage === "ne" ? localizeToolText(data.dasha) : data.dasha;
  if (appLanguage === "ne") {
    const dailyPlan = [
      [t("doNext"), `${focus}सँग जोडिएको एउटा सानो काम आजै पूरा गर्नुहोस्। धेरै कुरा सुरु नगरी एउटा काम सफा गर्नु राम्रो।`],
      [t("avoidThis"), "अचानक रिस, भावनामा गरिएको खर्च, र अस्पष्ट वाचा आज रोक्नुहोस्।"],
      [t("bestDays"), "आज बिहान ८:३०-१०:३० वा अभिजित मुहूर्तमा मुख्य काम राख्नुहोस्।"],
      [t("practicalRemedy"), `${data.remedyNe} मन्त्र ११ पटक जपेर दिनको प्राथमिकता लेख्नुहोस्।`]
    ];
    const weeklyPlan = [
      [t("doNext"), `${focus}लाई यो हप्ताको शीर्ष प्राथमिकता बनाउनुहोस् र तीनवटा मात्र काममा ध्यान दिनुहोस्।`],
      [t("avoidThis"), "हरेक अनुरोध स्वीकार गर्ने, अनावश्यक खर्च गर्ने, र अधुरा संवाद छोड्ने बानीबाट बच्नुहोस्।"],
      [t("bestDays"), "बुधबार/बिहीबार वार्ता, योजना, अध्ययन वा कागजपत्रका लागि राम्रो प्रयोग गर्नुहोस्।"],
      [t("practicalRemedy"), `${data.remedyNe} हप्तामा एक दिन शान्त समीक्षा राखेर गल्ती सच्याउनुहोस्।`]
    ];
    const monthlyPlan = [
      [t("doNext"), `${focus}सँग जोडिएको एउटा मुख्य लक्ष्य लेख्नुहोस् र त्यसका लागि ३ वटा काम मात्र राख्नुहोस्।`],
      [t("avoidThis"), "हतारो वाचा, अस्पष्ट खर्च, र अरूको दबाबमा गरिएको निर्णयबाट बच्नुहोस्।"],
      [t("bestDays"), "बुधबार/बिहीबार योजना, वार्ता र अध्ययनका लागि; आइतबार बिहान आत्मविश्वास चाहिने कामका लागि।"],
      [t("careerMove"), "वरिष्ठ, ग्राहक वा साझेदारसँग लिखित अपडेट पठाउनुहोस्; अधुरा कागजपत्र सफा गर्नुहोस्।"],
      [t("moneyMove"), "किस्ता, बचत र ठूला खरिदलाई छुट्टै नोटमा राखेर महिनाको सीमा तय गर्नुहोस्।"],
      [t("wellnessMove"), `शुभ रङ ${color} प्रयोग गर्नुहोस्, निद्रा र पानीलाई प्राथमिकता दिनुहोस्, र ${dasha} अनुसार अनुशासन बढाउनुहोस्।`]
    ];
    const yearlyPlan = [
      [t("yearlyStrategy"), `${focus}लाई वर्षको मुख्य विषय बनाउनुहोस्। ९०-दिने लक्ष्य बनाएर प्रत्येक महिनाको अन्त्यमा समीक्षा गर्नुहोस्।`],
      [t("careerMove"), "सीप, प्रमाणपत्र, पोर्टफोलियो वा व्यवसाय प्रणालीमा लगानी गर्दा वर्षभरि लाभ बलियो हुन्छ।"],
      [t("moneyMove"), "आपतकालीन बचत, ऋण घटाउने योजना र कर/बीमा कागजलाई पहिलो छ महिनामा व्यवस्थित गर्नुहोस्।"],
      [t("relationshipMove"), "परिवार र साझेदारीमा सीमा, समय र अपेक्षा सुरुमै स्पष्ट राख्नुहोस्।"],
      [t("avoidThis"), "एकै वर्ष धेरै ठूलो जोखिम, भावनात्मक खरिद र बिना लिखित सहमति भएका सम्झौताबाट बच्नुहोस्।"],
      [t("practicalRemedy"), `${data.remedyNe} बिहान वा बिहीबार शान्त समयमा मन्त्र "${data.mantra}" ११ पटक जप्नुहोस्, त्यसपछि यो वर्ष सुधार्नुपर्ने एउटा बानी लेख्नुहोस्। उपायले ध्यान स्थिर बनाउने हो।`]
    ];
    if (period === "daily") return dailyPlan;
    if (period === "weekly") return weeklyPlan;
    return period === "yearly" ? yearlyPlan : monthlyPlan;
  }
  const dailyPlan = [
    [t("doNext"), `Finish one small task connected to ${focus.toLowerCase()} today. Completion is better than starting too many things.`],
    [t("avoidThis"), "Avoid reactive anger, emotional spending, and promises that are not written or clearly understood."],
    [t("bestDays"), "Use 8:30-10:30 AM or Abhijit Muhurat for the most important action."],
    [t("practicalRemedy"), `${data.remedyEn} Chant the mantra 11 times and write the day's single priority.`]
  ];
  const weeklyPlan = [
    [t("doNext"), `Make ${focus.toLowerCase()} the week's main priority and keep only three meaningful tasks active.`],
    [t("avoidThis"), "Avoid saying yes to every request, spending casually, or leaving sensitive conversations unfinished."],
    [t("bestDays"), "Use Wednesday or Thursday for negotiation, planning, study, or paperwork."],
    [t("practicalRemedy"), `${data.remedyEn} Keep one quiet weekly review to correct mistakes before they grow.`]
  ];
  const monthlyPlan = [
    [t("doNext"), `Write one priority connected to ${focus.toLowerCase()} and keep only three supporting tasks for the period.`],
    [t("avoidThis"), "Avoid rushed promises, vague spending, and decisions made mainly to satisfy pressure from others."],
    [t("bestDays"), "Use Wednesday or Thursday for planning, negotiation, and study; use Sunday morning for confidence-heavy work."],
    [t("careerMove"), "Send a written update to a senior, client, or partner, then clear one pending document trail."],
    [t("moneyMove"), "Separate installments, savings, and major purchases into one note before setting the month limit."],
    [t("wellnessMove"), `Use ${color} as a subtle support color, protect sleep and hydration, and work with the discipline of ${dasha}.`]
  ];
  const yearlyPlan = [
    [t("yearlyStrategy"), `Make ${focus.toLowerCase()} the annual theme. Break it into 90-day goals and review at the end of each month.`],
    [t("careerMove"), "Invest in a skill, credential, portfolio, or operating system that can keep paying you back all year."],
    [t("moneyMove"), "Organize emergency savings, debt reduction, tax, and insurance documents in the first half of the year."],
    [t("relationshipMove"), "Set expectations early around time, family responsibility, and partnership boundaries."],
    [t("avoidThis"), "Avoid stacking too many big risks in the same year, emotional purchases, and informal agreements."],
    [t("practicalRemedy"), `${data.remedyEn} In a quiet morning window, or on Thursday, chant "${data.mantra}" 11 times and write one habit you will improve this year. The remedy is meant to steady attention and behavior.`]
  ];
  if (period === "daily") return dailyPlan;
  if (period === "weekly") return weeklyPlan;
  return period === "yearly" ? yearlyPlan : monthlyPlan;
}

function getHoroscopeCardInsights(data, period) {
  const focus = appLanguage === "ne" ? data.focusNe : data.focusEn;
  if (appLanguage === "ne") {
    if (period === "yearly") {
      return [`वार्षिक विषय: ${focus}`, "९०-दिने समीक्षा", `शुभ अंक: ${data.number}`];
    }
    if (period === "monthly") {
      return [`मुख्य फोकस: ${focus}`, "बजेट र सीमा", `शुभ रङ: ${localizeToolText(data.color)}`];
    }
    if (period === "weekly") {
      return [`फोकस: ${focus}`, "३ प्राथमिकता", "बुध/बिही राम्रो"];
    }
    return [`आज: ${focus}`, `अंक ${data.number}`, localizeToolText(data.color)];
  }
  if (period === "yearly") {
    return [`Annual theme: ${focus}`, "90-day reviews", `Lucky number: ${data.number}`];
  }
  if (data.liveSource && ["daily", "weekly", "monthly"].includes(period)) {
    if (period === "monthly") {
      return [t("liveForecast"), `Main focus: ${focus}`, `Lucky color: ${data.color}`];
    }
    if (period === "weekly") {
      return [t("liveForecast"), `Focus: ${focus}`, "3 priorities"];
    }
    return [t("liveForecast"), `Number ${data.number}`, data.color];
  }
  if (period === "monthly") {
    return [`Main focus: ${focus}`, "Budget and boundaries", `Lucky color: ${data.color}`];
  }
  if (period === "weekly") {
    return [`Focus: ${focus}`, "3 priorities", "Wed/Thu favored"];
  }
  return [`Today: ${focus}`, `Number ${data.number}`, data.color];
}

function getHoroscopeDetailBlocks(data, period) {
  const focus = appLanguage === "ne" ? data.focusNe : data.focusEn;
  const remedy = appLanguage === "ne" ? data.remedyNe : data.remedyEn;
  const daily = appLanguage === "ne" ? data.dailyNe : data.dailyEn;
  const weekly = appLanguage === "ne" ? data.weeklyNe : data.weeklyEn;
  const monthly = appLanguage === "ne" ? data.monthlyNe : data.monthlyEn;
  const yearly = appLanguage === "ne" ? data.yearlyNe : data.yearlyEn;
  const dasha = appLanguage === "ne" ? localizeToolText(data.dasha) : data.dasha;
  const selectedForecasts = {
    daily: {
      title: t("todayForecast"),
      body: daily || (appLanguage === "ne"
        ? `आजको मुख्य ऊर्जा ${focus}तर्फ छ। यसको अर्थ नयाँ ठूलो काम सुरु गर्नुभन्दा सुरु भइसकेको कामलाई सफा, समयमै र लिखित रूपमा अगाडि बढाउनु हो। भावनात्मक वा आवेगपूर्ण निर्णय साँझसम्म रोक्नु बुद्धिमानी हुन्छ।`
        : `Today's energy leans toward ${focus.toLowerCase()}. In plain terms, this is better for clean follow-through than a major new start. Keep decisions written and delay emotional commitments until the evening.`)
    },
    weekly: {
      title: t("weekForecast"),
      body: weekly || (appLanguage === "ne"
        ? `यो हप्ता ${focus}सँग सम्बन्धित विषयमा सानो अनुशासनले ठूलो फरक पार्छ। तीन प्राथमिकता मात्र राख्नुहोस्, अनावश्यक खर्च रोक्नुहोस्, र बुधबार/बिहीबार योजना वा वार्ताका लागि राम्रो प्रयोग गर्नुहोस्।`
        : `This week, small discipline around ${focus.toLowerCase()} changes the outcome. Keep only three priorities, pause unnecessary spending, and use Wednesday or Thursday for planning and negotiations.`)
    },
    monthly: { title: t("monthForecast"), body: monthly },
    yearly: { title: t("yearForecast"), body: yearly }
  };
  const meaning = appLanguage === "ne"
    ? `${focus} मुख्य विषय हुनु भनेको यही क्षेत्रमा निर्णय, समय र ऊर्जा बढी लाग्ने संकेत हो। यसलाई भाग्यको ग्यारेन्टी होइन, प्राथमिकता मिलाउने संकेतका रूपमा प्रयोग गर्नुहोस्।`
    : `${focus} as the main theme means this area is likely to ask for more decisions, time, and energy. Treat it as a prioritization cue, not a guarantee of fate.`;
  return [
    selectedForecasts[period] || selectedForecasts.daily,
    {
      title: t("whatItMeans"),
      body: meaning
    },
    {
      title: t("moneyCareer"),
      body: appLanguage === "ne"
        ? `${focus}सँग जोडिएका काममा लाभको सम्भावना छ, तर त्यसलाई काममा बदल्न हिसाब, कागजपत्र र समयसीमा स्पष्ट चाहिन्छ। कागजपत्र, किस्ता, बजेट, कर वा सम्झौता जाँचेर मात्र ठूलो निर्णय गर्नुहोस्।`
        : `Money and career can improve through ${focus.toLowerCase()}, but only when numbers, documents, and deadlines are clear. Review installments, budgets, tax, or contracts before major commitments.`
    },
    {
      title: t("relationshipsHealth"),
      body: appLanguage === "ne"
        ? "सम्बन्धमा कम शब्द तर स्पष्ट आशय उपयोगी हुन्छ। कुरा लुकाएर राख्नुभन्दा शान्त समयमा भन्नु राम्रो। स्वास्थ्यमा निद्रा, पानी, पाचन र नियमित हिँडाइलाई आधार बनाउनुहोस्।"
        : "In relationships, fewer words with clearer intent will help. Say the important thing calmly instead of storing resentment. For health, anchor the period around sleep, hydration, digestion, and walking."
    },
    {
      title: t("timingAndLuck"),
      body: appLanguage === "ne"
        ? `शुभ रङ ${localizeToolText(data.color)}लाई कपडा, नोटबुक वा काम गर्ने ठाउँमा सानो संकेतका रूपमा प्रयोग गर्न सकिन्छ। शुभ अंक ${data.number}लाई प्राथमिकता वा रिमाइन्डर नम्बरका रूपमा राख्नुहोस्। ग्रह संकेत ${dasha} भएकाले अनुशासन र स्पष्टता बढाउनु राम्रो।`
        : `Use ${data.color} as a small support cue in clothing, notes, or workspace, not as a superstition. Lucky number ${data.number} can be used as a reminder or priority marker. Planetary cue ${dasha} points toward discipline and clarity.`
    },
    {
      title: t("practicalRemedy"),
      body: appLanguage === "ne"
        ? `${remedy} यसलाई व्यवहारमा ल्याउन बिहान २ मिनेट शान्त बस्नुहोस्, मन्त्र "${data.mantra}" ११ पटक जप्नुहोस्, र आज/यो अवधिको एउटा मुख्य काम लेख्नुहोस्। उपायको उद्देश्य मन स्थिर पार्नु हो, डर बढाउनु होइन।`
        : `${remedy} To make this practical, sit quietly for two minutes in the morning, chant "${data.mantra}" 11 times, and write one main action for the period. The purpose of the remedy is to steady attention, not create fear.`
    }
  ];
}

function getCommandItems() {
  const pageItems = [
    ["calendar", t("navCalendar")],
    ["events", t("navEvents")],
    ["tools", t("navTools")],
    ["rates", t("navRates")],
    ["gold-silver", t("navGoldSilver")],
    ["market", t("navMarket")],
    ["fuel", t("navFuel")],
    ["horoscope", t("navHoroscope")],
    ["date-converter", t("navDateConverter")],
    ["land-converter", t("landConverterTitle")],
    ["loan-calculator", t("financeCalculatorsTitle")],
    ["panchang", t("navPanchang")],
    ["shubha-sait", t("navShubhaSait")]
  ].map(([section, title]) => ({ type: t("page"), title, section, keywords: `${section} ${title}` }));
  const rashiItems = Object.entries(horoscopeData).map(([key, data]) => ({
    type: t("rashi"),
    title: getLocalizedRashi(data),
    section: "horoscope-detail",
    rashi: key,
    keywords: `${key} ${data.en} ${data.ne} ${data.icon}`
  }));
  return [...pageItems, ...rashiItems];
}

function renderCommandList() {
  const query = commandSearch.value.trim().toLowerCase();
  const items = getCommandItems()
    .filter((item) => !query || `${item.title} ${item.type} ${item.keywords}`.toLowerCase().includes(query))
    .slice(0, 10);
  clearNode(commandList);
  if (!items.length) {
    commandList.append(makeElement("div", "wide-empty", t("noCommandMatches")));
    return;
  }
  items.forEach((item) => {
    const button = makeElement("button", "command-item");
    button.type = "button";
    const text = makeElement("span", "");
    text.append(makeElement("strong", "", item.title));
    text.append(makeElement("small", "", `${item.type} · ${t("jumpTo")}`));
    button.append(text);
    button.append(makeElement("kbd", "", "↵"));
    button.addEventListener("click", () => {
      if (item.rashi) {
        activeRashi = item.rashi;
      }
      closeCommandPalette();
      navigateToSection(item.section);
      if (item.rashi) {
        renderHoroscopeDetail();
      }
    });
    commandList.append(button);
  });
}

function openCommandPalette() {
  commandModalReturnFocus = document.activeElement;
  commandBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  commandSearch.value = "";
  renderCommandList();
  requestAnimationFrame(() => commandSearch.focus());
}

function closeCommandPalette() {
  commandBackdrop.hidden = true;
  document.body.style.overflow = "";
  commandModalReturnFocus?.isConnected && commandModalReturnFocus.focus();
  commandModalReturnFocus = null;
}

function renderHoroscope() {
  const grid = document.querySelector("#horoscopeGrid");
  clearNode(grid);
  const health = dailyDataSnapshot?.sourceHealth?.horoscope;
  const livePeriods = Array.isArray(horoscopeReference?.periods) ? horoscopeReference.periods.join(", ") : "";
  const sourceDates = Array.isArray(horoscopeReference?.sourceDates) ? horoscopeReference.sourceDates.join(", ") : "";
  document.querySelector("#horoscopeUpdatedText").textContent = horoscopeReference?.source === "Free Horoscope API" && health?.status === "live"
    ? `${t("refreshedToday")} · ${livePeriods || "daily, weekly, monthly"}${sourceDates ? ` · ${sourceDates}` : ""}`
    : t("horoscopeNotice");
  renderSourcePanel("#horoscopeSourcePanel", [
    {
      label: t("sourceStatus"),
      title: health?.status === "live" ? t("sourceLive") : t("sourceFallback"),
      note: horoscopeReference?.providerNote || t("noLicensedHoroscope"),
      status: health?.status || "fallback",
      url: horoscopeReference?.sourceUrl || "https://www.hamropatro.com/rashifal"
    },
    {
      label: t("licensedContent"),
      title: t("advisoryOnly"),
      note: horoscopeReference?.source === "Free Horoscope API" ? t("freeHoroscopeNotice") : t("noLicensedHoroscope")
    }
  ]);
  horoscopePeriodButtons.forEach((button) => {
    const active = button.dataset.horoscopePeriod === activeHoroscopePeriod;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  Object.entries(horoscopeData).forEach(([key, data]) => {
    const card = makeElement("button", "rashi-card");
    card.type = "button";
    card.dataset.rashi = key;
    card.append(makeDrawing(`rashi-${key}`));
    card.append(makeElement("strong", "", getLocalizedRashi(data)));
    card.append(makeElement("p", "", getHoroscopePeriodText(data, activeHoroscopePeriod)));
    const insights = makeElement("span", "rashi-insights");
    getHoroscopeCardInsights(data, activeHoroscopePeriod).forEach((insight) => {
      insights.append(makeElement("small", "", insight));
    });
    card.append(insights);
    const footer = makeElement("span", "rashi-card-footer");
    footer.append(makeElement("small", "", `${t("openRashi")} · ${t(activeHoroscopePeriod === "yearly" ? "yearForecast" : activeHoroscopePeriod === "monthly" ? "monthForecast" : activeHoroscopePeriod === "weekly" ? "weekForecast" : "todayForecast")}`));
    card.append(footer);
    card.addEventListener("click", () => {
      activeRashi = key;
      navigateToSection("horoscope-detail");
      renderHoroscopeDetail();
    });
    grid.append(card);
  });
}

function renderHoroscopeDetail() {
  const data = horoscopeData[activeRashi] || horoscopeData.meen;
  document.querySelector("#horoscopeDetailTitle").textContent = getLocalizedRashi(data);
  document.querySelector("#rashiArt").src = `art/rashi-${horoscopeData[activeRashi] ? activeRashi : "meen"}.webp`;
  const periodLabel = t(activeHoroscopePeriod === "yearly" ? "yearlyHoroscope" : activeHoroscopePeriod === "monthly" ? "monthlyHoroscope" : activeHoroscopePeriod === "weekly" ? "weeklyHoroscope" : "dailyHoroscope");
  document.querySelector("#horoscopeDetailSubtitle").textContent = appLanguage === "ne" ? `${periodLabel} मार्गदर्शन` : `${periodLabel} guidance`;
  const detail = document.querySelector("#horoscopeDetail");
  clearNode(detail);
  const detailToolbar = makeElement("div", "horoscope-toolbar horoscope-detail-toolbar");
  [["daily", t("dailyHoroscope")], ["weekly", t("weeklyHoroscope")], ["monthly", t("monthlyHoroscope")], ["yearly", t("yearlyHoroscope")]].forEach(([period, label]) => {
    const button = makeElement("button", activeHoroscopePeriod === period ? "active" : "", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(activeHoroscopePeriod === period));
    button.addEventListener("click", () => {
      activeHoroscopePeriod = period;
      renderHoroscope();
      renderHoroscopeDetail();
    });
    detailToolbar.append(button);
  });
  detail.append(detailToolbar);
  const plan = makeElement("article", "horoscope-card horoscope-plan-card");
  plan.append(makeElement("span", "eyebrow", t(activeHoroscopePeriod === "yearly" ? "yearlyStrategy" : "actionPlan")));
  const planList = makeElement("div", "horoscope-action-list");
  getHoroscopeActionPlan(data, activeHoroscopePeriod).forEach(([label, value]) => {
    const item = makeElement("div", "horoscope-action-item");
    item.append(makeElement("small", "", label));
    item.append(makeElement("strong", "", value));
    planList.append(item);
  });
  plan.append(planList);
  const meta = makeElement("article", "horoscope-card horoscope-meta-card");
  [[t("luckyColor"), localizeToolText(data.color)], [appLanguage === "ne" ? "शुभ अंक" : "Lucky number", localizeDigits(data.number)], [t("recommendation"), appLanguage === "ne" ? data.focusNe : data.focusEn]].forEach(([label, value]) => {
    const item = makeElement("span", "");
    item.append(makeElement("small", "", label));
    item.append(makeElement("strong", "", value));
    meta.append(item);
  });
  detail.append(meta);
  detail.append(plan);
  getHoroscopeDetailBlocks(data, activeHoroscopePeriod).forEach(({ title, body }) => {
    const card = makeElement("article", "horoscope-card");
    card.append(makeElement("span", "eyebrow", title));
    card.append(makeElement("p", "", body));
    detail.append(card);
  });
}

function renderMiniList(targetId, rows) {
  const container = document.querySelector(targetId);
  clearNode(container);
  rows.forEach(([title, time, note]) => {
    const row = makeElement("div", "mini-row");
    row.append(makeElement("strong", "", localizeWindowText(title)));
    row.append(makeElement("span", "", localizeDigits(time)));
    if (note) row.append(makeElement("small", "", localizeWindowText(note)));
    container.append(row);
  });
}

// Today's values from the bundled calculation, for when the live reference is missing or from another day.
function getLocalPanchangReference() {
  const today = getPanchangDay(new Date(`${getTodayKey()}T00:00:00`));
  if (!today) {
    return null;
  }
  const { windows } = today;
  return {
    date: getTodayKey(),
    updatedAt: getTodayKey(),
    tithiLine: localizeSaitLabel(today.tithi),
    note: t("panchangAuthorityNote"),
    sourceUrl: "https://www.npmjs.com/package/panchang-ts",
    components: {
      nakshatra: localizeSaitLabel(today.nakshatra),
      yoga: localizeSaitLabel(today.yoga),
      karana: localizeSaitLabel(today.karana),
      vara: new Date(`${getTodayKey()}T00:00:00`).toLocaleDateString("en-US", { weekday: "long" }),
      paksha: today.tithiIndex < 15 ? "Shukla" : "Krishna"
    },
    timings: {
      sunrise: formatMinutes(today.sunrise),
      sunset: formatMinutes(today.sunset),
      brahmaMuhurta: formatWindow(windows.brahma),
      abhijitMuhurta: formatWindow(windows.abhijit),
      vijayaMuhurta: formatWindow(windows.vijaya),
      godhuliMuhurta: formatWindow(windows.godhuli),
      rahuKalam: formatWindow(windows.rahu),
      yamaganda: formatWindow(windows.yamaganda),
      gulikaKalam: formatWindow(windows.gulika)
    }
  };
}

function renderPanchangDetails() {
  const health = dailyDataSnapshot?.sourceHealth?.panchang;
  const reference = panchangReference?.date === getTodayKey() ? panchangReference : getLocalPanchangReference() || panchangReference;
  const components = reference?.components || {};
  if (reference?.tithiLine) {
    document.querySelector("#todayTithi").textContent = appLanguage === "ne" ? reference.tithiLine : localizeNepaliDateText(reference.tithiLine);
  }
  if (components.nakshatra) {
    document.querySelector("#todayNakshatra").textContent = appLanguage === "ne" ? components.nakshatra : localizeTerm(components.nakshatra);
  }
  if (components.yoga) {
    document.querySelector("#todayYoga").textContent = appLanguage === "ne" ? components.yoga : localizeTerm(components.yoga);
  }
  if (components.karana) {
    document.querySelector("#todayKarana").textContent = appLanguage === "ne" ? components.karana : localizeTerm(components.karana);
  }
  if (components.vara) {
    document.querySelector("#todayVara").textContent = localizePanchangTerm(components.vara);
  }
  if (components.paksha) {
    document.querySelector("#todayPaksha").textContent = localizePanchangTerm(components.paksha);
  }
  const timings = reference?.timings || {};
  if (timings.abhijitMuhurta) {
    document.querySelector("#todayGoodTime").textContent = timings.abhijitMuhurta;
  }
  if (timings.sunrise) {
    document.querySelector("#todaySunrise").textContent = timings.sunrise;
  }
  if (timings.sunset) {
    document.querySelector("#todaySunset").textContent = timings.sunset;
  }
  renderSkyStrip();
  document.querySelector("#todayMoonTimes").parentElement.hidden = !timings.moonrise && !timings.moonset;
  if (timings.moonrise || timings.moonset) {
    document.querySelector("#todayMoonTimes").textContent = `${timings.moonrise || "-"} / ${timings.moonset || "-"}`;
  }
  renderSourcePanel("#panchangSourcePanel", [
    {
      label: t("liveReference"),
      title: health?.status === "live" ? t("sourceLive") : t("sourceFallback"),
      note: reference?.note || t("panchangAuthorityNote"),
      status: health?.status || "fallback",
      url: reference?.sourceUrl || "https://www.hamropatro.com/rashifal"
    },
    {
      label: t("officialAuthority"),
      title: "Nepal Panchang Nirnayak Bikas Samiti",
      note: t("panchangAuthorityNote")
    }
  ]);
  const avoidRows = [
    ["Rahu Kaal", timings.rahuKalam, "Avoid new starts and major commitments"],
    ["Yamaganda", timings.yamaganda, "Avoid departure and sensitive conversations"],
    ["Gulika Kaal", timings.gulikaKalam, "Use caution for new financial or legal work"],
    ["Dur Muhurat", timings.durMuhurta, "Avoid ceremony-level starts"]
  ].filter((row) => row[1]);
  const guidanceRows = [
    ["Brahma Muhurta", timings.brahmaMuhurta, "Prayer, mantra, study"],
    ["Abhijit Muhurat", timings.abhijitMuhurta, "Important starts"],
    ["Vijaya Muhurat", timings.vijayaMuhurta, "Travel, official work"],
    ["Godhuli Muhurat", timings.godhuliMuhurta, "Puja, family rituals"],
    ["Amrit Kaal", timings.amritKala, "Spiritual work"]
  ].filter((row) => row[1]);
  renderMiniList("#inauspiciousTimes", avoidRows);
  renderMiniList("#dailyGuidance", guidanceRows);
  renderMiniList("#panchangCoverageList", [
    [t("panchangFiveLimbs"), t("panchang"), t("panchangFiveLimbsNote")],
    [t("panchangTimeWindows"), t("dailyGuidance"), t("panchangTimeWindowsNote")],
    [t("calendarEventsCoverage"), t("sourceReference"), t("calendarEventsCoverageNote")]
  ]);
}

function makeSvg(tagName, attributes, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tagName);
  Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
  if (text !== undefined) node.textContent = text;
  return node;
}

// The sun on its path between today's sunrise and sunset, and the moon in today's phase.
function renderSkyStrip() {
  const holder = document.querySelector("#skyStrip");
  clearNode(holder);
  const today = getPanchangDay(new Date(`${getTodayKey()}T00:00:00`));
  if (!today) return;
  const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit" }).format(new Date()).split(":");
  const now = Number(clock[0]) * 60 + Number(clock[1]);
  const progress = (now - today.sunrise) / (today.sunset - today.sunrise);
  const isDay = progress >= 0 && progress <= 1;
  const sunrise = localizeDigits(formatMinutes(today.sunrise));
  const sunset = localizeDigits(formatMinutes(today.sunset));
  const tithi = localizeSaitLabel(today.tithi);
  const svg = makeSvg("svg", { viewBox: "0 0 480 236", role: "img", "aria-label": `${t("sunrise")} ${sunrise}, ${t("sunset")} ${sunset}. ${t("tithi")}: ${tithi}` });
  svg.append(makeSvg("path", { class: "sky-wash", d: "M34 168C60 60 150 14 240 14S420 60 446 168Z" }));
  svg.append(makeSvg("path", { class: "sky-path", d: "M60 168A180 132 0 0 1 420 168" }));
  if (isDay) {
    const angle = Math.PI * (1 - progress);
    const sun = makeSvg("g", { transform: `translate(${240 + 180 * Math.cos(angle)} ${168 - 132 * Math.sin(angle)})` });
    sun.append(makeSvg("path", { class: "sky-line", d: "M0-26V-32M0 26V32M-26 0H-32M26 0H32M18-18L23-23M-18-18L-23-23M18 18L23 23M-18 18L-23 23" }));
    sun.append(makeSvg("path", { class: "sky-sun", d: "M-18 1C-19-11-8-19 2-18 13-17 19-8 18 2 17 13 8 19-2 18-12 17-18 10-18 1Z" }));
    svg.append(sun);
  }
  const phase = (today.tithiIndex + 0.5) * 12 * Math.PI / 180;
  const width = Math.abs(Math.cos(phase)) * 26;
  const moon = makeSvg("g", { transform: `translate(240 104)${today.tithiIndex < 15 ? "" : " scale(-1 1)"}` });
  moon.append(makeSvg("circle", { class: "sky-moon", r: 26 }));
  moon.append(makeSvg("path", { class: "sky-moonlight", d: `M0-26A26 26 0 0 1 0 26A${width} 26 0 0 ${Math.cos(phase) > 0 ? 0 : 1} 0-26Z` }));
  svg.append(moon);
  svg.append(makeSvg("text", { x: 240, y: 154, "text-anchor": "middle" }, tithi));
  svg.append(makeSvg("path", { class: "sky-hills", d: "M4 184L52 164 88 176 128 160 168 174 216 162 262 176 312 160 356 174 400 162 476 184Z" }));
  svg.append(makeSvg("text", { x: 60, y: 206, "text-anchor": "middle" }, t("sunrise")), makeSvg("text", { x: 60, y: 228, "text-anchor": "middle" }, sunrise));
  svg.append(makeSvg("text", { x: 420, y: 206, "text-anchor": "middle" }, t("sunset")), makeSvg("text", { x: 420, y: 228, "text-anchor": "middle" }, sunset));
  holder.append(svg);
}

function getSaitAvoidOptions() {
  return Array.from(document.querySelectorAll("[data-sait-avoid]:checked")).map((input) => input.dataset.saitAvoid);
}

function getSaitSignalForDate(date) {
  const panchang = getPanchangDay(date);
  if (!panchang) {
    return null;
  }
  const isNewMoon = panchang.tithiIndex === 29;
  return {
    weekday: date.getDay(),
    tithiNumber: isNewMoon ? 30 : (panchang.tithiIndex % 15) + 1,
    tithiName: panchang.tithi,
    nakshatraNumber: panchang.nakshatraIndex + 1,
    nakshatraName: panchang.nakshatra,
    yogaName: panchang.yoga,
    windows: panchang.windows
  };
}

function windowsOverlap(first, second) {
  return first[0] < second[1] && second[0] < first[1];
}

function localizeSaitLabel(value) {
  if (appLanguage === "ne") {
    return saitSignalTranslations[value] || value;
  }
  return termTranslations[value] || value;
}

function getSaitBsDate(date) {
  const converted = convertAdToBs(date);
  return formatConverterBsDate(converted.year, converted.month, converted.day);
}

function scoreSaitDate(date, profile, avoidOptions) {
  const signal = getSaitSignalForDate(date);
  if (!signal) {
    return null;
  }
  const matched = [];
  const avoided = [];
  let score = 48;

  if (profile.preferredWeekdays.includes(signal.weekday)) {
    score += 16;
    matched.push(appLanguage === "ne" ? "बार मिलेको" : "Favorable weekday");
  }
  if (profile.preferredTithi.includes(signal.tithiNumber)) {
    score += 18;
    matched.push(localizeSaitLabel(signal.tithiName));
  }
  if (profile.preferredNakshatra.includes(signal.nakshatraNumber)) {
    score += 18;
    matched.push(localizeSaitLabel(signal.nakshatraName));
  }
  if (["Siddhi", "Shubha", "Shukla", "Brahma", "Saubhagya", "Sukarma"].includes(signal.yogaName)) {
    score += 10;
    matched.push(localizeSaitLabel(signal.yogaName));
  }
  if (avoidOptions.includes("rikta") && [4, 9, 14].includes(signal.tithiNumber)) {
    score -= 34;
    avoided.push(avoidLabels.rikta[appLanguage]);
  }
  if (avoidOptions.includes("saturday") && signal.weekday === 6) {
    score -= 22;
    avoided.push(avoidLabels.saturday[appLanguage]);
  }
  ["rahu", "yamaganda", "gulika"].forEach((key) => {
    if (avoidOptions.includes(key)) {
      avoided.push(`${avoidLabels[key][appLanguage]} ${formatWindow(signal.windows[key])}`);
      if (windowsOverlap(signal.windows[key], signal.windows[profile.windowKey])) {
        score -= 24;
      }
    }
  });

  return {
    date,
    score: Math.max(0, Math.min(100, score)),
    signal,
    matched,
    avoided
  };
}

function getSaitRating(score) {
  if (score >= 86) return t("excellent");
  if (score >= 72) return t("good");
  return t("usable");
}

function getSaitRecommendations() {
  const startInput = document.querySelector("#saitStartDate");
  const typeInput = document.querySelector("#saitEventType");
  const horizonInput = document.querySelector("#saitHorizon");
  const start = startInput.value ? new Date(`${startInput.value}T00:00:00`) : new Date();
  const profile = saitEventProfiles[typeInput.value] || saitEventProfiles.purchase;
  const horizon = Number(horizonInput.value || 60);
  const avoidOptions = getSaitAvoidOptions();
  return Array.from({ length: horizon }, (_, index) => scoreSaitDate(addDays(start, index), profile, avoidOptions))
    .filter((item) => item && item.score >= 66)
    .sort((a, b) => b.score - a.score || a.date - b.date)
    .slice(0, 12);
}

function renderSaitPlanner() {
  const startInput = document.querySelector("#saitStartDate");
  const typeInput = document.querySelector("#saitEventType");
  const horizonInput = document.querySelector("#saitHorizon");
  const results = document.querySelector("#saitPlannerResults");
  const summary = document.querySelector("#saitResultSummary");
  const outlook = document.querySelector("#saitMonthOutlook");
  if (!startInput.value) {
    startInput.value = getTodayKey();
  }

  const profile = saitEventProfiles[typeInput.value] || saitEventProfiles.purchase;
  const recommendations = getSaitRecommendations();
  clearNode(results);
  clearNode(summary);
  clearNode(outlook);

  const profileName = appLanguage === "ne" ? profile.labelNe : profile.labelEn;
  summary.append(makeElement("strong", "", t("strongestUpcoming")));
  const windowName = appLanguage === "ne" ? profile.windowNe : profile.window;
  summary.append(makeElement("span", "", `${profileName} · ${t("recommendedWindow")}: ${windowName}`));

  if (!recommendations.length) {
    results.append(makeEmptyState(t("noSaitMatches")));
    return;
  }

  recommendations.slice(0, 6).forEach((item, index) => {
    const card = makeElement("article", "sait-result-card");
    const meta = makeElement("div", "sait-result-meta");
    const text = makeElement("div");
    text.append(makeElement("strong", "", formatReadableDate(item.date)));
    text.append(makeElement("small", "", getSaitBsDate(item.date)));
    meta.append(text);
    card.append(meta);
    card.append(makeElement("p", "sait-score", `${getSaitRating(item.score)} · ${item.score}/100`));
    card.append(makeElement("small", "", `${t("recommendedWindow")}: ${windowName} ${formatWindow(item.signal.windows[profile.windowKey])}`));
    const matched = item.matched.slice(0, 3).join(" · ") || (appLanguage === "ne" ? profile.focusNe : profile.focusEn);
    card.append(makeElement("small", "", `${t("matchedSignals")}: ${matched}`));
    if (item.avoided.length) {
      card.append(makeElement("small", "", `${t("avoidedSignals")}: ${[...new Set(item.avoided)].join(" · ")}`));
    }
    if (index === 0) {
      card.classList.add("best");
    }
    results.append(card);
  });

  const monthScores = new Map();
  recommendations.forEach((item) => {
    const key = formatAdMonthYear(item.date);
    const entry = monthScores.get(key) || { total: 0, count: 0, best: 0 };
    entry.total += item.score;
    entry.count += 1;
    entry.best = Math.max(entry.best, item.score);
    monthScores.set(key, entry);
  });
  outlook.append(makeElement("h2", "", t("monthOutlook")));
  monthScores.forEach((entry, month) => {
    const card = makeElement("article", "sait-month-card");
    card.append(makeElement("span", "eyebrow", entry.best >= 86 ? t("topMonth") : t("monthOutlook")));
    card.append(makeElement("strong", "", month));
    card.append(makeElement("p", "", `${entry.count} ${appLanguage === "ne" ? "दिन" : "days"} · ${Math.round(entry.total / entry.count)}/100`));
    outlook.append(card);
  });
}

function renderShubhaSait() {
  const container = document.querySelector("#saitRows");
  clearNode(container);
  renderSaitPlanner();
  const today = getPanchangDay(new Date(`${getTodayKey()}T00:00:00`));
  if (!today) {
    return;
  }
  [
    ["Daily puja", "Brahma Muhurta", "brahma", "Best quiet window for japa, study and sankalpa."],
    ["New work", "Abhijit Muhurat", "abhijit", "General-purpose shubha window when no specific muhurat is available."],
    ["Travel", "Vijaya Muhurat", "vijaya", "Good for departures, paperwork and formal visits."],
    ["Griha puja", "Godhuli Muhurat", "godhuli", "Gentle evening window for household rituals."],
    ["Avoid", "Rahu Kaal", "rahu", "Avoid starting new ventures unless unavoidable."]
  ].forEach(([category, title, key, note]) => {
    const card = makeElement("article", "sait-card");
    card.append(makeElement("span", "eyebrow", localizeWindowText(category)));
    card.append(makeElement("strong", "", localizeWindowText(title)));
    card.append(makeElement("p", "", localizeDigits(formatWindow(today.windows[key]))));
    card.append(makeElement("small", "", localizeWindowText(note)));
    container.append(card);
  });
  document.querySelector("#saitInsightValue").textContent = formatMinutes(today.windows.abhijit[0]);
}

function renderEvents() {
  const eventList = document.querySelector("#eventList");
  const upcoming = getUpcomingEvents(12);

  clearNode(eventList);
  upcoming.forEach((item) => {
    const data = getDayData(item.month, item.day);
    const button = makeElement("button", "event-row");
    button.type = "button";
    button.dataset.eventMonth = String(item.monthIndex);
    button.dataset.eventDay = String(item.day);
    const textWrap = document.createElement("span");
    textWrap.append(makeElement("strong", "", localizeEvent(item.title)));
    textWrap.append(makeElement("span", "event-countdown", formatCountdown(getDaysUntil(item.date))));
    textWrap.append(makeElement("span", "", data.provisional ? `${data.englishDate} (${t("expectedDate")})` : data.englishDate));
    button.append(makeDrawing(`fest-${getFestivalDrawing(item.title)}`), textWrap);
    button.append(makeElement("span", "event-date", calendarMode === "ad" ? formatCompactAdDate(formatEnglishDate(item.month, item.day)) : formatBsDate(item.month, item.day)));
    eventList.append(button);
  });

  eventList.querySelectorAll(".event-row").forEach((button) => {
    const day = Number(button.dataset.eventDay);
    const month = months[Number(button.dataset.eventMonth)];
    button.addEventListener("click", () => openDayModal(month, getDayData(month, day)));
  });
}

function renderBsMonthOptionsFor(select, year) {
  const currentValue = select.value || "1";
  clearNode(select);
  bsMonthNames.forEach((name, index) => {
    const option = document.createElement("option");
    option.value = String(index + 1);
    option.textContent = localizeMonthName(name);
    select.append(option);
  });
  select.value = select.querySelector(`option[value="${currentValue}"]:not(:disabled)`) ? currentValue : "1";
}

function renderBsMonthOptions() {
  renderBsMonthOptionsFor(document.querySelector("#bsMonthInput"), document.querySelector("#bsYearInput")?.value || converterStartYear);
}

function renderSidebarBsMonthOptions() {
  const select = document.querySelector("#sidebarBsMonthInput");
  renderBsMonthOptionsFor(select, document.querySelector("#sidebarBsYearInput")?.value || converterStartYear);
}

function renderDateConverterPage() {
  renderBsMonthOptions();
  renderSidebarBsMonthOptions();
  document.querySelector("#converterRange").textContent = t("verifiedRangeShort");
  document.querySelector("#bsYearInput").min = String(converterStartYear);
  document.querySelector("#bsYearInput").max = String(converterEndYear);
  document.querySelector("#sidebarBsYearInput").min = String(converterStartYear);
  document.querySelector("#sidebarBsYearInput").max = String(converterEndYear);
  document.querySelector("#adDateInput").min = formatDateKey(converterMinAdDate);
  document.querySelector("#adDateInput").max = formatDateKey(getConverterMaxAdDate());
  document.querySelector("#sidebarAdDateInput").min = formatDateKey(converterMinAdDate);
  document.querySelector("#sidebarAdDateInput").max = formatDateKey(getConverterMaxAdDate());
}

function runBsToAdConversion() {
  const yearInput = document.querySelector("#bsYearInput");
  const monthInput = document.querySelector("#bsMonthInput");
  const dayInput = document.querySelector("#bsDayInput");
  renderBsMonthOptions();
  const converted = convertBsToAd(Number(yearInput.value), Number(monthInput.value), Number(dayInput.value));
  yearInput.value = String(converted.year);
  monthInput.value = String(converted.month);
  dayInput.value = String(converted.day);
  document.querySelector("#bsToAdResult").textContent = `${formatConverterBsDate(converted.year, converted.month, converted.day)} = ${formatFullAdDate(converted.date)}`;
}

function runAdToBsConversion() {
  const input = document.querySelector("#adDateInput");
  const date = input.value ? new Date(`${input.value}T00:00:00`) : new Date();
  const converted = convertAdToBs(date);
  document.querySelector("#adToBsResult").textContent = `${formatFullAdDate(date)} = ${formatConverterBsDate(converted.year, converted.month, converted.day)}`;
}

function syncSidebarConverterDefaults() {
  const current = getCurrentCalendarDay();
  const month = months[current.monthIndex];
  const adDate = formatEnglishDate(month, current.day);
  const yearInput = document.querySelector("#sidebarBsYearInput");
  const monthInput = document.querySelector("#sidebarBsMonthInput");
  const dayInput = document.querySelector("#sidebarBsDayInput");
  const adInput = document.querySelector("#sidebarAdDateInput");

  if (!yearInput.value && !dayInput.value) {
    renderSidebarBsMonthOptions();
    yearInput.value = String(month.year);
    monthInput.value = String(getBsMonthNumber(month.name));
    dayInput.value = String(current.day);
  }
  if (!adInput.value) adInput.value = formatDateKey(adDate);
}

function runSidebarConversion() {
  syncSidebarConverterDefaults();
  const bsInputs = document.querySelector("#sidebarBsInputs");
  const adInputs = document.querySelector("#sidebarAdInputs");
  const tabs = document.querySelectorAll("[data-sidebar-converter-mode]");
  bsInputs.hidden = sidebarConverterMode !== "bs";
  adInputs.hidden = sidebarConverterMode !== "ad";
  tabs.forEach((button) => {
    const isActive = button.dataset.sidebarConverterMode === sidebarConverterMode;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (sidebarConverterMode === "ad") {
    const adInput = document.querySelector("#sidebarAdDateInput");
    const date = adInput.value ? new Date(`${adInput.value}T00:00:00`) : new Date();
    const converted = convertAdToBs(date);
    adInput.value = formatDateKey(date);
    document.querySelector("#converterResult").textContent = `${formatFullAdDate(date)} = ${formatConverterBsDate(converted.year, converted.month, converted.day)}`;
    return;
  }

  const yearInput = document.querySelector("#sidebarBsYearInput");
  const monthInput = document.querySelector("#sidebarBsMonthInput");
  const dayInput = document.querySelector("#sidebarBsDayInput");
  renderSidebarBsMonthOptions();
  const converted = convertBsToAd(Number(yearInput.value), Number(monthInput.value), Number(dayInput.value));
  yearInput.value = String(converted.year);
  monthInput.value = String(converted.month);
  dayInput.value = String(converted.day);
  document.querySelector("#converterResult").textContent = `${formatConverterBsDate(converted.year, converted.month, converted.day)} = ${formatFullAdDate(converted.date)}`;
}

function openToolModal(tool) {
  toolModalReturnFocus = document.activeElement;
  const previewGrid = document.querySelector("#toolPreviewGrid");
  document.querySelector("#toolTitle").textContent = localizeToolText(tool.title);
  document.querySelector("#toolDescription").textContent = localizeToolText(tool.description);
  previewGrid.classList.toggle("market-grid", Boolean(tool.market));
  clearNode(previewGrid);
  tool.preview.forEach(([label, value]) => {
    const item = document.createElement("div");
    const labelWrap = makeElement("span", "market-name");
    if (tool.market) {
      appendProduceIcon(labelWrap, label);
    }
    labelWrap.append(makeElement("span", "", tool.market ? localizeMarketLabel(label) : localizeToolText(label)));
    item.append(labelWrap);
    item.append(makeElement("strong", "", tool.market ? localizeMarketValue(value, label) : localizeToolPreviewValue(value)));
    previewGrid.append(item);
  });
  toolBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => document.querySelector("#closeToolModal")?.focus());
}

function openDayModal(month, data) {
  dayModalReturnFocus = document.activeElement;
  activeDay = `${month.year}-${month.name}-${data.day}`;
  document.querySelector("#modalNepaliDay").textContent = calendarMode === "ad" ? data.englishDay : formatBsNumber(data.day);
  document.querySelector("#modalMonth").textContent = calendarMode === "ad"
    ? data.englishDate
    : formatBsMonthYear(month);
  document.querySelector("#modalTitle").textContent = data.event ? localizeEvent(data.event) : localizeTerm(data.tithi);
  document.querySelector("#modalEnglishDate").textContent = calendarMode === "ad"
    ? formatBsDate(month, data.day)
    : data.englishDate;
  document.querySelector("#modalRashi").textContent = localizeTerm(data.rashi);
  document.querySelector("#modalTithi").textContent = localizeTerm(data.tithi);
  document.querySelector("#modalNakshatra").textContent = localizeTerm(data.nakshatra);
  document.querySelector("#modalYoga").textContent = localizeTerm(data.yoga);
  document.querySelector("#modalKarana").textContent = localizeTerm(data.karana);
  document.querySelector("#modalFestival").textContent = data.event ? localizeEvent(data.event) : t("noFestival");
  document.querySelector("#modalNote").textContent = data.event
    ? `${localizeEvent(data.event)} ${data.provisional ? `(${t("expectedDate")}) ` : ""}${t("eventNote")}`
    : t("cleanDayNote");
  noteBox.value = localStorage.getItem(`note:${activeDay}`) || "";
  document.querySelector("#saveNote").textContent = t("saveNote");
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => document.querySelector("#closeModal")?.focus());
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  dayModalReturnFocus?.isConnected && dayModalReturnFocus.focus();
  dayModalReturnFocus = null;
}

function closeToolModal() {
  toolBackdrop.hidden = true;
  document.body.style.overflow = "";
  toolModalReturnFocus?.isConnected && toolModalReturnFocus.focus();
  toolModalReturnFocus = null;
}

function trapDialogFocus(event, backdrop) {
  if (event.key !== "Tab" || backdrop.hidden) {
    return;
  }
  const focusable = [...backdrop.querySelectorAll("button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")]
    .filter((element) => !element.hidden && element.getClientRects().length);
  if (!focusable.length) {
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function syncMonthView(index) {
  activeMonthIndex = index;
  renderMonthPicker();
  renderCalendar();
  renderConverter();
  renderEvents();
}

function renderHero() {
  const current = getCurrentCalendarDay();
  const month = months[current.monthIndex];
  const data = getDayData(month, current.day);
  const date = formatEnglishDate(month, current.day);
  const inAd = calendarMode === "ad";
  const weekday = getWeekdayName(date);
  const monthName = inAd ? formatAdMonthYear(date) : formatBsMonthYear(month);
  const title = document.querySelector("#calendarTitle");
  clearNode(title);
  title.append(makeElement("span", "today-number", inAd ? data.englishDay : formatBsNumber(data.day)), " ");
  title.append(makeElement("span", "today-weekday", weekday), " ", makeElement("span", "today-month", monthName));
  document.querySelector(".hero-copy").textContent = `${inAd ? formatBsDate(month, data.day) : formatFullAdDate(date)}, ${localizeTerm(data.tithi)}`;
  const event = document.querySelector("#todayEvent");
  event.textContent = localizeEvent(data.event);
  event.hidden = !data.event;
}

function renderConverter() {
  renderSidebarBsMonthOptions();
  runSidebarConversion();
}

function updateLanguage() {
  document.documentElement.lang = appLanguage === "ne" ? "ne" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-label]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nLabel));
  });
  document.querySelector("#prevMonth").setAttribute("aria-label", t("previousMonth"));
  document.querySelector("#nextMonth").setAttribute("aria-label", t("nextMonth"));
  document.querySelector("#saveNote").textContent = t("saveNote");
  renderDateConverterPage();
  if (!commandBackdrop.hidden) {
    renderCommandList();
  }
}

function updateControlStates() {
  document.body.dataset.calendarMode = calendarMode;
  document.documentElement.dataset.theme = appTheme;
  document.body.dataset.theme = appTheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", appTheme === "dark" ? "#191a2b" : "#ffffff");
  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.language === appLanguage);
    button.setAttribute("aria-pressed", String(button.dataset.language === appLanguage));
  });
  calendarModeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.calendarMode === calendarMode);
    button.setAttribute("aria-pressed", String(button.dataset.calendarMode === calendarMode));
  });
  const nextThemeLabel = appTheme === "dark" ? t("switchToLight") : t("switchToDark");
  themeToggle.setAttribute("aria-label", nextThemeLabel);
  themeToggle.setAttribute("title", nextThemeLabel);
  document.querySelector("#openCommandPalette")?.setAttribute("aria-label", t("quickJump"));
}

function renderAll() {
  updateLanguage();
  updateControlStates();
  renderHero();
  renderConverter();
  renderMonthPicker();
  renderCalendar();
  renderTools();
  renderRates();
  renderGoldSilver();
  renderMarket();
  renderFuel();
  renderDailyOverview();
  renderNepalClock();
  renderSavedNotes();
  renderFreshness();
  renderHoroscope();
  renderHoroscopeDetail();
  renderPanchangDetails();
  renderShubhaSait();
  renderDateConverterPage();
  renderLandConverter();
  renderLoanCalculator();
  runBsToAdConversion();
  runAdToBsConversion();
  renderEvents();
  updateActiveNav();
}

function updateActiveNav() {
  const sectionId = getCurrentSectionId();
  const page = sectionId === "horoscope-detail" ? "horoscope" : sectionId;
  const group = Object.keys(sectionGroups).find((name) => sectionGroups[name].some(([id]) => id === page)) || page;
  navLinks.forEach((link) => {
    if (link.dataset.navGroup === group) {
      link.setAttribute("aria-current", link.dataset.sectionLink === page ? "page" : "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const sectionNav = document.querySelector("#sectionNav");
  const pages = sectionGroups[group] || [];
  clearNode(sectionNav);
  sectionNav.hidden = !pages.length;
  pages.forEach(([id, label]) => {
    const link = makeElement("a", "", t(label));
    link.href = `#${id}`;
    if (id === page) {
      link.setAttribute("aria-current", "page");
    }
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateToSection(id);
    });
    sectionNav.append(link);
  });
}

function getCurrentSectionId() {
  const requested = window.location.hash.replace("#", "");
  return validSections.includes(requested) ? requested : "calendar";
}

function navigateToSection(sectionId, options = {}) {
  const nextSection = validSections.includes(sectionId) ? sectionId : "calendar";
  const target = document.querySelector(`#${nextSection}`);
  if (!target) {
    return;
  }

  if (window.location.hash !== `#${nextSection}`) {
    history.pushState(null, "", `#${nextSection}`);
  }

  appSections.forEach((section) => {
    section.classList.toggle("active", section.id === nextSection);
    section.classList.remove("section-focus");
  });
  target.classList.add("section-focus");
  window.scrollTo({ top: 0, left: 0, behavior: options.instant ? "auto" : "smooth" });
  if (options.focus !== false) {
    target.focus({ preventScroll: true });
  }
  updateActiveNav();
}

document.querySelector("#prevMonth").addEventListener("click", () => {
  syncMonthView((activeMonthIndex - 1 + months.length) % months.length);
});

document.querySelector("#nextMonth").addEventListener("click", () => {
  syncMonthView((activeMonthIndex + 1) % months.length);
});

monthSelect.addEventListener("change", () => {
  syncMonthView(Number(monthSelect.value));
});

calendarGrid.addEventListener("keydown", (event) => {
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[event.key];
  const cells = [...calendarGrid.querySelectorAll(".day-cell")];
  const next = cells[cells.indexOf(event.target) + step];
  if (!step || !cells.includes(event.target)) {
    return;
  }
  event.preventDefault();
  if (next) {
    setGridFocus(next);
  }
});

let calendarTouchStart = null;

calendarGrid.addEventListener("touchstart", (event) => {
  if (event.touches.length !== 1) {
    calendarTouchStart = null;
    return;
  }
  const touch = event.touches[0];
  calendarTouchStart = {
    x: touch.clientX,
    y: touch.clientY
  };
}, { passive: true });

calendarGrid.addEventListener("touchend", (event) => {
  if (!calendarTouchStart || event.changedTouches.length !== 1) {
    calendarTouchStart = null;
    return;
  }
  const touch = event.changedTouches[0];
  const deltaX = touch.clientX - calendarTouchStart.x;
  const deltaY = touch.clientY - calendarTouchStart.y;
  calendarTouchStart = null;
  if (Math.abs(deltaX) < 58 || Math.abs(deltaX) < Math.abs(deltaY) * 1.35) {
    return;
  }
  const direction = deltaX < 0 ? 1 : -1;
  syncMonthView((activeMonthIndex + direction + months.length) % months.length);
}, { passive: true });

sectionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateToSection(link.dataset.sectionLink);
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appLanguage = button.dataset.language;
    localStorage.setItem("nepalPatro:language", appLanguage);
    renderAll();
  });
});

calendarModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calendarMode = button.dataset.calendarMode;
    localStorage.setItem("nepalPatro:calendarMode", calendarMode);
    renderAll();
  });
});

themeToggle.addEventListener("click", () => {
  appTheme = appTheme === "dark" ? "light" : "dark";
  localStorage.setItem("nepalPatro:theme", appTheme);
  renderAll();
});

document.querySelector("#openCommandPalette").addEventListener("click", openCommandPalette);
document.querySelector("#closeCommandPalette").addEventListener("click", closeCommandPalette);
commandSearch.addEventListener("input", renderCommandList);
commandSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    commandList.querySelector(".command-item")?.click();
  }
});
commandBackdrop.addEventListener("click", (event) => {
  if (event.target === commandBackdrop) {
    closeCommandPalette();
  }
});
horoscopePeriodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeHoroscopePeriod = button.dataset.horoscopePeriod;
    renderHoroscope();
  });
});

document.querySelector("#todayButton").addEventListener("click", () => {
  const current = getCurrentCalendarDay();
  syncMonthView(current.monthIndex);
  const today = document.querySelector(".day-cell.today");
  today?.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelector("#closeModal").addEventListener("click", closeModal);
document.querySelector("#closeToolModal").addEventListener("click", closeToolModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});
toolBackdrop.addEventListener("click", (event) => {
  if (event.target === toolBackdrop) {
    closeToolModal();
  }
});

document.addEventListener("keydown", (event) => {
  const activeBackdrop = !commandBackdrop.hidden ? commandBackdrop : !modalBackdrop.hidden ? modalBackdrop : !toolBackdrop.hidden ? toolBackdrop : null;
  if (activeBackdrop) {
    trapDialogFocus(event, activeBackdrop);
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openCommandPalette();
  }
  if (event.key === "Escape" && !modalBackdrop.hidden) {
    closeModal();
  }
  if (event.key === "Escape" && !toolBackdrop.hidden) {
    closeToolModal();
  }
  if (event.key === "Escape" && !commandBackdrop.hidden) {
    closeCommandPalette();
  }
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`[data-panel="${tab.dataset.tab}"]`).classList.add("active");
  });
});

document.querySelector("#saveNote").addEventListener("click", () => {
  if (!activeDay) {
    return;
  }
  localStorage.setItem(`note:${activeDay}`, noteBox.value.trim());
  renderCalendar();
  renderSavedNotes();
  document.querySelector("#saveNote").textContent = t("saved");
  setTimeout(() => {
    document.querySelector("#saveNote").textContent = t("saveNote");
  }, 1200);
});

document.querySelector("#convertBsToAd").addEventListener("click", runBsToAdConversion);
document.querySelector("#convertAdToBs").addEventListener("click", runAdToBsConversion);
document.querySelector("#bsYearInput").addEventListener("input", runBsToAdConversion);
document.querySelector("#bsMonthInput").addEventListener("change", runBsToAdConversion);
document.querySelector("#bsDayInput").addEventListener("input", runBsToAdConversion);
document.querySelector("#adDateInput").addEventListener("input", runAdToBsConversion);
document.querySelectorAll("[data-sidebar-converter-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    sidebarConverterMode = button.dataset.sidebarConverterMode;
    runSidebarConversion();
  });
});
document.querySelector("#sidebarBsYearInput").addEventListener("input", runSidebarConversion);
document.querySelector("#sidebarBsMonthInput").addEventListener("change", runSidebarConversion);
document.querySelector("#sidebarBsDayInput").addEventListener("input", runSidebarConversion);
document.querySelector("#sidebarAdDateInput").addEventListener("input", runSidebarConversion);
document.querySelectorAll("[data-land-unit]").forEach((input) => {
  input.addEventListener("input", () => renderLandConverter(input.dataset.landUnit));
  input.addEventListener("focus", () => input.select());
});
document.querySelectorAll("#loan-calculator input, #loan-calculator select").forEach((input) => {
  input.addEventListener("input", renderLoanCalculator);
  input.addEventListener("change", renderLoanCalculator);
  input.addEventListener("focus", () => {
    if (input.tagName === "INPUT" && input.type !== "date") input.select();
  });
});
document.querySelectorAll("[data-finance-jump]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector(`#${link.dataset.financeJump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
document.querySelector("#saveFinanceProfile")?.addEventListener("click", () => {
  localStorage.setItem("nepalPatro:financeProfile", JSON.stringify(getFinanceSnapshot()));
  renderFinanceProfileSummary();
});
document.querySelector("#clearFinanceProfile")?.addEventListener("click", () => {
  localStorage.removeItem("nepalPatro:financeProfile");
  renderFinanceProfileSummary();
});
document.querySelectorAll("#saitStartDate, #saitEventType, #saitHorizon, [data-sait-avoid]").forEach((input) => {
  input.addEventListener("input", renderSaitPlanner);
  input.addEventListener("change", renderSaitPlanner);
});
document.querySelector("#backToHoroscope").addEventListener("click", () => navigateToSection("horoscope"));
document.querySelector("#marketSearch").addEventListener("input", (event) => {
  marketSearchQuery = event.target.value;
  renderMarket();
});
document.querySelector("#exportEventsButton").addEventListener("click", () => {
  exportUpcomingEvents();
  const button = document.querySelector("#exportEventsButton");
  const original = button.textContent;
  button.textContent = t("exported");
  setTimeout(() => {
    button.textContent = original;
  }, 1400);
});
document.querySelector("#shareAppButton").addEventListener("click", shareApp);
document.querySelectorAll("[data-refresh-button]").forEach((button) => {
  button.addEventListener("click", async () => {
    const original = button.textContent;
    button.textContent = appLanguage === "ne" ? "रिफ्रेस हुँदै..." : "Refreshing...";
    button.disabled = true;
    await forceRefreshDailyData();
    button.disabled = false;
    button.textContent = original;
  });
});

window.addEventListener("hashchange", () => {
  navigateToSection(getCurrentSectionId(), { instant: true, focus: false });
});
window.addEventListener("load", () => {
  if (!window.location.hash || window.location.hash === "#") {
    window.scrollTo({ top: 0, left: 0 });
  } else {
    navigateToSection(getCurrentSectionId(), { instant: true, focus: false });
  }
});

activeMonthIndex = getCurrentCalendarDay().monthIndex;
renderAll();
refreshDailyDataOncePerDay();
setInterval(renderNepalClock, 60 * 1000);

if ("serviceWorker" in navigator && ["http:", "https:"].includes(window.location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // Offline installation is optional; the app remains fully usable without it.
    });
  });
}
