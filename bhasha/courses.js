/* Course content for Bhasha. Each item: n = native script, t = transliteration, e = English meaning.
   Sentences are split into word tiles on spaces, so keep one space between words. */
window.COURSES = {
  te: {
    name: "Telugu", native: "తెలుగు", speech: "te", script: "Telugu", region: "Andhra Pradesh & Telangana",
    units: [
      { id: "greet", title: "Greetings", icon: "🙏",
        items: [
          { n: "నమస్కారం", t: "namaskāram", e: "Hello" },
          { n: "ధన్యవాదాలు", t: "dhanyavādālu", e: "Thank you" },
          { n: "అవును", t: "avunu", e: "Yes" },
          { n: "కాదు", t: "kādu", e: "No" },
          { n: "దయచేసి", t: "dayachēsi", e: "Please" },
          { n: "క్షమించండి", t: "kshaminchaṇḍi", e: "Sorry" },
          { n: "మంచి", t: "manchi", e: "Good" },
          { n: "స్నేహితుడు", t: "snēhituḍu", e: "Friend" },
          { n: "స్వాగతం", t: "svāgataṁ", e: "Welcome" },
          { n: "సరే", t: "sarē", e: "Okay" },
          { n: "వెళ్ళొస్తాను", t: "veḷḷostānu", e: "Goodbye (I'll be back)" },
          { n: "చెడు", t: "cheḍu", e: "Bad" },
          { n: "పేరు", t: "pēru", e: "Name" },
          { n: "నేను", t: "nēnu", e: "I" },
          { n: "మీరు", t: "mīru", e: "You (respectful)" },
          { n: "చాలా", t: "chālā", e: "Very" }
        ],
        sentences: [
          { n: "మీరు ఎలా ఉన్నారు?", t: "mīru elā unnāru?", e: "How are you?" },
          { n: "నేను బాగున్నాను", t: "nēnu bāgunnānu", e: "I am fine" },
          { n: "మీ పేరు ఏమిటి?", t: "mī pēru ēmiṭi?", e: "What is your name?" },
          { n: "నా పేరు రవి", t: "nā pēru Ravi", e: "My name is Ravi" },
          { n: "చాలా ధన్యవాదాలు", t: "chālā dhanyavādālu", e: "Thank you very much" },
          { n: "మిమ్మల్ని కలవడం సంతోషం", t: "mimmalni kalavaḍaṁ santōṣaṁ", e: "Nice to meet you" }
        ] },
      { id: "family", title: "Family", icon: "👪",
        items: [
          { n: "అమ్మ", t: "amma", e: "Mother" },
          { n: "నాన్న", t: "nānna", e: "Father" },
          { n: "అన్న", t: "anna", e: "Elder brother" },
          { n: "అక్క", t: "akka", e: "Elder sister" },
          { n: "తమ్ముడు", t: "tammuḍu", e: "Younger brother" },
          { n: "చెల్లి", t: "chelli", e: "Younger sister" },
          { n: "కొడుకు", t: "koḍuku", e: "Son" },
          { n: "కూతురు", t: "kūturu", e: "Daughter" },
          { n: "నానమ్మ", t: "nānamma", e: "Grandmother (father's mother)" },
          { n: "తాత", t: "tāta", e: "Grandfather" },
          { n: "భర్త", t: "bharta", e: "Husband" },
          { n: "భార్య", t: "bhārya", e: "Wife" },
          { n: "బిడ్డ", t: "biḍḍa", e: "Child" },
          { n: "కుటుంబం", t: "kuṭumbaṁ", e: "Family" },
          { n: "మామయ్య", t: "māmayya", e: "Uncle (mother's brother)" },
          { n: "అత్త", t: "atta", e: "Aunt (father's sister)" }
        ],
        sentences: [
          { n: "ఈమె మా అమ్మ", t: "īme mā amma", e: "This is my mother" },
          { n: "మా నాన్న ఉపాధ్యాయుడు", t: "mā nānna upādhyāyuḍu", e: "My father is a teacher" },
          { n: "నాకు ఒక చెల్లి ఉంది", t: "nāku oka chelli undi", e: "I have one younger sister" },
          { n: "మా కుటుంబం పెద్దది", t: "mā kuṭumbaṁ peddadi", e: "My family is big" },
          { n: "మా తాత ఊరిలో ఉంటారు", t: "mā tāta ūrilō uṇṭāru", e: "My grandfather lives in the village" }
        ] },
      { id: "num", title: "Numbers 1–20", icon: "🔢",
        items: [
          { n: "ఒకటి", t: "okaṭi", e: "One (1)" },
          { n: "రెండు", t: "reṇḍu", e: "Two (2)" },
          { n: "మూడు", t: "mūḍu", e: "Three (3)" },
          { n: "నాలుగు", t: "nālugu", e: "Four (4)" },
          { n: "ఐదు", t: "aidu", e: "Five (5)" },
          { n: "ఆరు", t: "āru", e: "Six (6)" },
          { n: "ఏడు", t: "ēḍu", e: "Seven (7)" },
          { n: "ఎనిమిది", t: "enimidi", e: "Eight (8)" },
          { n: "తొమ్మిది", t: "tommidi", e: "Nine (9)" },
          { n: "పది", t: "padi", e: "Ten (10)" },
          { n: "పదకొండు", t: "padakoṇḍu", e: "Eleven (11)" },
          { n: "పన్నెండు", t: "panneṇḍu", e: "Twelve (12)" },
          { n: "పదమూడు", t: "padamūḍu", e: "Thirteen (13)" },
          { n: "పద్నాలుగు", t: "padnālugu", e: "Fourteen (14)" },
          { n: "పదిహేను", t: "padihēnu", e: "Fifteen (15)" },
          { n: "పదహారు", t: "padahāru", e: "Sixteen (16)" },
          { n: "పదిహేడు", t: "padihēḍu", e: "Seventeen (17)" },
          { n: "పద్దెనిమిది", t: "paddenimidi", e: "Eighteen (18)" },
          { n: "పందొమ్మిది", t: "pandommidi", e: "Nineteen (19)" },
          { n: "ఇరవై", t: "iravai", e: "Twenty (20)" }
        ],
        sentences: [
          { n: "నా దగ్గర రెండు పుస్తకాలు ఉన్నాయి", t: "nā daggara reṇḍu pustakālu unnāyi", e: "I have two books" },
          { n: "నాకు ఇరవై ఏళ్ళు", t: "nāku iravai ēḷḷu", e: "I am twenty years old" },
          { n: "నాకు ఐదు అరటిపండ్లు ఇవ్వండి", t: "nāku aidu araṭipaṇḍlu ivvaṇḍi", e: "Give me five bananas" },
          { n: "మా ఇంట్లో నలుగురు ఉన్నారు", t: "mā iṇṭlō naluguru unnāru", e: "There are four people in my house" }
        ] },
      { id: "food", title: "Food & Drink", icon: "🍛",
        items: [
          { n: "నీళ్ళు", t: "nīḷḷu", e: "Water" },
          { n: "అన్నం", t: "annaṁ", e: "Rice" },
          { n: "పాలు", t: "pālu", e: "Milk" },
          { n: "పండు", t: "paṇḍu", e: "Fruit" },
          { n: "అరటిపండు", t: "araṭipaṇḍu", e: "Banana" },
          { n: "మామిడిపండు", t: "māmiḍipaṇḍu", e: "Mango" },
          { n: "టీ", t: "ṭī", e: "Tea" },
          { n: "ఉప్పు", t: "uppu", e: "Salt" },
          { n: "కూరగాయలు", t: "kūragāyalu", e: "Vegetables" },
          { n: "కూర", t: "kūra", e: "Curry" },
          { n: "గుడ్డు", t: "guḍḍu", e: "Egg" },
          { n: "చేప", t: "chēpa", e: "Fish" },
          { n: "చక్కెర", t: "chakkera", e: "Sugar" },
          { n: "కాఫీ", t: "kāphī", e: "Coffee" },
          { n: "పెరుగు", t: "perugu", e: "Curd" },
          { n: "పప్పు", t: "pappu", e: "Dal (lentils)" }
        ],
        sentences: [
          { n: "నేను నీళ్ళు తాగుతాను", t: "nēnu nīḷḷu tāgutānu", e: "I drink water" },
          { n: "నేను అన్నం తింటాను", t: "nēnu annaṁ tiṇṭānu", e: "I eat rice" },
          { n: "నాకు టీ కావాలి", t: "nāku ṭī kāvāli", e: "I want tea" },
          { n: "నాకు చేపలు ఇష్టం", t: "nāku chēpalu iṣṭaṁ", e: "I like fish" },
          { n: "భోజనం రుచిగా ఉంది", t: "bhōjanaṁ ruchigā undi", e: "The food is tasty" },
          { n: "నాకు ఆకలిగా ఉంది", t: "nāku ākaligā undi", e: "I am hungry" }
        ] },
      { id: "color", title: "Colours & Describing", icon: "🎨",
        items: [
          { n: "ఎరుపు", t: "erupu", e: "Red" },
          { n: "ఆకుపచ్చ", t: "ākupachcha", e: "Green" },
          { n: "తెలుపు", t: "telupu", e: "White" },
          { n: "నలుపు", t: "nalupu", e: "Black" },
          { n: "పసుపు", t: "pasupu", e: "Yellow" },
          { n: "నీలం", t: "nīlaṁ", e: "Blue" },
          { n: "నారింజ", t: "nārinja", e: "Orange" },
          { n: "గులాబీ", t: "gulābī", e: "Pink" },
          { n: "రంగు", t: "raṅgu", e: "Colour" },
          { n: "అందమైన", t: "andamaina", e: "Beautiful" },
          { n: "పెద్ద", t: "pedda", e: "Big" },
          { n: "చిన్న", t: "chinna", e: "Small" },
          { n: "కొత్త", t: "kotta", e: "New" },
          { n: "పాత", t: "pāta", e: "Old" },
          { n: "వేడి", t: "vēḍi", e: "Hot" },
          { n: "చల్లని", t: "challani", e: "Cold" }
        ],
        sentences: [
          { n: "పాలు తెల్లగా ఉంటాయి", t: "pālu tellagā uṇṭāyi", e: "Milk is white" },
          { n: "చెట్టు ఆకుపచ్చగా ఉంది", t: "cheṭṭu ākupachchagā undi", e: "The tree is green" },
          { n: "టీ వేడిగా ఉంది", t: "ṭī vēḍigā undi", e: "The tea is hot" },
          { n: "పాలు చల్లగా ఉన్నాయి", t: "pālu challagā unnāyi", e: "The milk is cold" },
          { n: "ఇది పెద్ద ఇల్లు", t: "idi pedda illu", e: "This is a big house" }
        ] },
      { id: "around", title: "Around Us", icon: "🏡",
        items: [
          { n: "ఇల్లు", t: "illu", e: "House" },
          { n: "బడి", t: "baḍi", e: "School" },
          { n: "పుస్తకం", t: "pustakaṁ", e: "Book" },
          { n: "కుక్క", t: "kukka", e: "Dog" },
          { n: "పిల్లి", t: "pilli", e: "Cat" },
          { n: "ఆవు", t: "āvu", e: "Cow" },
          { n: "చెట్టు", t: "cheṭṭu", e: "Tree" },
          { n: "సూర్యుడు", t: "sūryuḍu", e: "Sun" },
          { n: "చంద్రుడు", t: "chandruḍu", e: "Moon" },
          { n: "పువ్వు", t: "puvvu", e: "Flower" },
          { n: "నది", t: "nadi", e: "River" },
          { n: "ఊరు", t: "ūru", e: "Village" },
          { n: "రోడ్డు", t: "rōḍḍu", e: "Road" },
          { n: "పక్షి", t: "pakṣi", e: "Bird" },
          { n: "వర్షం", t: "varṣaṁ", e: "Rain" },
          { n: "తలుపు", t: "talupu", e: "Door" }
        ],
        sentences: [
          { n: "ఇది నా ఇల్లు", t: "idi nā illu", e: "This is my house" },
          { n: "కుక్క పెద్దది", t: "kukka peddadi", e: "The dog is big" },
          { n: "నేను బడికి వెళ్తాను", t: "nēnu baḍiki veḷtānu", e: "I go to school" },
          { n: "వర్షం పడుతోంది", t: "varṣaṁ paḍutōndi", e: "It is raining" },
          { n: "పక్షి చెట్టు మీద ఉంది", t: "pakṣi cheṭṭu mīda undi", e: "The bird is on the tree" },
          { n: "పువ్వు అందంగా ఉంది", t: "puvvu andaṅgā undi", e: "The flower is beautiful" }
        ] },
      { id: "time", title: "Time", icon: "⏰",
        items: [
          { n: "ఈరోజు", t: "īrōju", e: "Today" },
          { n: "రేపు", t: "rēpu", e: "Tomorrow" },
          { n: "నిన్న", t: "ninna", e: "Yesterday" },
          { n: "ఉదయం", t: "udayaṁ", e: "Morning" },
          { n: "రాత్రి", t: "rātri", e: "Night" },
          { n: "రోజు", t: "rōju", e: "Day" },
          { n: "ఇప్పుడు", t: "ippuḍu", e: "Now" },
          { n: "తర్వాత", t: "tarvāta", e: "Later" },
          { n: "వారం", t: "vāraṁ", e: "Week" },
          { n: "నెల", t: "nela", e: "Month" },
          { n: "సంవత్సరం", t: "saṁvatsaraṁ", e: "Year" },
          { n: "సాయంత్రం", t: "sāyantraṁ", e: "Evening" },
          { n: "మధ్యాహ్నం", t: "madhyāhnaṁ", e: "Afternoon" },
          { n: "సమయం", t: "samayaṁ", e: "Time" },
          { n: "ఎప్పుడూ", t: "eppuḍū", e: "Always" },
          { n: "ఎప్పుడు?", t: "eppuḍu?", e: "When?" }
        ],
        sentences: [
          { n: "రేపు కలుద్దాం", t: "rēpu kaluddāṁ", e: "See you tomorrow" },
          { n: "నేను ఇప్పుడు వెళ్తున్నాను", t: "nēnu ippuḍu veḷtunnānu", e: "I am going now" },
          { n: "సమయం ఎంత?", t: "samayaṁ enta?", e: "What time is it?" },
          { n: "సాయంత్రం రండి", t: "sāyantraṁ raṇḍi", e: "Come in the evening" },
          { n: "నిన్న వర్షం పడింది", t: "ninna varṣaṁ paḍindi", e: "It rained yesterday" }
        ] },
      { id: "body", title: "Body & Health", icon: "🩺",
        items: [
          { n: "తల", t: "tala", e: "Head" },
          { n: "కన్ను", t: "kannu", e: "Eye" },
          { n: "చెవి", t: "chevi", e: "Ear" },
          { n: "ముక్కు", t: "mukku", e: "Nose" },
          { n: "నోరు", t: "nōru", e: "Mouth" },
          { n: "పన్ను", t: "pannu", e: "Tooth" },
          { n: "చేయి", t: "chēyi", e: "Hand" },
          { n: "కాలు", t: "kālu", e: "Leg" },
          { n: "జుట్టు", t: "juṭṭu", e: "Hair" },
          { n: "ముఖం", t: "mukhaṁ", e: "Face" },
          { n: "కడుపు", t: "kaḍupu", e: "Stomach" },
          { n: "వేలు", t: "vēlu", e: "Finger" },
          { n: "గుండె", t: "guṇḍe", e: "Heart" },
          { n: "వీపు", t: "vīpu", e: "Back (of body)" },
          { n: "శరీరం", t: "śarīraṁ", e: "Body" },
          { n: "నొప్పి", t: "noppi", e: "Pain" }
        ],
        sentences: [
          { n: "నాకు తలనొప్పిగా ఉంది", t: "nāku talanoppigā undi", e: "I have a headache" },
          { n: "చేతులు కడుక్కోండి", t: "chētulu kaḍukkōṇḍi", e: "Wash your hands" },
          { n: "నా కడుపు నొప్పిగా ఉంది", t: "nā kaḍupu noppigā undi", e: "My stomach hurts" },
          { n: "కళ్ళు మూసుకోండి", t: "kaḷḷu mūsukōṇḍi", e: "Close your eyes" },
          { n: "నాకు ఒంట్లో బాగాలేదు", t: "nāku oṇṭlō bāgālēdu", e: "I am not well" }
        ] },
      { id: "act", title: "Everyday Actions", icon: "🏃",
        items: [
          { n: "తిను", t: "tinu", e: "Eat" },
          { n: "తాగు", t: "tāgu", e: "Drink" },
          { n: "వెళ్ళు", t: "veḷḷu", e: "Go" },
          { n: "రా", t: "rā", e: "Come" },
          { n: "చూడు", t: "chūḍu", e: "See" },
          { n: "చదువు", t: "chaduvu", e: "Read" },
          { n: "రాయి", t: "rāyi", e: "Write" },
          { n: "మాట్లాడు", t: "māṭlāḍu", e: "Speak" },
          { n: "విను", t: "vinu", e: "Listen" },
          { n: "నిద్రపో", t: "nidrapō", e: "Sleep" },
          { n: "కూర్చో", t: "kūrchō", e: "Sit" },
          { n: "నిలబడు", t: "nilabaḍu", e: "Stand" },
          { n: "ఇవ్వు", t: "ivvu", e: "Give" },
          { n: "తీసుకో", t: "tīsukō", e: "Take" },
          { n: "నేర్చుకో", t: "nērchukō", e: "Learn" },
          { n: "ఆడు", t: "āḍu", e: "Play" }
        ],
        sentences: [
          { n: "నేను తెలుగు నేర్చుకుంటున్నాను", t: "nēnu telugu nērchukuṇṭunnānu", e: "I am learning Telugu" },
          { n: "దయచేసి కూర్చోండి", t: "dayachēsi kūrchōṇḍi", e: "Please sit" },
          { n: "నెమ్మదిగా మాట్లాడండి", t: "nemmadigā māṭlāḍaṇḍi", e: "Speak slowly" },
          { n: "పిల్లలు ఆడుకుంటున్నారు", t: "pillalu āḍukuṇṭunnāru", e: "The children are playing" },
          { n: "నేను పుస్తకం చదువుతాను", t: "nēnu pustakaṁ chaduvutānu", e: "I read a book" },
          { n: "నాకు అర్థం కాలేదు", t: "nāku arthaṁ kālēdu", e: "I don't understand" }
        ] },
      { id: "place", title: "Places & Directions", icon: "🧭",
        items: [
          { n: "ఆసుపత్రి", t: "āsupatri", e: "Hospital" },
          { n: "దుకాణం", t: "dukāṇaṁ", e: "Shop" },
          { n: "సంత", t: "santa", e: "Market" },
          { n: "గుడి", t: "guḍi", e: "Temple" },
          { n: "స్టేషన్", t: "sṭēṣan", e: "Station" },
          { n: "బస్సు", t: "bassu", e: "Bus" },
          { n: "రైలు", t: "railu", e: "Train" },
          { n: "నగరం", t: "nagaraṁ", e: "City" },
          { n: "ఇక్కడ", t: "ikkaḍa", e: "Here" },
          { n: "అక్కడ", t: "akkaḍa", e: "There" },
          { n: "కుడి", t: "kuḍi", e: "Right (direction)" },
          { n: "ఎడమ", t: "eḍama", e: "Left" },
          { n: "దగ్గర", t: "daggara", e: "Near" },
          { n: "దూరం", t: "dūraṁ", e: "Far" },
          { n: "నేరుగా", t: "nērugā", e: "Straight" },
          { n: "ఎక్కడ?", t: "ekkaḍa?", e: "Where?" }
        ],
        sentences: [
          { n: "ఆసుపత్రి ఎక్కడ ఉంది?", t: "āsupatri ekkaḍa undi?", e: "Where is the hospital?" },
          { n: "కుడివైపు తిరగండి", t: "kuḍivaipu tiragaṇḍi", e: "Turn right" },
          { n: "నేరుగా వెళ్ళండి", t: "nērugā veḷḷaṇḍi", e: "Go straight" },
          { n: "దుకాణం దగ్గరలో ఉంది", t: "dukāṇaṁ daggaralō undi", e: "The shop is nearby" },
          { n: "బస్సు ఎప్పుడు వస్తుంది?", t: "bassu eppuḍu vastundi?", e: "When will the bus come?" }
        ] },
      { id: "shop", title: "Shopping & Questions", icon: "🛍️",
        items: [
          { n: "ఎంత?", t: "enta?", e: "How much?" },
          { n: "డబ్బు", t: "ḍabbu", e: "Money" },
          { n: "రూపాయి", t: "rūpāyi", e: "Rupee" },
          { n: "ధర", t: "dhara", e: "Price" },
          { n: "చవక", t: "chavaka", e: "Cheap" },
          { n: "ఖరీదైన", t: "kharīdaina", e: "Expensive" },
          { n: "కొను", t: "konu", e: "Buy" },
          { n: "అమ్ము", t: "ammu", e: "Sell" },
          { n: "ఏమిటి?", t: "ēmiṭi?", e: "What?" },
          { n: "ఎవరు?", t: "evaru?", e: "Who?" },
          { n: "ఎందుకు?", t: "enduku?", e: "Why?" },
          { n: "ఎలా?", t: "elā?", e: "How?" },
          { n: "ఏది?", t: "ēdi?", e: "Which?" },
          { n: "సంచి", t: "sanchi", e: "Bag" },
          { n: "బట్టలు", t: "baṭṭalu", e: "Clothes" },
          { n: "ఇంకా", t: "iṅkā", e: "More" }
        ],
        sentences: [
          { n: "ఇది ఎంత?", t: "idi enta?", e: "How much is this?" },
          { n: "ఇది చాలా ఖరీదు", t: "idi chālā kharīdu", e: "This is too expensive" },
          { n: "కొంచెం తగ్గించండి", t: "konchem tagginchaṇḍi", e: "Reduce it a little" },
          { n: "నేను బట్టలు కొనాలి", t: "nēnu baṭṭalu konāli", e: "I want to buy clothes" },
          { n: "అతను ఎవరు?", t: "atanu evaru?", e: "Who is he?" }
        ] },
      { id: "animals", title: "Animals", icon: "🐘",
        items: [
          { n: "ఏనుగు", t: "ēnugu", e: "Elephant" },
          { n: "గుర్రం", t: "gurraṁ", e: "Horse" },
          { n: "సింహం", t: "siṁhaṁ", e: "Lion" },
          { n: "పులి", t: "puli", e: "Tiger" },
          { n: "కోతి", t: "kōti", e: "Monkey" },
          { n: "మేక", t: "mēka", e: "Goat" },
          { n: "గేదె", t: "gēde", e: "Buffalo" },
          { n: "పాము", t: "pāmu", e: "Snake" },
          { n: "ఎలుక", t: "eluka", e: "Rat" },
          { n: "కోడి", t: "kōḍi", e: "Hen" },
          { n: "కాకి", t: "kāki", e: "Crow" },
          { n: "నెమలి", t: "nemali", e: "Peacock" }
        ],
        sentences: [
          { n: "ఏనుగు చాలా పెద్దది", t: "ēnugu chālā peddadi", e: "The elephant is very big" },
          { n: "కోతి చెట్టు మీద ఉంది", t: "kōti cheṭṭu mīda undi", e: "The monkey is on the tree" },
          { n: "నాకు పాములంటే భయం", t: "nāku pāmulaṇṭē bhayaṁ", e: "I am afraid of snakes" },
          { n: "నెమలి నాట్యం చేస్తోంది", t: "nemali nāṭyaṁ chēstōndi", e: "The peacock is dancing" }
        ] },
      { id: "fruits", title: "Fruits", icon: "🍎",
        items: [
          { n: "ఆపిల్", t: "āpil", e: "Apple" },
          { n: "ద్రాక్ష", t: "drāksha", e: "Grapes" },
          { n: "కొబ్బరికాయ", t: "kobbarikāya", e: "Coconut" },
          { n: "పనసపండు", t: "panasapaṇḍu", e: "Jackfruit" },
          { n: "జామపండు", t: "jāmapaṇḍu", e: "Guava" },
          { n: "బొప్పాయి", t: "boppāyi", e: "Papaya" },
          { n: "దానిమ్మ", t: "dānimma", e: "Pomegranate" },
          { n: "పుచ్చకాయ", t: "puchchakāya", e: "Watermelon" },
          { n: "నిమ్మకాయ", t: "nimmakāya", e: "Lemon" },
          { n: "అనాస", t: "anāsa", e: "Pineapple" },
          { n: "చింతపండు", t: "chintapaṇḍu", e: "Tamarind" },
          { n: "బత్తాయి", t: "battāyi", e: "Sweet lime (mosambi)" }
        ],
        sentences: [
          { n: "నాకు మామిడిపండ్లు ఇష్టం", t: "nāku māmiḍipaṇḍlu ishṭaṁ", e: "I like mangoes" },
          { n: "ఈ ఆపిల్ తియ్యగా ఉంది", t: "ī āpil tiyyagā undi", e: "This apple is sweet" },
          { n: "నిమ్మకాయ పుల్లగా ఉంది", t: "nimmakāya pullagā undi", e: "The lemon is sour" },
          { n: "నాకు కొబ్బరి నీళ్ళు ఇవ్వండి", t: "nāku kobbari nīḷḷu ivvaṇḍi", e: "Give me coconut water" }
        ] },
      { id: "veg", title: "Vegetables", icon: "🥕",
        items: [
          { n: "బంగాళదుంప", t: "baṅgāḷadumpa", e: "Potato" },
          { n: "ఉల్లిపాయ", t: "ullipāya", e: "Onion" },
          { n: "టమాటా", t: "ṭamāṭā", e: "Tomato" },
          { n: "వంకాయ", t: "vaṅkāya", e: "Brinjal" },
          { n: "బెండకాయ", t: "beṇḍakāya", e: "Okra (lady's finger)" },
          { n: "క్యారెట్", t: "kyāreṭ", e: "Carrot" },
          { n: "క్యాబేజీ", t: "kyābējī", e: "Cabbage" },
          { n: "కాలీఫ్లవర్", t: "kālīphlavar", e: "Cauliflower" },
          { n: "పచ్చిమిర్చి", t: "pachchimirchi", e: "Green chilli" },
          { n: "వెల్లుల్లి", t: "vellulli", e: "Garlic" },
          { n: "అల్లం", t: "allaṁ", e: "Ginger" },
          { n: "పాలకూర", t: "pālakūra", e: "Spinach" }
        ],
        sentences: [
          { n: "నాకు ఒక కిలో ఉల్లిపాయలు కావాలి", t: "nāku oka kilō ullipāyalu kāvāli", e: "I need one kilo of onions" },
          { n: "టమాటాలు ఎర్రగా ఉన్నాయి", t: "ṭamāṭālu erragā unnāyi", e: "The tomatoes are red" },
          { n: "మిర్చి చాలా కారంగా ఉంది", t: "mirchi chālā kāraṅgā undi", e: "The chilli is very spicy" },
          { n: "వంకాయ కూర రుచిగా ఉంది", t: "vaṅkāya kūra ruchigā undi", e: "The brinjal curry is tasty" }
        ] },
      { id: "home", title: "House & Home", icon: "🛋️",
        items: [
          { n: "గది", t: "gadi", e: "Room" },
          { n: "కిటికీ", t: "kiṭikī", e: "Window" },
          { n: "గోడ", t: "gōḍa", e: "Wall" },
          { n: "పైకప్పు", t: "paikappu", e: "Roof" },
          { n: "వంటగది", t: "vaṇṭagadi", e: "Kitchen" },
          { n: "మంచం", t: "manchaṁ", e: "Bed" },
          { n: "కుర్చీ", t: "kurchī", e: "Chair" },
          { n: "బల్ల", t: "balla", e: "Table" },
          { n: "దీపం", t: "dīpaṁ", e: "Lamp" },
          { n: "ఫ్యాన్", t: "phyān", e: "Fan" },
          { n: "తాళం చెవి", t: "tāḷaṁ chevi", e: "Key" },
          { n: "స్నానాల గది", t: "snānāla gadi", e: "Bathroom" }
        ],
        sentences: [
          { n: "కిటికీ తెరవండి", t: "kiṭikī teravaṇḍi", e: "Open the window" },
          { n: "తలుపు మూయండి", t: "talupu mūyaṇḍi", e: "Close the door" },
          { n: "అమ్మ వంటగదిలో ఉంది", t: "amma vaṇṭagadilō undi", e: "Mother is in the kitchen" },
          { n: "తాళం చెవి ఎక్కడ ఉంది?", t: "tāḷaṁ chevi ekkaḍa undi?", e: "Where is the key?" }
        ] },
      { id: "kitchen", title: "Kitchen & Cooking", icon: "🍳",
        items: [
          { n: "నూనె", t: "nūne", e: "Oil" },
          { n: "నెయ్యి", t: "neyyi", e: "Ghee" },
          { n: "పిండి", t: "piṇḍi", e: "Flour" },
          { n: "కారం", t: "kāraṁ", e: "Chilli powder" },
          { n: "పళ్ళెం", t: "paḷḷeṁ", e: "Plate" },
          { n: "గ్లాసు", t: "glāsu", e: "Glass" },
          { n: "చెంచా", t: "chenchā", e: "Spoon" },
          { n: "కత్తి", t: "katti", e: "Knife" },
          { n: "గిన్నె", t: "ginne", e: "Pot (vessel)" },
          { n: "పొయ్యి", t: "poyyi", e: "Stove" },
          { n: "వండు", t: "vaṇḍu", e: "Cook (verb)" },
          { n: "రొట్టె", t: "roṭṭe", e: "Roti (bread)" }
        ],
        sentences: [
          { n: "అమ్మ వంట చేస్తోంది", t: "amma vaṇṭa chēstōndi", e: "Mother is cooking" },
          { n: "ఒక గ్లాసు నీళ్ళు ఇవ్వండి", t: "oka glāsu nīḷḷu ivvaṇḍi", e: "Give me a glass of water" },
          { n: "భోజనం సిద్ధంగా ఉంది", t: "bhōjanaṁ siddhaṅgā undi", e: "The food is ready" },
          { n: "పళ్ళేలు కడగండి", t: "paḷḷēlu kaḍagaṇḍi", e: "Wash the plates" }
        ] },
      { id: "wear", title: "Clothes & Jewellery", icon: "👗",
        items: [
          { n: "చీర", t: "chīra", e: "Saree" },
          { n: "చొక్కా", t: "chokkā", e: "Shirt" },
          { n: "పంచె", t: "panche", e: "Dhoti" },
          { n: "చెప్పులు", t: "cheppulu", e: "Sandals" },
          { n: "బూట్లు", t: "būṭlu", e: "Shoes" },
          { n: "టోపీ", t: "ṭōpī", e: "Cap" },
          { n: "గాజులు", t: "gājulu", e: "Bangles" },
          { n: "ఉంగరం", t: "uṅgaraṁ", e: "Ring" },
          { n: "హారం", t: "hāraṁ", e: "Necklace" },
          { n: "బంగారం", t: "baṅgāraṁ", e: "Gold" },
          { n: "వెండి", t: "veṇḍi", e: "Silver" },
          { n: "వేసుకో", t: "vēsukō", e: "Wear" }
        ],
        sentences: [
          { n: "ఆమె చీర కట్టుకుంది", t: "āme chīra kaṭṭukundi", e: "She is wearing a saree" },
          { n: "ఈ చొక్కా కొత్తది", t: "ī chokkā kottadi", e: "This shirt is new" },
          { n: "ఇది బంగారు ఉంగరం", t: "idi baṅgāru uṅgaraṁ", e: "This is a gold ring" },
          { n: "చెప్పులు విప్పండి", t: "cheppulu vippaṇḍi", e: "Take off your footwear" }
        ] },
      { id: "weather", title: "Weather & Seasons", icon: "🌦️",
        items: [
          { n: "వాతావరణం", t: "vātāvaraṇaṁ", e: "Weather" },
          { n: "గాలి", t: "gāli", e: "Wind" },
          { n: "మేఘం", t: "mēghaṁ", e: "Cloud" },
          { n: "ఆకాశం", t: "ākāśaṁ", e: "Sky" },
          { n: "నక్షత్రం", t: "nakshatraṁ", e: "Star" },
          { n: "వేసవి", t: "vēsavi", e: "Summer" },
          { n: "చలికాలం", t: "chalikālaṁ", e: "Winter" },
          { n: "వర్షాకాలం", t: "varshākālaṁ", e: "Rainy season" },
          { n: "మెరుపు", t: "merupu", e: "Lightning" },
          { n: "ఉరుము", t: "urumu", e: "Thunder" },
          { n: "తుఫాను", t: "tuphānu", e: "Storm (cyclone)" },
          { n: "పొగమంచు", t: "pogamanchu", e: "Fog" }
        ],
        sentences: [
          { n: "ఈరోజు చాలా వేడిగా ఉంది", t: "īrōju chālā vēḍigā undi", e: "It is very hot today" },
          { n: "ఆకాశం నీలంగా ఉంది", t: "ākāśaṁ nīlaṅgā undi", e: "The sky is blue" },
          { n: "చల్లని గాలి వీస్తోంది", t: "challani gāli vīstōndi", e: "A cold wind is blowing" },
          { n: "రేపు వర్షం పడుతుంది", t: "rēpu varshaṁ paḍutundi", e: "It will rain tomorrow" }
        ] },
      { id: "days", title: "Days of the Week", icon: "📅",
        items: [
          { n: "ఆదివారం", t: "ādivāraṁ", e: "Sunday" },
          { n: "సోమవారం", t: "sōmavāraṁ", e: "Monday" },
          { n: "మంగళవారం", t: "maṅgaḷavāraṁ", e: "Tuesday" },
          { n: "బుధవారం", t: "budhavāraṁ", e: "Wednesday" },
          { n: "గురువారం", t: "guruvāraṁ", e: "Thursday" },
          { n: "శుక్రవారం", t: "śukravāraṁ", e: "Friday" },
          { n: "శనివారం", t: "śanivāraṁ", e: "Saturday" },
          { n: "సెలవు", t: "selavu", e: "Holiday" },
          { n: "ఎల్లుండి", t: "elluṇḍi", e: "Day after tomorrow" },
          { n: "ప్రతిరోజు", t: "pratirōju", e: "Every day" },
          { n: "తేదీ", t: "tēdī", e: "Date" },
          { n: "వచ్చే వారం", t: "vachchē vāraṁ", e: "Next week" }
        ],
        sentences: [
          { n: "ఈరోజు సోమవారం", t: "īrōju sōmavāraṁ", e: "Today is Monday" },
          { n: "ఆదివారం సెలవు", t: "ādivāraṁ selavu", e: "Sunday is a holiday" },
          { n: "ఈరోజు తేదీ ఎంత?", t: "īrōju tēdī enta?", e: "What is today's date?" },
          { n: "నేను ప్రతిరోజు గుడికి వెళ్తాను", t: "nēnu pratirōju guḍiki veḷtānu", e: "I go to the temple every day" }
        ] },
      { id: "feel", title: "Feelings", icon: "😊",
        items: [
          { n: "సంతోషం", t: "santōshaṁ", e: "Happiness" },
          { n: "బాధ", t: "bādha", e: "Sadness" },
          { n: "కోపం", t: "kōpaṁ", e: "Anger" },
          { n: "భయం", t: "bhayaṁ", e: "Fear" },
          { n: "ప్రేమ", t: "prēma", e: "Love" },
          { n: "అలసట", t: "alasaṭa", e: "Tiredness" },
          { n: "ఆకలి", t: "ākali", e: "Hunger" },
          { n: "దాహం", t: "dāhaṁ", e: "Thirst" },
          { n: "ఆశ్చర్యం", t: "āścharyaṁ", e: "Surprise" },
          { n: "సిగ్గు", t: "siggu", e: "Shyness" },
          { n: "చింత", t: "chinta", e: "Worry" },
          { n: "ప్రశాంతత", t: "praśāntata", e: "Peace (calm)" }
        ],
        sentences: [
          { n: "నేను చాలా సంతోషంగా ఉన్నాను", t: "nēnu chālā santōshaṅgā unnānu", e: "I am very happy" },
          { n: "నేను అలసిపోయాను", t: "nēnu alasipōyānu", e: "I am tired" },
          { n: "నాకు దాహంగా ఉంది", t: "nāku dāhaṅgā undi", e: "I am thirsty" },
          { n: "చింతించకండి", t: "chintinchakaṇḍi", e: "Don't worry" },
          { n: "మీకు ఎందుకు కోపం?", t: "mīku enduku kōpaṁ?", e: "Why are you angry?" }
        ] },
      { id: "people", title: "People & Pronouns", icon: "👥",
        items: [
          { n: "నువ్వు", t: "nuvvu", e: "You (informal)" },
          { n: "అతను", t: "atanu", e: "He" },
          { n: "ఆమె", t: "āme", e: "She" },
          { n: "మేము", t: "mēmu", e: "We" },
          { n: "వాళ్ళు", t: "vāḷḷu", e: "They" },
          { n: "ఇది", t: "idi", e: "This" },
          { n: "అది", t: "adi", e: "That" },
          { n: "మగవాడు", t: "magavāḍu", e: "Man" },
          { n: "స్త్రీ", t: "strī", e: "Woman" },
          { n: "అబ్బాయి", t: "abbāyi", e: "Boy" },
          { n: "అమ్మాయి", t: "ammāyi", e: "Girl" },
          { n: "అందరూ", t: "andarū", e: "Everyone" }
        ],
        sentences: [
          { n: "మేము స్నేహితులం", t: "mēmu snēhitulaṁ", e: "We are friends" },
          { n: "ఆ అమ్మాయి నా చెల్లి", t: "ā ammāyi nā chelli", e: "That girl is my younger sister" },
          { n: "అందరూ ఇక్కడికి రండి", t: "andarū ikkaḍiki raṇḍi", e: "Everyone come here" },
          { n: "వాళ్ళు బడికి వెళ్తున్నారు", t: "vāḷḷu baḍiki veḷtunnāru", e: "They are going to school" }
        ] },
      { id: "jobs", title: "Jobs", icon: "👩‍🏫",
        items: [
          { n: "ఉపాధ్యాయుడు", t: "upādhyāyuḍu", e: "Teacher" },
          { n: "డాక్టర్", t: "ḍākṭar", e: "Doctor" },
          { n: "రైతు", t: "raitu", e: "Farmer" },
          { n: "పోలీసు", t: "pōlīsu", e: "Police" },
          { n: "డ్రైవర్", t: "ḍraivar", e: "Driver" },
          { n: "ఇంజనీర్", t: "injanīr", e: "Engineer" },
          { n: "విద్యార్థి", t: "vidyārthi", e: "Student" },
          { n: "దుకాణదారు", t: "dukāṇadāru", e: "Shopkeeper" },
          { n: "దర్జీ", t: "darjī", e: "Tailor" },
          { n: "వంటవాడు", t: "vaṇṭavāḍu", e: "Cook (person)" },
          { n: "పని", t: "pani", e: "Work" },
          { n: "ఆఫీసు", t: "āphīsu", e: "Office" }
        ],
        sentences: [
          { n: "మా నాన్న రైతు", t: "mā nānna raitu", e: "My father is a farmer" },
          { n: "నేను విద్యార్థిని", t: "nēnu vidyārthini", e: "I am a student" },
          { n: "డాక్టర్ ఎక్కడ ఉన్నారు?", t: "ḍākṭar ekkaḍa unnāru?", e: "Where is the doctor?" },
          { n: "నేను ఆఫీసుకు వెళ్తున్నాను", t: "nēnu āphīsuku veḷtunnānu", e: "I am going to the office" }
        ] },
      { id: "study", title: "School & Study", icon: "🎒",
        items: [
          { n: "పెన్ను", t: "pennu", e: "Pen" },
          { n: "పెన్సిల్", t: "pensil", e: "Pencil" },
          { n: "కాగితం", t: "kāgitaṁ", e: "Paper" },
          { n: "తరగతి", t: "taragati", e: "Class" },
          { n: "పాఠం", t: "pāṭhaṁ", e: "Lesson" },
          { n: "పరీక్ష", t: "parīksha", e: "Exam" },
          { n: "ప్రశ్న", t: "praśna", e: "Question" },
          { n: "జవాబు", t: "javābu", e: "Answer" },
          { n: "భాష", t: "bhāsha", e: "Language" },
          { n: "పదం", t: "padaṁ", e: "Word" },
          { n: "అక్షరం", t: "aksharaṁ", e: "Letter (of the alphabet)" },
          { n: "ఇంటిపని", t: "iṇṭipani", e: "Homework" }
        ],
        sentences: [
          { n: "నాకు రేపు పరీక్ష ఉంది", t: "nāku rēpu parīksha undi", e: "I have an exam tomorrow" },
          { n: "నాకు ఒక పెన్ను ఇవ్వండి", t: "nāku oka pennu ivvaṇḍi", e: "Give me a pen" },
          { n: "తెలుగు తియ్యని భాష", t: "telugu tiyyani bhāsha", e: "Telugu is a sweet language" },
          { n: "నాకు జవాబు తెలుసు", t: "nāku javābu telusu", e: "I know the answer" }
        ] },
      { id: "travel", title: "Travel", icon: "🚆",
        items: [
          { n: "కారు", t: "kāru", e: "Car" },
          { n: "సైకిలు", t: "saikilu", e: "Bicycle" },
          { n: "ఆటో", t: "āṭō", e: "Auto-rickshaw" },
          { n: "విమానం", t: "vimānaṁ", e: "Aeroplane" },
          { n: "పడవ", t: "paḍava", e: "Boat" },
          { n: "టికెట్", t: "ṭikeṭ", e: "Ticket" },
          { n: "ప్రయాణం", t: "prayāṇaṁ", e: "Journey" },
          { n: "విమానాశ్రయం", t: "vimānāśrayaṁ", e: "Airport" },
          { n: "సామాను", t: "sāmānu", e: "Luggage" },
          { n: "వేగంగా", t: "vēgaṅgā", e: "Fast" },
          { n: "నెమ్మదిగా", t: "nemmadigā", e: "Slowly" },
          { n: "ఆపండి", t: "āpaṇḍi", e: "Stop" }
        ],
        sentences: [
          { n: "ఒక టికెట్ ఇవ్వండి", t: "oka ṭikeṭ ivvaṇḍi", e: "Give me one ticket" },
          { n: "ఇక్కడ ఆపండి", t: "ikkaḍa āpaṇḍi", e: "Stop here" },
          { n: "స్టేషన్ ఎంత దూరం?", t: "sṭēshan enta dūraṁ?", e: "How far is the station?" },
          { n: "శుభ ప్రయాణం", t: "śubha prayāṇaṁ", e: "Have a good journey" }
        ] },
      { id: "nature", title: "Nature", icon: "🏞️",
        items: [
          { n: "కొండ", t: "koṇḍa", e: "Mountain" },
          { n: "సముద్రం", t: "samudraṁ", e: "Sea" },
          { n: "అడవి", t: "aḍavi", e: "Forest" },
          { n: "భూమి", t: "bhūmi", e: "Earth" },
          { n: "ఇసుక", t: "isuka", e: "Sand" },
          { n: "ఆకు", t: "āku", e: "Leaf" },
          { n: "నిప్పు", t: "nippu", e: "Fire" },
          { n: "గడ్డి", t: "gaḍḍi", e: "Grass" },
          { n: "చెరువు", t: "cheruvu", e: "Pond" },
          { n: "విత్తనం", t: "vittanaṁ", e: "Seed" },
          { n: "జలపాతం", t: "jalapātaṁ", e: "Waterfall" },
          { n: "సముద్ర తీరం", t: "samudra tīraṁ", e: "Beach" }
        ],
        sentences: [
          { n: "సముద్రం చాలా పెద్దది", t: "samudraṁ chālā peddadi", e: "The sea is very big" },
          { n: "పులులు అడవిలో ఉంటాయి", t: "pululu aḍavilō uṇṭāyi", e: "Tigers live in the forest" },
          { n: "ఆకులు ఆకుపచ్చగా ఉన్నాయి", t: "ākulu ākupachchagā unnāyi", e: "The leaves are green" },
          { n: "సముద్ర తీరానికి వెళ్దాం", t: "samudra tīrāniki veḷdāṁ", e: "Let's go to the beach" }
        ] },
      { id: "routine", title: "Daily Routine", icon: "🌅",
        items: [
          { n: "లేవు", t: "lēvu", e: "Wake up" },
          { n: "స్నానం చేయి", t: "snānaṁ chēyi", e: "Bathe" },
          { n: "పళ్ళు తోముకో", t: "paḷḷu tōmukō", e: "Brush your teeth" },
          { n: "కడుగు", t: "kaḍugu", e: "Wash" },
          { n: "పని చేయి", t: "pani chēyi", e: "Do work" },
          { n: "పరిగెత్తు", t: "parigettu", e: "Run" },
          { n: "నడువు", t: "naḍuvu", e: "Walk" },
          { n: "తెరువు", t: "teruvu", e: "Open" },
          { n: "మూయి", t: "mūyi", e: "Close" },
          { n: "పిలువు", t: "piluvu", e: "Call" },
          { n: "ఆగు", t: "āgu", e: "Wait" },
          { n: "సహాయం చేయి", t: "sahāyaṁ chēyi", e: "Help" }
        ],
        sentences: [
          { n: "నేను ఆరు గంటలకు లేస్తాను", t: "nēnu āru gaṇṭalaku lēstānu", e: "I wake up at six" },
          { n: "కొంచెం ఆగండి", t: "konchem āgaṇḍi", e: "Wait a little" },
          { n: "దయచేసి నాకు సహాయం చేయండి", t: "dayachēsi nāku sahāyaṁ chēyaṇḍi", e: "Please help me" },
          { n: "నేను ప్రతిరోజు నడుస్తాను", t: "nēnu pratirōju naḍustānu", e: "I walk every day" }
        ] },
      { id: "opp", title: "Opposites", icon: "↔️",
        items: [
          { n: "పొడవు", t: "poḍavu", e: "Tall" },
          { n: "పొట్టి", t: "poṭṭi", e: "Short (height)" },
          { n: "బరువు", t: "baruvu", e: "Heavy" },
          { n: "తేలిక", t: "tēlika", e: "Light (weight)" },
          { n: "నిండు", t: "niṇḍu", e: "Full" },
          { n: "ఖాళీ", t: "khāḷī", e: "Empty" },
          { n: "శుభ్రం", t: "śubhraṁ", e: "Clean" },
          { n: "మురికి", t: "muriki", e: "Dirty" },
          { n: "ధనిక", t: "dhanika", e: "Rich" },
          { n: "పేద", t: "pēda", e: "Poor" },
          { n: "సులభం", t: "sulabhaṁ", e: "Easy" },
          { n: "కష్టం", t: "kashṭaṁ", e: "Difficult" }
        ],
        sentences: [
          { n: "ఈ సంచి బరువుగా ఉంది", t: "ī sanchi baruvugā undi", e: "This bag is heavy" },
          { n: "గ్లాసు ఖాళీగా ఉంది", t: "glāsu khāḷīgā undi", e: "The glass is empty" },
          { n: "తెలుగు సులభం", t: "telugu sulabhaṁ", e: "Telugu is easy" },
          { n: "గది శుభ్రంగా ఉంది", t: "gadi śubhraṅgā undi", e: "The room is clean" }
        ] },
      { id: "num2", title: "Numbers 30–1000", icon: "💯",
        items: [
          { n: "ఇరవై ఐదు", t: "iravai aidu", e: "Twenty-five (25)" },
          { n: "ముప్పై", t: "muppai", e: "Thirty (30)" },
          { n: "నలభై", t: "nalabhai", e: "Forty (40)" },
          { n: "యాభై", t: "yābhai", e: "Fifty (50)" },
          { n: "అరవై", t: "aravai", e: "Sixty (60)" },
          { n: "డెబ్బై", t: "ḍebbai", e: "Seventy (70)" },
          { n: "ఎనభై", t: "enabhai", e: "Eighty (80)" },
          { n: "తొంభై", t: "tombhai", e: "Ninety (90)" },
          { n: "వంద", t: "vanda", e: "Hundred (100)" },
          { n: "వెయ్యి", t: "veyyi", e: "Thousand (1000)" },
          { n: "సగం", t: "sagaṁ", e: "Half" },
          { n: "మొదటి", t: "modaṭi", e: "First" }
        ],
        sentences: [
          { n: "దీని ధర యాభై రూపాయలు", t: "dīni dhara yābhai rūpāyalu", e: "This costs fifty rupees" },
          { n: "మా తాతకు ఎనభై ఏళ్ళు", t: "mā tātaku enabhai ēḷḷu", e: "My grandfather is eighty years old" },
          { n: "నాకు సగం ఇవ్వండి", t: "nāku sagaṁ ivvaṇḍi", e: "Give me half" },
          { n: "వంద మంది విద్యార్థులు ఉన్నారు", t: "vanda mandi vidyārthulu unnāru", e: "There are a hundred students" }
        ] },
      { id: "fest", title: "Festivals & Culture", icon: "🪔",
        items: [
          { n: "పండుగ", t: "paṇḍuga", e: "Festival" },
          { n: "దీపావళి", t: "dīpāvaḷi", e: "Diwali" },
          { n: "సంక్రాంతి", t: "saṅkrānti", e: "Sankranti" },
          { n: "ఉగాది", t: "ugādi", e: "Ugadi (Telugu New Year)" },
          { n: "బతుకమ్మ", t: "batukamma", e: "Bathukamma" },
          { n: "పెళ్ళి", t: "peḷḷi", e: "Wedding" },
          { n: "బహుమతి", t: "bahumati", e: "Gift" },
          { n: "పాట", t: "pāṭa", e: "Song" },
          { n: "నాట్యం", t: "nāṭyaṁ", e: "Dance" },
          { n: "దేవుడు", t: "dēvuḍu", e: "God" },
          { n: "ప్రార్థన", t: "prārthana", e: "Prayer" },
          { n: "ముగ్గు", t: "muggu", e: "Rangoli (floor art)" }
        ],
        sentences: [
          { n: "సంక్రాంతి శుభాకాంక్షలు", t: "saṅkrānti śubhākāṅkshalu", e: "Happy Sankranti" },
          { n: "మేము దీపావళి జరుపుకుంటాము", t: "mēmu dīpāvaḷi jarupukuṇṭāmu", e: "We celebrate Diwali" },
          { n: "ఉగాది తెలుగు కొత్త సంవత్సరం", t: "ugādi telugu kotta saṁvatsaraṁ", e: "Ugadi is the Telugu New Year" },
          { n: "పెళ్ళికి రండి", t: "peḷḷiki raṇḍi", e: "Come to the wedding" }
        ] },
      { id: "farm", title: "Village & Farming", icon: "🌾",
        items: [
          { n: "పొలం", t: "polaṁ", e: "Field" },
          { n: "పంట", t: "paṇṭa", e: "Crop" },
          { n: "వరి", t: "vari", e: "Paddy" },
          { n: "బావి", t: "bāvi", e: "Well (for water)" },
          { n: "నాగలి", t: "nāgali", e: "Plough" },
          { n: "ఎద్దు", t: "eddu", e: "Bullock" },
          { n: "మట్టి", t: "maṭṭi", e: "Soil" },
          { n: "కోత", t: "kōta", e: "Harvest" },
          { n: "బండి", t: "baṇḍi", e: "Cart" },
          { n: "గుడిసె", t: "guḍise", e: "Hut" },
          { n: "కొబ్బరి చెట్టు", t: "kobbari cheṭṭu", e: "Coconut tree" },
          { n: "చెరకు", t: "cheraku", e: "Sugarcane" }
        ],
        sentences: [
          { n: "రైతు పొలంలో పని చేస్తాడు", t: "raitu polaṁlō pani chēstāḍu", e: "The farmer works in the field" },
          { n: "వరి పచ్చగా ఉంది", t: "vari pachchagā undi", e: "The paddy is green" },
          { n: "బావిలో నీళ్ళు ఉన్నాయి", t: "bāvilō nīḷḷu unnāyi", e: "There is water in the well" },
          { n: "ఊరిలో జీవితం ప్రశాంతంగా ఉంటుంది", t: "ūrilō jīvitaṁ praśāntaṅgā uṇṭundi", e: "Village life is peaceful" }
        ] },
      { id: "phrases", title: "Useful Phrases", icon: "💬",
        items: [
          { n: "ఏమండీ", t: "ēmaṇḍī", e: "Excuse me (to get attention)" },
          { n: "పర్వాలేదు", t: "parvālēdu", e: "No problem" },
          { n: "తప్పకుండా", t: "tappakuṇḍā", e: "Of course" },
          { n: "బహుశా", t: "bahuśā", e: "Maybe" },
          { n: "నాకు తెలుసు", t: "nāku telusu", e: "I know" },
          { n: "నాకు తెలియదు", t: "nāku teliyadu", e: "I don't know" },
          { n: "చాలు", t: "chālu", e: "Enough" },
          { n: "కొంచెం", t: "konchem", e: "A little" },
          { n: "ఒక్క నిమిషం", t: "okka nimishaṁ", e: "One minute" },
          { n: "అభినందనలు", t: "abhinandanalu", e: "Congratulations" },
          { n: "శుభ రాత్రి", t: "śubha rātri", e: "Good night" },
          { n: "జాగ్రత్త", t: "jāgratta", e: "Take care" }
        ],
        sentences: [
          { n: "మీరు ఇంగ్లీష్ మాట్లాడతారా?", t: "mīru iṅglīsh māṭlāḍatārā?", e: "Do you speak English?" },
          { n: "మళ్ళీ చెప్పండి", t: "maḷḷī cheppaṇḍi", e: "Please say that again" },
          { n: "దీని అర్థం ఏమిటి?", t: "dīni arthaṁ ēmiṭi?", e: "What does this mean?" },
          { n: "నేను కొంచెం తెలుగు మాట్లాడతాను", t: "nēnu konchem telugu māṭlāḍatānu", e: "I speak a little Telugu" }
        ] }
    ],
    alphabet: {
      vowels: [["అ","a"],["ఆ","ā"],["ఇ","i"],["ఈ","ī"],["ఉ","u"],["ఊ","ū"],["ఋ","ru"],["ఎ","e"],["ఏ","ē"],["ఐ","ai"],["ఒ","o"],["ఓ","ō"],["ఔ","au"]],
      consonants: [["క","ka"],["ఖ","kha"],["గ","ga"],["ఘ","gha"],["చ","cha"],["ఛ","chha"],["జ","ja"],["ఝ","jha"],["ట","ṭa"],["ఠ","ṭha"],["డ","ḍa"],["ఢ","ḍha"],["ణ","ṇa"],["త","ta"],["థ","tha"],["ద","da"],["ధ","dha"],["న","na"],["ప","pa"],["ఫ","pha"],["బ","ba"],["భ","bha"],["మ","ma"],["య","ya"],["ర","ra"],["ల","la"],["వ","va"],["శ","śa"],["ష","sha"],["స","sa"],["హ","ha"],["ళ","ḷa"]]
    }
  },

  or: {
    name: "Odia", native: "ଓଡ଼ିଆ", speech: "or", script: "Odia", region: "Odisha",
    units: [
      { id: "greet", title: "Greetings", icon: "🙏",
        items: [
          { n: "ନମସ୍କାର", t: "namaskāra", e: "Hello" },
          { n: "ଧନ୍ୟବାଦ", t: "dhanyabāda", e: "Thank you" },
          { n: "ହଁ", t: "haṁ", e: "Yes" },
          { n: "ନା", t: "nā", e: "No" },
          { n: "ଦୟାକରି", t: "dayākari", e: "Please" },
          { n: "କ୍ଷମା କରନ୍ତୁ", t: "kshamā karantu", e: "Sorry" },
          { n: "ଭଲ", t: "bhala", e: "Good" },
          { n: "ସାଙ୍ଗ", t: "sāṅga", e: "Friend" },
          { n: "ସ୍ୱାଗତ", t: "swāgata", e: "Welcome" },
          { n: "ଠିକ୍ ଅଛି", t: "ṭhik achhi", e: "Okay" },
          { n: "ଆସୁଛି", t: "āsuchhi", e: "Goodbye (I'll be back)" },
          { n: "ଖରାପ", t: "kharāpa", e: "Bad" },
          { n: "ନାମ", t: "nāma", e: "Name" },
          { n: "ମୁଁ", t: "muṁ", e: "I" },
          { n: "ଆପଣ", t: "āpaṇa", e: "You (respectful)" },
          { n: "ବହୁତ", t: "bahuta", e: "Very" }
        ],
        sentences: [
          { n: "ଆପଣ କେମିତି ଅଛନ୍ତି?", t: "āpaṇa kemiti achhanti?", e: "How are you?" },
          { n: "ମୁଁ ଭଲ ଅଛି", t: "muṁ bhala achhi", e: "I am fine" },
          { n: "ଆପଣଙ୍କ ନାମ କ'ଣ?", t: "āpaṇaṅka nāma ka'ṇa?", e: "What is your name?" },
          { n: "ମୋ ନାମ ରବି", t: "mo nāma Rabi", e: "My name is Ravi" },
          { n: "ବହୁତ ଧନ୍ୟବାଦ", t: "bahuta dhanyabāda", e: "Thank you very much" },
          { n: "ଆପଣଙ୍କୁ ଭେଟି ଖୁସି ହେଲି", t: "āpaṇaṅku bheṭi khusi heli", e: "Nice to meet you" }
        ] },
      { id: "family", title: "Family", icon: "👪",
        items: [
          { n: "ମା", t: "mā", e: "Mother" },
          { n: "ବାପା", t: "bāpā", e: "Father" },
          { n: "ବଡ଼ ଭାଇ", t: "baṛa bhāi", e: "Elder brother" },
          { n: "ବଡ଼ ଭଉଣୀ", t: "baṛa bhauṇī", e: "Elder sister" },
          { n: "ସାନ ଭାଇ", t: "sāna bhāi", e: "Younger brother" },
          { n: "ସାନ ଭଉଣୀ", t: "sāna bhauṇī", e: "Younger sister" },
          { n: "ପୁଅ", t: "pua", e: "Son" },
          { n: "ଝିଅ", t: "jhia", e: "Daughter" },
          { n: "ଜେଜେମା", t: "jejemā", e: "Grandmother (father's mother)" },
          { n: "ଜେଜେବାପା", t: "jejebāpā", e: "Grandfather" },
          { n: "ସ୍ୱାମୀ", t: "swāmī", e: "Husband" },
          { n: "ସ୍ତ୍ରୀ", t: "strī", e: "Wife" },
          { n: "ପିଲା", t: "pilā", e: "Child" },
          { n: "ପରିବାର", t: "paribāra", e: "Family" },
          { n: "ମାମୁଁ", t: "māmuṁ", e: "Uncle (mother's brother)" },
          { n: "ପିଉସୀ", t: "piusī", e: "Aunt (father's sister)" }
        ],
        sentences: [
          { n: "ଇଏ ମୋ ମା", t: "ie mo mā", e: "This is my mother" },
          { n: "ମୋ ବାପା ଶିକ୍ଷକ", t: "mo bāpā śikshaka", e: "My father is a teacher" },
          { n: "ମୋର ଗୋଟିଏ ସାନ ଭଉଣୀ ଅଛି", t: "mora goṭie sāna bhauṇī achhi", e: "I have one younger sister" },
          { n: "ମୋ ପରିବାର ବଡ଼", t: "mo paribāra baṛa", e: "My family is big" },
          { n: "ମୋ ଜେଜେବାପା ଗାଁରେ ରୁହନ୍ତି", t: "mo jejebāpā gāṁre ruhanti", e: "My grandfather lives in the village" }
        ] },
      { id: "num", title: "Numbers 1–20", icon: "🔢",
        items: [
          { n: "ଏକ", t: "eka", e: "One (1)" },
          { n: "ଦୁଇ", t: "dui", e: "Two (2)" },
          { n: "ତିନି", t: "tini", e: "Three (3)" },
          { n: "ଚାରି", t: "chāri", e: "Four (4)" },
          { n: "ପାଞ୍ଚ", t: "pāñcha", e: "Five (5)" },
          { n: "ଛଅ", t: "chha'a", e: "Six (6)" },
          { n: "ସାତ", t: "sāta", e: "Seven (7)" },
          { n: "ଆଠ", t: "āṭha", e: "Eight (8)" },
          { n: "ନଅ", t: "na'a", e: "Nine (9)" },
          { n: "ଦଶ", t: "daśa", e: "Ten (10)" },
          { n: "ଏଗାର", t: "egāra", e: "Eleven (11)" },
          { n: "ବାର", t: "bāra", e: "Twelve (12)" },
          { n: "ତେର", t: "tera", e: "Thirteen (13)" },
          { n: "ଚଉଦ", t: "chauda", e: "Fourteen (14)" },
          { n: "ପନ୍ଦର", t: "pandara", e: "Fifteen (15)" },
          { n: "ଷୋହଳ", t: "shohaḷa", e: "Sixteen (16)" },
          { n: "ସତର", t: "satara", e: "Seventeen (17)" },
          { n: "ଅଠର", t: "aṭhara", e: "Eighteen (18)" },
          { n: "ଊଣେଇଶି", t: "ūṇeiśi", e: "Nineteen (19)" },
          { n: "କୋଡ଼ିଏ", t: "koṛie", e: "Twenty (20)" }
        ],
        sentences: [
          { n: "ମୋ ପାଖରେ ଦୁଇଟି ବହି ଅଛି", t: "mo pākhare duiṭi bahi achhi", e: "I have two books" },
          { n: "ମୋ ବୟସ କୋଡ଼ିଏ ବର୍ଷ", t: "mo bayasa koṛie barsha", e: "I am twenty years old" },
          { n: "ମୋତେ ପାଞ୍ଚଟି କଦଳୀ ଦିଅନ୍ତୁ", t: "mote pāñchaṭi kadaḷī diantu", e: "Give me five bananas" },
          { n: "ମୋ ଘରେ ଚାରିଜଣ ଅଛନ୍ତି", t: "mo ghare chārijaṇa achhanti", e: "There are four people in my house" }
        ] },
      { id: "food", title: "Food & Drink", icon: "🍛",
        items: [
          { n: "ପାଣି", t: "pāṇi", e: "Water" },
          { n: "ଭାତ", t: "bhāta", e: "Rice" },
          { n: "କ୍ଷୀର", t: "kshīra", e: "Milk" },
          { n: "ଫଳ", t: "phaḷa", e: "Fruit" },
          { n: "କଦଳୀ", t: "kadaḷī", e: "Banana" },
          { n: "ଆମ୍ବ", t: "āmba", e: "Mango" },
          { n: "ଚା", t: "chā", e: "Tea" },
          { n: "ଲୁଣ", t: "luṇa", e: "Salt" },
          { n: "ପରିବା", t: "paribā", e: "Vegetables" },
          { n: "ତରକାରୀ", t: "tarakārī", e: "Curry" },
          { n: "ଅଣ୍ଡା", t: "aṇḍā", e: "Egg" },
          { n: "ମାଛ", t: "māchha", e: "Fish" },
          { n: "ଚିନି", t: "chini", e: "Sugar" },
          { n: "କଫି", t: "kaphi", e: "Coffee" },
          { n: "ଦହି", t: "dahi", e: "Curd" },
          { n: "ଡାଲି", t: "ḍāli", e: "Dal (lentils)" }
        ],
        sentences: [
          { n: "ମୁଁ ପାଣି ପିଏ", t: "muṁ pāṇi pie", e: "I drink water" },
          { n: "ମୁଁ ଭାତ ଖାଏ", t: "muṁ bhāta khāe", e: "I eat rice" },
          { n: "ମୋତେ ଚା ଦରକାର", t: "mote chā darakāra", e: "I want tea" },
          { n: "ମୋତେ ମାଛ ଭଲ ଲାଗେ", t: "mote māchha bhala lāge", e: "I like fish" },
          { n: "ଖାଇବା ସୁଆଦିଆ ହୋଇଛି", t: "khāibā suādiā hoichhi", e: "The food is tasty" },
          { n: "ମୋତେ ଭୋକ ଲାଗୁଛି", t: "mote bhoka lāguchhi", e: "I am hungry" }
        ] },
      { id: "color", title: "Colours & Describing", icon: "🎨",
        items: [
          { n: "ନାଲି", t: "nāli", e: "Red" },
          { n: "ସବୁଜ", t: "sabuja", e: "Green" },
          { n: "ଧଳା", t: "dhaḷā", e: "White" },
          { n: "କଳା", t: "kaḷā", e: "Black" },
          { n: "ହଳଦିଆ", t: "haḷadiā", e: "Yellow" },
          { n: "ନୀଳ", t: "nīḷa", e: "Blue" },
          { n: "କମଳା", t: "kamaḷā", e: "Orange" },
          { n: "ଗୋଲାପୀ", t: "golāpī", e: "Pink" },
          { n: "ରଙ୍ଗ", t: "raṅga", e: "Colour" },
          { n: "ସୁନ୍ଦର", t: "sundara", e: "Beautiful" },
          { n: "ବଡ଼", t: "baṛa", e: "Big" },
          { n: "ଛୋଟ", t: "chhoṭa", e: "Small" },
          { n: "ନୂଆ", t: "nūā", e: "New" },
          { n: "ପୁରୁଣା", t: "puruṇā", e: "Old" },
          { n: "ଗରମ", t: "garama", e: "Hot" },
          { n: "ଥଣ୍ଡା", t: "thaṇḍā", e: "Cold" }
        ],
        sentences: [
          { n: "କ୍ଷୀର ଧଳା", t: "kshīra dhaḷā", e: "Milk is white" },
          { n: "ଗଛଟି ସବୁଜ", t: "gachhaṭi sabuja", e: "The tree is green" },
          { n: "ଚା ଗରମ ଅଛି", t: "chā garama achhi", e: "The tea is hot" },
          { n: "କ୍ଷୀର ଥଣ୍ଡା ଅଛି", t: "kshīra thaṇḍā achhi", e: "The milk is cold" },
          { n: "ଏହା ଏକ ବଡ଼ ଘର", t: "ehā eka baṛa ghara", e: "This is a big house" }
        ] },
      { id: "around", title: "Around Us", icon: "🏡",
        items: [
          { n: "ଘର", t: "ghara", e: "House" },
          { n: "ବିଦ୍ୟାଳୟ", t: "bidyāḷaya", e: "School" },
          { n: "ବହି", t: "bahi", e: "Book" },
          { n: "କୁକୁର", t: "kukura", e: "Dog" },
          { n: "ବିରାଡ଼ି", t: "birāṛi", e: "Cat" },
          { n: "ଗାଈ", t: "gāi", e: "Cow" },
          { n: "ଗଛ", t: "gachha", e: "Tree" },
          { n: "ସୂର୍ଯ୍ୟ", t: "sūrjya", e: "Sun" },
          { n: "ଜହ୍ନ", t: "jahna", e: "Moon" },
          { n: "ଫୁଲ", t: "phula", e: "Flower" },
          { n: "ନଦୀ", t: "nadī", e: "River" },
          { n: "ଗାଁ", t: "gāṁ", e: "Village" },
          { n: "ରାସ୍ତା", t: "rāstā", e: "Road" },
          { n: "ଚଢ଼େଇ", t: "chaṛhei", e: "Bird" },
          { n: "ବର୍ଷା", t: "barshā", e: "Rain" },
          { n: "କବାଟ", t: "kabāṭa", e: "Door" }
        ],
        sentences: [
          { n: "ଏହା ମୋ ଘର", t: "ehā mo ghara", e: "This is my house" },
          { n: "କୁକୁରଟି ବଡ଼", t: "kukuraṭi baṛa", e: "The dog is big" },
          { n: "ମୁଁ ବିଦ୍ୟାଳୟକୁ ଯାଏ", t: "muṁ bidyāḷayaku jāe", e: "I go to school" },
          { n: "ବର୍ଷା ହେଉଛି", t: "barshā heuchhi", e: "It is raining" },
          { n: "ଚଢ଼େଇଟି ଗଛ ଉପରେ ଅଛି", t: "chaṛheiṭi gachha upare achhi", e: "The bird is on the tree" },
          { n: "ଫୁଲଟି ସୁନ୍ଦର", t: "phulaṭi sundara", e: "The flower is beautiful" }
        ] },
      { id: "time", title: "Time", icon: "⏰",
        items: [
          { n: "ଆଜି", t: "āji", e: "Today" },
          { n: "କାଲି", t: "kāli", e: "Tomorrow" },
          { n: "ଗତକାଲି", t: "gatakāli", e: "Yesterday" },
          { n: "ସକାଳ", t: "sakāḷa", e: "Morning" },
          { n: "ରାତି", t: "rāti", e: "Night" },
          { n: "ଦିନ", t: "dina", e: "Day" },
          { n: "ଏବେ", t: "ebe", e: "Now" },
          { n: "ପରେ", t: "pare", e: "Later" },
          { n: "ସପ୍ତାହ", t: "saptāha", e: "Week" },
          { n: "ମାସ", t: "māsa", e: "Month" },
          { n: "ବର୍ଷ", t: "barsha", e: "Year" },
          { n: "ସନ୍ଧ୍ୟା", t: "sandhyā", e: "Evening" },
          { n: "ଅପରାହ୍ନ", t: "aparāhna", e: "Afternoon" },
          { n: "ସମୟ", t: "samaya", e: "Time" },
          { n: "ସବୁବେଳେ", t: "sabubeḷe", e: "Always" },
          { n: "କେବେ?", t: "kebe?", e: "When?" }
        ],
        sentences: [
          { n: "କାଲି ଦେଖା ହେବ", t: "kāli dekhā heba", e: "See you tomorrow" },
          { n: "ମୁଁ ଏବେ ଯାଉଛି", t: "muṁ ebe jāuchhi", e: "I am going now" },
          { n: "କେତେ ବାଜିଲାଣି?", t: "kete bājilāṇi?", e: "What time is it?" },
          { n: "ସନ୍ଧ୍ୟାରେ ଆସନ୍ତୁ", t: "sandhyāre āsantu", e: "Come in the evening" },
          { n: "ଗତକାଲି ବର୍ଷା ହେଲା", t: "gatakāli barshā helā", e: "It rained yesterday" }
        ] },
      { id: "body", title: "Body & Health", icon: "🩺",
        items: [
          { n: "ମୁଣ୍ଡ", t: "muṇḍa", e: "Head" },
          { n: "ଆଖି", t: "ākhi", e: "Eye" },
          { n: "କାନ", t: "kāna", e: "Ear" },
          { n: "ନାକ", t: "nāka", e: "Nose" },
          { n: "ପାଟି", t: "pāṭi", e: "Mouth" },
          { n: "ଦାନ୍ତ", t: "dānta", e: "Tooth" },
          { n: "ହାତ", t: "hāta", e: "Hand" },
          { n: "ଗୋଡ଼", t: "goṛa", e: "Leg" },
          { n: "ବାଳ", t: "bāḷa", e: "Hair" },
          { n: "ମୁହଁ", t: "muhaṁ", e: "Face" },
          { n: "ପେଟ", t: "peṭa", e: "Stomach" },
          { n: "ଆଙ୍ଗୁଠି", t: "āṅguṭhi", e: "Finger" },
          { n: "ହୃଦୟ", t: "hṛdaya", e: "Heart" },
          { n: "ପିଠି", t: "piṭhi", e: "Back (of body)" },
          { n: "ଶରୀର", t: "śarīra", e: "Body" },
          { n: "ଯନ୍ତ୍ରଣା", t: "jantraṇā", e: "Pain" }
        ],
        sentences: [
          { n: "ମୋର ମୁଣ୍ଡ ବିନ୍ଧୁଛି", t: "mora muṇḍa bindhuchhi", e: "I have a headache" },
          { n: "ହାତ ଧୁଅନ୍ତୁ", t: "hāta dhuantu", e: "Wash your hands" },
          { n: "ମୋ ପେଟ ବିନ୍ଧୁଛି", t: "mo peṭa bindhuchhi", e: "My stomach hurts" },
          { n: "ଆଖି ବନ୍ଦ କରନ୍ତୁ", t: "ākhi banda karantu", e: "Close your eyes" },
          { n: "ମୋ ଦେହ ଭଲ ନାହିଁ", t: "mo deha bhala nāhiṁ", e: "I am not well" }
        ] },
      { id: "act", title: "Everyday Actions", icon: "🏃",
        items: [
          { n: "ଖାଅ", t: "khāa", e: "Eat" },
          { n: "ପିଅ", t: "pia", e: "Drink" },
          { n: "ଯାଅ", t: "jāa", e: "Go" },
          { n: "ଆସ", t: "āsa", e: "Come" },
          { n: "ଦେଖ", t: "dekha", e: "See" },
          { n: "ପଢ଼", t: "paṛha", e: "Read" },
          { n: "ଲେଖ", t: "lekha", e: "Write" },
          { n: "କଥା କୁହ", t: "kathā kuha", e: "Speak" },
          { n: "ଶୁଣ", t: "śuṇa", e: "Listen" },
          { n: "ଶୁଅ", t: "śua", e: "Sleep" },
          { n: "ବସ", t: "basa", e: "Sit" },
          { n: "ଠିଆ ହୁଅ", t: "ṭhiā hua", e: "Stand" },
          { n: "ଦିଅ", t: "dia", e: "Give" },
          { n: "ନିଅ", t: "nia", e: "Take" },
          { n: "ଶିଖ", t: "śikha", e: "Learn" },
          { n: "ଖେଳ", t: "kheḷa", e: "Play" }
        ],
        sentences: [
          { n: "ମୁଁ ଓଡ଼ିଆ ଶିଖୁଛି", t: "muṁ oṛiā śikhuchhi", e: "I am learning Odia" },
          { n: "ଦୟାକରି ବସନ୍ତୁ", t: "dayākari basantu", e: "Please sit" },
          { n: "ଧୀରେ କୁହନ୍ତୁ", t: "dhīre kuhantu", e: "Speak slowly" },
          { n: "ପିଲାମାନେ ଖେଳୁଛନ୍ତି", t: "pilāmāne kheḷuchhanti", e: "The children are playing" },
          { n: "ମୁଁ ବହି ପଢ଼େ", t: "muṁ bahi paṛhe", e: "I read a book" },
          { n: "ମୁଁ ବୁଝିପାରିଲି ନାହିଁ", t: "muṁ bujhipārili nāhiṁ", e: "I don't understand" }
        ] },
      { id: "place", title: "Places & Directions", icon: "🧭",
        items: [
          { n: "ଡାକ୍ତରଖାନା", t: "ḍāktarakhānā", e: "Hospital" },
          { n: "ଦୋକାନ", t: "dokāna", e: "Shop" },
          { n: "ବଜାର", t: "bajāra", e: "Market" },
          { n: "ମନ୍ଦିର", t: "mandira", e: "Temple" },
          { n: "ଷ୍ଟେସନ", t: "sṭesana", e: "Station" },
          { n: "ବସ୍", t: "bas", e: "Bus" },
          { n: "ଟ୍ରେନ", t: "ṭrena", e: "Train" },
          { n: "ସହର", t: "sahara", e: "City" },
          { n: "ଏଠି", t: "eṭhi", e: "Here" },
          { n: "ସେଠି", t: "seṭhi", e: "There" },
          { n: "ଡାହାଣ", t: "ḍāhāṇa", e: "Right (direction)" },
          { n: "ବାମ", t: "bāma", e: "Left" },
          { n: "ପାଖ", t: "pākha", e: "Near" },
          { n: "ଦୂର", t: "dūra", e: "Far" },
          { n: "ସିଧା", t: "sidhā", e: "Straight" },
          { n: "କେଉଁଠି?", t: "keuṁṭhi?", e: "Where?" }
        ],
        sentences: [
          { n: "ଡାକ୍ତରଖାନା କେଉଁଠି ଅଛି?", t: "ḍāktarakhānā keuṁṭhi achhi?", e: "Where is the hospital?" },
          { n: "ଡାହାଣ ପଟକୁ ବୁଲନ୍ତୁ", t: "ḍāhāṇa paṭaku bulantu", e: "Turn right" },
          { n: "ସିଧା ଯାଆନ୍ତୁ", t: "sidhā jāantu", e: "Go straight" },
          { n: "ଦୋକାନ ପାଖରେ ଅଛି", t: "dokāna pākhare achhi", e: "The shop is nearby" },
          { n: "ବସ୍ କେବେ ଆସିବ?", t: "bas kebe āsiba?", e: "When will the bus come?" }
        ] },
      { id: "shop", title: "Shopping & Questions", icon: "🛍️",
        items: [
          { n: "କେତେ?", t: "kete?", e: "How much?" },
          { n: "ପଇସା", t: "paisā", e: "Money" },
          { n: "ଟଙ୍କା", t: "ṭaṅkā", e: "Rupee" },
          { n: "ଦାମ", t: "dāma", e: "Price" },
          { n: "ଶସ୍ତା", t: "śastā", e: "Cheap" },
          { n: "ମହଙ୍ଗା", t: "mahaṅgā", e: "Expensive" },
          { n: "କିଣ", t: "kiṇa", e: "Buy" },
          { n: "ବିକ", t: "bika", e: "Sell" },
          { n: "କ'ଣ?", t: "ka'ṇa?", e: "What?" },
          { n: "କିଏ?", t: "kie?", e: "Who?" },
          { n: "କାହିଁକି?", t: "kāhiṁki?", e: "Why?" },
          { n: "କିପରି?", t: "kipari?", e: "How?" },
          { n: "କେଉଁଟା?", t: "keuṁṭā?", e: "Which?" },
          { n: "ଥଳି", t: "thaḷi", e: "Bag" },
          { n: "ଲୁଗା", t: "lugā", e: "Clothes" },
          { n: "ଆଉ", t: "āu", e: "More" }
        ],
        sentences: [
          { n: "ଏହାର ଦାମ କେତେ?", t: "ehāra dāma kete?", e: "How much is this?" },
          { n: "ଏହା ବହୁତ ମହଙ୍ଗା", t: "ehā bahuta mahaṅgā", e: "This is too expensive" },
          { n: "ଟିକେ କମ କରନ୍ତୁ", t: "ṭike kama karantu", e: "Reduce it a little" },
          { n: "ମୁଁ ଲୁଗା କିଣିବାକୁ ଚାହେଁ", t: "muṁ lugā kiṇibāku chāheṁ", e: "I want to buy clothes" },
          { n: "ସେ କିଏ?", t: "se kie?", e: "Who is he?" }
        ] },
      { id: "animals", title: "Animals", icon: "🐘",
        items: [
          { n: "ହାତୀ", t: "hātī", e: "Elephant" },
          { n: "ଘୋଡ଼ା", t: "ghoṛā", e: "Horse" },
          { n: "ସିଂହ", t: "siṁha", e: "Lion" },
          { n: "ବାଘ", t: "bāgha", e: "Tiger" },
          { n: "ମାଙ୍କଡ଼", t: "māṅkaṛa", e: "Monkey" },
          { n: "ଛେଳି", t: "chheḷi", e: "Goat" },
          { n: "ମଇଁଷି", t: "maiṁshi", e: "Buffalo" },
          { n: "ସାପ", t: "sāpa", e: "Snake" },
          { n: "ମୂଷା", t: "mūshā", e: "Rat" },
          { n: "କୁକୁଡ଼ା", t: "kukuṛā", e: "Hen" },
          { n: "କାଉ", t: "kāu", e: "Crow" },
          { n: "ମୟୂର", t: "mayūra", e: "Peacock" }
        ],
        sentences: [
          { n: "ହାତୀ ବହୁତ ବଡ଼", t: "hātī bahuta baṛa", e: "The elephant is very big" },
          { n: "ମାଙ୍କଡ଼ ଗଛ ଉପରେ ଅଛି", t: "māṅkaṛa gachha upare achhi", e: "The monkey is on the tree" },
          { n: "ମୋତେ ସାପକୁ ଡର ଲାଗେ", t: "mote sāpaku ḍara lāge", e: "I am afraid of snakes" },
          { n: "ମୟୂର ନାଚୁଛି", t: "mayūra nāchuchhi", e: "The peacock is dancing" }
        ] },
      { id: "fruits", title: "Fruits", icon: "🍎",
        items: [
          { n: "ସେଓ", t: "seo", e: "Apple" },
          { n: "ଅଙ୍ଗୁର", t: "aṅgura", e: "Grapes" },
          { n: "ନଡ଼ିଆ", t: "naṛiā", e: "Coconut" },
          { n: "ପଣସ", t: "paṇasa", e: "Jackfruit" },
          { n: "ପିଜୁଳି", t: "pijuḷi", e: "Guava" },
          { n: "ଅମୃତଭଣ୍ଡା", t: "amṛtabhaṇḍā", e: "Papaya" },
          { n: "ଡାଳିମ୍ବ", t: "ḍāḷimba", e: "Pomegranate" },
          { n: "ତରଭୁଜ", t: "tarabhuja", e: "Watermelon" },
          { n: "ଲେମ୍ବୁ", t: "lembu", e: "Lemon" },
          { n: "ସପୁରୀ", t: "sapurī", e: "Pineapple" },
          { n: "ତେନ୍ତୁଳି", t: "tentuḷi", e: "Tamarind" },
          { n: "ମୁସମ୍ବି", t: "musambi", e: "Sweet lime (mosambi)" }
        ],
        sentences: [
          { n: "ମୋତେ ଆମ୍ବ ଭଲ ଲାଗେ", t: "mote āmba bhala lāge", e: "I like mangoes" },
          { n: "ଏହି ସେଓ ମିଠା", t: "ehi seo miṭhā", e: "This apple is sweet" },
          { n: "ଲେମ୍ବୁ ଖଟା", t: "lembu khaṭā", e: "The lemon is sour" },
          { n: "ମୋତେ ପଇଡ଼ ପାଣି ଦିଅନ୍ତୁ", t: "mote paiṛa pāṇi diantu", e: "Give me coconut water" }
        ] },
      { id: "veg", title: "Vegetables", icon: "🥕",
        items: [
          { n: "ଆଳୁ", t: "āḷu", e: "Potato" },
          { n: "ପିଆଜ", t: "piāja", e: "Onion" },
          { n: "ଟମାଟୋ", t: "ṭamāṭo", e: "Tomato" },
          { n: "ବାଇଗଣ", t: "bāigaṇa", e: "Brinjal" },
          { n: "ଭେଣ୍ଡି", t: "bheṇḍi", e: "Okra (lady's finger)" },
          { n: "ଗାଜର", t: "gājara", e: "Carrot" },
          { n: "ବନ୍ଧାକୋବି", t: "bandhākobi", e: "Cabbage" },
          { n: "ଫୁଲକୋବି", t: "phulakobi", e: "Cauliflower" },
          { n: "କଞ୍ଚାଲଙ୍କା", t: "kañchālaṅkā", e: "Green chilli" },
          { n: "ରସୁଣ", t: "rasuṇa", e: "Garlic" },
          { n: "ଅଦା", t: "adā", e: "Ginger" },
          { n: "ପାଳଙ୍ଗ ଶାଗ", t: "pāḷaṅga śāga", e: "Spinach" }
        ],
        sentences: [
          { n: "ମୋତେ ଏକ କିଲୋ ପିଆଜ ଦରକାର", t: "mote eka kilo piāja darakāra", e: "I need one kilo of onions" },
          { n: "ଟମାଟୋ ନାଲି", t: "ṭamāṭo nāli", e: "The tomatoes are red" },
          { n: "ଲଙ୍କା ବହୁତ ରାଗ", t: "laṅkā bahuta rāga", e: "The chilli is very spicy" },
          { n: "ବାଇଗଣ ତରକାରୀ ସୁଆଦିଆ", t: "bāigaṇa tarakārī suādiā", e: "The brinjal curry is tasty" }
        ] },
      { id: "home", title: "House & Home", icon: "🛋️",
        items: [
          { n: "କୋଠରୀ", t: "koṭharī", e: "Room" },
          { n: "ଝରକା", t: "jharakā", e: "Window" },
          { n: "କାନ୍ଥ", t: "kāntha", e: "Wall" },
          { n: "ଛାତ", t: "chhāta", e: "Roof" },
          { n: "ରୋଷେଇ ଘର", t: "rosei ghara", e: "Kitchen" },
          { n: "ଖଟ", t: "khaṭa", e: "Bed" },
          { n: "ଚୌକି", t: "chauki", e: "Chair" },
          { n: "ଟେବୁଲ", t: "ṭebula", e: "Table" },
          { n: "ଦୀପ", t: "dīpa", e: "Lamp" },
          { n: "ପଙ୍ଖା", t: "paṅkhā", e: "Fan" },
          { n: "ଚାବି", t: "chābi", e: "Key" },
          { n: "ଗାଧୁଆ ଘର", t: "gādhuā ghara", e: "Bathroom" }
        ],
        sentences: [
          { n: "ଝରକା ଖୋଲନ୍ତୁ", t: "jharakā kholantu", e: "Open the window" },
          { n: "କବାଟ ବନ୍ଦ କରନ୍ତୁ", t: "kabāṭa banda karantu", e: "Close the door" },
          { n: "ମା ରୋଷେଇ ଘରେ ଅଛନ୍ତି", t: "mā rosei ghare achhanti", e: "Mother is in the kitchen" },
          { n: "ଚାବି କେଉଁଠି ଅଛି?", t: "chābi keuṁṭhi achhi?", e: "Where is the key?" }
        ] },
      { id: "kitchen", title: "Kitchen & Cooking", icon: "🍳",
        items: [
          { n: "ତେଲ", t: "tela", e: "Oil" },
          { n: "ଘିଅ", t: "ghia", e: "Ghee" },
          { n: "ଅଟା", t: "aṭā", e: "Flour" },
          { n: "ଲଙ୍କା ଗୁଣ୍ଡ", t: "laṅkā guṇḍa", e: "Chilli powder" },
          { n: "ଥାଳି", t: "thāḷi", e: "Plate" },
          { n: "ଗିଲାସ", t: "gilāsa", e: "Glass" },
          { n: "ଚାମଚ", t: "chāmacha", e: "Spoon" },
          { n: "ଛୁରୀ", t: "chhurī", e: "Knife" },
          { n: "ହାଣ୍ଡି", t: "hāṇḍi", e: "Pot (vessel)" },
          { n: "ଚୁଲି", t: "chuli", e: "Stove" },
          { n: "ରାନ୍ଧ", t: "rāndha", e: "Cook (verb)" },
          { n: "ରୁଟି", t: "ruṭi", e: "Roti (bread)" }
        ],
        sentences: [
          { n: "ମା ରାନ୍ଧୁଛନ୍ତି", t: "mā rāndhuchhanti", e: "Mother is cooking" },
          { n: "ଗୋଟିଏ ଗିଲାସ ପାଣି ଦିଅନ୍ତୁ", t: "goṭie gilāsa pāṇi diantu", e: "Give me a glass of water" },
          { n: "ଖାଇବା ପ୍ରସ୍ତୁତ", t: "khāibā prastuta", e: "The food is ready" },
          { n: "ଥାଳି ଧୁଅନ୍ତୁ", t: "thāḷi dhuantu", e: "Wash the plates" }
        ] },
      { id: "wear", title: "Clothes & Jewellery", icon: "👗",
        items: [
          { n: "ଶାଢ଼ୀ", t: "śāṛhī", e: "Saree" },
          { n: "ସାର୍ଟ", t: "sārṭa", e: "Shirt" },
          { n: "ଧୋତି", t: "dhoti", e: "Dhoti" },
          { n: "ଚପଲ", t: "chapala", e: "Sandals" },
          { n: "ଜୋତା", t: "jotā", e: "Shoes" },
          { n: "ଟୋପି", t: "ṭopi", e: "Cap" },
          { n: "ଚୁଡ଼ି", t: "chuṛi", e: "Bangles" },
          { n: "ମୁଦି", t: "mudi", e: "Ring" },
          { n: "ହାର", t: "hāra", e: "Necklace" },
          { n: "ସୁନା", t: "sunā", e: "Gold" },
          { n: "ରୁପା", t: "rupā", e: "Silver" },
          { n: "ପିନ୍ଧ", t: "pindha", e: "Wear" }
        ],
        sentences: [
          { n: "ସେ ଶାଢ଼ୀ ପିନ୍ଧିଛନ୍ତି", t: "se śāṛhī pindhichhanti", e: "She is wearing a saree" },
          { n: "ଏହି ସାର୍ଟ ନୂଆ", t: "ehi sārṭa nūā", e: "This shirt is new" },
          { n: "ଏହା ସୁନା ମୁଦି", t: "ehā sunā mudi", e: "This is a gold ring" },
          { n: "ଜୋତା ଖୋଲନ୍ତୁ", t: "jotā kholantu", e: "Take off your footwear" }
        ] },
      { id: "weather", title: "Weather & Seasons", icon: "🌦️",
        items: [
          { n: "ପାଣିପାଗ", t: "pāṇipāga", e: "Weather" },
          { n: "ପବନ", t: "pabana", e: "Wind" },
          { n: "ମେଘ", t: "megha", e: "Cloud" },
          { n: "ଆକାଶ", t: "ākāśa", e: "Sky" },
          { n: "ତାରା", t: "tārā", e: "Star" },
          { n: "ଖରାଦିନ", t: "kharādina", e: "Summer" },
          { n: "ଶୀତଦିନ", t: "śītadina", e: "Winter" },
          { n: "ବର୍ଷାଦିନ", t: "barshādina", e: "Rainy season" },
          { n: "ବିଜୁଳି", t: "bijuḷi", e: "Lightning" },
          { n: "ଘଡ଼ଘଡ଼ି", t: "ghaṛaghaṛi", e: "Thunder" },
          { n: "ବାତ୍ୟା", t: "bātyā", e: "Storm (cyclone)" },
          { n: "କୁହୁଡ଼ି", t: "kuhuṛi", e: "Fog" }
        ],
        sentences: [
          { n: "ଆଜି ବହୁତ ଗରମ", t: "āji bahuta garama", e: "It is very hot today" },
          { n: "ଆକାଶ ନୀଳ", t: "ākāśa nīḷa", e: "The sky is blue" },
          { n: "ଥଣ୍ଡା ପବନ ବହୁଛି", t: "thaṇḍā pabana bahuchhi", e: "A cold wind is blowing" },
          { n: "କାଲି ବର୍ଷା ହେବ", t: "kāli barshā heba", e: "It will rain tomorrow" }
        ] },
      { id: "days", title: "Days of the Week", icon: "📅",
        items: [
          { n: "ରବିବାର", t: "rabibāra", e: "Sunday" },
          { n: "ସୋମବାର", t: "somabāra", e: "Monday" },
          { n: "ମଙ୍ଗଳବାର", t: "maṅgaḷabāra", e: "Tuesday" },
          { n: "ବୁଧବାର", t: "budhabāra", e: "Wednesday" },
          { n: "ଗୁରୁବାର", t: "gurubāra", e: "Thursday" },
          { n: "ଶୁକ୍ରବାର", t: "śukrabāra", e: "Friday" },
          { n: "ଶନିବାର", t: "śanibāra", e: "Saturday" },
          { n: "ଛୁଟି", t: "chhuṭi", e: "Holiday" },
          { n: "ପଅରଦିନ", t: "paaradina", e: "Day after tomorrow" },
          { n: "ପ୍ରତିଦିନ", t: "pratidina", e: "Every day" },
          { n: "ତାରିଖ", t: "tārikha", e: "Date" },
          { n: "ଆସନ୍ତା ସପ୍ତାହ", t: "āsantā saptāha", e: "Next week" }
        ],
        sentences: [
          { n: "ଆଜି ସୋମବାର", t: "āji somabāra", e: "Today is Monday" },
          { n: "ରବିବାର ଛୁଟି", t: "rabibāra chhuṭi", e: "Sunday is a holiday" },
          { n: "ଆଜି ତାରିଖ କେତେ?", t: "āji tārikha kete?", e: "What is today's date?" },
          { n: "ମୁଁ ପ୍ରତିଦିନ ମନ୍ଦିରକୁ ଯାଏ", t: "muṁ pratidina mandiraku jāe", e: "I go to the temple every day" }
        ] },
      { id: "feel", title: "Feelings", icon: "😊",
        items: [
          { n: "ଖୁସି", t: "khusi", e: "Happiness" },
          { n: "ଦୁଃଖ", t: "duḥkha", e: "Sadness" },
          { n: "ରାଗ", t: "rāga", e: "Anger" },
          { n: "ଡର", t: "ḍara", e: "Fear" },
          { n: "ପ୍ରେମ", t: "prema", e: "Love" },
          { n: "ଥକା", t: "thakā", e: "Tiredness" },
          { n: "ଭୋକ", t: "bhoka", e: "Hunger" },
          { n: "ଶୋଷ", t: "śosha", e: "Thirst" },
          { n: "ଆଶ୍ଚର୍ଯ୍ୟ", t: "āścharjya", e: "Surprise" },
          { n: "ଲାଜ", t: "lāja", e: "Shyness" },
          { n: "ଚିନ୍ତା", t: "chintā", e: "Worry" },
          { n: "ଶାନ୍ତି", t: "śānti", e: "Peace (calm)" }
        ],
        sentences: [
          { n: "ମୁଁ ବହୁତ ଖୁସି", t: "muṁ bahuta khusi", e: "I am very happy" },
          { n: "ମୁଁ ଥକି ଯାଇଛି", t: "muṁ thaki jāichhi", e: "I am tired" },
          { n: "ମୋତେ ଶୋଷ ଲାଗୁଛି", t: "mote śosha lāguchhi", e: "I am thirsty" },
          { n: "ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ", t: "chintā karantu nāhiṁ", e: "Don't worry" },
          { n: "ଆପଣ କାହିଁକି ରାଗିଛନ୍ତି?", t: "āpaṇa kāhiṁki rāgichhanti?", e: "Why are you angry?" }
        ] },
      { id: "people", title: "People & Pronouns", icon: "👥",
        items: [
          { n: "ତୁମେ", t: "tume", e: "You (informal)" },
          { n: "ସେ", t: "se", e: "He / She" },
          { n: "ଆମେ", t: "āme", e: "We" },
          { n: "ସେମାନେ", t: "semāne", e: "They" },
          { n: "ଏହା", t: "ehā", e: "This" },
          { n: "ତାହା", t: "tāhā", e: "That" },
          { n: "ପୁରୁଷ", t: "purusha", e: "Man" },
          { n: "ମହିଳା", t: "mahiḷā", e: "Woman" },
          { n: "ବାଳକ", t: "bāḷaka", e: "Boy" },
          { n: "ବାଳିକା", t: "bāḷikā", e: "Girl" },
          { n: "ବ୍ୟକ୍ତି", t: "byakti", e: "Person" },
          { n: "ସମସ୍ତେ", t: "samaste", e: "Everyone" }
        ],
        sentences: [
          { n: "ଆମେ ସାଙ୍ଗ", t: "āme sāṅga", e: "We are friends" },
          { n: "ସେହି ବାଳିକା ମୋ ସାନ ଭଉଣୀ", t: "sehi bāḷikā mo sāna bhauṇī", e: "That girl is my younger sister" },
          { n: "ସମସ୍ତେ ଏଠିକି ଆସନ୍ତୁ", t: "samaste eṭhiki āsantu", e: "Everyone come here" },
          { n: "ସେମାନେ ବିଦ୍ୟାଳୟକୁ ଯାଉଛନ୍ତି", t: "semāne bidyāḷayaku jāuchhanti", e: "They are going to school" }
        ] },
      { id: "jobs", title: "Jobs", icon: "👩‍🏫",
        items: [
          { n: "ଶିକ୍ଷକ", t: "śikshaka", e: "Teacher" },
          { n: "ଡାକ୍ତର", t: "ḍāktara", e: "Doctor" },
          { n: "ଚାଷୀ", t: "chāshī", e: "Farmer" },
          { n: "ପୋଲିସ", t: "polisa", e: "Police" },
          { n: "ଡ୍ରାଇଭର", t: "ḍrāibhara", e: "Driver" },
          { n: "ଇଞ୍ଜିନିୟର", t: "iñjiniyara", e: "Engineer" },
          { n: "ଛାତ୍ର", t: "chhātra", e: "Student" },
          { n: "ଦୋକାନୀ", t: "dokānī", e: "Shopkeeper" },
          { n: "ଦରଜି", t: "daraji", e: "Tailor" },
          { n: "ରୋଷେଇଆ", t: "roseiā", e: "Cook (person)" },
          { n: "କାମ", t: "kāma", e: "Work" },
          { n: "ଅଫିସ", t: "aphisa", e: "Office" }
        ],
        sentences: [
          { n: "ମୋ ବାପା ଚାଷୀ", t: "mo bāpā chāshī", e: "My father is a farmer" },
          { n: "ମୁଁ ଜଣେ ଛାତ୍ର", t: "muṁ jaṇe chhātra", e: "I am a student" },
          { n: "ଡାକ୍ତର କେଉଁଠି ଅଛନ୍ତି?", t: "ḍāktara keuṁṭhi achhanti?", e: "Where is the doctor?" },
          { n: "ମୁଁ ଅଫିସ ଯାଉଛି", t: "muṁ aphisa jāuchhi", e: "I am going to the office" }
        ] },
      { id: "study", title: "School & Study", icon: "🎒",
        items: [
          { n: "କଲମ", t: "kalama", e: "Pen" },
          { n: "ପେନସିଲ", t: "pensila", e: "Pencil" },
          { n: "କାଗଜ", t: "kāgaja", e: "Paper" },
          { n: "ଶ୍ରେଣୀ", t: "śreṇī", e: "Class" },
          { n: "ପାଠ", t: "pāṭha", e: "Lesson" },
          { n: "ପରୀକ୍ଷା", t: "parīkshā", e: "Exam" },
          { n: "ପ୍ରଶ୍ନ", t: "praśna", e: "Question" },
          { n: "ଉତ୍ତର", t: "uttara", e: "Answer" },
          { n: "ଭାଷା", t: "bhāshā", e: "Language" },
          { n: "ଶବ୍ଦ", t: "śabda", e: "Word" },
          { n: "ଅକ୍ଷର", t: "akshara", e: "Letter (of the alphabet)" },
          { n: "ଗୃହକାର୍ଯ୍ୟ", t: "gṛhakārjya", e: "Homework" }
        ],
        sentences: [
          { n: "ମୋର କାଲି ପରୀକ୍ଷା ଅଛି", t: "mora kāli parīkshā achhi", e: "I have an exam tomorrow" },
          { n: "ମୋତେ ଗୋଟିଏ କଲମ ଦିଅନ୍ତୁ", t: "mote goṭie kalama diantu", e: "Give me a pen" },
          { n: "ଓଡ଼ିଆ ଏକ ସୁନ୍ଦର ଭାଷା", t: "oṛiā eka sundara bhāshā", e: "Odia is a beautiful language" },
          { n: "ମୁଁ ଉତ୍ତର ଜାଣେ", t: "muṁ uttara jāṇe", e: "I know the answer" }
        ] },
      { id: "travel", title: "Travel", icon: "🚆",
        items: [
          { n: "କାର", t: "kāra", e: "Car" },
          { n: "ସାଇକେଲ", t: "sāikela", e: "Bicycle" },
          { n: "ଅଟୋ", t: "aṭo", e: "Auto-rickshaw" },
          { n: "ଉଡ଼ାଜାହାଜ", t: "uṛājāhāja", e: "Aeroplane" },
          { n: "ଡଙ୍ଗା", t: "ḍaṅgā", e: "Boat" },
          { n: "ଟିକେଟ", t: "ṭikeṭa", e: "Ticket" },
          { n: "ଯାତ୍ରା", t: "jātrā", e: "Journey" },
          { n: "ବିମାନବନ୍ଦର", t: "bimānabandara", e: "Airport" },
          { n: "ଜିନିଷପତ୍ର", t: "jinishapatra", e: "Luggage" },
          { n: "ଶୀଘ୍ର", t: "śīghra", e: "Fast" },
          { n: "ଧୀରେ", t: "dhīre", e: "Slowly" },
          { n: "ରଖନ୍ତୁ", t: "rakhantu", e: "Stop" }
        ],
        sentences: [
          { n: "ଗୋଟିଏ ଟିକେଟ ଦିଅନ୍ତୁ", t: "goṭie ṭikeṭa diantu", e: "Give me one ticket" },
          { n: "ଏଠି ରଖନ୍ତୁ", t: "eṭhi rakhantu", e: "Stop here" },
          { n: "ଷ୍ଟେସନ କେତେ ଦୂର?", t: "sṭesana kete dūra?", e: "How far is the station?" },
          { n: "ଶୁଭ ଯାତ୍ରା", t: "śubha jātrā", e: "Have a good journey" }
        ] },
      { id: "nature", title: "Nature", icon: "🏞️",
        items: [
          { n: "ପର୍ବତ", t: "parbata", e: "Mountain" },
          { n: "ସମୁଦ୍ର", t: "samudra", e: "Sea" },
          { n: "ଜଙ୍ଗଲ", t: "jaṅgala", e: "Forest" },
          { n: "ପୃଥିବୀ", t: "pṛthibī", e: "Earth" },
          { n: "ବାଲି", t: "bāli", e: "Sand" },
          { n: "ପତ୍ର", t: "patra", e: "Leaf" },
          { n: "ନିଆଁ", t: "niāṁ", e: "Fire" },
          { n: "ଘାସ", t: "ghāsa", e: "Grass" },
          { n: "ପୋଖରୀ", t: "pokharī", e: "Pond" },
          { n: "ମଞ୍ଜି", t: "mañji", e: "Seed" },
          { n: "ଜଳପ୍ରପାତ", t: "jaḷaprapāta", e: "Waterfall" },
          { n: "ବେଳାଭୂମି", t: "beḷābhūmi", e: "Beach" }
        ],
        sentences: [
          { n: "ସମୁଦ୍ର ବହୁତ ବଡ଼", t: "samudra bahuta baṛa", e: "The sea is very big" },
          { n: "ବାଘ ଜଙ୍ଗଲରେ ରହେ", t: "bāgha jaṅgalare rahe", e: "Tigers live in the forest" },
          { n: "ପତ୍ର ସବୁଜ", t: "patra sabuja", e: "The leaves are green" },
          { n: "ଚାଲ ବେଳାଭୂମିକୁ ଯିବା", t: "chāla beḷābhūmiku jibā", e: "Let's go to the beach" }
        ] },
      { id: "routine", title: "Daily Routine", icon: "🌅",
        items: [
          { n: "ଉଠ", t: "uṭha", e: "Wake up" },
          { n: "ଗାଧୁଅ", t: "gādhua", e: "Bathe" },
          { n: "ଦାନ୍ତ ଘଷ", t: "dānta ghasha", e: "Brush your teeth" },
          { n: "ଧୁଅ", t: "dhua", e: "Wash" },
          { n: "କାମ କର", t: "kāma kara", e: "Do work" },
          { n: "ଦୌଡ଼", t: "dauṛa", e: "Run" },
          { n: "ଚାଲ", t: "chāla", e: "Walk" },
          { n: "ଖୋଲ", t: "khola", e: "Open" },
          { n: "ବନ୍ଦ କର", t: "banda kara", e: "Close" },
          { n: "ଡାକ", t: "ḍāka", e: "Call" },
          { n: "ଅପେକ୍ଷା କର", t: "apekshā kara", e: "Wait" },
          { n: "ସାହାଯ୍ୟ କର", t: "sāhājya kara", e: "Help" }
        ],
        sentences: [
          { n: "ମୁଁ ଛଅଟାରେ ଉଠେ", t: "muṁ chhaaṭāre uṭhe", e: "I wake up at six" },
          { n: "ଟିକେ ଅପେକ୍ଷା କରନ୍ତୁ", t: "ṭike apekshā karantu", e: "Wait a little" },
          { n: "ଦୟାକରି ମୋତେ ସାହାଯ୍ୟ କରନ୍ତୁ", t: "dayākari mote sāhājya karantu", e: "Please help me" },
          { n: "ମୁଁ ପ୍ରତିଦିନ ଚାଲେ", t: "muṁ pratidina chāle", e: "I walk every day" }
        ] },
      { id: "opp", title: "Opposites", icon: "↔️",
        items: [
          { n: "ଲମ୍ବା", t: "lambā", e: "Tall" },
          { n: "ଗେଡ଼ା", t: "geṛā", e: "Short (height)" },
          { n: "ଭାରି", t: "bhāri", e: "Heavy" },
          { n: "ହାଲୁକା", t: "hālukā", e: "Light (weight)" },
          { n: "ଭର୍ତ୍ତି", t: "bhartti", e: "Full" },
          { n: "ଖାଲି", t: "khāli", e: "Empty" },
          { n: "ସଫା", t: "saphā", e: "Clean" },
          { n: "ମଇଳା", t: "maiḷā", e: "Dirty" },
          { n: "ଧନୀ", t: "dhanī", e: "Rich" },
          { n: "ଗରିବ", t: "gariba", e: "Poor" },
          { n: "ସହଜ", t: "sahaja", e: "Easy" },
          { n: "କଠିନ", t: "kaṭhina", e: "Difficult" }
        ],
        sentences: [
          { n: "ଏହି ଥଳି ଭାରି", t: "ehi thaḷi bhāri", e: "This bag is heavy" },
          { n: "ଗିଲାସ ଖାଲି", t: "gilāsa khāli", e: "The glass is empty" },
          { n: "ଓଡ଼ିଆ ସହଜ", t: "oṛiā sahaja", e: "Odia is easy" },
          { n: "କୋଠରୀ ସଫା ଅଛି", t: "koṭharī saphā achhi", e: "The room is clean" }
        ] },
      { id: "num2", title: "Numbers 30–1000", icon: "💯",
        items: [
          { n: "ପଚିଶି", t: "pachiśi", e: "Twenty-five (25)" },
          { n: "ତିରିଶି", t: "tiriśi", e: "Thirty (30)" },
          { n: "ଚାଳିଶି", t: "chāḷiśi", e: "Forty (40)" },
          { n: "ପଚାଶ", t: "pachāśa", e: "Fifty (50)" },
          { n: "ଷାଠିଏ", t: "shāṭhie", e: "Sixty (60)" },
          { n: "ସତୁରି", t: "saturi", e: "Seventy (70)" },
          { n: "ଅଶୀ", t: "aśī", e: "Eighty (80)" },
          { n: "ନବେ", t: "nabe", e: "Ninety (90)" },
          { n: "ଶହେ", t: "śahe", e: "Hundred (100)" },
          { n: "ହଜାରେ", t: "hajāre", e: "Thousand (1000)" },
          { n: "ଅଧା", t: "adhā", e: "Half" },
          { n: "ପ୍ରଥମ", t: "prathama", e: "First" }
        ],
        sentences: [
          { n: "ଏହାର ଦାମ ପଚାଶ ଟଙ୍କା", t: "ehāra dāma pachāśa ṭaṅkā", e: "This costs fifty rupees" },
          { n: "ମୋ ଜେଜେବାପାଙ୍କ ବୟସ ଅଶୀ ବର୍ଷ", t: "mo jejebāpāṅka bayasa aśī barsha", e: "My grandfather is eighty years old" },
          { n: "ମୋତେ ଅଧା ଦିଅନ୍ତୁ", t: "mote adhā diantu", e: "Give me half" },
          { n: "ଶହେ ଜଣ ଛାତ୍ର ଅଛନ୍ତି", t: "śahe jaṇa chhātra achhanti", e: "There are a hundred students" }
        ] },
      { id: "fest", title: "Festivals & Culture", icon: "🪔",
        items: [
          { n: "ପର୍ବ", t: "parba", e: "Festival" },
          { n: "ଦୀପାବଳି", t: "dīpābaḷi", e: "Diwali" },
          { n: "ମକର ସଂକ୍ରାନ୍ତି", t: "makara saṁkrānti", e: "Makar Sankranti" },
          { n: "ରଥଯାତ୍ରା", t: "rathajātrā", e: "Rath Yatra" },
          { n: "ରଜ", t: "raja", e: "Raja festival" },
          { n: "ବାହାଘର", t: "bāhāghara", e: "Wedding" },
          { n: "ଉପହାର", t: "upahāra", e: "Gift" },
          { n: "ଗୀତ", t: "gīta", e: "Song" },
          { n: "ନାଚ", t: "nācha", e: "Dance" },
          { n: "ଭଗବାନ", t: "bhagabāna", e: "God" },
          { n: "ପ୍ରାର୍ଥନା", t: "prārthanā", e: "Prayer" },
          { n: "ଝୋଟି", t: "jhoṭi", e: "Jhoti (floor art)" }
        ],
        sentences: [
          { n: "ରଥଯାତ୍ରାର ଶୁଭେଚ୍ଛା", t: "rathajātrāra śubhechchhā", e: "Happy Rath Yatra" },
          { n: "ଆମେ ଦୀପାବଳି ପାଳନ କରୁ", t: "āme dīpābaḷi pāḷana karu", e: "We celebrate Diwali" },
          { n: "ରଥଯାତ୍ରା ପୁରୀରେ ହୁଏ", t: "rathajātrā purīre hue", e: "Rath Yatra takes place in Puri" },
          { n: "ବାହାଘରକୁ ଆସନ୍ତୁ", t: "bāhāgharaku āsantu", e: "Come to the wedding" }
        ] },
      { id: "farm", title: "Village & Farming", icon: "🌾",
        items: [
          { n: "ବିଲ", t: "bila", e: "Field" },
          { n: "ଫସଲ", t: "phasala", e: "Crop" },
          { n: "ଧାନ", t: "dhāna", e: "Paddy" },
          { n: "କୂଅ", t: "kūa", e: "Well (for water)" },
          { n: "ଲଙ୍ଗଳ", t: "laṅgaḷa", e: "Plough" },
          { n: "ବଳଦ", t: "baḷada", e: "Bullock" },
          { n: "ମାଟି", t: "māṭi", e: "Soil" },
          { n: "ଅମଳ", t: "amaḷa", e: "Harvest" },
          { n: "ଶଗଡ଼", t: "śagaṛa", e: "Cart" },
          { n: "କୁଡ଼ିଆ", t: "kuṛiā", e: "Hut" },
          { n: "ନଡ଼ିଆ ଗଛ", t: "naṛiā gachha", e: "Coconut tree" },
          { n: "ଆଖୁ", t: "ākhu", e: "Sugarcane" }
        ],
        sentences: [
          { n: "ଚାଷୀ ବିଲରେ କାମ କରେ", t: "chāshī bilare kāma kare", e: "The farmer works in the field" },
          { n: "ଧାନ ସବୁଜ ଅଛି", t: "dhāna sabuja achhi", e: "The paddy is green" },
          { n: "କୂଅରେ ପାଣି ଅଛି", t: "kūare pāṇi achhi", e: "There is water in the well" },
          { n: "ଗାଁରେ ଜୀବନ ଶାନ୍ତିପୂର୍ଣ୍ଣ", t: "gāṁre jībana śāntipūrṇṇa", e: "Village life is peaceful" }
        ] },
      { id: "phrases", title: "Useful Phrases", icon: "💬",
        items: [
          { n: "ଶୁଣନ୍ତୁ", t: "śuṇantu", e: "Excuse me (to get attention)" },
          { n: "କିଛି ଅସୁବିଧା ନାହିଁ", t: "kichhi asubidhā nāhiṁ", e: "No problem" },
          { n: "ନିଶ୍ଚୟ", t: "niśchaya", e: "Of course" },
          { n: "ବୋଧହୁଏ", t: "bodhahue", e: "Maybe" },
          { n: "ମୁଁ ଜାଣେ", t: "muṁ jāṇe", e: "I know" },
          { n: "ମୁଁ ଜାଣେ ନାହିଁ", t: "muṁ jāṇe nāhiṁ", e: "I don't know" },
          { n: "ଯଥେଷ୍ଟ", t: "jatheshṭa", e: "Enough" },
          { n: "ଟିକେ", t: "ṭike", e: "A little" },
          { n: "ଗୋଟିଏ ମିନିଟ", t: "goṭie miniṭa", e: "One minute" },
          { n: "ଅଭିନନ୍ଦନ", t: "abhinandana", e: "Congratulations" },
          { n: "ଶୁଭ ରାତ୍ରି", t: "śubha rātri", e: "Good night" },
          { n: "ଯତ୍ନ ନିଅନ୍ତୁ", t: "jatna niantu", e: "Take care" }
        ],
        sentences: [
          { n: "ଆପଣ ଇଂରାଜୀ କୁହନ୍ତି କି?", t: "āpaṇa iṁrājī kuhanti ki?", e: "Do you speak English?" },
          { n: "ଆଉ ଥରେ କୁହନ୍ତୁ", t: "āu thare kuhantu", e: "Please say that again" },
          { n: "ଏହାର ଅର୍ଥ କ'ଣ?", t: "ehāra artha ka'ṇa?", e: "What does this mean?" },
          { n: "ମୁଁ ଟିକେ ଓଡ଼ିଆ କହେ", t: "muṁ ṭike oṛiā kahe", e: "I speak a little Odia" }
        ] }
    ],
    alphabet: {
      vowels: [["ଅ","a"],["ଆ","ā"],["ଇ","i"],["ଈ","ī"],["ଉ","u"],["ଊ","ū"],["ଋ","ru"],["ଏ","e"],["ଐ","ai"],["ଓ","o"],["ଔ","au"]],
      consonants: [["କ","ka"],["ଖ","kha"],["ଗ","ga"],["ଘ","gha"],["ଚ","cha"],["ଛ","chha"],["ଜ","ja"],["ଝ","jha"],["ଟ","ṭa"],["ଠ","ṭha"],["ଡ","ḍa"],["ଢ","ḍha"],["ଣ","ṇa"],["ତ","ta"],["ଥ","tha"],["ଦ","da"],["ଧ","dha"],["ନ","na"],["ପ","pa"],["ଫ","pha"],["ବ","ba"],["ଭ","bha"],["ମ","ma"],["ଯ","ja (ya)"],["ର","ra"],["ଲ","la"],["ଶ","śa"],["ଷ","sha"],["ସ","sa"],["ହ","ha"],["ଳ","ḷa"]]
    }
  },
  /*LANG ta*/
  ta: {
   "name": "Tamil",
   "native": "தமிழ்",
   "speech": "ta",
   "script": "Tamil",
   "region": "Tamil Nadu & Puducherry",
   "units": [
    {
     "id": "greet",
     "title": "Greetings",
     "icon": "🙏",
     "items": [
      {
       "n": "வணக்கம்",
       "t": "vaṇakkam",
       "e": "Hello"
      },
      {
       "n": "நன்றி",
       "t": "nandri",
       "e": "Thank you"
      },
      {
       "n": "ஆம்",
       "t": "ām",
       "e": "Yes"
      },
      {
       "n": "இல்லை",
       "t": "illai",
       "e": "No"
      },
      {
       "n": "தயவுசெய்து",
       "t": "tayavuseydhu",
       "e": "Please"
      },
      {
       "n": "மன்னிக்கவும்",
       "t": "mannikkavum",
       "e": "Sorry"
      },
      {
       "n": "நல்ல",
       "t": "nalla",
       "e": "Good"
      },
      {
       "n": "நண்பன்",
       "t": "naṇban",
       "e": "Friend"
      },
      {
       "n": "நல்வரவு",
       "t": "nalvaravu",
       "e": "Welcome"
      },
      {
       "n": "சரி",
       "t": "sari",
       "e": "Okay"
      },
      {
       "n": "போய் வருகிறேன்",
       "t": "pōy varugiṟēn",
       "e": "Goodbye (I'll be back)"
      },
      {
       "n": "கெட்ட",
       "t": "keṭṭa",
       "e": "Bad"
      },
      {
       "n": "பெயர்",
       "t": "peyar",
       "e": "Name"
      },
      {
       "n": "நான்",
       "t": "nān",
       "e": "I"
      },
      {
       "n": "நீங்கள்",
       "t": "nīngaḷ",
       "e": "You (respectful)"
      },
      {
       "n": "மிகவும்",
       "t": "migavum",
       "e": "Very"
      }
     ],
     "sentences": [
      {
       "n": "எப்படி இருக்கிறீர்கள்?",
       "t": "eppaḍi irukkiṟīrgaḷ?",
       "e": "How are you?"
      },
      {
       "n": "நான் நன்றாக இருக்கிறேன்",
       "t": "nān nandrāga irukkiṟēn",
       "e": "I am fine"
      },
      {
       "n": "உங்கள் பெயர் என்ன?",
       "t": "ungaḷ peyar enna?",
       "e": "What is your name?"
      },
      {
       "n": "என் பெயர் ரவி",
       "t": "en peyar Ravi",
       "e": "My name is Ravi"
      },
      {
       "n": "மிக்க நன்றி",
       "t": "mikka nandri",
       "e": "Thank you very much"
      },
      {
       "n": "உங்களைச் சந்தித்ததில் மகிழ்ச்சி",
       "t": "ungaḷaich sandhiththadhil magizhchchi",
       "e": "Nice to meet you"
      }
     ]
    },
    {
     "id": "family",
     "title": "Family",
     "icon": "👪",
     "items": [
      {
       "n": "அம்மா",
       "t": "ammā",
       "e": "Mother"
      },
      {
       "n": "அப்பா",
       "t": "appā",
       "e": "Father"
      },
      {
       "n": "அண்ணன்",
       "t": "aṇṇan",
       "e": "Elder brother"
      },
      {
       "n": "அக்கா",
       "t": "akkā",
       "e": "Elder sister"
      },
      {
       "n": "தம்பி",
       "t": "thambi",
       "e": "Younger brother"
      },
      {
       "n": "தங்கை",
       "t": "thangai",
       "e": "Younger sister"
      },
      {
       "n": "மகன்",
       "t": "magan",
       "e": "Son"
      },
      {
       "n": "மகள்",
       "t": "magaḷ",
       "e": "Daughter"
      },
      {
       "n": "பாட்டி",
       "t": "pāṭṭi",
       "e": "Grandmother"
      },
      {
       "n": "தாத்தா",
       "t": "thāththā",
       "e": "Grandfather"
      },
      {
       "n": "கணவன்",
       "t": "kaṇavan",
       "e": "Husband"
      },
      {
       "n": "மனைவி",
       "t": "manaivi",
       "e": "Wife"
      },
      {
       "n": "குழந்தை",
       "t": "kuzhandhai",
       "e": "Child"
      },
      {
       "n": "குடும்பம்",
       "t": "kuḍumbam",
       "e": "Family"
      },
      {
       "n": "மாமா",
       "t": "māmā",
       "e": "Uncle (mother's brother)"
      },
      {
       "n": "அத்தை",
       "t": "aththai",
       "e": "Aunt (father's sister)"
      }
     ],
     "sentences": [
      {
       "n": "இவர் என் அம்மா",
       "t": "ivar en ammā",
       "e": "This is my mother"
      },
      {
       "n": "என் அப்பா ஒரு ஆசிரியர்",
       "t": "en appā oru āsiriyar",
       "e": "My father is a teacher"
      },
      {
       "n": "எனக்கு ஒரு தங்கை இருக்கிறாள்",
       "t": "enakku oru thangai irukkiṟāḷ",
       "e": "I have one younger sister"
      },
      {
       "n": "என் குடும்பம் பெரியது",
       "t": "en kuḍumbam periyadhu",
       "e": "My family is big"
      },
      {
       "n": "என் தாத்தா கிராமத்தில் வசிக்கிறார்",
       "t": "en thāththā kirāmaththil vasikkiṟār",
       "e": "My grandfather lives in the village"
      }
     ]
    },
    {
     "id": "num",
     "title": "Numbers 1–20",
     "icon": "🔢",
     "items": [
      {
       "n": "ஒன்று",
       "t": "ondru",
       "e": "One (1)"
      },
      {
       "n": "இரண்டு",
       "t": "iraṇḍu",
       "e": "Two (2)"
      },
      {
       "n": "மூன்று",
       "t": "mūndru",
       "e": "Three (3)"
      },
      {
       "n": "நான்கு",
       "t": "nāngu",
       "e": "Four (4)"
      },
      {
       "n": "ஐந்து",
       "t": "aindhu",
       "e": "Five (5)"
      },
      {
       "n": "ஆறு",
       "t": "āṟu",
       "e": "Six (6)"
      },
      {
       "n": "ஏழு",
       "t": "ēzhu",
       "e": "Seven (7)"
      },
      {
       "n": "எட்டு",
       "t": "eṭṭu",
       "e": "Eight (8)"
      },
      {
       "n": "ஒன்பது",
       "t": "onbadhu",
       "e": "Nine (9)"
      },
      {
       "n": "பத்து",
       "t": "paththu",
       "e": "Ten (10)"
      },
      {
       "n": "பதினொன்று",
       "t": "padhinondru",
       "e": "Eleven (11)"
      },
      {
       "n": "பன்னிரண்டு",
       "t": "panniraṇḍu",
       "e": "Twelve (12)"
      },
      {
       "n": "பதிமூன்று",
       "t": "padhimūndru",
       "e": "Thirteen (13)"
      },
      {
       "n": "பதினான்கு",
       "t": "padhinānku",
       "e": "Fourteen (14)"
      },
      {
       "n": "பதினைந்து",
       "t": "padhinaindhu",
       "e": "Fifteen (15)"
      },
      {
       "n": "பதினாறு",
       "t": "padhināṟu",
       "e": "Sixteen (16)"
      },
      {
       "n": "பதினேழு",
       "t": "padhinēzhu",
       "e": "Seventeen (17)"
      },
      {
       "n": "பதினெட்டு",
       "t": "padhineṭṭu",
       "e": "Eighteen (18)"
      },
      {
       "n": "பத்தொன்பது",
       "t": "paththonbadhu",
       "e": "Nineteen (19)"
      },
      {
       "n": "இருபது",
       "t": "irubadhu",
       "e": "Twenty (20)"
      }
     ],
     "sentences": [
      {
       "n": "என்னிடம் இரண்டு புத்தகங்கள் உள்ளன",
       "t": "ennidam iraṇḍu puththagangaḷ uḷḷana",
       "e": "I have two books"
      },
      {
       "n": "எனக்கு இருபது வயது",
       "t": "enakku irubadhu vayadhu",
       "e": "I am twenty years old"
      },
      {
       "n": "எனக்கு ஐந்து வாழைப்பழங்கள் கொடுங்கள்",
       "t": "enakku aindhu vāzhaippazhangaḷ koḍungaḷ",
       "e": "Give me five bananas"
      },
      {
       "n": "என் வீட்டில் நான்கு பேர் இருக்கிறார்கள்",
       "t": "en vīṭṭil nānku pēr irukkiṟārgaḷ",
       "e": "There are four people in my house"
      }
     ]
    },
    {
     "id": "food",
     "title": "Food & Drink",
     "icon": "🍛",
     "items": [
      {
       "n": "தண்ணீர்",
       "t": "thaṇṇīr",
       "e": "Water"
      },
      {
       "n": "சாதம்",
       "t": "sādham",
       "e": "Rice"
      },
      {
       "n": "பால்",
       "t": "pāl",
       "e": "Milk"
      },
      {
       "n": "பழம்",
       "t": "pazham",
       "e": "Fruit"
      },
      {
       "n": "வாழைப்பழம்",
       "t": "vāzhaippazham",
       "e": "Banana"
      },
      {
       "n": "மாம்பழம்",
       "t": "māmbazham",
       "e": "Mango"
      },
      {
       "n": "தேநீர்",
       "t": "thēnīr",
       "e": "Tea"
      },
      {
       "n": "உப்பு",
       "t": "uppu",
       "e": "Salt"
      },
      {
       "n": "காய்கறிகள்",
       "t": "kāykaṟigaḷ",
       "e": "Vegetables"
      },
      {
       "n": "குழம்பு",
       "t": "kuzhambu",
       "e": "Curry"
      },
      {
       "n": "முட்டை",
       "t": "muṭṭai",
       "e": "Egg"
      },
      {
       "n": "மீன்",
       "t": "mīn",
       "e": "Fish"
      },
      {
       "n": "சர்க்கரை",
       "t": "sarkkarai",
       "e": "Sugar"
      },
      {
       "n": "காபி",
       "t": "kāpi",
       "e": "Coffee"
      },
      {
       "n": "தயிர்",
       "t": "thayir",
       "e": "Curd"
      },
      {
       "n": "பருப்பு",
       "t": "paruppu",
       "e": "Dal (lentils)"
      }
     ],
     "sentences": [
      {
       "n": "நான் தண்ணீர் குடிக்கிறேன்",
       "t": "nān thaṇṇīr kuḍikkiṟēn",
       "e": "I drink water"
      },
      {
       "n": "நான் சாதம் சாப்பிடுகிறேன்",
       "t": "nān sādham sāppiḍugiṟēn",
       "e": "I eat rice"
      },
      {
       "n": "எனக்கு தேநீர் வேண்டும்",
       "t": "enakku thēnīr vēṇḍum",
       "e": "I want tea"
      },
      {
       "n": "எனக்கு மீன் பிடிக்கும்",
       "t": "enakku mīn piḍikkum",
       "e": "I like fish"
      },
      {
       "n": "சாப்பாடு சுவையாக இருக்கிறது",
       "t": "sāppāḍu suvaiyāga irukkiṟadhu",
       "e": "The food is tasty"
      },
      {
       "n": "எனக்குப் பசிக்கிறது",
       "t": "enakkup pasikkiṟadhu",
       "e": "I am hungry"
      }
     ]
    },
    {
     "id": "color",
     "title": "Colours & Describing",
     "icon": "🎨",
     "items": [
      {
       "n": "சிவப்பு",
       "t": "sivappu",
       "e": "Red"
      },
      {
       "n": "பச்சை",
       "t": "pachchai",
       "e": "Green"
      },
      {
       "n": "வெள்ளை",
       "t": "veḷḷai",
       "e": "White"
      },
      {
       "n": "கருப்பு",
       "t": "karuppu",
       "e": "Black"
      },
      {
       "n": "மஞ்சள்",
       "t": "manjaḷ",
       "e": "Yellow"
      },
      {
       "n": "நீலம்",
       "t": "nīlam",
       "e": "Blue"
      },
      {
       "n": "ஆரஞ்சு",
       "t": "āranju",
       "e": "Orange"
      },
      {
       "n": "இளஞ்சிவப்பு",
       "t": "iḷanjivappu",
       "e": "Pink"
      },
      {
       "n": "நிறம்",
       "t": "niṟam",
       "e": "Colour"
      },
      {
       "n": "அழகான",
       "t": "azhagāna",
       "e": "Beautiful"
      },
      {
       "n": "பெரிய",
       "t": "periya",
       "e": "Big"
      },
      {
       "n": "சிறிய",
       "t": "siṟiya",
       "e": "Small"
      },
      {
       "n": "புதிய",
       "t": "pudhiya",
       "e": "New"
      },
      {
       "n": "பழைய",
       "t": "pazhaiya",
       "e": "Old"
      },
      {
       "n": "சூடான",
       "t": "sūḍāna",
       "e": "Hot"
      },
      {
       "n": "குளிர்ந்த",
       "t": "kuḷirndha",
       "e": "Cold"
      }
     ],
     "sentences": [
      {
       "n": "பால் வெள்ளையாக இருக்கும்",
       "t": "pāl veḷḷaiyāga irukkum",
       "e": "Milk is white"
      },
      {
       "n": "மரம் பச்சையாக இருக்கிறது",
       "t": "maram pachchaiyāga irukkiṟadhu",
       "e": "The tree is green"
      },
      {
       "n": "தேநீர் சூடாக இருக்கிறது",
       "t": "thēnīr sūḍāga irukkiṟadhu",
       "e": "The tea is hot"
      },
      {
       "n": "பால் குளிர்ச்சியாக இருக்கிறது",
       "t": "pāl kuḷirchchiyāga irukkiṟadhu",
       "e": "The milk is cold"
      },
      {
       "n": "இது ஒரு பெரிய வீடு",
       "t": "idhu oru periya vīḍu",
       "e": "This is a big house"
      }
     ]
    },
    {
     "id": "around",
     "title": "Around Us",
     "icon": "🏡",
     "items": [
      {
       "n": "வீடு",
       "t": "vīḍu",
       "e": "House"
      },
      {
       "n": "பள்ளி",
       "t": "paḷḷi",
       "e": "School"
      },
      {
       "n": "புத்தகம்",
       "t": "puththagam",
       "e": "Book"
      },
      {
       "n": "நாய்",
       "t": "nāy",
       "e": "Dog"
      },
      {
       "n": "பூனை",
       "t": "pūnai",
       "e": "Cat"
      },
      {
       "n": "பசு",
       "t": "pasu",
       "e": "Cow"
      },
      {
       "n": "மரம்",
       "t": "maram",
       "e": "Tree"
      },
      {
       "n": "சூரியன்",
       "t": "sūriyan",
       "e": "Sun"
      },
      {
       "n": "நிலா",
       "t": "nilā",
       "e": "Moon"
      },
      {
       "n": "பூ",
       "t": "pū",
       "e": "Flower"
      },
      {
       "n": "நதி",
       "t": "nadhi",
       "e": "River"
      },
      {
       "n": "கிராமம்",
       "t": "kirāmam",
       "e": "Village"
      },
      {
       "n": "சாலை",
       "t": "sālai",
       "e": "Road"
      },
      {
       "n": "பறவை",
       "t": "paṟavai",
       "e": "Bird"
      },
      {
       "n": "மழை",
       "t": "mazhai",
       "e": "Rain"
      },
      {
       "n": "கதவு",
       "t": "kadhavu",
       "e": "Door"
      }
     ],
     "sentences": [
      {
       "n": "இது என் வீடு",
       "t": "idhu en vīḍu",
       "e": "This is my house"
      },
      {
       "n": "நாய் பெரியது",
       "t": "nāy periyadhu",
       "e": "The dog is big"
      },
      {
       "n": "நான் பள்ளிக்குச் செல்கிறேன்",
       "t": "nān paḷḷikkuch selgiṟēn",
       "e": "I go to school"
      },
      {
       "n": "மழை பெய்கிறது",
       "t": "mazhai peygiṟadhu",
       "e": "It is raining"
      },
      {
       "n": "பறவை மரத்தின் மேல் இருக்கிறது",
       "t": "paṟavai maraththin mēl irukkiṟadhu",
       "e": "The bird is on the tree"
      },
      {
       "n": "பூ அழகாக இருக்கிறது",
       "t": "pū azhagāga irukkiṟadhu",
       "e": "The flower is beautiful"
      }
     ]
    },
    {
     "id": "time",
     "title": "Time",
     "icon": "⏰",
     "items": [
      {
       "n": "இன்று",
       "t": "indru",
       "e": "Today"
      },
      {
       "n": "நாளை",
       "t": "nāḷai",
       "e": "Tomorrow"
      },
      {
       "n": "நேற்று",
       "t": "nētru",
       "e": "Yesterday"
      },
      {
       "n": "காலை",
       "t": "kālai",
       "e": "Morning"
      },
      {
       "n": "இரவு",
       "t": "iravu",
       "e": "Night"
      },
      {
       "n": "நாள்",
       "t": "nāḷ",
       "e": "Day"
      },
      {
       "n": "இப்போது",
       "t": "ippōdhu",
       "e": "Now"
      },
      {
       "n": "பிறகு",
       "t": "piṟagu",
       "e": "Later"
      },
      {
       "n": "வாரம்",
       "t": "vāram",
       "e": "Week"
      },
      {
       "n": "மாதம்",
       "t": "mādham",
       "e": "Month"
      },
      {
       "n": "வருடம்",
       "t": "varuḍam",
       "e": "Year"
      },
      {
       "n": "மாலை",
       "t": "mālai",
       "e": "Evening"
      },
      {
       "n": "மதியம்",
       "t": "madhiyam",
       "e": "Afternoon"
      },
      {
       "n": "நேரம்",
       "t": "nēram",
       "e": "Time"
      },
      {
       "n": "எப்போதும்",
       "t": "eppōdhum",
       "e": "Always"
      },
      {
       "n": "எப்போது?",
       "t": "eppōdhu?",
       "e": "When?"
      }
     ],
     "sentences": [
      {
       "n": "நாளை சந்திப்போம்",
       "t": "nāḷai sandhippōm",
       "e": "See you tomorrow"
      },
      {
       "n": "நான் இப்போது போகிறேன்",
       "t": "nān ippōdhu pōgiṟēn",
       "e": "I am going now"
      },
      {
       "n": "மணி என்ன?",
       "t": "maṇi enna?",
       "e": "What time is it?"
      },
      {
       "n": "மாலையில் வாருங்கள்",
       "t": "mālaiyil vārungaḷ",
       "e": "Come in the evening"
      },
      {
       "n": "நேற்று மழை பெய்தது",
       "t": "nētru mazhai peydhadhu",
       "e": "It rained yesterday"
      }
     ]
    },
    {
     "id": "body",
     "title": "Body & Health",
     "icon": "🩺",
     "items": [
      {
       "n": "தலை",
       "t": "thalai",
       "e": "Head"
      },
      {
       "n": "கண்",
       "t": "kaṇ",
       "e": "Eye"
      },
      {
       "n": "காது",
       "t": "kādhu",
       "e": "Ear"
      },
      {
       "n": "மூக்கு",
       "t": "mūkku",
       "e": "Nose"
      },
      {
       "n": "வாய்",
       "t": "vāy",
       "e": "Mouth"
      },
      {
       "n": "பல்",
       "t": "pal",
       "e": "Tooth"
      },
      {
       "n": "கை",
       "t": "kai",
       "e": "Hand"
      },
      {
       "n": "கால்",
       "t": "kāl",
       "e": "Leg"
      },
      {
       "n": "முடி",
       "t": "muḍi",
       "e": "Hair"
      },
      {
       "n": "முகம்",
       "t": "mugam",
       "e": "Face"
      },
      {
       "n": "வயிறு",
       "t": "vayiṟu",
       "e": "Stomach"
      },
      {
       "n": "விரல்",
       "t": "viral",
       "e": "Finger"
      },
      {
       "n": "இதயம்",
       "t": "idhayam",
       "e": "Heart"
      },
      {
       "n": "முதுகு",
       "t": "mudhugu",
       "e": "Back (of body)"
      },
      {
       "n": "உடல்",
       "t": "uḍal",
       "e": "Body"
      },
      {
       "n": "வலி",
       "t": "vali",
       "e": "Pain"
      }
     ],
     "sentences": [
      {
       "n": "எனக்குத் தலைவலி",
       "t": "enakkuth thalaivali",
       "e": "I have a headache"
      },
      {
       "n": "கைகளைக் கழுவுங்கள்",
       "t": "kaigaḷaik kazhuvungaḷ",
       "e": "Wash your hands"
      },
      {
       "n": "எனக்கு வயிறு வலிக்கிறது",
       "t": "enakku vayiṟu valikkiṟadhu",
       "e": "My stomach hurts"
      },
      {
       "n": "கண்களை மூடுங்கள்",
       "t": "kaṇgaḷai mūḍungaḷ",
       "e": "Close your eyes"
      },
      {
       "n": "எனக்கு உடம்பு சரியில்லை",
       "t": "enakku uḍambu sariyillai",
       "e": "I am not well"
      }
     ]
    },
    {
     "id": "act",
     "title": "Everyday Actions",
     "icon": "🏃",
     "items": [
      {
       "n": "சாப்பிடு",
       "t": "sāppiḍu",
       "e": "Eat"
      },
      {
       "n": "குடி",
       "t": "kuḍi",
       "e": "Drink"
      },
      {
       "n": "போ",
       "t": "pō",
       "e": "Go"
      },
      {
       "n": "வா",
       "t": "vā",
       "e": "Come"
      },
      {
       "n": "பார்",
       "t": "pār",
       "e": "See"
      },
      {
       "n": "படி",
       "t": "paḍi",
       "e": "Read"
      },
      {
       "n": "எழுது",
       "t": "ezhudhu",
       "e": "Write"
      },
      {
       "n": "பேசு",
       "t": "pēsu",
       "e": "Speak"
      },
      {
       "n": "கேள்",
       "t": "kēḷ",
       "e": "Listen"
      },
      {
       "n": "தூங்கு",
       "t": "thūngu",
       "e": "Sleep"
      },
      {
       "n": "உட்கார்",
       "t": "uṭkār",
       "e": "Sit"
      },
      {
       "n": "நில்",
       "t": "nil",
       "e": "Stand"
      },
      {
       "n": "கொடு",
       "t": "koḍu",
       "e": "Give"
      },
      {
       "n": "எடு",
       "t": "eḍu",
       "e": "Take"
      },
      {
       "n": "கற்றுக்கொள்",
       "t": "kaṭṟukkoḷ",
       "e": "Learn"
      },
      {
       "n": "விளையாடு",
       "t": "viḷaiyāḍu",
       "e": "Play"
      }
     ],
     "sentences": [
      {
       "n": "நான் தமிழ் கற்றுக்கொள்கிறேன்",
       "t": "nān Thamizh kaṭṟukkoḷgiṟēn",
       "e": "I am learning Tamil"
      },
      {
       "n": "தயவுசெய்து உட்காருங்கள்",
       "t": "tayavuseydhu uṭkārungaḷ",
       "e": "Please sit"
      },
      {
       "n": "மெதுவாகப் பேசுங்கள்",
       "t": "medhuvāgap pēsungaḷ",
       "e": "Speak slowly"
      },
      {
       "n": "குழந்தைகள் விளையாடுகிறார்கள்",
       "t": "kuzhandhaigaḷ viḷaiyāḍugiṟārgaḷ",
       "e": "The children are playing"
      },
      {
       "n": "நான் ஒரு புத்தகம் படிக்கிறேன்",
       "t": "nān oru puththagam paḍikkiṟēn",
       "e": "I read a book"
      },
      {
       "n": "எனக்குப் புரியவில்லை",
       "t": "enakkup puriyavillai",
       "e": "I don't understand"
      }
     ]
    },
    {
     "id": "place",
     "title": "Places & Directions",
     "icon": "🧭",
     "items": [
      {
       "n": "மருத்துவமனை",
       "t": "maruththuvamanai",
       "e": "Hospital"
      },
      {
       "n": "கடை",
       "t": "kaḍai",
       "e": "Shop"
      },
      {
       "n": "சந்தை",
       "t": "sandhai",
       "e": "Market"
      },
      {
       "n": "கோயில்",
       "t": "kōyil",
       "e": "Temple"
      },
      {
       "n": "நிலையம்",
       "t": "nilaiyam",
       "e": "Station"
      },
      {
       "n": "பேருந்து",
       "t": "pērundhu",
       "e": "Bus"
      },
      {
       "n": "ரயில்",
       "t": "rayil",
       "e": "Train"
      },
      {
       "n": "நகரம்",
       "t": "nagaram",
       "e": "City"
      },
      {
       "n": "இங்கே",
       "t": "ingē",
       "e": "Here"
      },
      {
       "n": "அங்கே",
       "t": "angē",
       "e": "There"
      },
      {
       "n": "வலது",
       "t": "valadhu",
       "e": "Right (direction)"
      },
      {
       "n": "இடது",
       "t": "iḍadhu",
       "e": "Left"
      },
      {
       "n": "அருகில்",
       "t": "arugil",
       "e": "Near"
      },
      {
       "n": "தூரம்",
       "t": "thūram",
       "e": "Far"
      },
      {
       "n": "நேராக",
       "t": "nērāga",
       "e": "Straight"
      },
      {
       "n": "எங்கே?",
       "t": "engē?",
       "e": "Where?"
      }
     ],
     "sentences": [
      {
       "n": "மருத்துவமனை எங்கே இருக்கிறது?",
       "t": "maruththuvamanai engē irukkiṟadhu?",
       "e": "Where is the hospital?"
      },
      {
       "n": "வலது பக்கம் திரும்புங்கள்",
       "t": "valadhu pakkam thirumbungaḷ",
       "e": "Turn right"
      },
      {
       "n": "நேராகச் செல்லுங்கள்",
       "t": "nērāgach sellungaḷ",
       "e": "Go straight"
      },
      {
       "n": "கடை அருகில் இருக்கிறது",
       "t": "kaḍai arugil irukkiṟadhu",
       "e": "The shop is nearby"
      },
      {
       "n": "பேருந்து எப்போது வரும்?",
       "t": "pērundhu eppōdhu varum?",
       "e": "When will the bus come?"
      }
     ]
    },
    {
     "id": "shop",
     "title": "Shopping & Questions",
     "icon": "🛍️",
     "items": [
      {
       "n": "எவ்வளவு?",
       "t": "evvaḷavu?",
       "e": "How much?"
      },
      {
       "n": "பணம்",
       "t": "paṇam",
       "e": "Money"
      },
      {
       "n": "ரூபாய்",
       "t": "rūbāy",
       "e": "Rupee"
      },
      {
       "n": "விலை",
       "t": "vilai",
       "e": "Price"
      },
      {
       "n": "மலிவு",
       "t": "malivu",
       "e": "Cheap"
      },
      {
       "n": "விலையுயர்ந்த",
       "t": "vilaiyuyarndha",
       "e": "Expensive"
      },
      {
       "n": "வாங்கு",
       "t": "vāngu",
       "e": "Buy"
      },
      {
       "n": "விற்",
       "t": "viṟ",
       "e": "Sell"
      },
      {
       "n": "என்ன?",
       "t": "enna?",
       "e": "What?"
      },
      {
       "n": "யார்?",
       "t": "yār?",
       "e": "Who?"
      },
      {
       "n": "ஏன்?",
       "t": "ēn?",
       "e": "Why?"
      },
      {
       "n": "எப்படி?",
       "t": "eppaḍi?",
       "e": "How?"
      },
      {
       "n": "எது?",
       "t": "edhu?",
       "e": "Which?"
      },
      {
       "n": "பை",
       "t": "pai",
       "e": "Bag"
      },
      {
       "n": "துணிகள்",
       "t": "thuṇigaḷ",
       "e": "Clothes"
      },
      {
       "n": "இன்னும்",
       "t": "innum",
       "e": "More"
      }
     ],
     "sentences": [
      {
       "n": "இது எவ்வளவு?",
       "t": "idhu evvaḷavu?",
       "e": "How much is this?"
      },
      {
       "n": "இது மிகவும் விலை அதிகம்",
       "t": "idhu migavum vilai adhigam",
       "e": "This is too expensive"
      },
      {
       "n": "கொஞ்சம் குறைத்துக் கொடுங்கள்",
       "t": "konjam kuṟaiththuk koḍungaḷ",
       "e": "Reduce it a little"
      },
      {
       "n": "நான் துணிகள் வாங்க வேண்டும்",
       "t": "nān thuṇigaḷ vānga vēṇḍum",
       "e": "I want to buy clothes"
      },
      {
       "n": "அவன் யார்?",
       "t": "avan yār?",
       "e": "Who is he?"
      }
     ]
    },
    {
     "id": "animals",
     "title": "Animals",
     "icon": "🐘",
     "items": [
      {
       "n": "யானை",
       "t": "yānai",
       "e": "Elephant"
      },
      {
       "n": "குதிரை",
       "t": "kudhirai",
       "e": "Horse"
      },
      {
       "n": "சிங்கம்",
       "t": "singam",
       "e": "Lion"
      },
      {
       "n": "புலி",
       "t": "puli",
       "e": "Tiger"
      },
      {
       "n": "குரங்கு",
       "t": "kurangu",
       "e": "Monkey"
      },
      {
       "n": "ஆடு",
       "t": "āḍu",
       "e": "Goat"
      },
      {
       "n": "எருமை",
       "t": "erumai",
       "e": "Buffalo"
      },
      {
       "n": "பாம்பு",
       "t": "pāmbu",
       "e": "Snake"
      },
      {
       "n": "எலி",
       "t": "eli",
       "e": "Rat"
      },
      {
       "n": "கோழி",
       "t": "kōzhi",
       "e": "Hen"
      },
      {
       "n": "காகம்",
       "t": "kāgam",
       "e": "Crow"
      },
      {
       "n": "மயில்",
       "t": "mayil",
       "e": "Peacock"
      }
     ],
     "sentences": [
      {
       "n": "யானை மிகவும் பெரியது",
       "t": "yānai migavum periyadhu",
       "e": "The elephant is very big"
      },
      {
       "n": "குரங்கு மரத்தின் மேல் இருக்கிறது",
       "t": "kurangu maraththin mēl irukkiṟadhu",
       "e": "The monkey is on the tree"
      },
      {
       "n": "எனக்குப் பாம்பு என்றால் பயம்",
       "t": "enakkup pāmbu endrāl bayam",
       "e": "I am afraid of snakes"
      },
      {
       "n": "மயில் ஆடுகிறது",
       "t": "mayil āḍugiṟadhu",
       "e": "The peacock is dancing"
      }
     ]
    },
    {
     "id": "fruits",
     "title": "Fruits",
     "icon": "🍎",
     "items": [
      {
       "n": "ஆப்பிள்",
       "t": "āppiḷ",
       "e": "Apple"
      },
      {
       "n": "திராட்சை",
       "t": "thirāṭchai",
       "e": "Grapes"
      },
      {
       "n": "தேங்காய்",
       "t": "thēngāy",
       "e": "Coconut"
      },
      {
       "n": "பலாப்பழம்",
       "t": "palāppazham",
       "e": "Jackfruit"
      },
      {
       "n": "கொய்யா",
       "t": "koyyā",
       "e": "Guava"
      },
      {
       "n": "பப்பாளி",
       "t": "pappāḷi",
       "e": "Papaya"
      },
      {
       "n": "மாதுளை",
       "t": "mādhuḷai",
       "e": "Pomegranate"
      },
      {
       "n": "தர்பூசணி",
       "t": "tharpūsaṇi",
       "e": "Watermelon"
      },
      {
       "n": "எலுமிச்சை",
       "t": "elumichchai",
       "e": "Lemon"
      },
      {
       "n": "அன்னாசி",
       "t": "annāsi",
       "e": "Pineapple"
      },
      {
       "n": "புளி",
       "t": "puḷi",
       "e": "Tamarind"
      },
      {
       "n": "சாத்துக்குடி",
       "t": "sāththukkuḍi",
       "e": "Sweet lime (mosambi)"
      }
     ],
     "sentences": [
      {
       "n": "எனக்கு மாம்பழம் பிடிக்கும்",
       "t": "enakku māmbazham piḍikkum",
       "e": "I like mangoes"
      },
      {
       "n": "இந்த ஆப்பிள் இனிப்பாக இருக்கிறது",
       "t": "indha āppiḷ inippāga irukkiṟadhu",
       "e": "This apple is sweet"
      },
      {
       "n": "எலுமிச்சை புளிப்பாக இருக்கிறது",
       "t": "elumichchai puḷippāga irukkiṟadhu",
       "e": "The lemon is sour"
      },
      {
       "n": "எனக்கு இளநீர் கொடுங்கள்",
       "t": "enakku iḷanīr koḍungaḷ",
       "e": "Give me coconut water"
      }
     ]
    },
    {
     "id": "veg",
     "title": "Vegetables",
     "icon": "🥕",
     "items": [
      {
       "n": "உருளைக்கிழங்கு",
       "t": "uruḷaikkizhangu",
       "e": "Potato"
      },
      {
       "n": "வெங்காயம்",
       "t": "vengāyam",
       "e": "Onion"
      },
      {
       "n": "தக்காளி",
       "t": "thakkāḷi",
       "e": "Tomato"
      },
      {
       "n": "கத்தரிக்காய்",
       "t": "kaththarikkāy",
       "e": "Brinjal"
      },
      {
       "n": "வெண்டைக்காய்",
       "t": "veṇḍaikkāy",
       "e": "Okra (lady's finger)"
      },
      {
       "n": "கேரட்",
       "t": "kēraṭ",
       "e": "Carrot"
      },
      {
       "n": "முட்டைக்கோஸ்",
       "t": "muṭṭaikkōs",
       "e": "Cabbage"
      },
      {
       "n": "காலிஃப்ளவர்",
       "t": "kāliflavar",
       "e": "Cauliflower"
      },
      {
       "n": "பச்சை மிளகாய்",
       "t": "pachchai miḷagāy",
       "e": "Green chilli"
      },
      {
       "n": "பூண்டு",
       "t": "pūṇḍu",
       "e": "Garlic"
      },
      {
       "n": "இஞ்சி",
       "t": "inji",
       "e": "Ginger"
      },
      {
       "n": "கீரை",
       "t": "kīrai",
       "e": "Spinach"
      }
     ],
     "sentences": [
      {
       "n": "எனக்கு ஒரு கிலோ வெங்காயம் வேண்டும்",
       "t": "enakku oru kilō vengāyam vēṇḍum",
       "e": "I need one kilo of onions"
      },
      {
       "n": "தக்காளிகள் சிவப்பாக இருக்கின்றன",
       "t": "thakkāḷigaḷ sivappāga irukkindrana",
       "e": "The tomatoes are red"
      },
      {
       "n": "மிளகாய் மிகவும் காரமாக இருக்கிறது",
       "t": "miḷagāy migavum kāramāga irukkiṟadhu",
       "e": "The chilli is very spicy"
      },
      {
       "n": "கத்தரிக்காய் குழம்பு சுவையாக இருக்கிறது",
       "t": "kaththarikkāy kuzhambu suvaiyāga irukkiṟadhu",
       "e": "The brinjal curry is tasty"
      }
     ]
    },
    {
     "id": "home",
     "title": "House & Home",
     "icon": "🛋️",
     "items": [
      {
       "n": "அறை",
       "t": "aṟai",
       "e": "Room"
      },
      {
       "n": "ஜன்னல்",
       "t": "jannal",
       "e": "Window"
      },
      {
       "n": "சுவர்",
       "t": "suvar",
       "e": "Wall"
      },
      {
       "n": "கூரை",
       "t": "kūrai",
       "e": "Roof"
      },
      {
       "n": "சமையலறை",
       "t": "samaiyalaṟai",
       "e": "Kitchen"
      },
      {
       "n": "படுக்கை",
       "t": "paḍukkai",
       "e": "Bed"
      },
      {
       "n": "நாற்காலி",
       "t": "nāṟkāli",
       "e": "Chair"
      },
      {
       "n": "மேசை",
       "t": "mēsai",
       "e": "Table"
      },
      {
       "n": "விளக்கு",
       "t": "viḷakku",
       "e": "Lamp"
      },
      {
       "n": "மின்விசிறி",
       "t": "minvisiṟi",
       "e": "Fan"
      },
      {
       "n": "சாவி",
       "t": "sāvi",
       "e": "Key"
      },
      {
       "n": "குளியலறை",
       "t": "kuḷiyalaṟai",
       "e": "Bathroom"
      }
     ],
     "sentences": [
      {
       "n": "ஜன்னலைத் திறங்கள்",
       "t": "jannalaith thiṟangaḷ",
       "e": "Open the window"
      },
      {
       "n": "கதவை மூடுங்கள்",
       "t": "kadhavai mūḍungaḷ",
       "e": "Close the door"
      },
      {
       "n": "அம்மா சமையலறையில் இருக்கிறார்",
       "t": "ammā samaiyalaṟaiyil irukkiṟār",
       "e": "Mother is in the kitchen"
      },
      {
       "n": "சாவி எங்கே?",
       "t": "sāvi engē?",
       "e": "Where is the key?"
      }
     ]
    },
    {
     "id": "kitchen",
     "title": "Kitchen & Cooking",
     "icon": "🍳",
     "items": [
      {
       "n": "எண்ணெய்",
       "t": "eṇṇey",
       "e": "Oil"
      },
      {
       "n": "நெய்",
       "t": "ney",
       "e": "Ghee"
      },
      {
       "n": "மாவு",
       "t": "māvu",
       "e": "Flour"
      },
      {
       "n": "மிளகாய்த் தூள்",
       "t": "miḷagāyth thūḷ",
       "e": "Chilli powder"
      },
      {
       "n": "தட்டு",
       "t": "thaṭṭu",
       "e": "Plate"
      },
      {
       "n": "டம்ளர்",
       "t": "ṭamḷar",
       "e": "Glass"
      },
      {
       "n": "கரண்டி",
       "t": "karaṇḍi",
       "e": "Spoon"
      },
      {
       "n": "கத்தி",
       "t": "kaththi",
       "e": "Knife"
      },
      {
       "n": "பாத்திரம்",
       "t": "pāththiram",
       "e": "Pot (vessel)"
      },
      {
       "n": "அடுப்பு",
       "t": "aḍuppu",
       "e": "Stove"
      },
      {
       "n": "சமை",
       "t": "samai",
       "e": "Cook (verb)"
      },
      {
       "n": "சப்பாத்தி",
       "t": "chappāththi",
       "e": "Roti (bread)"
      }
     ],
     "sentences": [
      {
       "n": "அம்மா சமைக்கிறார்",
       "t": "ammā samaikkiṟār",
       "e": "Mother is cooking"
      },
      {
       "n": "ஒரு டம்ளர் தண்ணீர் கொடுங்கள்",
       "t": "oru ṭamḷar thaṇṇīr koḍungaḷ",
       "e": "Give me a glass of water"
      },
      {
       "n": "சாப்பாடு தயார்",
       "t": "sāppāḍu thayār",
       "e": "The food is ready"
      },
      {
       "n": "தட்டுகளைக் கழுவுங்கள்",
       "t": "thaṭṭugaḷaik kazhuvungaḷ",
       "e": "Wash the plates"
      }
     ]
    },
    {
     "id": "wear",
     "title": "Clothes & Jewellery",
     "icon": "👗",
     "items": [
      {
       "n": "புடவை",
       "t": "puḍavai",
       "e": "Saree"
      },
      {
       "n": "சட்டை",
       "t": "saṭṭai",
       "e": "Shirt"
      },
      {
       "n": "வேட்டி",
       "t": "vēṭṭi",
       "e": "Dhoti"
      },
      {
       "n": "செருப்பு",
       "t": "seruppu",
       "e": "Sandals"
      },
      {
       "n": "ஷூ",
       "t": "shū",
       "e": "Shoes"
      },
      {
       "n": "தொப்பி",
       "t": "thoppi",
       "e": "Cap"
      },
      {
       "n": "வளையல்",
       "t": "vaḷaiyal",
       "e": "Bangles"
      },
      {
       "n": "மோதிரம்",
       "t": "mōdhiram",
       "e": "Ring"
      },
      {
       "n": "கழுத்தணி",
       "t": "kazhuththaṇi",
       "e": "Necklace"
      },
      {
       "n": "தங்கம்",
       "t": "thangam",
       "e": "Gold"
      },
      {
       "n": "வெள்ளி",
       "t": "veḷḷi",
       "e": "Silver"
      },
      {
       "n": "அணி",
       "t": "aṇi",
       "e": "Wear"
      }
     ],
     "sentences": [
      {
       "n": "அவள் புடவை கட்டியிருக்கிறாள்",
       "t": "avaḷ puḍavai kaṭṭiyirukkiṟāḷ",
       "e": "She is wearing a saree"
      },
      {
       "n": "இந்தச் சட்டை புதியது",
       "t": "indhach saṭṭai pudhiyadhu",
       "e": "This shirt is new"
      },
      {
       "n": "இது தங்க மோதிரம்",
       "t": "idhu thanga mōdhiram",
       "e": "This is a gold ring"
      },
      {
       "n": "செருப்பைக் கழற்றுங்கள்",
       "t": "seruppaik kazhaṟṟungaḷ",
       "e": "Take off your footwear"
      }
     ]
    },
    {
     "id": "weather",
     "title": "Weather & Seasons",
     "icon": "🌦️",
     "items": [
      {
       "n": "வானிலை",
       "t": "vānilai",
       "e": "Weather"
      },
      {
       "n": "காற்று",
       "t": "kāṭṟu",
       "e": "Wind"
      },
      {
       "n": "மேகம்",
       "t": "mēgam",
       "e": "Cloud"
      },
      {
       "n": "வானம்",
       "t": "vānam",
       "e": "Sky"
      },
      {
       "n": "நட்சத்திரம்",
       "t": "naṭchaththiram",
       "e": "Star"
      },
      {
       "n": "கோடைக்காலம்",
       "t": "kōḍaikkālam",
       "e": "Summer"
      },
      {
       "n": "குளிர்காலம்",
       "t": "kuḷirkālam",
       "e": "Winter"
      },
      {
       "n": "மழைக்காலம்",
       "t": "mazhaikkālam",
       "e": "Rainy season"
      },
      {
       "n": "மின்னல்",
       "t": "minnal",
       "e": "Lightning"
      },
      {
       "n": "இடி",
       "t": "iḍi",
       "e": "Thunder"
      },
      {
       "n": "புயல்",
       "t": "puyal",
       "e": "Storm (cyclone)"
      },
      {
       "n": "பனிமூட்டம்",
       "t": "panimūṭṭam",
       "e": "Fog"
      }
     ],
     "sentences": [
      {
       "n": "இன்று மிகவும் வெயிலாக இருக்கிறது",
       "t": "indru migavum veyilāga irukkiṟadhu",
       "e": "It is very hot today"
      },
      {
       "n": "வானம் நீலமாக இருக்கிறது",
       "t": "vānam nīlamāga irukkiṟadhu",
       "e": "The sky is blue"
      },
      {
       "n": "குளிர்ந்த காற்று வீசுகிறது",
       "t": "kuḷirndha kāṭṟu vīsugiṟadhu",
       "e": "A cold wind is blowing"
      },
      {
       "n": "நாளை மழை பெய்யும்",
       "t": "nāḷai mazhai peyyum",
       "e": "It will rain tomorrow"
      }
     ]
    },
    {
     "id": "days",
     "title": "Days of the Week",
     "icon": "📅",
     "items": [
      {
       "n": "ஞாயிற்றுக்கிழமை",
       "t": "nyāyiṟṟukkizhamai",
       "e": "Sunday"
      },
      {
       "n": "திங்கட்கிழமை",
       "t": "thingaṭkizhamai",
       "e": "Monday"
      },
      {
       "n": "செவ்வாய்க்கிழமை",
       "t": "sevvāykkizhamai",
       "e": "Tuesday"
      },
      {
       "n": "புதன்கிழமை",
       "t": "pudhankizhamai",
       "e": "Wednesday"
      },
      {
       "n": "வியாழக்கிழமை",
       "t": "viyāzhakkizhamai",
       "e": "Thursday"
      },
      {
       "n": "வெள்ளிக்கிழமை",
       "t": "veḷḷikkizhamai",
       "e": "Friday"
      },
      {
       "n": "சனிக்கிழமை",
       "t": "sanikkizhamai",
       "e": "Saturday"
      },
      {
       "n": "விடுமுறை",
       "t": "viḍumuṟai",
       "e": "Holiday"
      },
      {
       "n": "நாளை மறுநாள்",
       "t": "nāḷai maṟunāḷ",
       "e": "Day after tomorrow"
      },
      {
       "n": "தினமும்",
       "t": "dhinamum",
       "e": "Every day"
      },
      {
       "n": "தேதி",
       "t": "thēdhi",
       "e": "Date"
      },
      {
       "n": "அடுத்த வாரம்",
       "t": "aḍuththa vāram",
       "e": "Next week"
      }
     ],
     "sentences": [
      {
       "n": "இன்று திங்கட்கிழமை",
       "t": "indru thingaṭkizhamai",
       "e": "Today is Monday"
      },
      {
       "n": "ஞாயிற்றுக்கிழமை விடுமுறை",
       "t": "nyāyiṟṟukkizhamai viḍumuṟai",
       "e": "Sunday is a holiday"
      },
      {
       "n": "இன்று என்ன தேதி?",
       "t": "indru enna thēdhi?",
       "e": "What is today's date?"
      },
      {
       "n": "நான் தினமும் கோயிலுக்குச் செல்கிறேன்",
       "t": "nān dhinamum kōyilukkuch selgiṟēn",
       "e": "I go to the temple every day"
      }
     ]
    },
    {
     "id": "feel",
     "title": "Feelings",
     "icon": "😊",
     "items": [
      {
       "n": "மகிழ்ச்சி",
       "t": "magizhchchi",
       "e": "Happiness"
      },
      {
       "n": "சோகம்",
       "t": "sōgam",
       "e": "Sadness"
      },
      {
       "n": "கோபம்",
       "t": "kōbam",
       "e": "Anger"
      },
      {
       "n": "பயம்",
       "t": "bayam",
       "e": "Fear"
      },
      {
       "n": "அன்பு",
       "t": "anbu",
       "e": "Love"
      },
      {
       "n": "சோர்வு",
       "t": "sōrvu",
       "e": "Tiredness"
      },
      {
       "n": "பசி",
       "t": "pasi",
       "e": "Hunger"
      },
      {
       "n": "தாகம்",
       "t": "thāgam",
       "e": "Thirst"
      },
      {
       "n": "ஆச்சரியம்",
       "t": "āchchariyam",
       "e": "Surprise"
      },
      {
       "n": "வெட்கம்",
       "t": "veṭkam",
       "e": "Shyness"
      },
      {
       "n": "கவலை",
       "t": "kavalai",
       "e": "Worry"
      },
      {
       "n": "அமைதி",
       "t": "amaidhi",
       "e": "Peace (calm)"
      }
     ],
     "sentences": [
      {
       "n": "நான் மிகவும் மகிழ்ச்சியாக இருக்கிறேன்",
       "t": "nān migavum magizhchchiyāga irukkiṟēn",
       "e": "I am very happy"
      },
      {
       "n": "நான் சோர்வாக இருக்கிறேன்",
       "t": "nān sōrvāga irukkiṟēn",
       "e": "I am tired"
      },
      {
       "n": "எனக்குத் தாகமாக இருக்கிறது",
       "t": "enakkuth thāgamāga irukkiṟadhu",
       "e": "I am thirsty"
      },
      {
       "n": "கவலைப்படாதீர்கள்",
       "t": "kavalaippaḍādhīrgaḷ",
       "e": "Don't worry"
      },
      {
       "n": "நீங்கள் ஏன் கோபமாக இருக்கிறீர்கள்?",
       "t": "nīngaḷ ēn kōbamāga irukkiṟīrgaḷ?",
       "e": "Why are you angry?"
      }
     ]
    },
    {
     "id": "people",
     "title": "People & Pronouns",
     "icon": "👥",
     "items": [
      {
       "n": "நீ",
       "t": "nī",
       "e": "You (informal)"
      },
      {
       "n": "அவன்",
       "t": "avan",
       "e": "He"
      },
      {
       "n": "அவள்",
       "t": "avaḷ",
       "e": "She"
      },
      {
       "n": "நாங்கள்",
       "t": "nāngaḷ",
       "e": "We"
      },
      {
       "n": "அவர்கள்",
       "t": "avargaḷ",
       "e": "They"
      },
      {
       "n": "இது",
       "t": "idhu",
       "e": "This"
      },
      {
       "n": "அது",
       "t": "adhu",
       "e": "That"
      },
      {
       "n": "ஆண்",
       "t": "āṇ",
       "e": "Man"
      },
      {
       "n": "பெண்",
       "t": "peṇ",
       "e": "Woman"
      },
      {
       "n": "பையன்",
       "t": "paiyan",
       "e": "Boy"
      },
      {
       "n": "சிறுமி",
       "t": "siṟumi",
       "e": "Girl"
      },
      {
       "n": "எல்லோரும்",
       "t": "ellōrum",
       "e": "Everyone"
      }
     ],
     "sentences": [
      {
       "n": "நாங்கள் நண்பர்கள்",
       "t": "nāngaḷ naṇbargaḷ",
       "e": "We are friends"
      },
      {
       "n": "அந்தச் சிறுமி என் தங்கை",
       "t": "andhach siṟumi en thangai",
       "e": "That girl is my younger sister"
      },
      {
       "n": "எல்லோரும் இங்கே வாருங்கள்",
       "t": "ellōrum ingē vārungaḷ",
       "e": "Everyone come here"
      },
      {
       "n": "அவர்கள் பள்ளிக்குச் செல்கிறார்கள்",
       "t": "avargaḷ paḷḷikkuch selgiṟārgaḷ",
       "e": "They are going to school"
      }
     ]
    },
    {
     "id": "jobs",
     "title": "Jobs",
     "icon": "👩‍🏫",
     "items": [
      {
       "n": "ஆசிரியர்",
       "t": "āsiriyar",
       "e": "Teacher"
      },
      {
       "n": "மருத்துவர்",
       "t": "maruththuvar",
       "e": "Doctor"
      },
      {
       "n": "விவசாயி",
       "t": "vivasāyi",
       "e": "Farmer"
      },
      {
       "n": "காவலர்",
       "t": "kāvalar",
       "e": "Police"
      },
      {
       "n": "ஓட்டுநர்",
       "t": "ōṭṭunar",
       "e": "Driver"
      },
      {
       "n": "பொறியாளர்",
       "t": "poṟiyāḷar",
       "e": "Engineer"
      },
      {
       "n": "மாணவர்",
       "t": "māṇavar",
       "e": "Student"
      },
      {
       "n": "கடைக்காரர்",
       "t": "kaḍaikkārar",
       "e": "Shopkeeper"
      },
      {
       "n": "தையல்காரர்",
       "t": "thaiyalkārar",
       "e": "Tailor"
      },
      {
       "n": "சமையல்காரர்",
       "t": "samaiyalkārar",
       "e": "Cook (person)"
      },
      {
       "n": "வேலை",
       "t": "vēlai",
       "e": "Work"
      },
      {
       "n": "அலுவலகம்",
       "t": "aluvalagam",
       "e": "Office"
      }
     ],
     "sentences": [
      {
       "n": "என் அப்பா ஒரு விவசாயி",
       "t": "en appā oru vivasāyi",
       "e": "My father is a farmer"
      },
      {
       "n": "நான் ஒரு மாணவன்",
       "t": "nān oru māṇavan",
       "e": "I am a student"
      },
      {
       "n": "மருத்துவர் எங்கே இருக்கிறார்?",
       "t": "maruththuvar engē irukkiṟār?",
       "e": "Where is the doctor?"
      },
      {
       "n": "நான் அலுவலகத்துக்குப் போகிறேன்",
       "t": "nān aluvalagaththukkup pōgiṟēn",
       "e": "I am going to the office"
      }
     ]
    },
    {
     "id": "study",
     "title": "School & Study",
     "icon": "🎒",
     "items": [
      {
       "n": "பேனா",
       "t": "pēnā",
       "e": "Pen"
      },
      {
       "n": "பென்சில்",
       "t": "pensil",
       "e": "Pencil"
      },
      {
       "n": "காகிதம்",
       "t": "kāgidham",
       "e": "Paper"
      },
      {
       "n": "வகுப்பு",
       "t": "vaguppu",
       "e": "Class"
      },
      {
       "n": "பாடம்",
       "t": "pāḍam",
       "e": "Lesson"
      },
      {
       "n": "தேர்வு",
       "t": "thērvu",
       "e": "Exam"
      },
      {
       "n": "கேள்வி",
       "t": "kēḷvi",
       "e": "Question"
      },
      {
       "n": "பதில்",
       "t": "badhil",
       "e": "Answer"
      },
      {
       "n": "மொழி",
       "t": "mozhi",
       "e": "Language"
      },
      {
       "n": "சொல்",
       "t": "sol",
       "e": "Word"
      },
      {
       "n": "எழுத்து",
       "t": "ezhuththu",
       "e": "Letter (of the alphabet)"
      },
      {
       "n": "வீட்டுப்பாடம்",
       "t": "vīṭṭuppāḍam",
       "e": "Homework"
      }
     ],
     "sentences": [
      {
       "n": "எனக்கு நாளை தேர்வு இருக்கிறது",
       "t": "enakku nāḷai thērvu irukkiṟadhu",
       "e": "I have an exam tomorrow"
      },
      {
       "n": "எனக்கு ஒரு பேனா கொடுங்கள்",
       "t": "enakku oru pēnā koḍungaḷ",
       "e": "Give me a pen"
      },
      {
       "n": "தமிழ் ஒரு இனிமையான மொழி",
       "t": "Thamizh oru inimaiyāna mozhi",
       "e": "Tamil is a sweet language"
      },
      {
       "n": "எனக்குப் பதில் தெரியும்",
       "t": "enakkup badhil theriyum",
       "e": "I know the answer"
      }
     ]
    },
    {
     "id": "travel",
     "title": "Travel",
     "icon": "🚆",
     "items": [
      {
       "n": "கார்",
       "t": "kār",
       "e": "Car"
      },
      {
       "n": "மிதிவண்டி",
       "t": "midhivaṇḍi",
       "e": "Bicycle"
      },
      {
       "n": "ஆட்டோ",
       "t": "āṭṭō",
       "e": "Auto-rickshaw"
      },
      {
       "n": "விமானம்",
       "t": "vimānam",
       "e": "Aeroplane"
      },
      {
       "n": "படகு",
       "t": "paḍagu",
       "e": "Boat"
      },
      {
       "n": "பயணச்சீட்டு",
       "t": "payaṇachchīṭṭu",
       "e": "Ticket"
      },
      {
       "n": "பயணம்",
       "t": "payaṇam",
       "e": "Journey"
      },
      {
       "n": "விமான நிலையம்",
       "t": "vimāna nilaiyam",
       "e": "Airport"
      },
      {
       "n": "சாமான்கள்",
       "t": "sāmāngaḷ",
       "e": "Luggage"
      },
      {
       "n": "வேகமாக",
       "t": "vēgamāga",
       "e": "Fast"
      },
      {
       "n": "மெதுவாக",
       "t": "medhuvāga",
       "e": "Slowly"
      },
      {
       "n": "நிறுத்துங்கள்",
       "t": "niṟuththungaḷ",
       "e": "Stop"
      }
     ],
     "sentences": [
      {
       "n": "ஒரு பயணச்சீட்டு கொடுங்கள்",
       "t": "oru payaṇachchīṭṭu koḍungaḷ",
       "e": "Give me one ticket"
      },
      {
       "n": "இங்கே நிறுத்துங்கள்",
       "t": "ingē niṟuththungaḷ",
       "e": "Stop here"
      },
      {
       "n": "நிலையம் எவ்வளவு தூரம்?",
       "t": "nilaiyam evvaḷavu thūram?",
       "e": "How far is the station?"
      },
      {
       "n": "இனிய பயணம்",
       "t": "iniya payaṇam",
       "e": "Have a good journey"
      }
     ]
    },
    {
     "id": "nature",
     "title": "Nature",
     "icon": "🏞️",
     "items": [
      {
       "n": "மலை",
       "t": "malai",
       "e": "Mountain"
      },
      {
       "n": "கடல்",
       "t": "kaḍal",
       "e": "Sea"
      },
      {
       "n": "காடு",
       "t": "kāḍu",
       "e": "Forest"
      },
      {
       "n": "பூமி",
       "t": "būmi",
       "e": "Earth"
      },
      {
       "n": "மணல்",
       "t": "maṇal",
       "e": "Sand"
      },
      {
       "n": "இலை",
       "t": "ilai",
       "e": "Leaf"
      },
      {
       "n": "நெருப்பு",
       "t": "neruppu",
       "e": "Fire"
      },
      {
       "n": "புல்",
       "t": "pul",
       "e": "Grass"
      },
      {
       "n": "குளம்",
       "t": "kuḷam",
       "e": "Pond"
      },
      {
       "n": "விதை",
       "t": "vidhai",
       "e": "Seed"
      },
      {
       "n": "நீர்வீழ்ச்சி",
       "t": "nīrvīzhchchi",
       "e": "Waterfall"
      },
      {
       "n": "கடற்கரை",
       "t": "kaḍaṟkarai",
       "e": "Beach"
      }
     ],
     "sentences": [
      {
       "n": "கடல் மிகவும் பெரியது",
       "t": "kaḍal migavum periyadhu",
       "e": "The sea is very big"
      },
      {
       "n": "புலிகள் காட்டில் வாழ்கின்றன",
       "t": "puligaḷ kāṭṭil vāzhgindrana",
       "e": "Tigers live in the forest"
      },
      {
       "n": "இலைகள் பச்சையாக இருக்கின்றன",
       "t": "ilaigaḷ pachchaiyāga irukkindrana",
       "e": "The leaves are green"
      },
      {
       "n": "கடற்கரைக்குப் போகலாம்",
       "t": "kaḍaṟkaraikkup pōgalām",
       "e": "Let's go to the beach"
      }
     ]
    },
    {
     "id": "routine",
     "title": "Daily Routine",
     "icon": "🌅",
     "items": [
      {
       "n": "எழுந்திரு",
       "t": "ezhundhiru",
       "e": "Wake up"
      },
      {
       "n": "குளி",
       "t": "kuḷi",
       "e": "Bathe"
      },
      {
       "n": "பல் துலக்கு",
       "t": "pal thulakku",
       "e": "Brush your teeth"
      },
      {
       "n": "கழுவு",
       "t": "kazhuvu",
       "e": "Wash"
      },
      {
       "n": "வேலை செய்",
       "t": "vēlai sey",
       "e": "Do work"
      },
      {
       "n": "ஓடு",
       "t": "ōḍu",
       "e": "Run"
      },
      {
       "n": "நட",
       "t": "naḍa",
       "e": "Walk"
      },
      {
       "n": "திற",
       "t": "thiṟa",
       "e": "Open"
      },
      {
       "n": "மூடு",
       "t": "mūḍu",
       "e": "Close"
      },
      {
       "n": "கூப்பிடு",
       "t": "kūppiḍu",
       "e": "Call"
      },
      {
       "n": "காத்திரு",
       "t": "kāththiru",
       "e": "Wait"
      },
      {
       "n": "உதவி செய்",
       "t": "udhavi sey",
       "e": "Help"
      }
     ],
     "sentences": [
      {
       "n": "நான் ஆறு மணிக்கு எழுந்திருப்பேன்",
       "t": "nān āṟu maṇikku ezhundhiruppēn",
       "e": "I wake up at six"
      },
      {
       "n": "கொஞ்சம் காத்திருங்கள்",
       "t": "konjam kāththirungaḷ",
       "e": "Wait a little"
      },
      {
       "n": "தயவுசெய்து எனக்கு உதவுங்கள்",
       "t": "tayavuseydhu enakku udhavungaḷ",
       "e": "Please help me"
      },
      {
       "n": "நான் தினமும் நடக்கிறேன்",
       "t": "nān dhinamum naḍakkiṟēn",
       "e": "I walk every day"
      }
     ]
    },
    {
     "id": "opp",
     "title": "Opposites",
     "icon": "↔️",
     "items": [
      {
       "n": "உயரமான",
       "t": "uyaramāna",
       "e": "Tall"
      },
      {
       "n": "குட்டையான",
       "t": "kuṭṭaiyāna",
       "e": "Short (height)"
      },
      {
       "n": "கனமான",
       "t": "kanamāna",
       "e": "Heavy"
      },
      {
       "n": "லேசான",
       "t": "lēsāna",
       "e": "Light (weight)"
      },
      {
       "n": "நிறைந்த",
       "t": "niṟaindha",
       "e": "Full"
      },
      {
       "n": "காலியான",
       "t": "kāliyāna",
       "e": "Empty"
      },
      {
       "n": "சுத்தமான",
       "t": "suththamāna",
       "e": "Clean"
      },
      {
       "n": "அழுக்கான",
       "t": "azhukkāna",
       "e": "Dirty"
      },
      {
       "n": "பணக்கார",
       "t": "paṇakkāra",
       "e": "Rich"
      },
      {
       "n": "ஏழை",
       "t": "ēzhai",
       "e": "Poor"
      },
      {
       "n": "எளிதான",
       "t": "eḷidhāna",
       "e": "Easy"
      },
      {
       "n": "கடினமான",
       "t": "kaḍinamāna",
       "e": "Difficult"
      }
     ],
     "sentences": [
      {
       "n": "இந்தப் பை கனமாக இருக்கிறது",
       "t": "indhap pai kanamāga irukkiṟadhu",
       "e": "This bag is heavy"
      },
      {
       "n": "டம்ளர் காலியாக இருக்கிறது",
       "t": "ṭamḷar kāliyāga irukkiṟadhu",
       "e": "The glass is empty"
      },
      {
       "n": "தமிழ் எளிது",
       "t": "Thamizh eḷidhu",
       "e": "Tamil is easy"
      },
      {
       "n": "அறை சுத்தமாக இருக்கிறது",
       "t": "aṟai suththamāga irukkiṟadhu",
       "e": "The room is clean"
      }
     ]
    },
    {
     "id": "num2",
     "title": "Numbers 30–1000",
     "icon": "💯",
     "items": [
      {
       "n": "இருபத்தைந்து",
       "t": "irubaththaindhu",
       "e": "Twenty-five (25)"
      },
      {
       "n": "முப்பது",
       "t": "muppadhu",
       "e": "Thirty (30)"
      },
      {
       "n": "நாற்பது",
       "t": "nāṟpadhu",
       "e": "Forty (40)"
      },
      {
       "n": "ஐம்பது",
       "t": "aimbadhu",
       "e": "Fifty (50)"
      },
      {
       "n": "அறுபது",
       "t": "aṟubadhu",
       "e": "Sixty (60)"
      },
      {
       "n": "எழுபது",
       "t": "ezhubadhu",
       "e": "Seventy (70)"
      },
      {
       "n": "எண்பது",
       "t": "eṇbadhu",
       "e": "Eighty (80)"
      },
      {
       "n": "தொண்ணூறு",
       "t": "thoṇṇūṟu",
       "e": "Ninety (90)"
      },
      {
       "n": "நூறு",
       "t": "nūṟu",
       "e": "Hundred (100)"
      },
      {
       "n": "ஆயிரம்",
       "t": "āyiram",
       "e": "Thousand (1000)"
      },
      {
       "n": "பாதி",
       "t": "pādhi",
       "e": "Half"
      },
      {
       "n": "முதல்",
       "t": "mudhal",
       "e": "First"
      }
     ],
     "sentences": [
      {
       "n": "இதன் விலை ஐம்பது ரூபாய்",
       "t": "idhan vilai aimbadhu rūbāy",
       "e": "This costs fifty rupees"
      },
      {
       "n": "என் தாத்தாவுக்கு எண்பது வயது",
       "t": "en thāththāvukku eṇbadhu vayadhu",
       "e": "My grandfather is eighty years old"
      },
      {
       "n": "எனக்குப் பாதி கொடுங்கள்",
       "t": "enakkup pādhi koḍungaḷ",
       "e": "Give me half"
      },
      {
       "n": "நூறு மாணவர்கள் இருக்கிறார்கள்",
       "t": "nūṟu māṇavargaḷ irukkiṟārgaḷ",
       "e": "There are a hundred students"
      }
     ]
    },
    {
     "id": "fest",
     "title": "Festivals & Culture",
     "icon": "🪔",
     "items": [
      {
       "n": "பண்டிகை",
       "t": "paṇḍigai",
       "e": "Festival"
      },
      {
       "n": "தீபாவளி",
       "t": "dhīpāvaḷi",
       "e": "Diwali"
      },
      {
       "n": "பொங்கல்",
       "t": "pongal",
       "e": "Pongal"
      },
      {
       "n": "தமிழ்ப் புத்தாண்டு",
       "t": "Thamizhp puththāṇḍu",
       "e": "Tamil New Year"
      },
      {
       "n": "கார்த்திகை தீபம்",
       "t": "kārththigai dhīpam",
       "e": "Karthigai Deepam (festival of lamps)"
      },
      {
       "n": "திருமணம்",
       "t": "thirumaṇam",
       "e": "Wedding"
      },
      {
       "n": "பரிசு",
       "t": "parisu",
       "e": "Gift"
      },
      {
       "n": "பாடல்",
       "t": "pāḍal",
       "e": "Song"
      },
      {
       "n": "நடனம்",
       "t": "naḍanam",
       "e": "Dance"
      },
      {
       "n": "கடவுள்",
       "t": "kaḍavuḷ",
       "e": "God"
      },
      {
       "n": "பிரார்த்தனை",
       "t": "pirārththanai",
       "e": "Prayer"
      },
      {
       "n": "கோலம்",
       "t": "kōlam",
       "e": "Kolam (floor art)"
      }
     ],
     "sentences": [
      {
       "n": "பொங்கல் வாழ்த்துகள்",
       "t": "pongal vāzhththugaḷ",
       "e": "Happy Pongal"
      },
      {
       "n": "நாங்கள் தீபாவளி கொண்டாடுகிறோம்",
       "t": "nāngaḷ dhīpāvaḷi koṇḍāḍugiṟōm",
       "e": "We celebrate Diwali"
      },
      {
       "n": "பொங்கல் ஒரு அறுவடைத் திருநாள்",
       "t": "pongal oru aṟuvaḍaith thirunāḷ",
       "e": "Pongal is a harvest festival"
      },
      {
       "n": "திருமணத்துக்கு வாருங்கள்",
       "t": "thirumaṇaththukku vārungaḷ",
       "e": "Come to the wedding"
      }
     ]
    },
    {
     "id": "farm",
     "title": "Village & Farming",
     "icon": "🌾",
     "items": [
      {
       "n": "வயல்",
       "t": "vayal",
       "e": "Field"
      },
      {
       "n": "பயிர்",
       "t": "payir",
       "e": "Crop"
      },
      {
       "n": "நெல்",
       "t": "nel",
       "e": "Paddy"
      },
      {
       "n": "கிணறு",
       "t": "kiṇaṟu",
       "e": "Well (for water)"
      },
      {
       "n": "ஏர்",
       "t": "ēr",
       "e": "Plough"
      },
      {
       "n": "காளை",
       "t": "kāḷai",
       "e": "Bullock"
      },
      {
       "n": "மண்",
       "t": "maṇ",
       "e": "Soil"
      },
      {
       "n": "அறுவடை",
       "t": "aṟuvaḍai",
       "e": "Harvest"
      },
      {
       "n": "வண்டி",
       "t": "vaṇḍi",
       "e": "Cart"
      },
      {
       "n": "குடிசை",
       "t": "kuḍisai",
       "e": "Hut"
      },
      {
       "n": "தென்னை மரம்",
       "t": "thennai maram",
       "e": "Coconut tree"
      },
      {
       "n": "கரும்பு",
       "t": "karumbu",
       "e": "Sugarcane"
      }
     ],
     "sentences": [
      {
       "n": "விவசாயி வயலில் வேலை செய்கிறார்",
       "t": "vivasāyi vayalil vēlai seygiṟār",
       "e": "The farmer works in the field"
      },
      {
       "n": "நெல் பச்சையாக இருக்கிறது",
       "t": "nel pachchaiyāga irukkiṟadhu",
       "e": "The paddy is green"
      },
      {
       "n": "கிணற்றில் தண்ணீர் இருக்கிறது",
       "t": "kiṇaṟṟil thaṇṇīr irukkiṟadhu",
       "e": "There is water in the well"
      },
      {
       "n": "கிராம வாழ்க்கை அமைதியானது",
       "t": "kirāma vāzhkkai amaidhiyānadhu",
       "e": "Village life is peaceful"
      }
     ]
    },
    {
     "id": "phrases",
     "title": "Useful Phrases",
     "icon": "💬",
     "items": [
      {
       "n": "ஏங்க",
       "t": "ēnga",
       "e": "Excuse me (to get attention)"
      },
      {
       "n": "பரவாயில்லை",
       "t": "paravāyillai",
       "e": "No problem"
      },
      {
       "n": "நிச்சயமாக",
       "t": "nichchayamāga",
       "e": "Of course"
      },
      {
       "n": "ஒருவேளை",
       "t": "oruvēḷai",
       "e": "Maybe"
      },
      {
       "n": "எனக்குத் தெரியும்",
       "t": "enakkuth theriyum",
       "e": "I know"
      },
      {
       "n": "எனக்குத் தெரியாது",
       "t": "enakkuth theriyādhu",
       "e": "I don't know"
      },
      {
       "n": "போதும்",
       "t": "pōdhum",
       "e": "Enough"
      },
      {
       "n": "கொஞ்சம்",
       "t": "konjam",
       "e": "A little"
      },
      {
       "n": "ஒரு நிமிடம்",
       "t": "oru nimiḍam",
       "e": "One minute"
      },
      {
       "n": "வாழ்த்துகள்",
       "t": "vāzhththugaḷ",
       "e": "Congratulations"
      },
      {
       "n": "இனிய இரவு",
       "t": "iniya iravu",
       "e": "Good night"
      },
      {
       "n": "கவனமாக இருங்கள்",
       "t": "kavanamāga irungaḷ",
       "e": "Take care"
      }
     ],
     "sentences": [
      {
       "n": "நீங்கள் ஆங்கிலம் பேசுவீர்களா?",
       "t": "nīngaḷ āngilam pēsuvīrgaḷā?",
       "e": "Do you speak English?"
      },
      {
       "n": "மீண்டும் சொல்லுங்கள்",
       "t": "mīṇḍum sollungaḷ",
       "e": "Please say that again"
      },
      {
       "n": "இதன் அர்த்தம் என்ன?",
       "t": "idhan arththam enna?",
       "e": "What does this mean?"
      },
      {
       "n": "நான் கொஞ்சம் தமிழ் பேசுவேன்",
       "t": "nān konjam Thamizh pēsuvēn",
       "e": "I speak a little Tamil"
      }
     ]
    }
   ],
   "alphabet": {
    "vowels": [
     [
      "அ",
      "a"
     ],
     [
      "ஆ",
      "ā"
     ],
     [
      "இ",
      "i"
     ],
     [
      "ஈ",
      "ī"
     ],
     [
      "உ",
      "u"
     ],
     [
      "ஊ",
      "ū"
     ],
     [
      "எ",
      "e"
     ],
     [
      "ஏ",
      "ē"
     ],
     [
      "ஐ",
      "ai"
     ],
     [
      "ஒ",
      "o"
     ],
     [
      "ஓ",
      "ō"
     ],
     [
      "ஔ",
      "au"
     ],
     [
      "ஃ",
      "akh (āytham)"
     ]
    ],
    "consonants": [
     [
      "க",
      "ka"
     ],
     [
      "ங",
      "nga"
     ],
     [
      "ச",
      "cha / sa"
     ],
     [
      "ஞ",
      "nya"
     ],
     [
      "ட",
      "ṭa"
     ],
     [
      "ண",
      "ṇa"
     ],
     [
      "த",
      "ta"
     ],
     [
      "ந",
      "na"
     ],
     [
      "ப",
      "pa"
     ],
     [
      "ம",
      "ma"
     ],
     [
      "ய",
      "ya"
     ],
     [
      "ர",
      "ra"
     ],
     [
      "ல",
      "la"
     ],
     [
      "வ",
      "va"
     ],
     [
      "ழ",
      "zha"
     ],
     [
      "ள",
      "ḷa"
     ],
     [
      "ற",
      "ṟa"
     ],
     [
      "ன",
      "ṉa"
     ],
     [
      "ஜ",
      "ja"
     ],
     [
      "ஷ",
      "sha"
     ],
     [
      "ஸ",
      "sa"
     ],
     [
      "ஹ",
      "ha"
     ]
    ]
   }
  }
  /*END ta*/,
  /*LANG kn*/
  kn: {
   "name": "Kannada",
   "native": "ಕನ್ನಡ",
   "speech": "kn",
   "script": "Kannada",
   "region": "Karnataka",
   "units": [
    {
     "id": "greet",
     "title": "Greetings",
     "icon": "🙏",
     "items": [
      {
       "n": "ನಮಸ್ಕಾರ",
       "t": "namaskāra",
       "e": "Hello"
      },
      {
       "n": "ಧನ್ಯವಾದಗಳು",
       "t": "dhanyavādagaḷu",
       "e": "Thank you"
      },
      {
       "n": "ಹೌದು",
       "t": "haudu",
       "e": "Yes"
      },
      {
       "n": "ಇಲ್ಲ",
       "t": "illa",
       "e": "No"
      },
      {
       "n": "ದಯವಿಟ್ಟು",
       "t": "dayaviṭṭu",
       "e": "Please"
      },
      {
       "n": "ಕ್ಷಮಿಸಿ",
       "t": "kshamisi",
       "e": "Sorry"
      },
      {
       "n": "ಒಳ್ಳೆಯ",
       "t": "oḷḷeya",
       "e": "Good"
      },
      {
       "n": "ಸ್ನೇಹಿತ",
       "t": "snēhita",
       "e": "Friend"
      },
      {
       "n": "ಸ್ವಾಗತ",
       "t": "svāgata",
       "e": "Welcome"
      },
      {
       "n": "ಸರಿ",
       "t": "sari",
       "e": "Okay"
      },
      {
       "n": "ಹೋಗಿ ಬರುತ್ತೇನೆ",
       "t": "hōgi baruttēne",
       "e": "Goodbye (I'll be back)"
      },
      {
       "n": "ಕೆಟ್ಟ",
       "t": "keṭṭa",
       "e": "Bad"
      },
      {
       "n": "ಹೆಸರು",
       "t": "hesaru",
       "e": "Name"
      },
      {
       "n": "ನಾನು",
       "t": "nānu",
       "e": "I"
      },
      {
       "n": "ನೀವು",
       "t": "nīvu",
       "e": "You (respectful)"
      },
      {
       "n": "ತುಂಬಾ",
       "t": "tumbā",
       "e": "Very"
      }
     ],
     "sentences": [
      {
       "n": "ನೀವು ಹೇಗಿದ್ದೀರಿ?",
       "t": "nīvu hēgiddīri?",
       "e": "How are you?"
      },
      {
       "n": "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ",
       "t": "nānu chennāgiddēne",
       "e": "I am fine"
      },
      {
       "n": "ನಿಮ್ಮ ಹೆಸರು ಏನು?",
       "t": "nimma hesaru ēnu?",
       "e": "What is your name?"
      },
      {
       "n": "ನನ್ನ ಹೆಸರು ರವಿ",
       "t": "nanna hesaru Ravi",
       "e": "My name is Ravi"
      },
      {
       "n": "ತುಂಬಾ ಧನ್ಯವಾದಗಳು",
       "t": "tumbā dhanyavādagaḷu",
       "e": "Thank you very much"
      },
      {
       "n": "ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿ ಸಂತೋಷವಾಯಿತು",
       "t": "nimmannu bhēṭiyāgi santōshavāyitu",
       "e": "Nice to meet you"
      }
     ]
    },
    {
     "id": "family",
     "title": "Family",
     "icon": "👪",
     "items": [
      {
       "n": "ಅಮ್ಮ",
       "t": "amma",
       "e": "Mother"
      },
      {
       "n": "ಅಪ್ಪ",
       "t": "appa",
       "e": "Father"
      },
      {
       "n": "ಅಣ್ಣ",
       "t": "aṇṇa",
       "e": "Elder brother"
      },
      {
       "n": "ಅಕ್ಕ",
       "t": "akka",
       "e": "Elder sister"
      },
      {
       "n": "ತಮ್ಮ",
       "t": "tamma",
       "e": "Younger brother"
      },
      {
       "n": "ತಂಗಿ",
       "t": "taṅgi",
       "e": "Younger sister"
      },
      {
       "n": "ಮಗ",
       "t": "maga",
       "e": "Son"
      },
      {
       "n": "ಮಗಳು",
       "t": "magaḷu",
       "e": "Daughter"
      },
      {
       "n": "ಅಜ್ಜಿ",
       "t": "ajji",
       "e": "Grandmother"
      },
      {
       "n": "ಅಜ್ಜ",
       "t": "ajja",
       "e": "Grandfather"
      },
      {
       "n": "ಗಂಡ",
       "t": "gaṇḍa",
       "e": "Husband"
      },
      {
       "n": "ಹೆಂಡತಿ",
       "t": "heṇḍati",
       "e": "Wife"
      },
      {
       "n": "ಮಗು",
       "t": "magu",
       "e": "Child"
      },
      {
       "n": "ಕುಟುಂಬ",
       "t": "kuṭumba",
       "e": "Family"
      },
      {
       "n": "ಮಾವ",
       "t": "māva",
       "e": "Uncle (mother's brother)"
      },
      {
       "n": "ಅತ್ತೆ",
       "t": "atte",
       "e": "Aunt (father's sister)"
      }
     ],
     "sentences": [
      {
       "n": "ಇವರು ನನ್ನ ಅಮ್ಮ",
       "t": "ivaru nanna amma",
       "e": "This is my mother"
      },
      {
       "n": "ನನ್ನ ಅಪ್ಪ ಶಿಕ್ಷಕರು",
       "t": "nanna appa śikshakaru",
       "e": "My father is a teacher"
      },
      {
       "n": "ನನಗೆ ಒಬ್ಬಳು ತಂಗಿ ಇದ್ದಾಳೆ",
       "t": "nanage obbaḷu taṅgi iddāḷe",
       "e": "I have one younger sister"
      },
      {
       "n": "ನನ್ನ ಕುಟುಂಬ ದೊಡ್ಡದು",
       "t": "nanna kuṭumba doḍḍadu",
       "e": "My family is big"
      },
      {
       "n": "ನನ್ನ ಅಜ್ಜ ಹಳ್ಳಿಯಲ್ಲಿ ವಾಸಿಸುತ್ತಾರೆ",
       "t": "nanna ajja haḷḷiyalli vāsisuttāre",
       "e": "My grandfather lives in the village"
      }
     ]
    },
    {
     "id": "num",
     "title": "Numbers 1–20",
     "icon": "🔢",
     "items": [
      {
       "n": "ಒಂದು",
       "t": "ondu",
       "e": "One (1)"
      },
      {
       "n": "ಎರಡು",
       "t": "eraḍu",
       "e": "Two (2)"
      },
      {
       "n": "ಮೂರು",
       "t": "mūru",
       "e": "Three (3)"
      },
      {
       "n": "ನಾಲ್ಕು",
       "t": "nālku",
       "e": "Four (4)"
      },
      {
       "n": "ಐದು",
       "t": "aidu",
       "e": "Five (5)"
      },
      {
       "n": "ಆರು",
       "t": "āru",
       "e": "Six (6)"
      },
      {
       "n": "ಏಳು",
       "t": "ēḷu",
       "e": "Seven (7)"
      },
      {
       "n": "ಎಂಟು",
       "t": "eṇṭu",
       "e": "Eight (8)"
      },
      {
       "n": "ಒಂಬತ್ತು",
       "t": "ombattu",
       "e": "Nine (9)"
      },
      {
       "n": "ಹತ್ತು",
       "t": "hattu",
       "e": "Ten (10)"
      },
      {
       "n": "ಹನ್ನೊಂದು",
       "t": "hannondu",
       "e": "Eleven (11)"
      },
      {
       "n": "ಹನ್ನೆರಡು",
       "t": "hanneraḍu",
       "e": "Twelve (12)"
      },
      {
       "n": "ಹದಿಮೂರು",
       "t": "hadimūru",
       "e": "Thirteen (13)"
      },
      {
       "n": "ಹದಿನಾಲ್ಕು",
       "t": "hadinālku",
       "e": "Fourteen (14)"
      },
      {
       "n": "ಹದಿನೈದು",
       "t": "hadinaidu",
       "e": "Fifteen (15)"
      },
      {
       "n": "ಹದಿನಾರು",
       "t": "hadināru",
       "e": "Sixteen (16)"
      },
      {
       "n": "ಹದಿನೇಳು",
       "t": "hadinēḷu",
       "e": "Seventeen (17)"
      },
      {
       "n": "ಹದಿನೆಂಟು",
       "t": "hadineṇṭu",
       "e": "Eighteen (18)"
      },
      {
       "n": "ಹತ್ತೊಂಬತ್ತು",
       "t": "hattombattu",
       "e": "Nineteen (19)"
      },
      {
       "n": "ಇಪ್ಪತ್ತು",
       "t": "ippattu",
       "e": "Twenty (20)"
      }
     ],
     "sentences": [
      {
       "n": "ನನ್ನ ಬಳಿ ಎರಡು ಪುಸ್ತಕಗಳಿವೆ",
       "t": "nanna baḷi eraḍu pustakagaḷive",
       "e": "I have two books"
      },
      {
       "n": "ನನಗೆ ಇಪ್ಪತ್ತು ವರ್ಷ",
       "t": "nanage ippattu varsha",
       "e": "I am twenty years old"
      },
      {
       "n": "ನನಗೆ ಐದು ಬಾಳೆಹಣ್ಣು ಕೊಡಿ",
       "t": "nanage aidu bāḷehaṇṇu koḍi",
       "e": "Give me five bananas"
      },
      {
       "n": "ನನ್ನ ಮನೆಯಲ್ಲಿ ನಾಲ್ಕು ಜನ ಇದ್ದಾರೆ",
       "t": "nanna maneyalli nālku jana iddāre",
       "e": "There are four people in my house"
      }
     ]
    },
    {
     "id": "food",
     "title": "Food & Drink",
     "icon": "🍛",
     "items": [
      {
       "n": "ನೀರು",
       "t": "nīru",
       "e": "Water"
      },
      {
       "n": "ಅನ್ನ",
       "t": "anna",
       "e": "Rice"
      },
      {
       "n": "ಹಾಲು",
       "t": "hālu",
       "e": "Milk"
      },
      {
       "n": "ಹಣ್ಣು",
       "t": "haṇṇu",
       "e": "Fruit"
      },
      {
       "n": "ಬಾಳೆಹಣ್ಣು",
       "t": "bāḷehaṇṇu",
       "e": "Banana"
      },
      {
       "n": "ಮಾವಿನಹಣ್ಣು",
       "t": "māvinahaṇṇu",
       "e": "Mango"
      },
      {
       "n": "ಚಹಾ",
       "t": "chahā",
       "e": "Tea"
      },
      {
       "n": "ಉಪ್ಪು",
       "t": "uppu",
       "e": "Salt"
      },
      {
       "n": "ತರಕಾರಿ",
       "t": "tarakāri",
       "e": "Vegetables"
      },
      {
       "n": "ಸಾರು",
       "t": "sāru",
       "e": "Curry"
      },
      {
       "n": "ಮೊಟ್ಟೆ",
       "t": "moṭṭe",
       "e": "Egg"
      },
      {
       "n": "ಮೀನು",
       "t": "mīnu",
       "e": "Fish"
      },
      {
       "n": "ಸಕ್ಕರೆ",
       "t": "sakkare",
       "e": "Sugar"
      },
      {
       "n": "ಕಾಫಿ",
       "t": "kāphi",
       "e": "Coffee"
      },
      {
       "n": "ಮೊಸರು",
       "t": "mosaru",
       "e": "Curd"
      },
      {
       "n": "ಬೇಳೆ",
       "t": "bēḷe",
       "e": "Dal (lentils)"
      }
     ],
     "sentences": [
      {
       "n": "ನಾನು ನೀರು ಕುಡಿಯುತ್ತೇನೆ",
       "t": "nānu nīru kuḍiyuttēne",
       "e": "I drink water"
      },
      {
       "n": "ನಾನು ಅನ್ನ ತಿನ್ನುತ್ತೇನೆ",
       "t": "nānu anna tinnuttēne",
       "e": "I eat rice"
      },
      {
       "n": "ನನಗೆ ಚಹಾ ಬೇಕು",
       "t": "nanage chahā bēku",
       "e": "I want tea"
      },
      {
       "n": "ನನಗೆ ಮೀನು ಇಷ್ಟ",
       "t": "nanage mīnu ishṭa",
       "e": "I like fish"
      },
      {
       "n": "ಊಟ ರುಚಿಯಾಗಿದೆ",
       "t": "ūṭa ruchiyāgide",
       "e": "The food is tasty"
      },
      {
       "n": "ನನಗೆ ಹಸಿವಾಗಿದೆ",
       "t": "nanage hasivāgide",
       "e": "I am hungry"
      }
     ]
    },
    {
     "id": "color",
     "title": "Colours & Describing",
     "icon": "🎨",
     "items": [
      {
       "n": "ಕೆಂಪು",
       "t": "kempu",
       "e": "Red"
      },
      {
       "n": "ಹಸಿರು",
       "t": "hasiru",
       "e": "Green"
      },
      {
       "n": "ಬಿಳಿ",
       "t": "biḷi",
       "e": "White"
      },
      {
       "n": "ಕಪ್ಪು",
       "t": "kappu",
       "e": "Black"
      },
      {
       "n": "ಹಳದಿ",
       "t": "haḷadi",
       "e": "Yellow"
      },
      {
       "n": "ನೀಲಿ",
       "t": "nīli",
       "e": "Blue"
      },
      {
       "n": "ಕಿತ್ತಳೆ",
       "t": "kittaḷe",
       "e": "Orange"
      },
      {
       "n": "ಗುಲಾಬಿ",
       "t": "gulābi",
       "e": "Pink"
      },
      {
       "n": "ಬಣ್ಣ",
       "t": "baṇṇa",
       "e": "Colour"
      },
      {
       "n": "ಸುಂದರ",
       "t": "sundara",
       "e": "Beautiful"
      },
      {
       "n": "ದೊಡ್ಡ",
       "t": "doḍḍa",
       "e": "Big"
      },
      {
       "n": "ಸಣ್ಣ",
       "t": "saṇṇa",
       "e": "Small"
      },
      {
       "n": "ಹೊಸ",
       "t": "hosa",
       "e": "New"
      },
      {
       "n": "ಹಳೆಯ",
       "t": "haḷeya",
       "e": "Old"
      },
      {
       "n": "ಬಿಸಿ",
       "t": "bisi",
       "e": "Hot"
      },
      {
       "n": "ತಣ್ಣನೆಯ",
       "t": "taṇṇaneya",
       "e": "Cold"
      }
     ],
     "sentences": [
      {
       "n": "ಹಾಲು ಬಿಳಿಯಾಗಿರುತ್ತದೆ",
       "t": "hālu biḷiyāgiruttade",
       "e": "Milk is white"
      },
      {
       "n": "ಮರ ಹಸಿರಾಗಿದೆ",
       "t": "mara hasirāgide",
       "e": "The tree is green"
      },
      {
       "n": "ಚಹಾ ಬಿಸಿಯಾಗಿದೆ",
       "t": "chahā bisiyāgide",
       "e": "The tea is hot"
      },
      {
       "n": "ಹಾಲು ತಣ್ಣಗಿದೆ",
       "t": "hālu taṇṇagide",
       "e": "The milk is cold"
      },
      {
       "n": "ಇದು ದೊಡ್ಡ ಮನೆ",
       "t": "idu doḍḍa mane",
       "e": "This is a big house"
      }
     ]
    },
    {
     "id": "around",
     "title": "Around Us",
     "icon": "🏡",
     "items": [
      {
       "n": "ಮನೆ",
       "t": "mane",
       "e": "House"
      },
      {
       "n": "ಶಾಲೆ",
       "t": "śāle",
       "e": "School"
      },
      {
       "n": "ಪುಸ್ತಕ",
       "t": "pustaka",
       "e": "Book"
      },
      {
       "n": "ನಾಯಿ",
       "t": "nāyi",
       "e": "Dog"
      },
      {
       "n": "ಬೆಕ್ಕು",
       "t": "bekku",
       "e": "Cat"
      },
      {
       "n": "ಹಸು",
       "t": "hasu",
       "e": "Cow"
      },
      {
       "n": "ಮರ",
       "t": "mara",
       "e": "Tree"
      },
      {
       "n": "ಸೂರ್ಯ",
       "t": "sūrya",
       "e": "Sun"
      },
      {
       "n": "ಚಂದ್ರ",
       "t": "chandra",
       "e": "Moon"
      },
      {
       "n": "ಹೂವು",
       "t": "hūvu",
       "e": "Flower"
      },
      {
       "n": "ನದಿ",
       "t": "nadi",
       "e": "River"
      },
      {
       "n": "ಹಳ್ಳಿ",
       "t": "haḷḷi",
       "e": "Village"
      },
      {
       "n": "ರಸ್ತೆ",
       "t": "raste",
       "e": "Road"
      },
      {
       "n": "ಹಕ್ಕಿ",
       "t": "hakki",
       "e": "Bird"
      },
      {
       "n": "ಮಳೆ",
       "t": "maḷe",
       "e": "Rain"
      },
      {
       "n": "ಬಾಗಿಲು",
       "t": "bāgilu",
       "e": "Door"
      }
     ],
     "sentences": [
      {
       "n": "ಇದು ನನ್ನ ಮನೆ",
       "t": "idu nanna mane",
       "e": "This is my house"
      },
      {
       "n": "ನಾಯಿ ದೊಡ್ಡದು",
       "t": "nāyi doḍḍadu",
       "e": "The dog is big"
      },
      {
       "n": "ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ",
       "t": "nānu śālege hōguttēne",
       "e": "I go to school"
      },
      {
       "n": "ಮಳೆ ಬರುತ್ತಿದೆ",
       "t": "maḷe baruttide",
       "e": "It is raining"
      },
      {
       "n": "ಹಕ್ಕಿ ಮರದ ಮೇಲೆ ಇದೆ",
       "t": "hakki marada mēle ide",
       "e": "The bird is on the tree"
      },
      {
       "n": "ಹೂವು ಸುಂದರವಾಗಿದೆ",
       "t": "hūvu sundaravāgide",
       "e": "The flower is beautiful"
      }
     ]
    },
    {
     "id": "time",
     "title": "Time",
     "icon": "⏰",
     "items": [
      {
       "n": "ಇಂದು",
       "t": "indu",
       "e": "Today"
      },
      {
       "n": "ನಾಳೆ",
       "t": "nāḷe",
       "e": "Tomorrow"
      },
      {
       "n": "ನಿನ್ನೆ",
       "t": "ninne",
       "e": "Yesterday"
      },
      {
       "n": "ಬೆಳಿಗ್ಗೆ",
       "t": "beḷigge",
       "e": "Morning"
      },
      {
       "n": "ರಾತ್ರಿ",
       "t": "rātri",
       "e": "Night"
      },
      {
       "n": "ದಿನ",
       "t": "dina",
       "e": "Day"
      },
      {
       "n": "ಈಗ",
       "t": "īga",
       "e": "Now"
      },
      {
       "n": "ಆಮೇಲೆ",
       "t": "āmēle",
       "e": "Later"
      },
      {
       "n": "ವಾರ",
       "t": "vāra",
       "e": "Week"
      },
      {
       "n": "ತಿಂಗಳು",
       "t": "tiṅgaḷu",
       "e": "Month"
      },
      {
       "n": "ವರ್ಷ",
       "t": "varsha",
       "e": "Year"
      },
      {
       "n": "ಸಂಜೆ",
       "t": "sanje",
       "e": "Evening"
      },
      {
       "n": "ಮಧ್ಯಾಹ್ನ",
       "t": "madhyāhna",
       "e": "Afternoon"
      },
      {
       "n": "ಸಮಯ",
       "t": "samaya",
       "e": "Time"
      },
      {
       "n": "ಯಾವಾಗಲೂ",
       "t": "yāvāgalū",
       "e": "Always"
      },
      {
       "n": "ಯಾವಾಗ?",
       "t": "yāvāga?",
       "e": "When?"
      }
     ],
     "sentences": [
      {
       "n": "ನಾಳೆ ಸಿಗೋಣ",
       "t": "nāḷe sigōṇa",
       "e": "See you tomorrow"
      },
      {
       "n": "ನಾನು ಈಗ ಹೋಗುತ್ತಿದ್ದೇನೆ",
       "t": "nānu īga hōguttiddēne",
       "e": "I am going now"
      },
      {
       "n": "ಸಮಯ ಎಷ್ಟು?",
       "t": "samaya eshṭu?",
       "e": "What time is it?"
      },
      {
       "n": "ಸಂಜೆ ಬನ್ನಿ",
       "t": "sanje banni",
       "e": "Come in the evening"
      },
      {
       "n": "ನಿನ್ನೆ ಮಳೆ ಬಂತು",
       "t": "ninne maḷe bantu",
       "e": "It rained yesterday"
      }
     ]
    },
    {
     "id": "body",
     "title": "Body & Health",
     "icon": "🩺",
     "items": [
      {
       "n": "ತಲೆ",
       "t": "tale",
       "e": "Head"
      },
      {
       "n": "ಕಣ್ಣು",
       "t": "kaṇṇu",
       "e": "Eye"
      },
      {
       "n": "ಕಿವಿ",
       "t": "kivi",
       "e": "Ear"
      },
      {
       "n": "ಮೂಗು",
       "t": "mūgu",
       "e": "Nose"
      },
      {
       "n": "ಬಾಯಿ",
       "t": "bāyi",
       "e": "Mouth"
      },
      {
       "n": "ಹಲ್ಲು",
       "t": "hallu",
       "e": "Tooth"
      },
      {
       "n": "ಕೈ",
       "t": "kai",
       "e": "Hand"
      },
      {
       "n": "ಕಾಲು",
       "t": "kālu",
       "e": "Leg"
      },
      {
       "n": "ಕೂದಲು",
       "t": "kūdalu",
       "e": "Hair"
      },
      {
       "n": "ಮುಖ",
       "t": "mukha",
       "e": "Face"
      },
      {
       "n": "ಹೊಟ್ಟೆ",
       "t": "hoṭṭe",
       "e": "Stomach"
      },
      {
       "n": "ಬೆರಳು",
       "t": "beraḷu",
       "e": "Finger"
      },
      {
       "n": "ಹೃದಯ",
       "t": "hṛdaya",
       "e": "Heart"
      },
      {
       "n": "ಬೆನ್ನು",
       "t": "bennu",
       "e": "Back (of body)"
      },
      {
       "n": "ದೇಹ",
       "t": "dēha",
       "e": "Body"
      },
      {
       "n": "ನೋವು",
       "t": "nōvu",
       "e": "Pain"
      }
     ],
     "sentences": [
      {
       "n": "ನನಗೆ ತಲೆನೋವು ಇದೆ",
       "t": "nanage talenōvu ide",
       "e": "I have a headache"
      },
      {
       "n": "ಕೈ ತೊಳೆಯಿರಿ",
       "t": "kai toḷeyiri",
       "e": "Wash your hands"
      },
      {
       "n": "ನನ್ನ ಹೊಟ್ಟೆ ನೋಯುತ್ತಿದೆ",
       "t": "nanna hoṭṭe nōyuttide",
       "e": "My stomach hurts"
      },
      {
       "n": "ಕಣ್ಣು ಮುಚ್ಚಿ",
       "t": "kaṇṇu muchchi",
       "e": "Close your eyes"
      },
      {
       "n": "ನನಗೆ ಹುಷಾರಿಲ್ಲ",
       "t": "nanage hushārilla",
       "e": "I am not well"
      }
     ]
    },
    {
     "id": "act",
     "title": "Everyday Actions",
     "icon": "🏃",
     "items": [
      {
       "n": "ತಿನ್ನು",
       "t": "tinnu",
       "e": "Eat"
      },
      {
       "n": "ಕುಡಿ",
       "t": "kuḍi",
       "e": "Drink"
      },
      {
       "n": "ಹೋಗು",
       "t": "hōgu",
       "e": "Go"
      },
      {
       "n": "ಬಾ",
       "t": "bā",
       "e": "Come"
      },
      {
       "n": "ನೋಡು",
       "t": "nōḍu",
       "e": "See"
      },
      {
       "n": "ಓದು",
       "t": "ōdu",
       "e": "Read"
      },
      {
       "n": "ಬರೆ",
       "t": "bare",
       "e": "Write"
      },
      {
       "n": "ಮಾತಾಡು",
       "t": "mātāḍu",
       "e": "Speak"
      },
      {
       "n": "ಕೇಳು",
       "t": "kēḷu",
       "e": "Listen"
      },
      {
       "n": "ಮಲಗು",
       "t": "malagu",
       "e": "Sleep"
      },
      {
       "n": "ಕುಳಿತುಕೊಳ್ಳು",
       "t": "kuḷitukoḷḷu",
       "e": "Sit"
      },
      {
       "n": "ನಿಲ್ಲು",
       "t": "nillu",
       "e": "Stand"
      },
      {
       "n": "ಕೊಡು",
       "t": "koḍu",
       "e": "Give"
      },
      {
       "n": "ತೆಗೆದುಕೊಳ್ಳು",
       "t": "tegedukoḷḷu",
       "e": "Take"
      },
      {
       "n": "ಕಲಿ",
       "t": "kali",
       "e": "Learn"
      },
      {
       "n": "ಆಡು",
       "t": "āḍu",
       "e": "Play"
      }
     ],
     "sentences": [
      {
       "n": "ನಾನು ಕನ್ನಡ ಕಲಿಯುತ್ತಿದ್ದೇನೆ",
       "t": "nānu Kannaḍa kaliyuttiddēne",
       "e": "I am learning Kannada"
      },
      {
       "n": "ದಯವಿಟ್ಟು ಕುಳಿತುಕೊಳ್ಳಿ",
       "t": "dayaviṭṭu kuḷitukoḷḷi",
       "e": "Please sit"
      },
      {
       "n": "ನಿಧಾನವಾಗಿ ಮಾತಾಡಿ",
       "t": "nidhānavāgi mātāḍi",
       "e": "Speak slowly"
      },
      {
       "n": "ಮಕ್ಕಳು ಆಡುತ್ತಿದ್ದಾರೆ",
       "t": "makkaḷu āḍuttiddāre",
       "e": "The children are playing"
      },
      {
       "n": "ನಾನು ಪುಸ್ತಕ ಓದುತ್ತೇನೆ",
       "t": "nānu pustaka ōduttēne",
       "e": "I read a book"
      },
      {
       "n": "ನನಗೆ ಅರ್ಥವಾಗುತ್ತಿಲ್ಲ",
       "t": "nanage arthavāguttilla",
       "e": "I don't understand"
      }
     ]
    },
    {
     "id": "place",
     "title": "Places & Directions",
     "icon": "🧭",
     "items": [
      {
       "n": "ಆಸ್ಪತ್ರೆ",
       "t": "āspatre",
       "e": "Hospital"
      },
      {
       "n": "ಅಂಗಡಿ",
       "t": "aṅgaḍi",
       "e": "Shop"
      },
      {
       "n": "ಮಾರುಕಟ್ಟೆ",
       "t": "mārukaṭṭe",
       "e": "Market"
      },
      {
       "n": "ದೇವಸ್ಥಾನ",
       "t": "dēvasthāna",
       "e": "Temple"
      },
      {
       "n": "ನಿಲ್ದಾಣ",
       "t": "nildāṇa",
       "e": "Station"
      },
      {
       "n": "ಬಸ್ಸು",
       "t": "bassu",
       "e": "Bus"
      },
      {
       "n": "ರೈಲು",
       "t": "railu",
       "e": "Train"
      },
      {
       "n": "ನಗರ",
       "t": "nagara",
       "e": "City"
      },
      {
       "n": "ಇಲ್ಲಿ",
       "t": "illi",
       "e": "Here"
      },
      {
       "n": "ಅಲ್ಲಿ",
       "t": "alli",
       "e": "There"
      },
      {
       "n": "ಬಲ",
       "t": "bala",
       "e": "Right (direction)"
      },
      {
       "n": "ಎಡ",
       "t": "eḍa",
       "e": "Left"
      },
      {
       "n": "ಹತ್ತಿರ",
       "t": "hattira",
       "e": "Near"
      },
      {
       "n": "ದೂರ",
       "t": "dūra",
       "e": "Far"
      },
      {
       "n": "ನೇರವಾಗಿ",
       "t": "nēravāgi",
       "e": "Straight"
      },
      {
       "n": "ಎಲ್ಲಿ?",
       "t": "elli?",
       "e": "Where?"
      }
     ],
     "sentences": [
      {
       "n": "ಆಸ್ಪತ್ರೆ ಎಲ್ಲಿದೆ?",
       "t": "āspatre ellide?",
       "e": "Where is the hospital?"
      },
      {
       "n": "ಬಲಕ್ಕೆ ತಿರುಗಿ",
       "t": "balakke tirugi",
       "e": "Turn right"
      },
      {
       "n": "ನೇರವಾಗಿ ಹೋಗಿ",
       "t": "nēravāgi hōgi",
       "e": "Go straight"
      },
      {
       "n": "ಅಂಗಡಿ ಹತ್ತಿರದಲ್ಲಿದೆ",
       "t": "aṅgaḍi hattiradallide",
       "e": "The shop is nearby"
      },
      {
       "n": "ಬಸ್ಸು ಯಾವಾಗ ಬರುತ್ತದೆ?",
       "t": "bassu yāvāga baruttade?",
       "e": "When will the bus come?"
      }
     ]
    },
    {
     "id": "shop",
     "title": "Shopping & Questions",
     "icon": "🛍️",
     "items": [
      {
       "n": "ಎಷ್ಟು?",
       "t": "eshṭu?",
       "e": "How much?"
      },
      {
       "n": "ಹಣ",
       "t": "haṇa",
       "e": "Money"
      },
      {
       "n": "ರೂಪಾಯಿ",
       "t": "rūpāyi",
       "e": "Rupee"
      },
      {
       "n": "ಬೆಲೆ",
       "t": "bele",
       "e": "Price"
      },
      {
       "n": "ಅಗ್ಗ",
       "t": "agga",
       "e": "Cheap"
      },
      {
       "n": "ದುಬಾರಿ",
       "t": "dubāri",
       "e": "Expensive"
      },
      {
       "n": "ಕೊಳ್ಳು",
       "t": "koḷḷu",
       "e": "Buy"
      },
      {
       "n": "ಮಾರು",
       "t": "māru",
       "e": "Sell"
      },
      {
       "n": "ಏನು?",
       "t": "ēnu?",
       "e": "What?"
      },
      {
       "n": "ಯಾರು?",
       "t": "yāru?",
       "e": "Who?"
      },
      {
       "n": "ಏಕೆ?",
       "t": "ēke?",
       "e": "Why?"
      },
      {
       "n": "ಹೇಗೆ?",
       "t": "hēge?",
       "e": "How?"
      },
      {
       "n": "ಯಾವುದು?",
       "t": "yāvudu?",
       "e": "Which?"
      },
      {
       "n": "ಚೀಲ",
       "t": "chīla",
       "e": "Bag"
      },
      {
       "n": "ಬಟ್ಟೆ",
       "t": "baṭṭe",
       "e": "Clothes"
      },
      {
       "n": "ಇನ್ನೂ",
       "t": "innū",
       "e": "More"
      }
     ],
     "sentences": [
      {
       "n": "ಇದು ಎಷ್ಟು?",
       "t": "idu eshṭu?",
       "e": "How much is this?"
      },
      {
       "n": "ಇದು ತುಂಬಾ ದುಬಾರಿ",
       "t": "idu tumbā dubāri",
       "e": "This is too expensive"
      },
      {
       "n": "ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಿ",
       "t": "svalpa kaḍime māḍi",
       "e": "Reduce it a little"
      },
      {
       "n": "ನಾನು ಬಟ್ಟೆ ಕೊಳ್ಳಬೇಕು",
       "t": "nānu baṭṭe koḷḷabēku",
       "e": "I want to buy clothes"
      },
      {
       "n": "ಅವನು ಯಾರು?",
       "t": "avanu yāru?",
       "e": "Who is he?"
      }
     ]
    },
    {
     "id": "animals",
     "title": "Animals",
     "icon": "🐘",
     "items": [
      {
       "n": "ಆನೆ",
       "t": "āne",
       "e": "Elephant"
      },
      {
       "n": "ಕುದುರೆ",
       "t": "kudure",
       "e": "Horse"
      },
      {
       "n": "ಸಿಂಹ",
       "t": "siṁha",
       "e": "Lion"
      },
      {
       "n": "ಹುಲಿ",
       "t": "huli",
       "e": "Tiger"
      },
      {
       "n": "ಕೋತಿ",
       "t": "kōti",
       "e": "Monkey"
      },
      {
       "n": "ಮೇಕೆ",
       "t": "mēke",
       "e": "Goat"
      },
      {
       "n": "ಎಮ್ಮೆ",
       "t": "emme",
       "e": "Buffalo"
      },
      {
       "n": "ಹಾವು",
       "t": "hāvu",
       "e": "Snake"
      },
      {
       "n": "ಇಲಿ",
       "t": "ili",
       "e": "Rat"
      },
      {
       "n": "ಕೋಳಿ",
       "t": "kōḷi",
       "e": "Hen"
      },
      {
       "n": "ಕಾಗೆ",
       "t": "kāge",
       "e": "Crow"
      },
      {
       "n": "ನವಿಲು",
       "t": "navilu",
       "e": "Peacock"
      }
     ],
     "sentences": [
      {
       "n": "ಆನೆ ತುಂಬಾ ದೊಡ್ಡದು",
       "t": "āne tumbā doḍḍadu",
       "e": "The elephant is very big"
      },
      {
       "n": "ಕೋತಿ ಮರದ ಮೇಲೆ ಇದೆ",
       "t": "kōti marada mēle ide",
       "e": "The monkey is on the tree"
      },
      {
       "n": "ನನಗೆ ಹಾವು ಎಂದರೆ ಭಯ",
       "t": "nanage hāvu endare bhaya",
       "e": "I am afraid of snakes"
      },
      {
       "n": "ನವಿಲು ಕುಣಿಯುತ್ತಿದೆ",
       "t": "navilu kuṇiyuttide",
       "e": "The peacock is dancing"
      }
     ]
    },
    {
     "id": "fruits",
     "title": "Fruits",
     "icon": "🍎",
     "items": [
      {
       "n": "ಸೇಬು",
       "t": "sēbu",
       "e": "Apple"
      },
      {
       "n": "ದ್ರಾಕ್ಷಿ",
       "t": "drākshi",
       "e": "Grapes"
      },
      {
       "n": "ತೆಂಗಿನಕಾಯಿ",
       "t": "teṅginakāyi",
       "e": "Coconut"
      },
      {
       "n": "ಹಲಸಿನಹಣ್ಣು",
       "t": "halasinahaṇṇu",
       "e": "Jackfruit"
      },
      {
       "n": "ಸೀಬೆಹಣ್ಣು",
       "t": "sībehaṇṇu",
       "e": "Guava"
      },
      {
       "n": "ಪರಂಗಿಹಣ್ಣು",
       "t": "paraṅgihaṇṇu",
       "e": "Papaya"
      },
      {
       "n": "ದಾಳಿಂಬೆ",
       "t": "dāḷimbe",
       "e": "Pomegranate"
      },
      {
       "n": "ಕಲ್ಲಂಗಡಿ",
       "t": "kallaṅgaḍi",
       "e": "Watermelon"
      },
      {
       "n": "ನಿಂಬೆಹಣ್ಣು",
       "t": "nimbehaṇṇu",
       "e": "Lemon"
      },
      {
       "n": "ಅನಾನಸ್",
       "t": "anānas",
       "e": "Pineapple"
      },
      {
       "n": "ಹುಣಸೆಹಣ್ಣು",
       "t": "huṇasehaṇṇu",
       "e": "Tamarind"
      },
      {
       "n": "ಮೂಸಂಬಿ",
       "t": "mūsambi",
       "e": "Sweet lime (mosambi)"
      }
     ],
     "sentences": [
      {
       "n": "ನನಗೆ ಮಾವಿನಹಣ್ಣು ಇಷ್ಟ",
       "t": "nanage māvinahaṇṇu ishṭa",
       "e": "I like mangoes"
      },
      {
       "n": "ಈ ಸೇಬು ಸಿಹಿಯಾಗಿದೆ",
       "t": "ī sēbu sihiyāgide",
       "e": "This apple is sweet"
      },
      {
       "n": "ನಿಂಬೆಹಣ್ಣು ಹುಳಿಯಾಗಿದೆ",
       "t": "nimbehaṇṇu huḷiyāgide",
       "e": "The lemon is sour"
      },
      {
       "n": "ನನಗೆ ಎಳನೀರು ಕೊಡಿ",
       "t": "nanage eḷanīru koḍi",
       "e": "Give me coconut water"
      }
     ]
    },
    {
     "id": "veg",
     "title": "Vegetables",
     "icon": "🥕",
     "items": [
      {
       "n": "ಆಲೂಗಡ್ಡೆ",
       "t": "ālūgaḍḍe",
       "e": "Potato"
      },
      {
       "n": "ಈರುಳ್ಳಿ",
       "t": "īruḷḷi",
       "e": "Onion"
      },
      {
       "n": "ಟೊಮೇಟೊ",
       "t": "ṭomēṭo",
       "e": "Tomato"
      },
      {
       "n": "ಬದನೆಕಾಯಿ",
       "t": "badanekāyi",
       "e": "Brinjal"
      },
      {
       "n": "ಬೆಂಡೆಕಾಯಿ",
       "t": "beṇḍekāyi",
       "e": "Okra (lady's finger)"
      },
      {
       "n": "ಕ್ಯಾರೆಟ್",
       "t": "kyāreṭ",
       "e": "Carrot"
      },
      {
       "n": "ಎಲೆಕೋಸು",
       "t": "elekōsu",
       "e": "Cabbage"
      },
      {
       "n": "ಹೂಕೋಸು",
       "t": "hūkōsu",
       "e": "Cauliflower"
      },
      {
       "n": "ಹಸಿಮೆಣಸಿನಕಾಯಿ",
       "t": "hasimeṇasinakāyi",
       "e": "Green chilli"
      },
      {
       "n": "ಬೆಳ್ಳುಳ್ಳಿ",
       "t": "beḷḷuḷḷi",
       "e": "Garlic"
      },
      {
       "n": "ಶುಂಠಿ",
       "t": "śuṇṭhi",
       "e": "Ginger"
      },
      {
       "n": "ಪಾಲಕ್ ಸೊಪ್ಪು",
       "t": "pālak soppu",
       "e": "Spinach"
      }
     ],
     "sentences": [
      {
       "n": "ನನಗೆ ಒಂದು ಕಿಲೋ ಈರುಳ್ಳಿ ಬೇಕು",
       "t": "nanage ondu kilō īruḷḷi bēku",
       "e": "I need one kilo of onions"
      },
      {
       "n": "ಟೊಮೇಟೊಗಳು ಕೆಂಪಾಗಿವೆ",
       "t": "ṭomēṭogaḷu kempāgive",
       "e": "The tomatoes are red"
      },
      {
       "n": "ಮೆಣಸಿನಕಾಯಿ ತುಂಬಾ ಖಾರವಾಗಿದೆ",
       "t": "meṇasinakāyi tumbā khāravāgide",
       "e": "The chilli is very spicy"
      },
      {
       "n": "ಬದನೆಕಾಯಿ ಸಾರು ರುಚಿಯಾಗಿದೆ",
       "t": "badanekāyi sāru ruchiyāgide",
       "e": "The brinjal curry is tasty"
      }
     ]
    },
    {
     "id": "home",
     "title": "House & Home",
     "icon": "🛋️",
     "items": [
      {
       "n": "ಕೋಣೆ",
       "t": "kōṇe",
       "e": "Room"
      },
      {
       "n": "ಕಿಟಕಿ",
       "t": "kiṭaki",
       "e": "Window"
      },
      {
       "n": "ಗೋಡೆ",
       "t": "gōḍe",
       "e": "Wall"
      },
      {
       "n": "ಛಾವಣಿ",
       "t": "chhāvaṇi",
       "e": "Roof"
      },
      {
       "n": "ಅಡುಗೆಮನೆ",
       "t": "aḍugemane",
       "e": "Kitchen"
      },
      {
       "n": "ಹಾಸಿಗೆ",
       "t": "hāsige",
       "e": "Bed"
      },
      {
       "n": "ಕುರ್ಚಿ",
       "t": "kurchi",
       "e": "Chair"
      },
      {
       "n": "ಮೇಜು",
       "t": "mēju",
       "e": "Table"
      },
      {
       "n": "ದೀಪ",
       "t": "dīpa",
       "e": "Lamp"
      },
      {
       "n": "ಫ್ಯಾನ್",
       "t": "phyān",
       "e": "Fan"
      },
      {
       "n": "ಬೀಗದ ಕೈ",
       "t": "bīgada kai",
       "e": "Key"
      },
      {
       "n": "ಸ್ನಾನದ ಮನೆ",
       "t": "snānada mane",
       "e": "Bathroom"
      }
     ],
     "sentences": [
      {
       "n": "ಕಿಟಕಿ ತೆರೆಯಿರಿ",
       "t": "kiṭaki tereyiri",
       "e": "Open the window"
      },
      {
       "n": "ಬಾಗಿಲು ಮುಚ್ಚಿ",
       "t": "bāgilu muchchi",
       "e": "Close the door"
      },
      {
       "n": "ಅಮ್ಮ ಅಡುಗೆಮನೆಯಲ್ಲಿದ್ದಾರೆ",
       "t": "amma aḍugemaneyalliddāre",
       "e": "Mother is in the kitchen"
      },
      {
       "n": "ಬೀಗದ ಕೈ ಎಲ್ಲಿದೆ?",
       "t": "bīgada kai ellide?",
       "e": "Where is the key?"
      }
     ]
    },
    {
     "id": "kitchen",
     "title": "Kitchen & Cooking",
     "icon": "🍳",
     "items": [
      {
       "n": "ಎಣ್ಣೆ",
       "t": "eṇṇe",
       "e": "Oil"
      },
      {
       "n": "ತುಪ್ಪ",
       "t": "tuppa",
       "e": "Ghee"
      },
      {
       "n": "ಹಿಟ್ಟು",
       "t": "hiṭṭu",
       "e": "Flour"
      },
      {
       "n": "ಖಾರದ ಪುಡಿ",
       "t": "khārada puḍi",
       "e": "Chilli powder"
      },
      {
       "n": "ತಟ್ಟೆ",
       "t": "taṭṭe",
       "e": "Plate"
      },
      {
       "n": "ಲೋಟ",
       "t": "lōṭa",
       "e": "Glass"
      },
      {
       "n": "ಚಮಚ",
       "t": "chamacha",
       "e": "Spoon"
      },
      {
       "n": "ಚಾಕು",
       "t": "chāku",
       "e": "Knife"
      },
      {
       "n": "ಪಾತ್ರೆ",
       "t": "pātre",
       "e": "Pot (vessel)"
      },
      {
       "n": "ಒಲೆ",
       "t": "ole",
       "e": "Stove"
      },
      {
       "n": "ಅಡುಗೆ ಮಾಡು",
       "t": "aḍuge māḍu",
       "e": "Cook (verb)"
      },
      {
       "n": "ರೊಟ್ಟಿ",
       "t": "roṭṭi",
       "e": "Roti (bread)"
      }
     ],
     "sentences": [
      {
       "n": "ಅಮ್ಮ ಅಡುಗೆ ಮಾಡುತ್ತಿದ್ದಾರೆ",
       "t": "amma aḍuge māḍuttiddāre",
       "e": "Mother is cooking"
      },
      {
       "n": "ಒಂದು ಲೋಟ ನೀರು ಕೊಡಿ",
       "t": "ondu lōṭa nīru koḍi",
       "e": "Give me a glass of water"
      },
      {
       "n": "ಊಟ ಸಿದ್ಧವಾಗಿದೆ",
       "t": "ūṭa siddhavāgide",
       "e": "The food is ready"
      },
      {
       "n": "ತಟ್ಟೆಗಳನ್ನು ತೊಳೆಯಿರಿ",
       "t": "taṭṭegaḷannu toḷeyiri",
       "e": "Wash the plates"
      }
     ]
    },
    {
     "id": "wear",
     "title": "Clothes & Jewellery",
     "icon": "👗",
     "items": [
      {
       "n": "ಸೀರೆ",
       "t": "sīre",
       "e": "Saree"
      },
      {
       "n": "ಅಂಗಿ",
       "t": "aṅgi",
       "e": "Shirt"
      },
      {
       "n": "ಪಂಚೆ",
       "t": "panche",
       "e": "Dhoti"
      },
      {
       "n": "ಚಪ್ಪಲಿ",
       "t": "chappali",
       "e": "Sandals"
      },
      {
       "n": "ಶೂ",
       "t": "śū",
       "e": "Shoes"
      },
      {
       "n": "ಟೋಪಿ",
       "t": "ṭōpi",
       "e": "Cap"
      },
      {
       "n": "ಬಳೆ",
       "t": "baḷe",
       "e": "Bangles"
      },
      {
       "n": "ಉಂಗುರ",
       "t": "uṅgura",
       "e": "Ring"
      },
      {
       "n": "ಹಾರ",
       "t": "hāra",
       "e": "Necklace"
      },
      {
       "n": "ಚಿನ್ನ",
       "t": "chinna",
       "e": "Gold"
      },
      {
       "n": "ಬೆಳ್ಳಿ",
       "t": "beḷḷi",
       "e": "Silver"
      },
      {
       "n": "ಧರಿಸು",
       "t": "dharisu",
       "e": "Wear"
      }
     ],
     "sentences": [
      {
       "n": "ಅವಳು ಸೀರೆ ಉಟ್ಟಿದ್ದಾಳೆ",
       "t": "avaḷu sīre uṭṭiddāḷe",
       "e": "She is wearing a saree"
      },
      {
       "n": "ಈ ಅಂಗಿ ಹೊಸದು",
       "t": "ī aṅgi hosadu",
       "e": "This shirt is new"
      },
      {
       "n": "ಇದು ಚಿನ್ನದ ಉಂಗುರ",
       "t": "idu chinnada uṅgura",
       "e": "This is a gold ring"
      },
      {
       "n": "ಚಪ್ಪಲಿ ಬಿಚ್ಚಿ",
       "t": "chappali bichchi",
       "e": "Take off your footwear"
      }
     ]
    },
    {
     "id": "weather",
     "title": "Weather & Seasons",
     "icon": "🌦️",
     "items": [
      {
       "n": "ಹವಾಮಾನ",
       "t": "havāmāna",
       "e": "Weather"
      },
      {
       "n": "ಗಾಳಿ",
       "t": "gāḷi",
       "e": "Wind"
      },
      {
       "n": "ಮೋಡ",
       "t": "mōḍa",
       "e": "Cloud"
      },
      {
       "n": "ಆಕಾಶ",
       "t": "ākāśa",
       "e": "Sky"
      },
      {
       "n": "ನಕ್ಷತ್ರ",
       "t": "nakshatra",
       "e": "Star"
      },
      {
       "n": "ಬೇಸಿಗೆ",
       "t": "bēsige",
       "e": "Summer"
      },
      {
       "n": "ಚಳಿಗಾಲ",
       "t": "chaḷigāla",
       "e": "Winter"
      },
      {
       "n": "ಮಳೆಗಾಲ",
       "t": "maḷegāla",
       "e": "Rainy season"
      },
      {
       "n": "ಮಿಂಚು",
       "t": "minchu",
       "e": "Lightning"
      },
      {
       "n": "ಗುಡುಗು",
       "t": "guḍugu",
       "e": "Thunder"
      },
      {
       "n": "ಚಂಡಮಾರುತ",
       "t": "chaṇḍamāruta",
       "e": "Storm (cyclone)"
      },
      {
       "n": "ಮಂಜು",
       "t": "manju",
       "e": "Fog"
      }
     ],
     "sentences": [
      {
       "n": "ಇಂದು ತುಂಬಾ ಬಿಸಿಲು ಇದೆ",
       "t": "indu tumbā bisilu ide",
       "e": "It is very hot today"
      },
      {
       "n": "ಆಕಾಶ ನೀಲಿಯಾಗಿದೆ",
       "t": "ākāśa nīliyāgide",
       "e": "The sky is blue"
      },
      {
       "n": "ತಣ್ಣನೆಯ ಗಾಳಿ ಬೀಸುತ್ತಿದೆ",
       "t": "taṇṇaneya gāḷi bīsuttide",
       "e": "A cold wind is blowing"
      },
      {
       "n": "ನಾಳೆ ಮಳೆ ಬರುತ್ತದೆ",
       "t": "nāḷe maḷe baruttade",
       "e": "It will rain tomorrow"
      }
     ]
    },
    {
     "id": "days",
     "title": "Days of the Week",
     "icon": "📅",
     "items": [
      {
       "n": "ಭಾನುವಾರ",
       "t": "bhānuvāra",
       "e": "Sunday"
      },
      {
       "n": "ಸೋಮವಾರ",
       "t": "sōmavāra",
       "e": "Monday"
      },
      {
       "n": "ಮಂಗಳವಾರ",
       "t": "maṅgaḷavāra",
       "e": "Tuesday"
      },
      {
       "n": "ಬುಧವಾರ",
       "t": "budhavāra",
       "e": "Wednesday"
      },
      {
       "n": "ಗುರುವಾರ",
       "t": "guruvāra",
       "e": "Thursday"
      },
      {
       "n": "ಶುಕ್ರವಾರ",
       "t": "śukravāra",
       "e": "Friday"
      },
      {
       "n": "ಶನಿವಾರ",
       "t": "śanivāra",
       "e": "Saturday"
      },
      {
       "n": "ರಜೆ",
       "t": "raje",
       "e": "Holiday"
      },
      {
       "n": "ನಾಡಿದ್ದು",
       "t": "nāḍiddu",
       "e": "Day after tomorrow"
      },
      {
       "n": "ಪ್ರತಿದಿನ",
       "t": "pratidina",
       "e": "Every day"
      },
      {
       "n": "ದಿನಾಂಕ",
       "t": "dināṅka",
       "e": "Date"
      },
      {
       "n": "ಮುಂದಿನ ವಾರ",
       "t": "mundina vāra",
       "e": "Next week"
      }
     ],
     "sentences": [
      {
       "n": "ಇಂದು ಸೋಮವಾರ",
       "t": "indu sōmavāra",
       "e": "Today is Monday"
      },
      {
       "n": "ಭಾನುವಾರ ರಜೆ",
       "t": "bhānuvāra raje",
       "e": "Sunday is a holiday"
      },
      {
       "n": "ಇಂದು ದಿನಾಂಕ ಎಷ್ಟು?",
       "t": "indu dināṅka eshṭu?",
       "e": "What is today's date?"
      },
      {
       "n": "ನಾನು ಪ್ರತಿದಿನ ದೇವಸ್ಥಾನಕ್ಕೆ ಹೋಗುತ್ತೇನೆ",
       "t": "nānu pratidina dēvasthānakke hōguttēne",
       "e": "I go to the temple every day"
      }
     ]
    },
    {
     "id": "feel",
     "title": "Feelings",
     "icon": "😊",
     "items": [
      {
       "n": "ಸಂತೋಷ",
       "t": "santōsha",
       "e": "Happiness"
      },
      {
       "n": "ದುಃಖ",
       "t": "duḥkha",
       "e": "Sadness"
      },
      {
       "n": "ಕೋಪ",
       "t": "kōpa",
       "e": "Anger"
      },
      {
       "n": "ಭಯ",
       "t": "bhaya",
       "e": "Fear"
      },
      {
       "n": "ಪ್ರೀತಿ",
       "t": "prīti",
       "e": "Love"
      },
      {
       "n": "ಆಯಾಸ",
       "t": "āyāsa",
       "e": "Tiredness"
      },
      {
       "n": "ಹಸಿವು",
       "t": "hasivu",
       "e": "Hunger"
      },
      {
       "n": "ಬಾಯಾರಿಕೆ",
       "t": "bāyārike",
       "e": "Thirst"
      },
      {
       "n": "ಆಶ್ಚರ್ಯ",
       "t": "āścharya",
       "e": "Surprise"
      },
      {
       "n": "ನಾಚಿಕೆ",
       "t": "nāchike",
       "e": "Shyness"
      },
      {
       "n": "ಚಿಂತೆ",
       "t": "chinte",
       "e": "Worry"
      },
      {
       "n": "ಶಾಂತಿ",
       "t": "śānti",
       "e": "Peace (calm)"
      }
     ],
     "sentences": [
      {
       "n": "ನಾನು ತುಂಬಾ ಸಂತೋಷವಾಗಿದ್ದೇನೆ",
       "t": "nānu tumbā santōshavāgiddēne",
       "e": "I am very happy"
      },
      {
       "n": "ನನಗೆ ಆಯಾಸವಾಗಿದೆ",
       "t": "nanage āyāsavāgide",
       "e": "I am tired"
      },
      {
       "n": "ನನಗೆ ಬಾಯಾರಿಕೆಯಾಗಿದೆ",
       "t": "nanage bāyārikeyāgide",
       "e": "I am thirsty"
      },
      {
       "n": "ಚಿಂತಿಸಬೇಡಿ",
       "t": "chintisabēḍi",
       "e": "Don't worry"
      },
      {
       "n": "ನಿಮಗೆ ಏಕೆ ಕೋಪ?",
       "t": "nimage ēke kōpa?",
       "e": "Why are you angry?"
      }
     ]
    },
    {
     "id": "people",
     "title": "People & Pronouns",
     "icon": "👥",
     "items": [
      {
       "n": "ನೀನು",
       "t": "nīnu",
       "e": "You (informal)"
      },
      {
       "n": "ಅವನು",
       "t": "avanu",
       "e": "He"
      },
      {
       "n": "ಅವಳು",
       "t": "avaḷu",
       "e": "She"
      },
      {
       "n": "ನಾವು",
       "t": "nāvu",
       "e": "We"
      },
      {
       "n": "ಅವರು",
       "t": "avaru",
       "e": "They"
      },
      {
       "n": "ಇದು",
       "t": "idu",
       "e": "This"
      },
      {
       "n": "ಅದು",
       "t": "adu",
       "e": "That"
      },
      {
       "n": "ಗಂಡಸು",
       "t": "gaṇḍasu",
       "e": "Man"
      },
      {
       "n": "ಹೆಂಗಸು",
       "t": "heṅgasu",
       "e": "Woman"
      },
      {
       "n": "ಹುಡುಗ",
       "t": "huḍuga",
       "e": "Boy"
      },
      {
       "n": "ಹುಡುಗಿ",
       "t": "huḍugi",
       "e": "Girl"
      },
      {
       "n": "ಎಲ್ಲರೂ",
       "t": "ellarū",
       "e": "Everyone"
      }
     ],
     "sentences": [
      {
       "n": "ನಾವು ಸ್ನೇಹಿತರು",
       "t": "nāvu snēhitaru",
       "e": "We are friends"
      },
      {
       "n": "ಆ ಹುಡುಗಿ ನನ್ನ ತಂಗಿ",
       "t": "ā huḍugi nanna taṅgi",
       "e": "That girl is my younger sister"
      },
      {
       "n": "ಎಲ್ಲರೂ ಇಲ್ಲಿಗೆ ಬನ್ನಿ",
       "t": "ellarū illige banni",
       "e": "Everyone come here"
      },
      {
       "n": "ಅವರು ಶಾಲೆಗೆ ಹೋಗುತ್ತಿದ್ದಾರೆ",
       "t": "avaru śālege hōguttiddāre",
       "e": "They are going to school"
      }
     ]
    },
    {
     "id": "jobs",
     "title": "Jobs",
     "icon": "👩‍🏫",
     "items": [
      {
       "n": "ಶಿಕ್ಷಕ",
       "t": "śikshaka",
       "e": "Teacher"
      },
      {
       "n": "ವೈದ್ಯ",
       "t": "vaidya",
       "e": "Doctor"
      },
      {
       "n": "ರೈತ",
       "t": "raita",
       "e": "Farmer"
      },
      {
       "n": "ಪೊಲೀಸ್",
       "t": "polīs",
       "e": "Police"
      },
      {
       "n": "ಚಾಲಕ",
       "t": "chālaka",
       "e": "Driver"
      },
      {
       "n": "ಇಂಜಿನಿಯರ್",
       "t": "injiniyar",
       "e": "Engineer"
      },
      {
       "n": "ವಿದ್ಯಾರ್ಥಿ",
       "t": "vidyārthi",
       "e": "Student"
      },
      {
       "n": "ಅಂಗಡಿಯವನು",
       "t": "aṅgaḍiyavanu",
       "e": "Shopkeeper"
      },
      {
       "n": "ದರ್ಜಿ",
       "t": "darji",
       "e": "Tailor"
      },
      {
       "n": "ಅಡುಗೆಯವನು",
       "t": "aḍugeyavanu",
       "e": "Cook (person)"
      },
      {
       "n": "ಕೆಲಸ",
       "t": "kelasa",
       "e": "Work"
      },
      {
       "n": "ಕಚೇರಿ",
       "t": "kachēri",
       "e": "Office"
      }
     ],
     "sentences": [
      {
       "n": "ನನ್ನ ಅಪ್ಪ ರೈತ",
       "t": "nanna appa raita",
       "e": "My father is a farmer"
      },
      {
       "n": "ನಾನು ವಿದ್ಯಾರ್ಥಿ",
       "t": "nānu vidyārthi",
       "e": "I am a student"
      },
      {
       "n": "ವೈದ್ಯರು ಎಲ್ಲಿದ್ದಾರೆ?",
       "t": "vaidyaru elliddāre?",
       "e": "Where is the doctor?"
      },
      {
       "n": "ನಾನು ಕಚೇರಿಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ",
       "t": "nānu kachērige hōguttiddēne",
       "e": "I am going to the office"
      }
     ]
    },
    {
     "id": "study",
     "title": "School & Study",
     "icon": "🎒",
     "items": [
      {
       "n": "ಪೆನ್ನು",
       "t": "pennu",
       "e": "Pen"
      },
      {
       "n": "ಪೆನ್ಸಿಲ್",
       "t": "pensil",
       "e": "Pencil"
      },
      {
       "n": "ಕಾಗದ",
       "t": "kāgada",
       "e": "Paper"
      },
      {
       "n": "ತರಗತಿ",
       "t": "taragati",
       "e": "Class"
      },
      {
       "n": "ಪಾಠ",
       "t": "pāṭha",
       "e": "Lesson"
      },
      {
       "n": "ಪರೀಕ್ಷೆ",
       "t": "parīkshe",
       "e": "Exam"
      },
      {
       "n": "ಪ್ರಶ್ನೆ",
       "t": "praśne",
       "e": "Question"
      },
      {
       "n": "ಉತ್ತರ",
       "t": "uttara",
       "e": "Answer"
      },
      {
       "n": "ಭಾಷೆ",
       "t": "bhāshe",
       "e": "Language"
      },
      {
       "n": "ಪದ",
       "t": "pada",
       "e": "Word"
      },
      {
       "n": "ಅಕ್ಷರ",
       "t": "akshara",
       "e": "Letter (of the alphabet)"
      },
      {
       "n": "ಮನೆಗೆಲಸ",
       "t": "manegelasa",
       "e": "Homework"
      }
     ],
     "sentences": [
      {
       "n": "ನನಗೆ ನಾಳೆ ಪರೀಕ್ಷೆ ಇದೆ",
       "t": "nanage nāḷe parīkshe ide",
       "e": "I have an exam tomorrow"
      },
      {
       "n": "ನನಗೆ ಒಂದು ಪೆನ್ನು ಕೊಡಿ",
       "t": "nanage ondu pennu koḍi",
       "e": "Give me a pen"
      },
      {
       "n": "ಕನ್ನಡ ಒಂದು ಸುಂದರ ಭಾಷೆ",
       "t": "Kannaḍa ondu sundara bhāshe",
       "e": "Kannada is a beautiful language"
      },
      {
       "n": "ನನಗೆ ಉತ್ತರ ಗೊತ್ತು",
       "t": "nanage uttara gottu",
       "e": "I know the answer"
      }
     ]
    },
    {
     "id": "travel",
     "title": "Travel",
     "icon": "🚆",
     "items": [
      {
       "n": "ಕಾರು",
       "t": "kāru",
       "e": "Car"
      },
      {
       "n": "ಸೈಕಲ್",
       "t": "saikal",
       "e": "Bicycle"
      },
      {
       "n": "ಆಟೋ",
       "t": "āṭō",
       "e": "Auto-rickshaw"
      },
      {
       "n": "ವಿಮಾನ",
       "t": "vimāna",
       "e": "Aeroplane"
      },
      {
       "n": "ದೋಣಿ",
       "t": "dōṇi",
       "e": "Boat"
      },
      {
       "n": "ಟಿಕೆಟ್",
       "t": "ṭikeṭ",
       "e": "Ticket"
      },
      {
       "n": "ಪ್ರಯಾಣ",
       "t": "prayāṇa",
       "e": "Journey"
      },
      {
       "n": "ವಿಮಾನ ನಿಲ್ದಾಣ",
       "t": "vimāna nildāṇa",
       "e": "Airport"
      },
      {
       "n": "ಸಾಮಾನು",
       "t": "sāmānu",
       "e": "Luggage"
      },
      {
       "n": "ವೇಗವಾಗಿ",
       "t": "vēgavāgi",
       "e": "Fast"
      },
      {
       "n": "ನಿಧಾನವಾಗಿ",
       "t": "nidhānavāgi",
       "e": "Slowly"
      },
      {
       "n": "ನಿಲ್ಲಿಸಿ",
       "t": "nillisi",
       "e": "Stop"
      }
     ],
     "sentences": [
      {
       "n": "ಒಂದು ಟಿಕೆಟ್ ಕೊಡಿ",
       "t": "ondu ṭikeṭ koḍi",
       "e": "Give me one ticket"
      },
      {
       "n": "ಇಲ್ಲಿ ನಿಲ್ಲಿಸಿ",
       "t": "illi nillisi",
       "e": "Stop here"
      },
      {
       "n": "ನಿಲ್ದಾಣ ಎಷ್ಟು ದೂರ?",
       "t": "nildāṇa eshṭu dūra?",
       "e": "How far is the station?"
      },
      {
       "n": "ಶುಭ ಪ್ರಯಾಣ",
       "t": "śubha prayāṇa",
       "e": "Have a good journey"
      }
     ]
    },
    {
     "id": "nature",
     "title": "Nature",
     "icon": "🏞️",
     "items": [
      {
       "n": "ಬೆಟ್ಟ",
       "t": "beṭṭa",
       "e": "Mountain"
      },
      {
       "n": "ಸಮುದ್ರ",
       "t": "samudra",
       "e": "Sea"
      },
      {
       "n": "ಕಾಡು",
       "t": "kāḍu",
       "e": "Forest"
      },
      {
       "n": "ಭೂಮಿ",
       "t": "bhūmi",
       "e": "Earth"
      },
      {
       "n": "ಮರಳು",
       "t": "maraḷu",
       "e": "Sand"
      },
      {
       "n": "ಎಲೆ",
       "t": "ele",
       "e": "Leaf"
      },
      {
       "n": "ಬೆಂಕಿ",
       "t": "beṅki",
       "e": "Fire"
      },
      {
       "n": "ಹುಲ್ಲು",
       "t": "hullu",
       "e": "Grass"
      },
      {
       "n": "ಕೆರೆ",
       "t": "kere",
       "e": "Pond"
      },
      {
       "n": "ಬೀಜ",
       "t": "bīja",
       "e": "Seed"
      },
      {
       "n": "ಜಲಪಾತ",
       "t": "jalapāta",
       "e": "Waterfall"
      },
      {
       "n": "ಕಡಲತೀರ",
       "t": "kaḍalatīra",
       "e": "Beach"
      }
     ],
     "sentences": [
      {
       "n": "ಸಮುದ್ರ ತುಂಬಾ ದೊಡ್ಡದು",
       "t": "samudra tumbā doḍḍadu",
       "e": "The sea is very big"
      },
      {
       "n": "ಹುಲಿಗಳು ಕಾಡಿನಲ್ಲಿ ವಾಸಿಸುತ್ತವೆ",
       "t": "huligaḷu kāḍinalli vāsisuttave",
       "e": "Tigers live in the forest"
      },
      {
       "n": "ಎಲೆಗಳು ಹಸಿರಾಗಿವೆ",
       "t": "elegaḷu hasirāgive",
       "e": "The leaves are green"
      },
      {
       "n": "ಕಡಲತೀರಕ್ಕೆ ಹೋಗೋಣ",
       "t": "kaḍalatīrakke hōgōṇa",
       "e": "Let's go to the beach"
      }
     ]
    },
    {
     "id": "routine",
     "title": "Daily Routine",
     "icon": "🌅",
     "items": [
      {
       "n": "ಎದ್ದೇಳು",
       "t": "eddēḷu",
       "e": "Wake up"
      },
      {
       "n": "ಸ್ನಾನ ಮಾಡು",
       "t": "snāna māḍu",
       "e": "Bathe"
      },
      {
       "n": "ಹಲ್ಲುಜ್ಜು",
       "t": "hallujju",
       "e": "Brush your teeth"
      },
      {
       "n": "ತೊಳೆ",
       "t": "toḷe",
       "e": "Wash"
      },
      {
       "n": "ಕೆಲಸ ಮಾಡು",
       "t": "kelasa māḍu",
       "e": "Do work"
      },
      {
       "n": "ಓಡು",
       "t": "ōḍu",
       "e": "Run"
      },
      {
       "n": "ನಡೆ",
       "t": "naḍe",
       "e": "Walk"
      },
      {
       "n": "ತೆರೆ",
       "t": "tere",
       "e": "Open"
      },
      {
       "n": "ಮುಚ್ಚು",
       "t": "muchchu",
       "e": "Close"
      },
      {
       "n": "ಕರೆ",
       "t": "kare",
       "e": "Call"
      },
      {
       "n": "ಕಾಯಿ",
       "t": "kāyi",
       "e": "Wait"
      },
      {
       "n": "ಸಹಾಯ ಮಾಡು",
       "t": "sahāya māḍu",
       "e": "Help"
      }
     ],
     "sentences": [
      {
       "n": "ನಾನು ಆರು ಗಂಟೆಗೆ ಏಳುತ್ತೇನೆ",
       "t": "nānu āru gaṇṭege ēḷuttēne",
       "e": "I wake up at six"
      },
      {
       "n": "ಸ್ವಲ್ಪ ಕಾಯಿರಿ",
       "t": "svalpa kāyiri",
       "e": "Wait a little"
      },
      {
       "n": "ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ",
       "t": "dayaviṭṭu nanage sahāya māḍi",
       "e": "Please help me"
      },
      {
       "n": "ನಾನು ಪ್ರತಿದಿನ ನಡೆಯುತ್ತೇನೆ",
       "t": "nānu pratidina naḍeyuttēne",
       "e": "I walk every day"
      }
     ]
    },
    {
     "id": "opp",
     "title": "Opposites",
     "icon": "↔️",
     "items": [
      {
       "n": "ಎತ್ತರ",
       "t": "ettara",
       "e": "Tall"
      },
      {
       "n": "ಗಿಡ್ಡ",
       "t": "giḍḍa",
       "e": "Short (height)"
      },
      {
       "n": "ಭಾರ",
       "t": "bhāra",
       "e": "Heavy"
      },
      {
       "n": "ಹಗುರ",
       "t": "hagura",
       "e": "Light (weight)"
      },
      {
       "n": "ತುಂಬಿದ",
       "t": "tumbida",
       "e": "Full"
      },
      {
       "n": "ಖಾಲಿ",
       "t": "khāli",
       "e": "Empty"
      },
      {
       "n": "ಸ್ವಚ್ಛ",
       "t": "svachchha",
       "e": "Clean"
      },
      {
       "n": "ಕೊಳಕು",
       "t": "koḷaku",
       "e": "Dirty"
      },
      {
       "n": "ಶ್ರೀಮಂತ",
       "t": "śrīmanta",
       "e": "Rich"
      },
      {
       "n": "ಬಡವ",
       "t": "baḍava",
       "e": "Poor"
      },
      {
       "n": "ಸುಲಭ",
       "t": "sulabha",
       "e": "Easy"
      },
      {
       "n": "ಕಷ್ಟ",
       "t": "kashṭa",
       "e": "Difficult"
      }
     ],
     "sentences": [
      {
       "n": "ಈ ಚೀಲ ಭಾರವಾಗಿದೆ",
       "t": "ī chīla bhāravāgide",
       "e": "This bag is heavy"
      },
      {
       "n": "ಲೋಟ ಖಾಲಿಯಾಗಿದೆ",
       "t": "lōṭa khāliyāgide",
       "e": "The glass is empty"
      },
      {
       "n": "ಕನ್ನಡ ಸುಲಭ",
       "t": "Kannaḍa sulabha",
       "e": "Kannada is easy"
      },
      {
       "n": "ಕೋಣೆ ಸ್ವಚ್ಛವಾಗಿದೆ",
       "t": "kōṇe svachchhavāgide",
       "e": "The room is clean"
      }
     ]
    },
    {
     "id": "num2",
     "title": "Numbers 30–1000",
     "icon": "💯",
     "items": [
      {
       "n": "ಇಪ್ಪತ್ತೈದು",
       "t": "ippattaidu",
       "e": "Twenty-five (25)"
      },
      {
       "n": "ಮೂವತ್ತು",
       "t": "mūvattu",
       "e": "Thirty (30)"
      },
      {
       "n": "ನಲವತ್ತು",
       "t": "nalavattu",
       "e": "Forty (40)"
      },
      {
       "n": "ಐವತ್ತು",
       "t": "aivattu",
       "e": "Fifty (50)"
      },
      {
       "n": "ಅರವತ್ತು",
       "t": "aravattu",
       "e": "Sixty (60)"
      },
      {
       "n": "ಎಪ್ಪತ್ತು",
       "t": "eppattu",
       "e": "Seventy (70)"
      },
      {
       "n": "ಎಂಬತ್ತು",
       "t": "embattu",
       "e": "Eighty (80)"
      },
      {
       "n": "ತೊಂಬತ್ತು",
       "t": "tombattu",
       "e": "Ninety (90)"
      },
      {
       "n": "ನೂರು",
       "t": "nūru",
       "e": "Hundred (100)"
      },
      {
       "n": "ಸಾವಿರ",
       "t": "sāvira",
       "e": "Thousand (1000)"
      },
      {
       "n": "ಅರ್ಧ",
       "t": "ardha",
       "e": "Half"
      },
      {
       "n": "ಮೊದಲ",
       "t": "modala",
       "e": "First"
      }
     ],
     "sentences": [
      {
       "n": "ಇದರ ಬೆಲೆ ಐವತ್ತು ರೂಪಾಯಿ",
       "t": "idara bele aivattu rūpāyi",
       "e": "This costs fifty rupees"
      },
      {
       "n": "ನನ್ನ ಅಜ್ಜನಿಗೆ ಎಂಬತ್ತು ವರ್ಷ",
       "t": "nanna ajjanige embattu varsha",
       "e": "My grandfather is eighty years old"
      },
      {
       "n": "ನನಗೆ ಅರ್ಧ ಕೊಡಿ",
       "t": "nanage ardha koḍi",
       "e": "Give me half"
      },
      {
       "n": "ನೂರು ವಿದ್ಯಾರ್ಥಿಗಳು ಇದ್ದಾರೆ",
       "t": "nūru vidyārthigaḷu iddāre",
       "e": "There are a hundred students"
      }
     ]
    },
    {
     "id": "fest",
     "title": "Festivals & Culture",
     "icon": "🪔",
     "items": [
      {
       "n": "ಹಬ್ಬ",
       "t": "habba",
       "e": "Festival"
      },
      {
       "n": "ದೀಪಾವಳಿ",
       "t": "dīpāvaḷi",
       "e": "Diwali"
      },
      {
       "n": "ಸಂಕ್ರಾಂತಿ",
       "t": "saṅkrānti",
       "e": "Sankranti"
      },
      {
       "n": "ಯುಗಾದಿ",
       "t": "yugādi",
       "e": "Ugadi (Kannada New Year)"
      },
      {
       "n": "ದಸರಾ",
       "t": "dasarā",
       "e": "Dasara (Mysuru festival)"
      },
      {
       "n": "ಮದುವೆ",
       "t": "maduve",
       "e": "Wedding"
      },
      {
       "n": "ಉಡುಗೊರೆ",
       "t": "uḍugore",
       "e": "Gift"
      },
      {
       "n": "ಹಾಡು",
       "t": "hāḍu",
       "e": "Song"
      },
      {
       "n": "ನೃತ್ಯ",
       "t": "nṛtya",
       "e": "Dance"
      },
      {
       "n": "ದೇವರು",
       "t": "dēvaru",
       "e": "God"
      },
      {
       "n": "ಪ್ರಾರ್ಥನೆ",
       "t": "prārthane",
       "e": "Prayer"
      },
      {
       "n": "ರಂಗೋಲಿ",
       "t": "raṅgōli",
       "e": "Rangoli (floor art)"
      }
     ],
     "sentences": [
      {
       "n": "ಸಂಕ್ರಾಂತಿ ಹಬ್ಬದ ಶುಭಾಶಯಗಳು",
       "t": "saṅkrānti habbada śubhāśayagaḷu",
       "e": "Happy Sankranti"
      },
      {
       "n": "ನಾವು ದೀಪಾವಳಿ ಆಚರಿಸುತ್ತೇವೆ",
       "t": "nāvu dīpāvaḷi ācharisuttēve",
       "e": "We celebrate Diwali"
      },
      {
       "n": "ಯುಗಾದಿ ಕನ್ನಡ ಹೊಸ ವರ್ಷ",
       "t": "yugādi Kannaḍa hosa varsha",
       "e": "Ugadi is the Kannada New Year"
      },
      {
       "n": "ಮದುವೆಗೆ ಬನ್ನಿ",
       "t": "maduvege banni",
       "e": "Come to the wedding"
      }
     ]
    },
    {
     "id": "farm",
     "title": "Village & Farming",
     "icon": "🌾",
     "items": [
      {
       "n": "ಹೊಲ",
       "t": "hola",
       "e": "Field"
      },
      {
       "n": "ಬೆಳೆ",
       "t": "beḷe",
       "e": "Crop"
      },
      {
       "n": "ಭತ್ತ",
       "t": "bhatta",
       "e": "Paddy"
      },
      {
       "n": "ಬಾವಿ",
       "t": "bāvi",
       "e": "Well (for water)"
      },
      {
       "n": "ನೇಗಿಲು",
       "t": "nēgilu",
       "e": "Plough"
      },
      {
       "n": "ಎತ್ತು",
       "t": "ettu",
       "e": "Bullock"
      },
      {
       "n": "ಮಣ್ಣು",
       "t": "maṇṇu",
       "e": "Soil"
      },
      {
       "n": "ಸುಗ್ಗಿ",
       "t": "suggi",
       "e": "Harvest"
      },
      {
       "n": "ಗಾಡಿ",
       "t": "gāḍi",
       "e": "Cart"
      },
      {
       "n": "ಗುಡಿಸಲು",
       "t": "guḍisalu",
       "e": "Hut"
      },
      {
       "n": "ತೆಂಗಿನ ಮರ",
       "t": "teṅgina mara",
       "e": "Coconut tree"
      },
      {
       "n": "ಕಬ್ಬು",
       "t": "kabbu",
       "e": "Sugarcane"
      }
     ],
     "sentences": [
      {
       "n": "ರೈತ ಹೊಲದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಾನೆ",
       "t": "raita holadalli kelasa māḍuttāne",
       "e": "The farmer works in the field"
      },
      {
       "n": "ಭತ್ತ ಹಸಿರಾಗಿದೆ",
       "t": "bhatta hasirāgide",
       "e": "The paddy is green"
      },
      {
       "n": "ಬಾವಿಯಲ್ಲಿ ನೀರು ಇದೆ",
       "t": "bāviyalli nīru ide",
       "e": "There is water in the well"
      },
      {
       "n": "ಹಳ್ಳಿಯ ಜೀವನ ಶಾಂತವಾಗಿದೆ",
       "t": "haḷḷiya jīvana śāntavāgide",
       "e": "Village life is peaceful"
      }
     ]
    },
    {
     "id": "phrases",
     "title": "Useful Phrases",
     "icon": "💬",
     "items": [
      {
       "n": "ಸ್ವಲ್ಪ ಕೇಳಿ",
       "t": "svalpa kēḷi",
       "e": "Excuse me (to get attention)"
      },
      {
       "n": "ಪರವಾಗಿಲ್ಲ",
       "t": "paravāgilla",
       "e": "No problem"
      },
      {
       "n": "ಖಂಡಿತ",
       "t": "khaṇḍita",
       "e": "Of course"
      },
      {
       "n": "ಬಹುಶಃ",
       "t": "bahuśaḥ",
       "e": "Maybe"
      },
      {
       "n": "ನನಗೆ ಗೊತ್ತು",
       "t": "nanage gottu",
       "e": "I know"
      },
      {
       "n": "ನನಗೆ ಗೊತ್ತಿಲ್ಲ",
       "t": "nanage gottilla",
       "e": "I don't know"
      },
      {
       "n": "ಸಾಕು",
       "t": "sāku",
       "e": "Enough"
      },
      {
       "n": "ಸ್ವಲ್ಪ",
       "t": "svalpa",
       "e": "A little"
      },
      {
       "n": "ಒಂದು ನಿಮಿಷ",
       "t": "ondu nimisha",
       "e": "One minute"
      },
      {
       "n": "ಅಭಿನಂದನೆಗಳು",
       "t": "abhinandanegaḷu",
       "e": "Congratulations"
      },
      {
       "n": "ಶುಭ ರಾತ್ರಿ",
       "t": "śubha rātri",
       "e": "Good night"
      },
      {
       "n": "ಹುಷಾರು",
       "t": "hushāru",
       "e": "Take care"
      }
     ],
     "sentences": [
      {
       "n": "ನೀವು ಇಂಗ್ಲಿಷ್ ಮಾತಾಡುತ್ತೀರಾ?",
       "t": "nīvu iṅglish mātāḍuttīrā?",
       "e": "Do you speak English?"
      },
      {
       "n": "ಇನ್ನೊಮ್ಮೆ ಹೇಳಿ",
       "t": "innomme hēḷi",
       "e": "Please say that again"
      },
      {
       "n": "ಇದರ ಅರ್ಥ ಏನು?",
       "t": "idara artha ēnu?",
       "e": "What does this mean?"
      },
      {
       "n": "ನಾನು ಸ್ವಲ್ಪ ಕನ್ನಡ ಮಾತಾಡುತ್ತೇನೆ",
       "t": "nānu svalpa Kannaḍa mātāḍuttēne",
       "e": "I speak a little Kannada"
      }
     ]
    }
   ],
   "alphabet": {
    "vowels": [
     [
      "ಅ",
      "a"
     ],
     [
      "ಆ",
      "ā"
     ],
     [
      "ಇ",
      "i"
     ],
     [
      "ಈ",
      "ī"
     ],
     [
      "ಉ",
      "u"
     ],
     [
      "ಊ",
      "ū"
     ],
     [
      "ಋ",
      "ru"
     ],
     [
      "ಎ",
      "e"
     ],
     [
      "ಏ",
      "ē"
     ],
     [
      "ಐ",
      "ai"
     ],
     [
      "ಒ",
      "o"
     ],
     [
      "ಓ",
      "ō"
     ],
     [
      "ಔ",
      "au"
     ]
    ],
    "consonants": [
     [
      "ಕ",
      "ka"
     ],
     [
      "ಖ",
      "kha"
     ],
     [
      "ಗ",
      "ga"
     ],
     [
      "ಘ",
      "gha"
     ],
     [
      "ಙ",
      "ṅa"
     ],
     [
      "ಚ",
      "cha"
     ],
     [
      "ಛ",
      "chha"
     ],
     [
      "ಜ",
      "ja"
     ],
     [
      "ಝ",
      "jha"
     ],
     [
      "ಞ",
      "ña"
     ],
     [
      "ಟ",
      "ṭa"
     ],
     [
      "ಠ",
      "ṭha"
     ],
     [
      "ಡ",
      "ḍa"
     ],
     [
      "ಢ",
      "ḍha"
     ],
     [
      "ಣ",
      "ṇa"
     ],
     [
      "ತ",
      "ta"
     ],
     [
      "ಥ",
      "tha"
     ],
     [
      "ದ",
      "da"
     ],
     [
      "ಧ",
      "dha"
     ],
     [
      "ನ",
      "na"
     ],
     [
      "ಪ",
      "pa"
     ],
     [
      "ಫ",
      "pha"
     ],
     [
      "ಬ",
      "ba"
     ],
     [
      "ಭ",
      "bha"
     ],
     [
      "ಮ",
      "ma"
     ],
     [
      "ಯ",
      "ya"
     ],
     [
      "ರ",
      "ra"
     ],
     [
      "ಲ",
      "la"
     ],
     [
      "ವ",
      "va"
     ],
     [
      "ಶ",
      "śa"
     ],
     [
      "ಷ",
      "sha"
     ],
     [
      "ಸ",
      "sa"
     ],
     [
      "ಹ",
      "ha"
     ],
     [
      "ಳ",
      "ḷa"
     ]
    ]
   }
  }
  /*END kn*/,
  /*LANG mr*/
  mr: {
   "name": "Marathi",
   "native": "मराठी",
   "speech": "mr",
   "script": "Devanagari",
   "region": "Maharashtra",
   "units": [
    {
     "id": "greet",
     "title": "Greetings",
     "icon": "🙏",
     "items": [
      {
       "n": "नमस्कार",
       "t": "namaskār",
       "e": "Hello"
      },
      {
       "n": "धन्यवाद",
       "t": "dhanyavād",
       "e": "Thank you"
      },
      {
       "n": "हो",
       "t": "ho",
       "e": "Yes"
      },
      {
       "n": "नाही",
       "t": "nāhī",
       "e": "No"
      },
      {
       "n": "कृपया",
       "t": "kṛpayā",
       "e": "Please"
      },
      {
       "n": "माफ करा",
       "t": "māph karā",
       "e": "Sorry"
      },
      {
       "n": "चांगला",
       "t": "chāṅglā",
       "e": "Good"
      },
      {
       "n": "मित्र",
       "t": "mitra",
       "e": "Friend"
      },
      {
       "n": "स्वागत",
       "t": "svāgat",
       "e": "Welcome"
      },
      {
       "n": "ठीक आहे",
       "t": "ṭhīk āhe",
       "e": "Okay"
      },
      {
       "n": "येतो",
       "t": "yeto",
       "e": "Goodbye (I'll be back)"
      },
      {
       "n": "वाईट",
       "t": "vāīṭ",
       "e": "Bad"
      },
      {
       "n": "नाव",
       "t": "nāv",
       "e": "Name"
      },
      {
       "n": "मी",
       "t": "mī",
       "e": "I"
      },
      {
       "n": "तुम्ही",
       "t": "tumhī",
       "e": "You (respectful)"
      },
      {
       "n": "खूप",
       "t": "khūp",
       "e": "Very"
      }
     ],
     "sentences": [
      {
       "n": "तुम्ही कसे आहात?",
       "t": "tumhī kase āhāt?",
       "e": "How are you?"
      },
      {
       "n": "मी बरा आहे",
       "t": "mī barā āhe",
       "e": "I am fine"
      },
      {
       "n": "तुमचे नाव काय आहे?",
       "t": "tumche nāv kāy āhe?",
       "e": "What is your name?"
      },
      {
       "n": "माझे नाव रवी आहे",
       "t": "mājhe nāv Ravī āhe",
       "e": "My name is Ravi"
      },
      {
       "n": "खूप धन्यवाद",
       "t": "khūp dhanyavād",
       "e": "Thank you very much"
      },
      {
       "n": "तुम्हाला भेटून आनंद झाला",
       "t": "tumhālā bheṭūn ānand jhālā",
       "e": "Nice to meet you"
      }
     ]
    },
    {
     "id": "family",
     "title": "Family",
     "icon": "👪",
     "items": [
      {
       "n": "आई",
       "t": "āī",
       "e": "Mother"
      },
      {
       "n": "बाबा",
       "t": "bābā",
       "e": "Father"
      },
      {
       "n": "दादा",
       "t": "dādā",
       "e": "Elder brother"
      },
      {
       "n": "ताई",
       "t": "tāī",
       "e": "Elder sister"
      },
      {
       "n": "धाकटा भाऊ",
       "t": "dhākaṭā bhāū",
       "e": "Younger brother"
      },
      {
       "n": "धाकटी बहीण",
       "t": "dhākaṭī bahīṇ",
       "e": "Younger sister"
      },
      {
       "n": "मुलगा",
       "t": "mulgā",
       "e": "Son"
      },
      {
       "n": "मुलगी",
       "t": "mulgī",
       "e": "Daughter"
      },
      {
       "n": "आजी",
       "t": "ājī",
       "e": "Grandmother"
      },
      {
       "n": "आजोबा",
       "t": "ājobā",
       "e": "Grandfather"
      },
      {
       "n": "नवरा",
       "t": "navrā",
       "e": "Husband"
      },
      {
       "n": "बायको",
       "t": "bāyko",
       "e": "Wife"
      },
      {
       "n": "मूल",
       "t": "mūl",
       "e": "Child"
      },
      {
       "n": "कुटुंब",
       "t": "kuṭumb",
       "e": "Family"
      },
      {
       "n": "मामा",
       "t": "māmā",
       "e": "Uncle (mother's brother)"
      },
      {
       "n": "आत्या",
       "t": "ātyā",
       "e": "Aunt (father's sister)"
      }
     ],
     "sentences": [
      {
       "n": "ही माझी आई आहे",
       "t": "hī mājhī āī āhe",
       "e": "This is my mother"
      },
      {
       "n": "माझे बाबा शिक्षक आहेत",
       "t": "mājhe bābā shikshak āhet",
       "e": "My father is a teacher"
      },
      {
       "n": "मला एक धाकटी बहीण आहे",
       "t": "malā ek dhākaṭī bahīṇ āhe",
       "e": "I have one younger sister"
      },
      {
       "n": "माझे कुटुंब मोठे आहे",
       "t": "mājhe kuṭumb moṭhe āhe",
       "e": "My family is big"
      },
      {
       "n": "माझे आजोबा गावात राहतात",
       "t": "mājhe ājobā gāvāt rāhtāt",
       "e": "My grandfather lives in the village"
      }
     ]
    },
    {
     "id": "num",
     "title": "Numbers 1–20",
     "icon": "🔢",
     "items": [
      {
       "n": "एक",
       "t": "ek",
       "e": "One (1)"
      },
      {
       "n": "दोन",
       "t": "don",
       "e": "Two (2)"
      },
      {
       "n": "तीन",
       "t": "tīn",
       "e": "Three (3)"
      },
      {
       "n": "चार",
       "t": "chār",
       "e": "Four (4)"
      },
      {
       "n": "पाच",
       "t": "pāch",
       "e": "Five (5)"
      },
      {
       "n": "सहा",
       "t": "sahā",
       "e": "Six (6)"
      },
      {
       "n": "सात",
       "t": "sāt",
       "e": "Seven (7)"
      },
      {
       "n": "आठ",
       "t": "āṭh",
       "e": "Eight (8)"
      },
      {
       "n": "नऊ",
       "t": "naū",
       "e": "Nine (9)"
      },
      {
       "n": "दहा",
       "t": "dahā",
       "e": "Ten (10)"
      },
      {
       "n": "अकरा",
       "t": "akrā",
       "e": "Eleven (11)"
      },
      {
       "n": "बारा",
       "t": "bārā",
       "e": "Twelve (12)"
      },
      {
       "n": "तेरा",
       "t": "terā",
       "e": "Thirteen (13)"
      },
      {
       "n": "चौदा",
       "t": "chaudā",
       "e": "Fourteen (14)"
      },
      {
       "n": "पंधरा",
       "t": "pandhrā",
       "e": "Fifteen (15)"
      },
      {
       "n": "सोळा",
       "t": "soḷā",
       "e": "Sixteen (16)"
      },
      {
       "n": "सतरा",
       "t": "satrā",
       "e": "Seventeen (17)"
      },
      {
       "n": "अठरा",
       "t": "aṭhrā",
       "e": "Eighteen (18)"
      },
      {
       "n": "एकोणीस",
       "t": "ekoṇīs",
       "e": "Nineteen (19)"
      },
      {
       "n": "वीस",
       "t": "vīs",
       "e": "Twenty (20)"
      }
     ],
     "sentences": [
      {
       "n": "माझ्याकडे दोन पुस्तके आहेत",
       "t": "mājhyākaḍe don pustake āhet",
       "e": "I have two books"
      },
      {
       "n": "मी वीस वर्षांचा आहे",
       "t": "mī vīs varshānchā āhe",
       "e": "I am twenty years old"
      },
      {
       "n": "मला पाच केळी द्या",
       "t": "malā pāch keḷī dyā",
       "e": "Give me five bananas"
      },
      {
       "n": "माझ्या घरात चार माणसे आहेत",
       "t": "mājhyā gharāt chār māṇase āhet",
       "e": "There are four people in my house"
      }
     ]
    },
    {
     "id": "food",
     "title": "Food & Drink",
     "icon": "🍛",
     "items": [
      {
       "n": "पाणी",
       "t": "pāṇī",
       "e": "Water"
      },
      {
       "n": "भात",
       "t": "bhāt",
       "e": "Rice"
      },
      {
       "n": "दूध",
       "t": "dūdh",
       "e": "Milk"
      },
      {
       "n": "फळ",
       "t": "phaḷ",
       "e": "Fruit"
      },
      {
       "n": "केळे",
       "t": "keḷe",
       "e": "Banana"
      },
      {
       "n": "आंबा",
       "t": "āmbā",
       "e": "Mango"
      },
      {
       "n": "चहा",
       "t": "chahā",
       "e": "Tea"
      },
      {
       "n": "मीठ",
       "t": "mīṭh",
       "e": "Salt"
      },
      {
       "n": "भाज्या",
       "t": "bhājyā",
       "e": "Vegetables"
      },
      {
       "n": "आमटी",
       "t": "āmṭī",
       "e": "Curry"
      },
      {
       "n": "अंडे",
       "t": "aṇḍe",
       "e": "Egg"
      },
      {
       "n": "मासा",
       "t": "māsā",
       "e": "Fish"
      },
      {
       "n": "साखर",
       "t": "sākhar",
       "e": "Sugar"
      },
      {
       "n": "कॉफी",
       "t": "kŏphī",
       "e": "Coffee"
      },
      {
       "n": "दही",
       "t": "dahī",
       "e": "Curd"
      },
      {
       "n": "डाळ",
       "t": "ḍāḷ",
       "e": "Dal (lentils)"
      }
     ],
     "sentences": [
      {
       "n": "मी पाणी पितो",
       "t": "mī pāṇī pito",
       "e": "I drink water"
      },
      {
       "n": "मी भात खातो",
       "t": "mī bhāt khāto",
       "e": "I eat rice"
      },
      {
       "n": "मला चहा हवा आहे",
       "t": "malā chahā havā āhe",
       "e": "I want tea"
      },
      {
       "n": "मला मासे आवडतात",
       "t": "malā māse āvaḍtāt",
       "e": "I like fish"
      },
      {
       "n": "जेवण चविष्ट आहे",
       "t": "jevaṇ chavishṭ āhe",
       "e": "The food is tasty"
      },
      {
       "n": "मला भूक लागली आहे",
       "t": "malā bhūk lāglī āhe",
       "e": "I am hungry"
      }
     ]
    },
    {
     "id": "color",
     "title": "Colours & Describing",
     "icon": "🎨",
     "items": [
      {
       "n": "लाल",
       "t": "lāl",
       "e": "Red"
      },
      {
       "n": "हिरवा",
       "t": "hirvā",
       "e": "Green"
      },
      {
       "n": "पांढरा",
       "t": "pāṇḍhrā",
       "e": "White"
      },
      {
       "n": "काळा",
       "t": "kāḷā",
       "e": "Black"
      },
      {
       "n": "पिवळा",
       "t": "pivḷā",
       "e": "Yellow"
      },
      {
       "n": "निळा",
       "t": "niḷā",
       "e": "Blue"
      },
      {
       "n": "नारिंगी",
       "t": "nāriṅgī",
       "e": "Orange"
      },
      {
       "n": "गुलाबी",
       "t": "gulābī",
       "e": "Pink"
      },
      {
       "n": "रंग",
       "t": "raṅg",
       "e": "Colour"
      },
      {
       "n": "सुंदर",
       "t": "sundar",
       "e": "Beautiful"
      },
      {
       "n": "मोठा",
       "t": "moṭhā",
       "e": "Big"
      },
      {
       "n": "लहान",
       "t": "lahān",
       "e": "Small"
      },
      {
       "n": "नवीन",
       "t": "navīn",
       "e": "New"
      },
      {
       "n": "जुना",
       "t": "junā",
       "e": "Old"
      },
      {
       "n": "गरम",
       "t": "garam",
       "e": "Hot"
      },
      {
       "n": "थंड",
       "t": "thaṇḍ",
       "e": "Cold"
      }
     ],
     "sentences": [
      {
       "n": "दूध पांढरे असते",
       "t": "dūdh pāṇḍhre aste",
       "e": "Milk is white"
      },
      {
       "n": "झाड हिरवे आहे",
       "t": "jhāḍ hirve āhe",
       "e": "The tree is green"
      },
      {
       "n": "चहा गरम आहे",
       "t": "chahā garam āhe",
       "e": "The tea is hot"
      },
      {
       "n": "दूध थंड आहे",
       "t": "dūdh thaṇḍ āhe",
       "e": "The milk is cold"
      },
      {
       "n": "हे मोठे घर आहे",
       "t": "he moṭhe ghar āhe",
       "e": "This is a big house"
      }
     ]
    },
    {
     "id": "around",
     "title": "Around Us",
     "icon": "🏡",
     "items": [
      {
       "n": "घर",
       "t": "ghar",
       "e": "House"
      },
      {
       "n": "शाळा",
       "t": "shāḷā",
       "e": "School"
      },
      {
       "n": "पुस्तक",
       "t": "pustak",
       "e": "Book"
      },
      {
       "n": "कुत्रा",
       "t": "kutrā",
       "e": "Dog"
      },
      {
       "n": "मांजर",
       "t": "mānjar",
       "e": "Cat"
      },
      {
       "n": "गाय",
       "t": "gāy",
       "e": "Cow"
      },
      {
       "n": "झाड",
       "t": "jhāḍ",
       "e": "Tree"
      },
      {
       "n": "सूर्य",
       "t": "sūrya",
       "e": "Sun"
      },
      {
       "n": "चंद्र",
       "t": "chandra",
       "e": "Moon"
      },
      {
       "n": "फूल",
       "t": "phūl",
       "e": "Flower"
      },
      {
       "n": "नदी",
       "t": "nadī",
       "e": "River"
      },
      {
       "n": "गाव",
       "t": "gāv",
       "e": "Village"
      },
      {
       "n": "रस्ता",
       "t": "rastā",
       "e": "Road"
      },
      {
       "n": "पक्षी",
       "t": "pakshī",
       "e": "Bird"
      },
      {
       "n": "पाऊस",
       "t": "pāūs",
       "e": "Rain"
      },
      {
       "n": "दार",
       "t": "dār",
       "e": "Door"
      }
     ],
     "sentences": [
      {
       "n": "हे माझे घर आहे",
       "t": "he mājhe ghar āhe",
       "e": "This is my house"
      },
      {
       "n": "कुत्रा मोठा आहे",
       "t": "kutrā moṭhā āhe",
       "e": "The dog is big"
      },
      {
       "n": "मी शाळेत जातो",
       "t": "mī shāḷet jāto",
       "e": "I go to school"
      },
      {
       "n": "पाऊस पडत आहे",
       "t": "pāūs paḍat āhe",
       "e": "It is raining"
      },
      {
       "n": "पक्षी झाडावर आहे",
       "t": "pakshī jhāḍāvar āhe",
       "e": "The bird is on the tree"
      },
      {
       "n": "फूल सुंदर आहे",
       "t": "phūl sundar āhe",
       "e": "The flower is beautiful"
      }
     ]
    },
    {
     "id": "time",
     "title": "Time",
     "icon": "⏰",
     "items": [
      {
       "n": "आज",
       "t": "āj",
       "e": "Today"
      },
      {
       "n": "उद्या",
       "t": "udyā",
       "e": "Tomorrow"
      },
      {
       "n": "काल",
       "t": "kāl",
       "e": "Yesterday"
      },
      {
       "n": "सकाळ",
       "t": "sakāḷ",
       "e": "Morning"
      },
      {
       "n": "रात्र",
       "t": "rātra",
       "e": "Night"
      },
      {
       "n": "दिवस",
       "t": "divas",
       "e": "Day"
      },
      {
       "n": "आता",
       "t": "ātā",
       "e": "Now"
      },
      {
       "n": "नंतर",
       "t": "nantar",
       "e": "Later"
      },
      {
       "n": "आठवडा",
       "t": "āṭhavḍā",
       "e": "Week"
      },
      {
       "n": "महिना",
       "t": "mahinā",
       "e": "Month"
      },
      {
       "n": "वर्ष",
       "t": "varsha",
       "e": "Year"
      },
      {
       "n": "संध्याकाळ",
       "t": "sandhyākāḷ",
       "e": "Evening"
      },
      {
       "n": "दुपार",
       "t": "dupār",
       "e": "Afternoon"
      },
      {
       "n": "वेळ",
       "t": "veḷ",
       "e": "Time"
      },
      {
       "n": "नेहमी",
       "t": "nehmī",
       "e": "Always"
      },
      {
       "n": "कधी?",
       "t": "kadhī?",
       "e": "When?"
      }
     ],
     "sentences": [
      {
       "n": "उद्या भेटू",
       "t": "udyā bheṭū",
       "e": "See you tomorrow"
      },
      {
       "n": "मी आता जात आहे",
       "t": "mī ātā jāt āhe",
       "e": "I am going now"
      },
      {
       "n": "किती वाजले?",
       "t": "kitī vājle?",
       "e": "What time is it?"
      },
      {
       "n": "संध्याकाळी या",
       "t": "sandhyākāḷī yā",
       "e": "Come in the evening"
      },
      {
       "n": "काल पाऊस पडला",
       "t": "kāl pāūs paḍlā",
       "e": "It rained yesterday"
      }
     ]
    },
    {
     "id": "body",
     "title": "Body & Health",
     "icon": "🩺",
     "items": [
      {
       "n": "डोके",
       "t": "ḍoke",
       "e": "Head"
      },
      {
       "n": "डोळा",
       "t": "ḍoḷā",
       "e": "Eye"
      },
      {
       "n": "कान",
       "t": "kān",
       "e": "Ear"
      },
      {
       "n": "नाक",
       "t": "nāk",
       "e": "Nose"
      },
      {
       "n": "तोंड",
       "t": "toṇḍ",
       "e": "Mouth"
      },
      {
       "n": "दात",
       "t": "dāt",
       "e": "Tooth"
      },
      {
       "n": "हात",
       "t": "hāt",
       "e": "Hand"
      },
      {
       "n": "पाय",
       "t": "pāy",
       "e": "Leg"
      },
      {
       "n": "केस",
       "t": "kes",
       "e": "Hair"
      },
      {
       "n": "चेहरा",
       "t": "chehrā",
       "e": "Face"
      },
      {
       "n": "पोट",
       "t": "poṭ",
       "e": "Stomach"
      },
      {
       "n": "बोट",
       "t": "boṭ",
       "e": "Finger"
      },
      {
       "n": "हृदय",
       "t": "hṛday",
       "e": "Heart"
      },
      {
       "n": "पाठ",
       "t": "pāṭh",
       "e": "Back (of body)"
      },
      {
       "n": "शरीर",
       "t": "sharīr",
       "e": "Body"
      },
      {
       "n": "दुखणे",
       "t": "dukhṇe",
       "e": "Pain"
      }
     ],
     "sentences": [
      {
       "n": "माझे डोके दुखत आहे",
       "t": "mājhe ḍoke dukhat āhe",
       "e": "I have a headache"
      },
      {
       "n": "हात धुवा",
       "t": "hāt dhuvā",
       "e": "Wash your hands"
      },
      {
       "n": "माझे पोट दुखत आहे",
       "t": "mājhe poṭ dukhat āhe",
       "e": "My stomach hurts"
      },
      {
       "n": "डोळे बंद करा",
       "t": "ḍoḷe band karā",
       "e": "Close your eyes"
      },
      {
       "n": "माझी तब्येत बरी नाही",
       "t": "mājhī tabyet barī nāhī",
       "e": "I am not well"
      }
     ]
    },
    {
     "id": "act",
     "title": "Everyday Actions",
     "icon": "🏃",
     "items": [
      {
       "n": "खा",
       "t": "khā",
       "e": "Eat"
      },
      {
       "n": "पी",
       "t": "pī",
       "e": "Drink"
      },
      {
       "n": "जा",
       "t": "jā",
       "e": "Go"
      },
      {
       "n": "ये",
       "t": "ye",
       "e": "Come"
      },
      {
       "n": "बघ",
       "t": "bagh",
       "e": "See"
      },
      {
       "n": "वाच",
       "t": "vāch",
       "e": "Read"
      },
      {
       "n": "लिही",
       "t": "lihī",
       "e": "Write"
      },
      {
       "n": "बोल",
       "t": "bol",
       "e": "Speak"
      },
      {
       "n": "ऐक",
       "t": "aik",
       "e": "Listen"
      },
      {
       "n": "झोप",
       "t": "jhop",
       "e": "Sleep"
      },
      {
       "n": "बैस",
       "t": "bais",
       "e": "Sit"
      },
      {
       "n": "उभा राहा",
       "t": "ubhā rāhā",
       "e": "Stand"
      },
      {
       "n": "दे",
       "t": "de",
       "e": "Give"
      },
      {
       "n": "घे",
       "t": "ghe",
       "e": "Take"
      },
      {
       "n": "शिक",
       "t": "shik",
       "e": "Learn"
      },
      {
       "n": "खेळ",
       "t": "kheḷ",
       "e": "Play"
      }
     ],
     "sentences": [
      {
       "n": "मी मराठी शिकत आहे",
       "t": "mī Marāṭhī shikat āhe",
       "e": "I am learning Marathi"
      },
      {
       "n": "कृपया बसा",
       "t": "kṛpayā basā",
       "e": "Please sit"
      },
      {
       "n": "हळू बोला",
       "t": "haḷū bolā",
       "e": "Speak slowly"
      },
      {
       "n": "मुले खेळत आहेत",
       "t": "mule kheḷat āhet",
       "e": "The children are playing"
      },
      {
       "n": "मी पुस्तक वाचतो",
       "t": "mī pustak vāchto",
       "e": "I read a book"
      },
      {
       "n": "मला समजत नाही",
       "t": "malā samajat nāhī",
       "e": "I don't understand"
      }
     ]
    },
    {
     "id": "place",
     "title": "Places & Directions",
     "icon": "🧭",
     "items": [
      {
       "n": "रुग्णालय",
       "t": "rugṇālay",
       "e": "Hospital"
      },
      {
       "n": "दुकान",
       "t": "dukān",
       "e": "Shop"
      },
      {
       "n": "बाजार",
       "t": "bājār",
       "e": "Market"
      },
      {
       "n": "मंदिर",
       "t": "mandir",
       "e": "Temple"
      },
      {
       "n": "स्टेशन",
       "t": "sṭeshan",
       "e": "Station"
      },
      {
       "n": "बस",
       "t": "bas",
       "e": "Bus"
      },
      {
       "n": "रेल्वे",
       "t": "relve",
       "e": "Train"
      },
      {
       "n": "शहर",
       "t": "shahar",
       "e": "City"
      },
      {
       "n": "इथे",
       "t": "ithe",
       "e": "Here"
      },
      {
       "n": "तिथे",
       "t": "tithe",
       "e": "There"
      },
      {
       "n": "उजवा",
       "t": "ujvā",
       "e": "Right (direction)"
      },
      {
       "n": "डावा",
       "t": "ḍāvā",
       "e": "Left"
      },
      {
       "n": "जवळ",
       "t": "javaḷ",
       "e": "Near"
      },
      {
       "n": "लांब",
       "t": "lāmb",
       "e": "Far"
      },
      {
       "n": "सरळ",
       "t": "saraḷ",
       "e": "Straight"
      },
      {
       "n": "कुठे?",
       "t": "kuṭhe?",
       "e": "Where?"
      }
     ],
     "sentences": [
      {
       "n": "रुग्णालय कुठे आहे?",
       "t": "rugṇālay kuṭhe āhe?",
       "e": "Where is the hospital?"
      },
      {
       "n": "उजवीकडे वळा",
       "t": "ujvīkaḍe vaḷā",
       "e": "Turn right"
      },
      {
       "n": "सरळ जा",
       "t": "saraḷ jā",
       "e": "Go straight"
      },
      {
       "n": "दुकान जवळच आहे",
       "t": "dukān javaḷach āhe",
       "e": "The shop is nearby"
      },
      {
       "n": "बस कधी येईल?",
       "t": "bas kadhī yeīl?",
       "e": "When will the bus come?"
      }
     ]
    },
    {
     "id": "shop",
     "title": "Shopping & Questions",
     "icon": "🛍️",
     "items": [
      {
       "n": "किती?",
       "t": "kitī?",
       "e": "How much?"
      },
      {
       "n": "पैसे",
       "t": "paise",
       "e": "Money"
      },
      {
       "n": "रुपया",
       "t": "rupayā",
       "e": "Rupee"
      },
      {
       "n": "किंमत",
       "t": "kiṁmat",
       "e": "Price"
      },
      {
       "n": "स्वस्त",
       "t": "svasta",
       "e": "Cheap"
      },
      {
       "n": "महाग",
       "t": "mahāg",
       "e": "Expensive"
      },
      {
       "n": "विकत घे",
       "t": "vikat ghe",
       "e": "Buy"
      },
      {
       "n": "विक",
       "t": "vik",
       "e": "Sell"
      },
      {
       "n": "काय?",
       "t": "kāy?",
       "e": "What?"
      },
      {
       "n": "कोण?",
       "t": "koṇ?",
       "e": "Who?"
      },
      {
       "n": "का?",
       "t": "kā?",
       "e": "Why?"
      },
      {
       "n": "कसे?",
       "t": "kase?",
       "e": "How?"
      },
      {
       "n": "कोणते?",
       "t": "koṇte?",
       "e": "Which?"
      },
      {
       "n": "पिशवी",
       "t": "pishvī",
       "e": "Bag"
      },
      {
       "n": "कपडे",
       "t": "kapḍe",
       "e": "Clothes"
      },
      {
       "n": "आणखी",
       "t": "āṇkhī",
       "e": "More"
      }
     ],
     "sentences": [
      {
       "n": "हे किती आहे?",
       "t": "he kitī āhe?",
       "e": "How much is this?"
      },
      {
       "n": "हे खूप महाग आहे",
       "t": "he khūp mahāg āhe",
       "e": "This is too expensive"
      },
      {
       "n": "थोडे कमी करा",
       "t": "thoḍe kamī karā",
       "e": "Reduce it a little"
      },
      {
       "n": "मला कपडे घ्यायचे आहेत",
       "t": "malā kapḍe ghyāyche āhet",
       "e": "I want to buy clothes"
      },
      {
       "n": "तो कोण आहे?",
       "t": "to koṇ āhe?",
       "e": "Who is he?"
      }
     ]
    },
    {
     "id": "animals",
     "title": "Animals",
     "icon": "🐘",
     "items": [
      {
       "n": "हत्ती",
       "t": "hattī",
       "e": "Elephant"
      },
      {
       "n": "घोडा",
       "t": "ghoḍā",
       "e": "Horse"
      },
      {
       "n": "सिंह",
       "t": "siṁha",
       "e": "Lion"
      },
      {
       "n": "वाघ",
       "t": "vāgh",
       "e": "Tiger"
      },
      {
       "n": "माकड",
       "t": "mākaḍ",
       "e": "Monkey"
      },
      {
       "n": "शेळी",
       "t": "sheḷī",
       "e": "Goat"
      },
      {
       "n": "म्हैस",
       "t": "mhais",
       "e": "Buffalo"
      },
      {
       "n": "साप",
       "t": "sāp",
       "e": "Snake"
      },
      {
       "n": "उंदीर",
       "t": "undīr",
       "e": "Rat"
      },
      {
       "n": "कोंबडी",
       "t": "kombḍī",
       "e": "Hen"
      },
      {
       "n": "कावळा",
       "t": "kāvḷā",
       "e": "Crow"
      },
      {
       "n": "मोर",
       "t": "mor",
       "e": "Peacock"
      }
     ],
     "sentences": [
      {
       "n": "हत्ती खूप मोठा आहे",
       "t": "hattī khūp moṭhā āhe",
       "e": "The elephant is very big"
      },
      {
       "n": "माकड झाडावर आहे",
       "t": "mākaḍ jhāḍāvar āhe",
       "e": "The monkey is on the tree"
      },
      {
       "n": "मला सापाची भीती वाटते",
       "t": "malā sāpāchī bhītī vāṭte",
       "e": "I am afraid of snakes"
      },
      {
       "n": "मोर नाचत आहे",
       "t": "mor nāchat āhe",
       "e": "The peacock is dancing"
      }
     ]
    },
    {
     "id": "fruits",
     "title": "Fruits",
     "icon": "🍎",
     "items": [
      {
       "n": "सफरचंद",
       "t": "sapharchand",
       "e": "Apple"
      },
      {
       "n": "द्राक्षे",
       "t": "drākshe",
       "e": "Grapes"
      },
      {
       "n": "नारळ",
       "t": "nāraḷ",
       "e": "Coconut"
      },
      {
       "n": "फणस",
       "t": "phaṇas",
       "e": "Jackfruit"
      },
      {
       "n": "पेरू",
       "t": "perū",
       "e": "Guava"
      },
      {
       "n": "पपई",
       "t": "papaī",
       "e": "Papaya"
      },
      {
       "n": "डाळिंब",
       "t": "ḍāḷimb",
       "e": "Pomegranate"
      },
      {
       "n": "कलिंगड",
       "t": "kaliṅgaḍ",
       "e": "Watermelon"
      },
      {
       "n": "लिंबू",
       "t": "limbū",
       "e": "Lemon"
      },
      {
       "n": "अननस",
       "t": "ananas",
       "e": "Pineapple"
      },
      {
       "n": "चिंच",
       "t": "chinch",
       "e": "Tamarind"
      },
      {
       "n": "मोसंबी",
       "t": "mosambī",
       "e": "Sweet lime (mosambi)"
      }
     ],
     "sentences": [
      {
       "n": "मला आंबे आवडतात",
       "t": "malā āmbe āvaḍtāt",
       "e": "I like mangoes"
      },
      {
       "n": "हे सफरचंद गोड आहे",
       "t": "he sapharchand goḍ āhe",
       "e": "This apple is sweet"
      },
      {
       "n": "लिंबू आंबट आहे",
       "t": "limbū āmbaṭ āhe",
       "e": "The lemon is sour"
      },
      {
       "n": "मला नारळपाणी द्या",
       "t": "malā nāraḷpāṇī dyā",
       "e": "Give me coconut water"
      }
     ]
    },
    {
     "id": "veg",
     "title": "Vegetables",
     "icon": "🥕",
     "items": [
      {
       "n": "बटाटा",
       "t": "baṭāṭā",
       "e": "Potato"
      },
      {
       "n": "कांदा",
       "t": "kāndā",
       "e": "Onion"
      },
      {
       "n": "टोमॅटो",
       "t": "ṭomĕṭo",
       "e": "Tomato"
      },
      {
       "n": "वांगे",
       "t": "vāṅge",
       "e": "Brinjal"
      },
      {
       "n": "भेंडी",
       "t": "bheṇḍī",
       "e": "Okra (lady's finger)"
      },
      {
       "n": "गाजर",
       "t": "gājar",
       "e": "Carrot"
      },
      {
       "n": "कोबी",
       "t": "kobī",
       "e": "Cabbage"
      },
      {
       "n": "फुलकोबी",
       "t": "phulkobī",
       "e": "Cauliflower"
      },
      {
       "n": "हिरवी मिरची",
       "t": "hirvī mirchī",
       "e": "Green chilli"
      },
      {
       "n": "लसूण",
       "t": "lasūṇ",
       "e": "Garlic"
      },
      {
       "n": "आले",
       "t": "āle",
       "e": "Ginger"
      },
      {
       "n": "पालक",
       "t": "pālak",
       "e": "Spinach"
      }
     ],
     "sentences": [
      {
       "n": "मला एक किलो कांदे हवे आहेत",
       "t": "malā ek kilo kānde have āhet",
       "e": "I need one kilo of onions"
      },
      {
       "n": "टोमॅटो लाल आहेत",
       "t": "ṭomĕṭo lāl āhet",
       "e": "The tomatoes are red"
      },
      {
       "n": "मिरची खूप तिखट आहे",
       "t": "mirchī khūp tikhaṭ āhe",
       "e": "The chilli is very spicy"
      },
      {
       "n": "वांग्याची भाजी चविष्ट आहे",
       "t": "vāṅgyāchī bhājī chavishṭ āhe",
       "e": "The brinjal curry is tasty"
      }
     ]
    },
    {
     "id": "home",
     "title": "House & Home",
     "icon": "🛋️",
     "items": [
      {
       "n": "खोली",
       "t": "kholī",
       "e": "Room"
      },
      {
       "n": "खिडकी",
       "t": "khiḍkī",
       "e": "Window"
      },
      {
       "n": "भिंत",
       "t": "bhint",
       "e": "Wall"
      },
      {
       "n": "छप्पर",
       "t": "chhappar",
       "e": "Roof"
      },
      {
       "n": "स्वयंपाकघर",
       "t": "svayampākghar",
       "e": "Kitchen"
      },
      {
       "n": "पलंग",
       "t": "palaṅg",
       "e": "Bed"
      },
      {
       "n": "खुर्ची",
       "t": "khurchī",
       "e": "Chair"
      },
      {
       "n": "टेबल",
       "t": "ṭebal",
       "e": "Table"
      },
      {
       "n": "दिवा",
       "t": "divā",
       "e": "Lamp"
      },
      {
       "n": "पंखा",
       "t": "paṅkhā",
       "e": "Fan"
      },
      {
       "n": "किल्ली",
       "t": "killī",
       "e": "Key"
      },
      {
       "n": "न्हाणीघर",
       "t": "nhāṇīghar",
       "e": "Bathroom"
      }
     ],
     "sentences": [
      {
       "n": "खिडकी उघडा",
       "t": "khiḍkī ughaḍā",
       "e": "Open the window"
      },
      {
       "n": "दार बंद करा",
       "t": "dār band karā",
       "e": "Close the door"
      },
      {
       "n": "आई स्वयंपाकघरात आहे",
       "t": "āī svayampākgharāt āhe",
       "e": "Mother is in the kitchen"
      },
      {
       "n": "किल्ली कुठे आहे?",
       "t": "killī kuṭhe āhe?",
       "e": "Where is the key?"
      }
     ]
    },
    {
     "id": "kitchen",
     "title": "Kitchen & Cooking",
     "icon": "🍳",
     "items": [
      {
       "n": "तेल",
       "t": "tel",
       "e": "Oil"
      },
      {
       "n": "तूप",
       "t": "tūp",
       "e": "Ghee"
      },
      {
       "n": "पीठ",
       "t": "pīṭh",
       "e": "Flour"
      },
      {
       "n": "तिखट",
       "t": "tikhaṭ",
       "e": "Chilli powder"
      },
      {
       "n": "ताट",
       "t": "tāṭ",
       "e": "Plate"
      },
      {
       "n": "पेला",
       "t": "pelā",
       "e": "Glass"
      },
      {
       "n": "चमचा",
       "t": "chamchā",
       "e": "Spoon"
      },
      {
       "n": "सुरी",
       "t": "surī",
       "e": "Knife"
      },
      {
       "n": "भांडे",
       "t": "bhāṇḍe",
       "e": "Pot (vessel)"
      },
      {
       "n": "चूल",
       "t": "chūl",
       "e": "Stove"
      },
      {
       "n": "स्वयंपाक कर",
       "t": "svayampāk kar",
       "e": "Cook (verb)"
      },
      {
       "n": "पोळी",
       "t": "poḷī",
       "e": "Roti (bread)"
      }
     ],
     "sentences": [
      {
       "n": "आई स्वयंपाक करत आहे",
       "t": "āī svayampāk karat āhe",
       "e": "Mother is cooking"
      },
      {
       "n": "एक पेला पाणी द्या",
       "t": "ek pelā pāṇī dyā",
       "e": "Give me a glass of water"
      },
      {
       "n": "जेवण तयार आहे",
       "t": "jevaṇ tayār āhe",
       "e": "The food is ready"
      },
      {
       "n": "ताटे धुवा",
       "t": "tāṭe dhuvā",
       "e": "Wash the plates"
      }
     ]
    },
    {
     "id": "wear",
     "title": "Clothes & Jewellery",
     "icon": "👗",
     "items": [
      {
       "n": "साडी",
       "t": "sāḍī",
       "e": "Saree"
      },
      {
       "n": "शर्ट",
       "t": "sharṭ",
       "e": "Shirt"
      },
      {
       "n": "धोतर",
       "t": "dhotar",
       "e": "Dhoti"
      },
      {
       "n": "चप्पल",
       "t": "chappal",
       "e": "Sandals"
      },
      {
       "n": "बूट",
       "t": "būṭ",
       "e": "Shoes"
      },
      {
       "n": "टोपी",
       "t": "ṭopī",
       "e": "Cap"
      },
      {
       "n": "बांगड्या",
       "t": "bāṅgḍyā",
       "e": "Bangles"
      },
      {
       "n": "अंगठी",
       "t": "aṅgṭhī",
       "e": "Ring"
      },
      {
       "n": "हार",
       "t": "hār",
       "e": "Necklace"
      },
      {
       "n": "सोने",
       "t": "sone",
       "e": "Gold"
      },
      {
       "n": "चांदी",
       "t": "chāndī",
       "e": "Silver"
      },
      {
       "n": "घाल",
       "t": "ghāl",
       "e": "Wear"
      }
     ],
     "sentences": [
      {
       "n": "तिने साडी नेसली आहे",
       "t": "tine sāḍī neslī āhe",
       "e": "She is wearing a saree"
      },
      {
       "n": "हा शर्ट नवीन आहे",
       "t": "hā sharṭ navīn āhe",
       "e": "This shirt is new"
      },
      {
       "n": "ही सोन्याची अंगठी आहे",
       "t": "hī sonyāchī aṅgṭhī āhe",
       "e": "This is a gold ring"
      },
      {
       "n": "चपला काढा",
       "t": "chaplā kāḍhā",
       "e": "Take off your footwear"
      }
     ]
    },
    {
     "id": "weather",
     "title": "Weather & Seasons",
     "icon": "🌦️",
     "items": [
      {
       "n": "हवामान",
       "t": "havāmān",
       "e": "Weather"
      },
      {
       "n": "वारा",
       "t": "vārā",
       "e": "Wind"
      },
      {
       "n": "ढग",
       "t": "ḍhag",
       "e": "Cloud"
      },
      {
       "n": "आकाश",
       "t": "ākāsh",
       "e": "Sky"
      },
      {
       "n": "तारा",
       "t": "tārā",
       "e": "Star"
      },
      {
       "n": "उन्हाळा",
       "t": "unhāḷā",
       "e": "Summer"
      },
      {
       "n": "हिवाळा",
       "t": "hivāḷā",
       "e": "Winter"
      },
      {
       "n": "पावसाळा",
       "t": "pāvsāḷā",
       "e": "Rainy season"
      },
      {
       "n": "वीज",
       "t": "vīj",
       "e": "Lightning"
      },
      {
       "n": "गडगडाट",
       "t": "gaḍgaḍāṭ",
       "e": "Thunder"
      },
      {
       "n": "वादळ",
       "t": "vādaḷ",
       "e": "Storm (cyclone)"
      },
      {
       "n": "धुके",
       "t": "dhuke",
       "e": "Fog"
      }
     ],
     "sentences": [
      {
       "n": "आज खूप ऊन आहे",
       "t": "āj khūp ūn āhe",
       "e": "It is very hot today"
      },
      {
       "n": "आकाश निळे आहे",
       "t": "ākāsh niḷe āhe",
       "e": "The sky is blue"
      },
      {
       "n": "थंड वारा वाहत आहे",
       "t": "thaṇḍ vārā vāhat āhe",
       "e": "A cold wind is blowing"
      },
      {
       "n": "उद्या पाऊस पडेल",
       "t": "udyā pāūs paḍel",
       "e": "It will rain tomorrow"
      }
     ]
    },
    {
     "id": "days",
     "title": "Days of the Week",
     "icon": "📅",
     "items": [
      {
       "n": "रविवार",
       "t": "ravivār",
       "e": "Sunday"
      },
      {
       "n": "सोमवार",
       "t": "somvār",
       "e": "Monday"
      },
      {
       "n": "मंगळवार",
       "t": "maṅgaḷvār",
       "e": "Tuesday"
      },
      {
       "n": "बुधवार",
       "t": "budhvār",
       "e": "Wednesday"
      },
      {
       "n": "गुरुवार",
       "t": "guruvār",
       "e": "Thursday"
      },
      {
       "n": "शुक्रवार",
       "t": "shukravār",
       "e": "Friday"
      },
      {
       "n": "शनिवार",
       "t": "shanivār",
       "e": "Saturday"
      },
      {
       "n": "सुट्टी",
       "t": "suṭṭī",
       "e": "Holiday"
      },
      {
       "n": "परवा",
       "t": "parvā",
       "e": "Day after tomorrow"
      },
      {
       "n": "रोज",
       "t": "roj",
       "e": "Every day"
      },
      {
       "n": "तारीख",
       "t": "tārīkh",
       "e": "Date"
      },
      {
       "n": "पुढचा आठवडा",
       "t": "puḍhchā āṭhavḍā",
       "e": "Next week"
      }
     ],
     "sentences": [
      {
       "n": "आज सोमवार आहे",
       "t": "āj somvār āhe",
       "e": "Today is Monday"
      },
      {
       "n": "रविवारी सुट्टी असते",
       "t": "ravivārī suṭṭī aste",
       "e": "Sunday is a holiday"
      },
      {
       "n": "आज तारीख किती आहे?",
       "t": "āj tārīkh kitī āhe?",
       "e": "What is today's date?"
      },
      {
       "n": "मी रोज मंदिरात जातो",
       "t": "mī roj mandirāt jāto",
       "e": "I go to the temple every day"
      }
     ]
    },
    {
     "id": "feel",
     "title": "Feelings",
     "icon": "😊",
     "items": [
      {
       "n": "आनंद",
       "t": "ānand",
       "e": "Happiness"
      },
      {
       "n": "दुःख",
       "t": "duḥkha",
       "e": "Sadness"
      },
      {
       "n": "राग",
       "t": "rāg",
       "e": "Anger"
      },
      {
       "n": "भीती",
       "t": "bhītī",
       "e": "Fear"
      },
      {
       "n": "प्रेम",
       "t": "prem",
       "e": "Love"
      },
      {
       "n": "थकवा",
       "t": "thakvā",
       "e": "Tiredness"
      },
      {
       "n": "भूक",
       "t": "bhūk",
       "e": "Hunger"
      },
      {
       "n": "तहान",
       "t": "tahān",
       "e": "Thirst"
      },
      {
       "n": "आश्चर्य",
       "t": "āshcharya",
       "e": "Surprise"
      },
      {
       "n": "लाज",
       "t": "lāj",
       "e": "Shyness"
      },
      {
       "n": "काळजी",
       "t": "kāḷjī",
       "e": "Worry"
      },
      {
       "n": "शांती",
       "t": "shāntī",
       "e": "Peace (calm)"
      }
     ],
     "sentences": [
      {
       "n": "मी खूप आनंदी आहे",
       "t": "mī khūp ānandī āhe",
       "e": "I am very happy"
      },
      {
       "n": "मी थकलो आहे",
       "t": "mī thaklo āhe",
       "e": "I am tired"
      },
      {
       "n": "मला तहान लागली आहे",
       "t": "malā tahān lāglī āhe",
       "e": "I am thirsty"
      },
      {
       "n": "काळजी करू नका",
       "t": "kāḷjī karū nakā",
       "e": "Don't worry"
      },
      {
       "n": "तुम्ही का रागावला आहात?",
       "t": "tumhī kā rāgāvlā āhāt?",
       "e": "Why are you angry?"
      }
     ]
    },
    {
     "id": "people",
     "title": "People & Pronouns",
     "icon": "👥",
     "items": [
      {
       "n": "तू",
       "t": "tū",
       "e": "You (informal)"
      },
      {
       "n": "तो",
       "t": "to",
       "e": "He"
      },
      {
       "n": "ती",
       "t": "tī",
       "e": "She"
      },
      {
       "n": "आम्ही",
       "t": "āmhī",
       "e": "We"
      },
      {
       "n": "ते लोक",
       "t": "te lok",
       "e": "They"
      },
      {
       "n": "हे",
       "t": "he",
       "e": "This"
      },
      {
       "n": "ते",
       "t": "te",
       "e": "That"
      },
      {
       "n": "पुरुष",
       "t": "purush",
       "e": "Man"
      },
      {
       "n": "स्त्री",
       "t": "strī",
       "e": "Woman"
      },
      {
       "n": "लहान मुलगा",
       "t": "lahān mulgā",
       "e": "Boy"
      },
      {
       "n": "लहान मुलगी",
       "t": "lahān mulgī",
       "e": "Girl"
      },
      {
       "n": "सगळे",
       "t": "sagaḷe",
       "e": "Everyone"
      }
     ],
     "sentences": [
      {
       "n": "आम्ही मित्र आहोत",
       "t": "āmhī mitra āhot",
       "e": "We are friends"
      },
      {
       "n": "ती मुलगी माझी धाकटी बहीण आहे",
       "t": "tī mulgī mājhī dhākaṭī bahīṇ āhe",
       "e": "That girl is my younger sister"
      },
      {
       "n": "सगळे इकडे या",
       "t": "sagaḷe ikaḍe yā",
       "e": "Everyone come here"
      },
      {
       "n": "ते शाळेत जात आहेत",
       "t": "te shāḷet jāt āhet",
       "e": "They are going to school"
      }
     ]
    },
    {
     "id": "jobs",
     "title": "Jobs",
     "icon": "👩‍🏫",
     "items": [
      {
       "n": "शिक्षक",
       "t": "shikshak",
       "e": "Teacher"
      },
      {
       "n": "डॉक्टर",
       "t": "ḍŏkṭar",
       "e": "Doctor"
      },
      {
       "n": "शेतकरी",
       "t": "shetkarī",
       "e": "Farmer"
      },
      {
       "n": "पोलीस",
       "t": "polīs",
       "e": "Police"
      },
      {
       "n": "चालक",
       "t": "chālak",
       "e": "Driver"
      },
      {
       "n": "अभियंता",
       "t": "abhiyantā",
       "e": "Engineer"
      },
      {
       "n": "विद्यार्थी",
       "t": "vidyārthī",
       "e": "Student"
      },
      {
       "n": "दुकानदार",
       "t": "dukāndār",
       "e": "Shopkeeper"
      },
      {
       "n": "शिंपी",
       "t": "shimpī",
       "e": "Tailor"
      },
      {
       "n": "आचारी",
       "t": "āchārī",
       "e": "Cook (person)"
      },
      {
       "n": "काम",
       "t": "kām",
       "e": "Work"
      },
      {
       "n": "कार्यालय",
       "t": "kāryālay",
       "e": "Office"
      }
     ],
     "sentences": [
      {
       "n": "माझे बाबा शेतकरी आहेत",
       "t": "mājhe bābā shetkarī āhet",
       "e": "My father is a farmer"
      },
      {
       "n": "मी विद्यार्थी आहे",
       "t": "mī vidyārthī āhe",
       "e": "I am a student"
      },
      {
       "n": "डॉक्टर कुठे आहेत?",
       "t": "ḍŏkṭar kuṭhe āhet?",
       "e": "Where is the doctor?"
      },
      {
       "n": "मी कार्यालयात जात आहे",
       "t": "mī kāryālayāt jāt āhe",
       "e": "I am going to the office"
      }
     ]
    },
    {
     "id": "study",
     "title": "School & Study",
     "icon": "🎒",
     "items": [
      {
       "n": "पेन",
       "t": "pen",
       "e": "Pen"
      },
      {
       "n": "पेन्सिल",
       "t": "pensil",
       "e": "Pencil"
      },
      {
       "n": "कागद",
       "t": "kāgad",
       "e": "Paper"
      },
      {
       "n": "वर्ग",
       "t": "varga",
       "e": "Class"
      },
      {
       "n": "धडा",
       "t": "dhaḍā",
       "e": "Lesson"
      },
      {
       "n": "परीक्षा",
       "t": "parīkshā",
       "e": "Exam"
      },
      {
       "n": "प्रश्न",
       "t": "prashna",
       "e": "Question"
      },
      {
       "n": "उत्तर",
       "t": "uttar",
       "e": "Answer"
      },
      {
       "n": "भाषा",
       "t": "bhāshā",
       "e": "Language"
      },
      {
       "n": "शब्द",
       "t": "shabda",
       "e": "Word"
      },
      {
       "n": "अक्षर",
       "t": "akshar",
       "e": "Letter (of the alphabet)"
      },
      {
       "n": "गृहपाठ",
       "t": "gṛhapāṭh",
       "e": "Homework"
      }
     ],
     "sentences": [
      {
       "n": "माझी उद्या परीक्षा आहे",
       "t": "mājhī udyā parīkshā āhe",
       "e": "I have an exam tomorrow"
      },
      {
       "n": "मला एक पेन द्या",
       "t": "malā ek pen dyā",
       "e": "Give me a pen"
      },
      {
       "n": "मराठी ही गोड भाषा आहे",
       "t": "Marāṭhī hī goḍ bhāshā āhe",
       "e": "Marathi is a sweet language"
      },
      {
       "n": "मला उत्तर माहीत आहे",
       "t": "malā uttar māhīt āhe",
       "e": "I know the answer"
      }
     ]
    },
    {
     "id": "travel",
     "title": "Travel",
     "icon": "🚆",
     "items": [
      {
       "n": "गाडी",
       "t": "gāḍī",
       "e": "Car"
      },
      {
       "n": "सायकल",
       "t": "sāykal",
       "e": "Bicycle"
      },
      {
       "n": "रिक्षा",
       "t": "rikshā",
       "e": "Auto-rickshaw"
      },
      {
       "n": "विमान",
       "t": "vimān",
       "e": "Aeroplane"
      },
      {
       "n": "होडी",
       "t": "hoḍī",
       "e": "Boat"
      },
      {
       "n": "तिकीट",
       "t": "tikīṭ",
       "e": "Ticket"
      },
      {
       "n": "प्रवास",
       "t": "pravās",
       "e": "Journey"
      },
      {
       "n": "विमानतळ",
       "t": "vimāntaḷ",
       "e": "Airport"
      },
      {
       "n": "सामान",
       "t": "sāmān",
       "e": "Luggage"
      },
      {
       "n": "पटकन",
       "t": "paṭkan",
       "e": "Fast"
      },
      {
       "n": "हळू",
       "t": "haḷū",
       "e": "Slowly"
      },
      {
       "n": "थांबा",
       "t": "thāmbā",
       "e": "Stop"
      }
     ],
     "sentences": [
      {
       "n": "मला एक तिकीट द्या",
       "t": "malā ek tikīṭ dyā",
       "e": "Give me one ticket"
      },
      {
       "n": "इथे थांबा",
       "t": "ithe thāmbā",
       "e": "Stop here"
      },
      {
       "n": "स्टेशन किती लांब आहे?",
       "t": "sṭeshan kitī lāmb āhe?",
       "e": "How far is the station?"
      },
      {
       "n": "तुमचा प्रवास सुखाचा होवो",
       "t": "tumchā pravās sukhāchā hovo",
       "e": "Have a good journey"
      }
     ]
    },
    {
     "id": "nature",
     "title": "Nature",
     "icon": "🏞️",
     "items": [
      {
       "n": "डोंगर",
       "t": "ḍoṅgar",
       "e": "Mountain"
      },
      {
       "n": "समुद्र",
       "t": "samudra",
       "e": "Sea"
      },
      {
       "n": "जंगल",
       "t": "jaṅgal",
       "e": "Forest"
      },
      {
       "n": "पृथ्वी",
       "t": "pṛthvī",
       "e": "Earth"
      },
      {
       "n": "वाळू",
       "t": "vāḷū",
       "e": "Sand"
      },
      {
       "n": "पान",
       "t": "pān",
       "e": "Leaf"
      },
      {
       "n": "आग",
       "t": "āg",
       "e": "Fire"
      },
      {
       "n": "गवत",
       "t": "gavat",
       "e": "Grass"
      },
      {
       "n": "तळे",
       "t": "taḷe",
       "e": "Pond"
      },
      {
       "n": "बी",
       "t": "bī",
       "e": "Seed"
      },
      {
       "n": "धबधबा",
       "t": "dhabdhabā",
       "e": "Waterfall"
      },
      {
       "n": "समुद्रकिनारा",
       "t": "samudrakinārā",
       "e": "Beach"
      }
     ],
     "sentences": [
      {
       "n": "समुद्र खूप मोठा आहे",
       "t": "samudra khūp moṭhā āhe",
       "e": "The sea is very big"
      },
      {
       "n": "वाघ जंगलात राहतात",
       "t": "vāgh jaṅgalāt rāhtāt",
       "e": "Tigers live in the forest"
      },
      {
       "n": "पाने हिरवी आहेत",
       "t": "pāne hirvī āhet",
       "e": "The leaves are green"
      },
      {
       "n": "चला समुद्रकिनारी जाऊया",
       "t": "chalā samudrakinārī jāūyā",
       "e": "Let's go to the beach"
      }
     ]
    },
    {
     "id": "routine",
     "title": "Daily Routine",
     "icon": "🌅",
     "items": [
      {
       "n": "ऊठ",
       "t": "ūṭh",
       "e": "Wake up"
      },
      {
       "n": "अंघोळ कर",
       "t": "aṅghoḷ kar",
       "e": "Bathe"
      },
      {
       "n": "दात घास",
       "t": "dāt ghās",
       "e": "Brush your teeth"
      },
      {
       "n": "धू",
       "t": "dhū",
       "e": "Wash"
      },
      {
       "n": "काम कर",
       "t": "kām kar",
       "e": "Do work"
      },
      {
       "n": "पळ",
       "t": "paḷ",
       "e": "Run"
      },
      {
       "n": "चाल",
       "t": "chāl",
       "e": "Walk"
      },
      {
       "n": "उघड",
       "t": "ughaḍ",
       "e": "Open"
      },
      {
       "n": "बंद कर",
       "t": "band kar",
       "e": "Close"
      },
      {
       "n": "बोलाव",
       "t": "bolāv",
       "e": "Call"
      },
      {
       "n": "थांब",
       "t": "thāmb",
       "e": "Wait"
      },
      {
       "n": "मदत कर",
       "t": "madat kar",
       "e": "Help"
      }
     ],
     "sentences": [
      {
       "n": "मी सहा वाजता उठतो",
       "t": "mī sahā vājtā uṭhto",
       "e": "I wake up at six"
      },
      {
       "n": "थोडे थांबा",
       "t": "thoḍe thāmbā",
       "e": "Wait a little"
      },
      {
       "n": "कृपया मला मदत करा",
       "t": "kṛpayā malā madat karā",
       "e": "Please help me"
      },
      {
       "n": "मी रोज चालतो",
       "t": "mī roj chālto",
       "e": "I walk every day"
      }
     ]
    },
    {
     "id": "opp",
     "title": "Opposites",
     "icon": "↔️",
     "items": [
      {
       "n": "उंच",
       "t": "unch",
       "e": "Tall"
      },
      {
       "n": "बुटका",
       "t": "buṭkā",
       "e": "Short (height)"
      },
      {
       "n": "जड",
       "t": "jaḍ",
       "e": "Heavy"
      },
      {
       "n": "हलका",
       "t": "halkā",
       "e": "Light (weight)"
      },
      {
       "n": "भरलेला",
       "t": "bharlelā",
       "e": "Full"
      },
      {
       "n": "रिकामा",
       "t": "rikāmā",
       "e": "Empty"
      },
      {
       "n": "स्वच्छ",
       "t": "svachchha",
       "e": "Clean"
      },
      {
       "n": "घाणेरडा",
       "t": "ghāṇerḍā",
       "e": "Dirty"
      },
      {
       "n": "श्रीमंत",
       "t": "shrīmant",
       "e": "Rich"
      },
      {
       "n": "गरीब",
       "t": "garīb",
       "e": "Poor"
      },
      {
       "n": "सोपा",
       "t": "sopā",
       "e": "Easy"
      },
      {
       "n": "कठीण",
       "t": "kaṭhīṇ",
       "e": "Difficult"
      }
     ],
     "sentences": [
      {
       "n": "ही पिशवी जड आहे",
       "t": "hī pishvī jaḍ āhe",
       "e": "This bag is heavy"
      },
      {
       "n": "पेला रिकामा आहे",
       "t": "pelā rikāmā āhe",
       "e": "The glass is empty"
      },
      {
       "n": "मराठी सोपी आहे",
       "t": "Marāṭhī sopī āhe",
       "e": "Marathi is easy"
      },
      {
       "n": "खोली स्वच्छ आहे",
       "t": "kholī svachchha āhe",
       "e": "The room is clean"
      }
     ]
    },
    {
     "id": "num2",
     "title": "Numbers 30–1000",
     "icon": "💯",
     "items": [
      {
       "n": "पंचवीस",
       "t": "panchvīs",
       "e": "Twenty-five (25)"
      },
      {
       "n": "तीस",
       "t": "tīs",
       "e": "Thirty (30)"
      },
      {
       "n": "चाळीस",
       "t": "chāḷīs",
       "e": "Forty (40)"
      },
      {
       "n": "पन्नास",
       "t": "pannās",
       "e": "Fifty (50)"
      },
      {
       "n": "साठ",
       "t": "sāṭh",
       "e": "Sixty (60)"
      },
      {
       "n": "सत्तर",
       "t": "sattar",
       "e": "Seventy (70)"
      },
      {
       "n": "ऐंशी",
       "t": "aiṁshī",
       "e": "Eighty (80)"
      },
      {
       "n": "नव्वद",
       "t": "navvad",
       "e": "Ninety (90)"
      },
      {
       "n": "शंभर",
       "t": "shambhar",
       "e": "Hundred (100)"
      },
      {
       "n": "हजार",
       "t": "hajār",
       "e": "Thousand (1000)"
      },
      {
       "n": "अर्धा",
       "t": "ardhā",
       "e": "Half"
      },
      {
       "n": "पहिला",
       "t": "pahilā",
       "e": "First"
      }
     ],
     "sentences": [
      {
       "n": "याची किंमत पन्नास रुपये आहे",
       "t": "yāchī kiṁmat pannās rupaye āhe",
       "e": "This costs fifty rupees"
      },
      {
       "n": "माझे आजोबा ऐंशी वर्षांचे आहेत",
       "t": "mājhe ājobā aiṁshī varshānche āhet",
       "e": "My grandfather is eighty years old"
      },
      {
       "n": "मला अर्धा द्या",
       "t": "malā ardhā dyā",
       "e": "Give me half"
      },
      {
       "n": "शंभर विद्यार्थी आहेत",
       "t": "shambhar vidyārthī āhet",
       "e": "There are a hundred students"
      }
     ]
    },
    {
     "id": "fest",
     "title": "Festivals & Culture",
     "icon": "🪔",
     "items": [
      {
       "n": "सण",
       "t": "saṇ",
       "e": "Festival"
      },
      {
       "n": "दिवाळी",
       "t": "divāḷī",
       "e": "Diwali"
      },
      {
       "n": "मकर संक्रांत",
       "t": "makar saṅkrānt",
       "e": "Makar Sankranti"
      },
      {
       "n": "गुढीपाडवा",
       "t": "guḍhīpāḍvā",
       "e": "Gudi Padwa (Marathi New Year)"
      },
      {
       "n": "गणेश चतुर्थी",
       "t": "gaṇesh chaturthī",
       "e": "Ganesh Chaturthi"
      },
      {
       "n": "लग्न",
       "t": "lagna",
       "e": "Wedding"
      },
      {
       "n": "भेट",
       "t": "bheṭ",
       "e": "Gift"
      },
      {
       "n": "गाणे",
       "t": "gāṇe",
       "e": "Song"
      },
      {
       "n": "नृत्य",
       "t": "nṛtya",
       "e": "Dance"
      },
      {
       "n": "देव",
       "t": "dev",
       "e": "God"
      },
      {
       "n": "प्रार्थना",
       "t": "prārthanā",
       "e": "Prayer"
      },
      {
       "n": "रांगोळी",
       "t": "rāṅgoḷī",
       "e": "Rangoli (floor art)"
      }
     ],
     "sentences": [
      {
       "n": "तिळगूळ घ्या, गोड गोड बोला",
       "t": "tiḷgūḷ ghyā, goḍ goḍ bolā",
       "e": "Take sesame sweets, speak sweetly (Sankranti greeting)"
      },
      {
       "n": "आम्ही दिवाळी साजरी करतो",
       "t": "āmhī divāḷī sājarī karto",
       "e": "We celebrate Diwali"
      },
      {
       "n": "गुढीपाडवा हे मराठी नववर्ष आहे",
       "t": "guḍhīpāḍvā he Marāṭhī navavarsha āhe",
       "e": "Gudi Padwa is the Marathi New Year"
      },
      {
       "n": "लग्नाला या",
       "t": "lagnālā yā",
       "e": "Come to the wedding"
      }
     ]
    },
    {
     "id": "farm",
     "title": "Village & Farming",
     "icon": "🌾",
     "items": [
      {
       "n": "शेत",
       "t": "shet",
       "e": "Field"
      },
      {
       "n": "पीक",
       "t": "pīk",
       "e": "Crop"
      },
      {
       "n": "धान",
       "t": "dhān",
       "e": "Paddy"
      },
      {
       "n": "विहीर",
       "t": "vihīr",
       "e": "Well (for water)"
      },
      {
       "n": "नांगर",
       "t": "nāṅgar",
       "e": "Plough"
      },
      {
       "n": "बैल",
       "t": "bail",
       "e": "Bullock"
      },
      {
       "n": "माती",
       "t": "mātī",
       "e": "Soil"
      },
      {
       "n": "कापणी",
       "t": "kāpṇī",
       "e": "Harvest"
      },
      {
       "n": "बैलगाडी",
       "t": "bailgāḍī",
       "e": "Cart"
      },
      {
       "n": "झोपडी",
       "t": "jhopḍī",
       "e": "Hut"
      },
      {
       "n": "नारळाचे झाड",
       "t": "nāraḷāche jhāḍ",
       "e": "Coconut tree"
      },
      {
       "n": "ऊस",
       "t": "ūs",
       "e": "Sugarcane"
      }
     ],
     "sentences": [
      {
       "n": "शेतकरी शेतात काम करतो",
       "t": "shetkarī shetāt kām karto",
       "e": "The farmer works in the field"
      },
      {
       "n": "धान हिरवे आहे",
       "t": "dhān hirve āhe",
       "e": "The paddy is green"
      },
      {
       "n": "विहिरीत पाणी आहे",
       "t": "vihirīt pāṇī āhe",
       "e": "There is water in the well"
      },
      {
       "n": "गावातले जीवन शांत असते",
       "t": "gāvātale jīvan shānt aste",
       "e": "Village life is peaceful"
      }
     ]
    },
    {
     "id": "phrases",
     "title": "Useful Phrases",
     "icon": "💬",
     "items": [
      {
       "n": "ऐका ना",
       "t": "aikā nā",
       "e": "Excuse me (to get attention)"
      },
      {
       "n": "काही हरकत नाही",
       "t": "kāhī harkat nāhī",
       "e": "No problem"
      },
      {
       "n": "नक्कीच",
       "t": "nakkīch",
       "e": "Of course"
      },
      {
       "n": "कदाचित",
       "t": "kadāchit",
       "e": "Maybe"
      },
      {
       "n": "मला माहीत आहे",
       "t": "malā māhīt āhe",
       "e": "I know"
      },
      {
       "n": "मला माहीत नाही",
       "t": "malā māhīt nāhī",
       "e": "I don't know"
      },
      {
       "n": "पुरे",
       "t": "pure",
       "e": "Enough"
      },
      {
       "n": "थोडे",
       "t": "thoḍe",
       "e": "A little"
      },
      {
       "n": "एक मिनिट",
       "t": "ek miniṭ",
       "e": "One minute"
      },
      {
       "n": "अभिनंदन",
       "t": "abhinandan",
       "e": "Congratulations"
      },
      {
       "n": "शुभ रात्री",
       "t": "shubh rātrī",
       "e": "Good night"
      },
      {
       "n": "काळजी घ्या",
       "t": "kāḷjī ghyā",
       "e": "Take care"
      }
     ],
     "sentences": [
      {
       "n": "तुम्ही इंग्रजी बोलता का?",
       "t": "tumhī iṅgrajī boltā kā?",
       "e": "Do you speak English?"
      },
      {
       "n": "पुन्हा सांगा",
       "t": "punhā sāṅgā",
       "e": "Please say that again"
      },
      {
       "n": "याचा अर्थ काय आहे?",
       "t": "yāchā artha kāy āhe?",
       "e": "What does this mean?"
      },
      {
       "n": "मी थोडे मराठी बोलतो",
       "t": "mī thoḍe Marāṭhī bolto",
       "e": "I speak a little Marathi"
      }
     ]
    }
   ],
   "alphabet": {
    "vowels": [
     [
      "अ",
      "a"
     ],
     [
      "आ",
      "ā"
     ],
     [
      "इ",
      "i"
     ],
     [
      "ई",
      "ī"
     ],
     [
      "उ",
      "u"
     ],
     [
      "ऊ",
      "ū"
     ],
     [
      "ऋ",
      "ru"
     ],
     [
      "ए",
      "e"
     ],
     [
      "ऐ",
      "ai"
     ],
     [
      "ओ",
      "o"
     ],
     [
      "औ",
      "au"
     ],
     [
      "अं",
      "aṁ"
     ],
     [
      "अः",
      "aḥ"
     ]
    ],
    "consonants": [
     [
      "क",
      "ka"
     ],
     [
      "ख",
      "kha"
     ],
     [
      "ग",
      "ga"
     ],
     [
      "घ",
      "gha"
     ],
     [
      "ङ",
      "ṅa"
     ],
     [
      "च",
      "cha"
     ],
     [
      "छ",
      "chha"
     ],
     [
      "ज",
      "ja"
     ],
     [
      "झ",
      "jha"
     ],
     [
      "ञ",
      "ña"
     ],
     [
      "ट",
      "ṭa"
     ],
     [
      "ठ",
      "ṭha"
     ],
     [
      "ड",
      "ḍa"
     ],
     [
      "ढ",
      "ḍha"
     ],
     [
      "ण",
      "ṇa"
     ],
     [
      "त",
      "ta"
     ],
     [
      "थ",
      "tha"
     ],
     [
      "द",
      "da"
     ],
     [
      "ध",
      "dha"
     ],
     [
      "न",
      "na"
     ],
     [
      "प",
      "pa"
     ],
     [
      "फ",
      "pha"
     ],
     [
      "ब",
      "ba"
     ],
     [
      "भ",
      "bha"
     ],
     [
      "म",
      "ma"
     ],
     [
      "य",
      "ya"
     ],
     [
      "र",
      "ra"
     ],
     [
      "ल",
      "la"
     ],
     [
      "व",
      "va"
     ],
     [
      "श",
      "śa"
     ],
     [
      "ष",
      "sha"
     ],
     [
      "स",
      "sa"
     ],
     [
      "ह",
      "ha"
     ],
     [
      "ळ",
      "ḷa"
     ],
     [
      "क्ष",
      "ksha"
     ],
     [
      "ज्ञ",
      "dnya"
     ]
    ]
   }
  }
  /*END mr*/,
  /*LANG ml*/
  ml: {
   "name": "Malayalam",
   "native": "മലയാളം",
   "speech": "ml",
   "script": "Malayalam",
   "region": "Kerala",
   "units": [
    {
     "id": "greet",
     "title": "Greetings",
     "icon": "🙏",
     "items": [
      {
       "n": "നമസ്കാരം",
       "t": "namaskāram",
       "e": "Hello"
      },
      {
       "n": "നന്ദി",
       "t": "nanni",
       "e": "Thank you"
      },
      {
       "n": "അതെ",
       "t": "ate",
       "e": "Yes"
      },
      {
       "n": "ഇല്ല",
       "t": "illa",
       "e": "No"
      },
      {
       "n": "ദയവായി",
       "t": "dayavāyi",
       "e": "Please"
      },
      {
       "n": "ക്ഷമിക്കണം",
       "t": "kshamikkaṇam",
       "e": "Sorry"
      },
      {
       "n": "നല്ല",
       "t": "nalla",
       "e": "Good"
      },
      {
       "n": "സുഹൃത്ത്",
       "t": "suhṛttu",
       "e": "Friend"
      },
      {
       "n": "സ്വാഗതം",
       "t": "svāgatam",
       "e": "Welcome"
      },
      {
       "n": "ശരി",
       "t": "śari",
       "e": "Okay"
      },
      {
       "n": "പോയി വരാം",
       "t": "pōyi varām",
       "e": "Goodbye (I'll be back)"
      },
      {
       "n": "മോശം",
       "t": "mōśam",
       "e": "Bad"
      },
      {
       "n": "പേര്",
       "t": "pēru",
       "e": "Name"
      },
      {
       "n": "ഞാൻ",
       "t": "ñān",
       "e": "I"
      },
      {
       "n": "നിങ്ങൾ",
       "t": "niṅṅaḷ",
       "e": "You (respectful)"
      },
      {
       "n": "വളരെ",
       "t": "vaḷare",
       "e": "Very"
      }
     ],
     "sentences": [
      {
       "n": "സുഖമാണോ?",
       "t": "sukhamāṇō?",
       "e": "How are you?"
      },
      {
       "n": "എനിക്ക് സുഖമാണ്",
       "t": "enikku sukhamāṇu",
       "e": "I am fine"
      },
      {
       "n": "നിങ്ങളുടെ പേര് എന്താണ്?",
       "t": "niṅṅaḷuṭe pēru entāṇu?",
       "e": "What is your name?"
      },
      {
       "n": "എന്റെ പേര് രവി",
       "t": "ente pēru Ravi",
       "e": "My name is Ravi"
      },
      {
       "n": "വളരെ നന്ദി",
       "t": "vaḷare nanni",
       "e": "Thank you very much"
      },
      {
       "n": "നിങ്ങളെ കണ്ടതിൽ സന്തോഷം",
       "t": "niṅṅaḷe kaṇṭatil santōsham",
       "e": "Nice to meet you"
      }
     ]
    },
    {
     "id": "family",
     "title": "Family",
     "icon": "👪",
     "items": [
      {
       "n": "അമ്മ",
       "t": "amma",
       "e": "Mother"
      },
      {
       "n": "അച്ഛൻ",
       "t": "achchhan",
       "e": "Father"
      },
      {
       "n": "ചേട്ടൻ",
       "t": "chēṭṭan",
       "e": "Elder brother"
      },
      {
       "n": "ചേച്ചി",
       "t": "chēchchi",
       "e": "Elder sister"
      },
      {
       "n": "അനിയൻ",
       "t": "aniyan",
       "e": "Younger brother"
      },
      {
       "n": "അനിയത്തി",
       "t": "aniyatti",
       "e": "Younger sister"
      },
      {
       "n": "മകൻ",
       "t": "makan",
       "e": "Son"
      },
      {
       "n": "മകൾ",
       "t": "makaḷ",
       "e": "Daughter"
      },
      {
       "n": "അമ്മൂമ്മ",
       "t": "ammūmma",
       "e": "Grandmother"
      },
      {
       "n": "അപ്പൂപ്പൻ",
       "t": "appūppan",
       "e": "Grandfather"
      },
      {
       "n": "ഭർത്താവ്",
       "t": "bharttāvu",
       "e": "Husband"
      },
      {
       "n": "ഭാര്യ",
       "t": "bhārya",
       "e": "Wife"
      },
      {
       "n": "കുട്ടി",
       "t": "kuṭṭi",
       "e": "Child"
      },
      {
       "n": "കുടുംബം",
       "t": "kuṭumbam",
       "e": "Family"
      },
      {
       "n": "അമ്മാവൻ",
       "t": "ammāvan",
       "e": "Uncle (mother's brother)"
      },
      {
       "n": "അമ്മായി",
       "t": "ammāyi",
       "e": "Aunt (father's sister)"
      }
     ],
     "sentences": [
      {
       "n": "ഇത് എന്റെ അമ്മയാണ്",
       "t": "itu ente ammayāṇu",
       "e": "This is my mother"
      },
      {
       "n": "എന്റെ അച്ഛൻ അധ്യാപകനാണ്",
       "t": "ente achchhan adhyāpakanāṇu",
       "e": "My father is a teacher"
      },
      {
       "n": "എനിക്ക് ഒരു അനിയത്തിയുണ്ട്",
       "t": "enikku oru aniyattiyuṇṭu",
       "e": "I have one younger sister"
      },
      {
       "n": "എന്റെ കുടുംബം വലുതാണ്",
       "t": "ente kuṭumbam valutāṇu",
       "e": "My family is big"
      },
      {
       "n": "എന്റെ അപ്പൂപ്പൻ ഗ്രാമത്തിലാണ് താമസിക്കുന്നത്",
       "t": "ente appūppan grāmattilāṇu tāmasikkunnatu",
       "e": "My grandfather lives in the village"
      }
     ]
    },
    {
     "id": "num",
     "title": "Numbers 1–20",
     "icon": "🔢",
     "items": [
      {
       "n": "ഒന്ന്",
       "t": "onnu",
       "e": "One (1)"
      },
      {
       "n": "രണ്ട്",
       "t": "raṇṭu",
       "e": "Two (2)"
      },
      {
       "n": "മൂന്ന്",
       "t": "mūnnu",
       "e": "Three (3)"
      },
      {
       "n": "നാല്",
       "t": "nālu",
       "e": "Four (4)"
      },
      {
       "n": "അഞ്ച്",
       "t": "anchu",
       "e": "Five (5)"
      },
      {
       "n": "ആറ്",
       "t": "āṟu",
       "e": "Six (6)"
      },
      {
       "n": "ഏഴ്",
       "t": "ēzhu",
       "e": "Seven (7)"
      },
      {
       "n": "എട്ട്",
       "t": "eṭṭu",
       "e": "Eight (8)"
      },
      {
       "n": "ഒൻപത്",
       "t": "onpatu",
       "e": "Nine (9)"
      },
      {
       "n": "പത്ത്",
       "t": "pattu",
       "e": "Ten (10)"
      },
      {
       "n": "പതിനൊന്ന്",
       "t": "patinonnu",
       "e": "Eleven (11)"
      },
      {
       "n": "പന്ത്രണ്ട്",
       "t": "pantraṇṭu",
       "e": "Twelve (12)"
      },
      {
       "n": "പതിമൂന്ന്",
       "t": "patimūnnu",
       "e": "Thirteen (13)"
      },
      {
       "n": "പതിനാല്",
       "t": "patinālu",
       "e": "Fourteen (14)"
      },
      {
       "n": "പതിനഞ്ച്",
       "t": "patinanchu",
       "e": "Fifteen (15)"
      },
      {
       "n": "പതിനാറ്",
       "t": "patināṟu",
       "e": "Sixteen (16)"
      },
      {
       "n": "പതിനേഴ്",
       "t": "patinēzhu",
       "e": "Seventeen (17)"
      },
      {
       "n": "പതിനെട്ട്",
       "t": "patineṭṭu",
       "e": "Eighteen (18)"
      },
      {
       "n": "പത്തൊൻപത്",
       "t": "pattonpatu",
       "e": "Nineteen (19)"
      },
      {
       "n": "ഇരുപത്",
       "t": "irupatu",
       "e": "Twenty (20)"
      }
     ],
     "sentences": [
      {
       "n": "എന്റെ കയ്യിൽ രണ്ട് പുസ്തകങ്ങളുണ്ട്",
       "t": "ente kayyil raṇṭu pustakaṅṅaḷuṇṭu",
       "e": "I have two books"
      },
      {
       "n": "എനിക്ക് ഇരുപത് വയസ്സായി",
       "t": "enikku irupatu vayassāyi",
       "e": "I am twenty years old"
      },
      {
       "n": "എനിക്ക് അഞ്ച് പഴം തരൂ",
       "t": "enikku anchu pazham tarū",
       "e": "Give me five bananas"
      },
      {
       "n": "എന്റെ വീട്ടിൽ നാല് പേരുണ്ട്",
       "t": "ente vīṭṭil nālu pēruṇṭu",
       "e": "There are four people in my house"
      }
     ]
    },
    {
     "id": "food",
     "title": "Food & Drink",
     "icon": "🍛",
     "items": [
      {
       "n": "വെള്ളം",
       "t": "veḷḷam",
       "e": "Water"
      },
      {
       "n": "ചോറ്",
       "t": "chōṟu",
       "e": "Rice"
      },
      {
       "n": "പാൽ",
       "t": "pāl",
       "e": "Milk"
      },
      {
       "n": "ഫലം",
       "t": "phalam",
       "e": "Fruit"
      },
      {
       "n": "പഴം",
       "t": "pazham",
       "e": "Banana"
      },
      {
       "n": "മാമ്പഴം",
       "t": "māmpazham",
       "e": "Mango"
      },
      {
       "n": "ചായ",
       "t": "chāya",
       "e": "Tea"
      },
      {
       "n": "ഉപ്പ്",
       "t": "uppu",
       "e": "Salt"
      },
      {
       "n": "പച്ചക്കറി",
       "t": "pachchakkaṟi",
       "e": "Vegetables"
      },
      {
       "n": "കറി",
       "t": "kaṟi",
       "e": "Curry"
      },
      {
       "n": "മുട്ട",
       "t": "muṭṭa",
       "e": "Egg"
      },
      {
       "n": "മീൻ",
       "t": "mīn",
       "e": "Fish"
      },
      {
       "n": "പഞ്ചസാര",
       "t": "panchasāra",
       "e": "Sugar"
      },
      {
       "n": "കാപ്പി",
       "t": "kāppi",
       "e": "Coffee"
      },
      {
       "n": "തൈര്",
       "t": "tairu",
       "e": "Curd"
      },
      {
       "n": "പരിപ്പ്",
       "t": "parippu",
       "e": "Dal (lentils)"
      }
     ],
     "sentences": [
      {
       "n": "ഞാൻ വെള്ളം കുടിക്കുന്നു",
       "t": "ñān veḷḷam kuṭikkunnu",
       "e": "I drink water"
      },
      {
       "n": "ഞാൻ ചോറ് കഴിക്കുന്നു",
       "t": "ñān chōṟu kazhikkunnu",
       "e": "I eat rice"
      },
      {
       "n": "എനിക്ക് ചായ വേണം",
       "t": "enikku chāya vēṇam",
       "e": "I want tea"
      },
      {
       "n": "എനിക്ക് മീൻ ഇഷ്ടമാണ്",
       "t": "enikku mīn ishṭamāṇu",
       "e": "I like fish"
      },
      {
       "n": "ഭക്ഷണം രുചിയുണ്ട്",
       "t": "bhakshaṇam ruchiyuṇṭu",
       "e": "The food is tasty"
      },
      {
       "n": "എനിക്ക് വിശക്കുന്നു",
       "t": "enikku viśakkunnu",
       "e": "I am hungry"
      }
     ]
    },
    {
     "id": "color",
     "title": "Colours & Describing",
     "icon": "🎨",
     "items": [
      {
       "n": "ചുവപ്പ്",
       "t": "chuvappu",
       "e": "Red"
      },
      {
       "n": "പച്ച",
       "t": "pachcha",
       "e": "Green"
      },
      {
       "n": "വെള്ള",
       "t": "veḷḷa",
       "e": "White"
      },
      {
       "n": "കറുപ്പ്",
       "t": "kaṟuppu",
       "e": "Black"
      },
      {
       "n": "മഞ്ഞ",
       "t": "mañña",
       "e": "Yellow"
      },
      {
       "n": "നീല",
       "t": "nīla",
       "e": "Blue"
      },
      {
       "n": "ഓറഞ്ച്",
       "t": "ōṟanchu",
       "e": "Orange"
      },
      {
       "n": "പിങ്ക്",
       "t": "piṅku",
       "e": "Pink"
      },
      {
       "n": "നിറം",
       "t": "niṟam",
       "e": "Colour"
      },
      {
       "n": "മനോഹരം",
       "t": "manōharam",
       "e": "Beautiful"
      },
      {
       "n": "വലിയ",
       "t": "valiya",
       "e": "Big"
      },
      {
       "n": "ചെറിയ",
       "t": "cheṟiya",
       "e": "Small"
      },
      {
       "n": "പുതിയ",
       "t": "putiya",
       "e": "New"
      },
      {
       "n": "പഴയ",
       "t": "pazhaya",
       "e": "Old"
      },
      {
       "n": "ചൂടുള്ള",
       "t": "chūṭuḷḷa",
       "e": "Hot"
      },
      {
       "n": "തണുത്ത",
       "t": "taṇutta",
       "e": "Cold"
      }
     ],
     "sentences": [
      {
       "n": "പാൽ വെളുത്തതാണ്",
       "t": "pāl veḷuttatāṇu",
       "e": "Milk is white"
      },
      {
       "n": "മരം പച്ചയാണ്",
       "t": "maram pachchayāṇu",
       "e": "The tree is green"
      },
      {
       "n": "ചായ ചൂടാണ്",
       "t": "chāya chūṭāṇu",
       "e": "The tea is hot"
      },
      {
       "n": "പാൽ തണുത്തതാണ്",
       "t": "pāl taṇuttatāṇu",
       "e": "The milk is cold"
      },
      {
       "n": "ഇത് ഒരു വലിയ വീടാണ്",
       "t": "itu oru valiya vīṭāṇu",
       "e": "This is a big house"
      }
     ]
    },
    {
     "id": "around",
     "title": "Around Us",
     "icon": "🏡",
     "items": [
      {
       "n": "വീട്",
       "t": "vīṭu",
       "e": "House"
      },
      {
       "n": "സ്കൂൾ",
       "t": "skūḷ",
       "e": "School"
      },
      {
       "n": "പുസ്തകം",
       "t": "pustakam",
       "e": "Book"
      },
      {
       "n": "നായ",
       "t": "nāya",
       "e": "Dog"
      },
      {
       "n": "പൂച്ച",
       "t": "pūchcha",
       "e": "Cat"
      },
      {
       "n": "പശു",
       "t": "paśu",
       "e": "Cow"
      },
      {
       "n": "മരം",
       "t": "maram",
       "e": "Tree"
      },
      {
       "n": "സൂര്യൻ",
       "t": "sūryan",
       "e": "Sun"
      },
      {
       "n": "ചന്ദ്രൻ",
       "t": "chandran",
       "e": "Moon"
      },
      {
       "n": "പൂവ്",
       "t": "pūvu",
       "e": "Flower"
      },
      {
       "n": "പുഴ",
       "t": "puzha",
       "e": "River"
      },
      {
       "n": "ഗ്രാമം",
       "t": "grāmam",
       "e": "Village"
      },
      {
       "n": "റോഡ്",
       "t": "ṟōḍu",
       "e": "Road"
      },
      {
       "n": "പക്ഷി",
       "t": "pakshi",
       "e": "Bird"
      },
      {
       "n": "മഴ",
       "t": "mazha",
       "e": "Rain"
      },
      {
       "n": "വാതിൽ",
       "t": "vātil",
       "e": "Door"
      }
     ],
     "sentences": [
      {
       "n": "ഇത് എന്റെ വീടാണ്",
       "t": "itu ente vīṭāṇu",
       "e": "This is my house"
      },
      {
       "n": "നായ വലുതാണ്",
       "t": "nāya valutāṇu",
       "e": "The dog is big"
      },
      {
       "n": "ഞാൻ സ്കൂളിൽ പോകുന്നു",
       "t": "ñān skūḷil pōkunnu",
       "e": "I go to school"
      },
      {
       "n": "മഴ പെയ്യുന്നു",
       "t": "mazha peyyunnu",
       "e": "It is raining"
      },
      {
       "n": "പക്ഷി മരത്തിന്മേൽ ഉണ്ട്",
       "t": "pakshi marattinmēl uṇṭu",
       "e": "The bird is on the tree"
      },
      {
       "n": "പൂവ് മനോഹരമാണ്",
       "t": "pūvu manōharamāṇu",
       "e": "The flower is beautiful"
      }
     ]
    },
    {
     "id": "time",
     "title": "Time",
     "icon": "⏰",
     "items": [
      {
       "n": "ഇന്ന്",
       "t": "innu",
       "e": "Today"
      },
      {
       "n": "നാളെ",
       "t": "nāḷe",
       "e": "Tomorrow"
      },
      {
       "n": "ഇന്നലെ",
       "t": "innale",
       "e": "Yesterday"
      },
      {
       "n": "രാവിലെ",
       "t": "rāvile",
       "e": "Morning"
      },
      {
       "n": "രാത്രി",
       "t": "rātri",
       "e": "Night"
      },
      {
       "n": "ദിവസം",
       "t": "divasam",
       "e": "Day"
      },
      {
       "n": "ഇപ്പോൾ",
       "t": "ippōḷ",
       "e": "Now"
      },
      {
       "n": "പിന്നെ",
       "t": "pinne",
       "e": "Later"
      },
      {
       "n": "ആഴ്ച",
       "t": "āzhcha",
       "e": "Week"
      },
      {
       "n": "മാസം",
       "t": "māsam",
       "e": "Month"
      },
      {
       "n": "വർഷം",
       "t": "varsham",
       "e": "Year"
      },
      {
       "n": "വൈകുന്നേരം",
       "t": "vaikunnēram",
       "e": "Evening"
      },
      {
       "n": "ഉച്ച",
       "t": "uchcha",
       "e": "Afternoon"
      },
      {
       "n": "സമയം",
       "t": "samayam",
       "e": "Time"
      },
      {
       "n": "എപ്പോഴും",
       "t": "eppōzhum",
       "e": "Always"
      },
      {
       "n": "എപ്പോൾ?",
       "t": "eppōḷ?",
       "e": "When?"
      }
     ],
     "sentences": [
      {
       "n": "നാളെ കാണാം",
       "t": "nāḷe kāṇām",
       "e": "See you tomorrow"
      },
      {
       "n": "ഞാൻ ഇപ്പോൾ പോകുന്നു",
       "t": "ñān ippōḷ pōkunnu",
       "e": "I am going now"
      },
      {
       "n": "സമയം എത്രയായി?",
       "t": "samayam etrayāyi?",
       "e": "What time is it?"
      },
      {
       "n": "വൈകുന്നേരം വരൂ",
       "t": "vaikunnēram varū",
       "e": "Come in the evening"
      },
      {
       "n": "ഇന്നലെ മഴ പെയ്തു",
       "t": "innale mazha peytu",
       "e": "It rained yesterday"
      }
     ]
    },
    {
     "id": "body",
     "title": "Body & Health",
     "icon": "🩺",
     "items": [
      {
       "n": "തല",
       "t": "tala",
       "e": "Head"
      },
      {
       "n": "കണ്ണ്",
       "t": "kaṇṇu",
       "e": "Eye"
      },
      {
       "n": "ചെവി",
       "t": "chevi",
       "e": "Ear"
      },
      {
       "n": "മൂക്ക്",
       "t": "mūkku",
       "e": "Nose"
      },
      {
       "n": "വായ",
       "t": "vāya",
       "e": "Mouth"
      },
      {
       "n": "പല്ല്",
       "t": "pallu",
       "e": "Tooth"
      },
      {
       "n": "കൈ",
       "t": "kai",
       "e": "Hand"
      },
      {
       "n": "കാൽ",
       "t": "kāl",
       "e": "Leg"
      },
      {
       "n": "മുടി",
       "t": "muṭi",
       "e": "Hair"
      },
      {
       "n": "മുഖം",
       "t": "mukham",
       "e": "Face"
      },
      {
       "n": "വയറ്",
       "t": "vayaṟu",
       "e": "Stomach"
      },
      {
       "n": "വിരൽ",
       "t": "viral",
       "e": "Finger"
      },
      {
       "n": "ഹൃദയം",
       "t": "hṛdayam",
       "e": "Heart"
      },
      {
       "n": "പുറം",
       "t": "puṟam",
       "e": "Back (of body)"
      },
      {
       "n": "ശരീരം",
       "t": "śarīram",
       "e": "Body"
      },
      {
       "n": "വേദന",
       "t": "vēdana",
       "e": "Pain"
      }
     ],
     "sentences": [
      {
       "n": "എനിക്ക് തലവേദനയുണ്ട്",
       "t": "enikku talavēdanayuṇṭu",
       "e": "I have a headache"
      },
      {
       "n": "കൈ കഴുകൂ",
       "t": "kai kazhukū",
       "e": "Wash your hands"
      },
      {
       "n": "എനിക്ക് വയറുവേദനയുണ്ട്",
       "t": "enikku vayaṟuvēdanayuṇṭu",
       "e": "My stomach hurts"
      },
      {
       "n": "കണ്ണടയ്ക്കൂ",
       "t": "kaṇṇaṭaykkū",
       "e": "Close your eyes"
      },
      {
       "n": "എനിക്ക് സുഖമില്ല",
       "t": "enikku sukhamilla",
       "e": "I am not well"
      }
     ]
    },
    {
     "id": "act",
     "title": "Everyday Actions",
     "icon": "🏃",
     "items": [
      {
       "n": "കഴിക്ക്",
       "t": "kazhikku",
       "e": "Eat"
      },
      {
       "n": "കുടിക്ക്",
       "t": "kuṭikku",
       "e": "Drink"
      },
      {
       "n": "പോ",
       "t": "pō",
       "e": "Go"
      },
      {
       "n": "വാ",
       "t": "vā",
       "e": "Come"
      },
      {
       "n": "നോക്ക്",
       "t": "nōkku",
       "e": "See"
      },
      {
       "n": "വായിക്ക്",
       "t": "vāyikku",
       "e": "Read"
      },
      {
       "n": "എഴുത്",
       "t": "ezhutu",
       "e": "Write"
      },
      {
       "n": "സംസാരിക്ക്",
       "t": "saṁsārikku",
       "e": "Speak"
      },
      {
       "n": "കേൾക്ക്",
       "t": "kēḷkku",
       "e": "Listen"
      },
      {
       "n": "ഉറങ്ങ്",
       "t": "uṟaṅṅu",
       "e": "Sleep"
      },
      {
       "n": "ഇരിക്ക്",
       "t": "irikku",
       "e": "Sit"
      },
      {
       "n": "നിൽക്ക്",
       "t": "nilkku",
       "e": "Stand"
      },
      {
       "n": "കൊടുക്ക്",
       "t": "koṭukku",
       "e": "Give"
      },
      {
       "n": "എടുക്ക്",
       "t": "eṭukku",
       "e": "Take"
      },
      {
       "n": "പഠിക്ക്",
       "t": "paṭhikku",
       "e": "Learn"
      },
      {
       "n": "കളിക്ക്",
       "t": "kaḷikku",
       "e": "Play"
      }
     ],
     "sentences": [
      {
       "n": "ഞാൻ മലയാളം പഠിക്കുന്നു",
       "t": "ñān Malayāḷam paṭhikkunnu",
       "e": "I am learning Malayalam"
      },
      {
       "n": "ദയവായി ഇരിക്കൂ",
       "t": "dayavāyi irikkū",
       "e": "Please sit"
      },
      {
       "n": "പതുക്കെ സംസാരിക്കൂ",
       "t": "patukke saṁsārikkū",
       "e": "Speak slowly"
      },
      {
       "n": "കുട്ടികൾ കളിക്കുന്നു",
       "t": "kuṭṭikaḷ kaḷikkunnu",
       "e": "The children are playing"
      },
      {
       "n": "ഞാൻ ഒരു പുസ്തകം വായിക്കുന്നു",
       "t": "ñān oru pustakam vāyikkunnu",
       "e": "I read a book"
      },
      {
       "n": "എനിക്ക് മനസ്സിലാകുന്നില്ല",
       "t": "enikku manassilākunnilla",
       "e": "I don't understand"
      }
     ]
    },
    {
     "id": "place",
     "title": "Places & Directions",
     "icon": "🧭",
     "items": [
      {
       "n": "ആശുപത്രി",
       "t": "āśupatri",
       "e": "Hospital"
      },
      {
       "n": "കട",
       "t": "kaṭa",
       "e": "Shop"
      },
      {
       "n": "ചന്ത",
       "t": "chanta",
       "e": "Market"
      },
      {
       "n": "അമ്പലം",
       "t": "ampalam",
       "e": "Temple"
      },
      {
       "n": "സ്റ്റേഷൻ",
       "t": "sṟṟēshan",
       "e": "Station"
      },
      {
       "n": "ബസ്",
       "t": "bas",
       "e": "Bus"
      },
      {
       "n": "തീവണ്ടി",
       "t": "tīvaṇṭi",
       "e": "Train"
      },
      {
       "n": "നഗരം",
       "t": "nagaram",
       "e": "City"
      },
      {
       "n": "ഇവിടെ",
       "t": "iviṭe",
       "e": "Here"
      },
      {
       "n": "അവിടെ",
       "t": "aviṭe",
       "e": "There"
      },
      {
       "n": "വലത്",
       "t": "valatu",
       "e": "Right (direction)"
      },
      {
       "n": "ഇടത്",
       "t": "iṭatu",
       "e": "Left"
      },
      {
       "n": "അടുത്ത്",
       "t": "aṭuttu",
       "e": "Near"
      },
      {
       "n": "ദൂരെ",
       "t": "dūre",
       "e": "Far"
      },
      {
       "n": "നേരെ",
       "t": "nēre",
       "e": "Straight"
      },
      {
       "n": "എവിടെ?",
       "t": "eviṭe?",
       "e": "Where?"
      }
     ],
     "sentences": [
      {
       "n": "ആശുപത്രി എവിടെയാണ്?",
       "t": "āśupatri eviṭeyāṇu?",
       "e": "Where is the hospital?"
      },
      {
       "n": "വലത്തോട്ട് തിരിയൂ",
       "t": "valattōṭṭu tiriyū",
       "e": "Turn right"
      },
      {
       "n": "നേരെ പോകൂ",
       "t": "nēre pōkū",
       "e": "Go straight"
      },
      {
       "n": "കട അടുത്താണ്",
       "t": "kaṭa aṭuttāṇu",
       "e": "The shop is nearby"
      },
      {
       "n": "ബസ് എപ്പോൾ വരും?",
       "t": "bas eppōḷ varum?",
       "e": "When will the bus come?"
      }
     ]
    },
    {
     "id": "shop",
     "title": "Shopping & Questions",
     "icon": "🛍️",
     "items": [
      {
       "n": "എത്ര?",
       "t": "etra?",
       "e": "How much?"
      },
      {
       "n": "പണം",
       "t": "paṇam",
       "e": "Money"
      },
      {
       "n": "രൂപ",
       "t": "rūpa",
       "e": "Rupee"
      },
      {
       "n": "വില",
       "t": "vila",
       "e": "Price"
      },
      {
       "n": "വില കുറഞ്ഞ",
       "t": "vila kuṟañña",
       "e": "Cheap"
      },
      {
       "n": "വിലകൂടിയ",
       "t": "vilakūṭiya",
       "e": "Expensive"
      },
      {
       "n": "വാങ്ങ്",
       "t": "vāṅṅu",
       "e": "Buy"
      },
      {
       "n": "വിൽക്ക്",
       "t": "vilkku",
       "e": "Sell"
      },
      {
       "n": "എന്ത്?",
       "t": "entu?",
       "e": "What?"
      },
      {
       "n": "ആര്?",
       "t": "āru?",
       "e": "Who?"
      },
      {
       "n": "എന്തുകൊണ്ട്?",
       "t": "entukoṇṭu?",
       "e": "Why?"
      },
      {
       "n": "എങ്ങനെ?",
       "t": "eṅṅane?",
       "e": "How?"
      },
      {
       "n": "ഏത്?",
       "t": "ētu?",
       "e": "Which?"
      },
      {
       "n": "സഞ്ചി",
       "t": "sanchi",
       "e": "Bag"
      },
      {
       "n": "വസ്ത്രങ്ങൾ",
       "t": "vastraṅṅaḷ",
       "e": "Clothes"
      },
      {
       "n": "കൂടുതൽ",
       "t": "kūṭutal",
       "e": "More"
      }
     ],
     "sentences": [
      {
       "n": "ഇതിന് എത്രയാണ്?",
       "t": "itinu etrayāṇu?",
       "e": "How much is this?"
      },
      {
       "n": "ഇതിന് വളരെ വിലയാണ്",
       "t": "itinu vaḷare vilayāṇu",
       "e": "This is too expensive"
      },
      {
       "n": "കുറച്ച് കുറയ്ക്കൂ",
       "t": "kuṟachchu kuṟaykkū",
       "e": "Reduce it a little"
      },
      {
       "n": "എനിക്ക് വസ്ത്രങ്ങൾ വാങ്ങണം",
       "t": "enikku vastraṅṅaḷ vāṅṅaṇam",
       "e": "I want to buy clothes"
      },
      {
       "n": "അവൻ ആരാണ്?",
       "t": "avan ārāṇu?",
       "e": "Who is he?"
      }
     ]
    },
    {
     "id": "animals",
     "title": "Animals",
     "icon": "🐘",
     "items": [
      {
       "n": "ആന",
       "t": "āna",
       "e": "Elephant"
      },
      {
       "n": "കുതിര",
       "t": "kutira",
       "e": "Horse"
      },
      {
       "n": "സിംഹം",
       "t": "siṁham",
       "e": "Lion"
      },
      {
       "n": "കടുവ",
       "t": "kaṭuva",
       "e": "Tiger"
      },
      {
       "n": "കുരങ്ങ്",
       "t": "kuraṅṅu",
       "e": "Monkey"
      },
      {
       "n": "ആട്",
       "t": "āṭu",
       "e": "Goat"
      },
      {
       "n": "എരുമ",
       "t": "eruma",
       "e": "Buffalo"
      },
      {
       "n": "പാമ്പ്",
       "t": "pāmpu",
       "e": "Snake"
      },
      {
       "n": "എലി",
       "t": "eli",
       "e": "Rat"
      },
      {
       "n": "കോഴി",
       "t": "kōzhi",
       "e": "Hen"
      },
      {
       "n": "കാക്ക",
       "t": "kākka",
       "e": "Crow"
      },
      {
       "n": "മയിൽ",
       "t": "mayil",
       "e": "Peacock"
      }
     ],
     "sentences": [
      {
       "n": "ആന വളരെ വലുതാണ്",
       "t": "āna vaḷare valutāṇu",
       "e": "The elephant is very big"
      },
      {
       "n": "കുരങ്ങ് മരത്തിന്മേൽ ഉണ്ട്",
       "t": "kuraṅṅu marattinmēl uṇṭu",
       "e": "The monkey is on the tree"
      },
      {
       "n": "എനിക്ക് പാമ്പിനെ പേടിയാണ്",
       "t": "enikku pāmpine pēṭiyāṇu",
       "e": "I am afraid of snakes"
      },
      {
       "n": "മയിൽ നൃത്തം ചെയ്യുന്നു",
       "t": "mayil nṛttam cheyyunnu",
       "e": "The peacock is dancing"
      }
     ]
    },
    {
     "id": "fruits",
     "title": "Fruits",
     "icon": "🍎",
     "items": [
      {
       "n": "ആപ്പിൾ",
       "t": "āppiḷ",
       "e": "Apple"
      },
      {
       "n": "മുന്തിരി",
       "t": "muntiri",
       "e": "Grapes"
      },
      {
       "n": "തേങ്ങ",
       "t": "tēṅṅa",
       "e": "Coconut"
      },
      {
       "n": "ചക്ക",
       "t": "chakka",
       "e": "Jackfruit"
      },
      {
       "n": "പേരയ്ക്ക",
       "t": "pēraykka",
       "e": "Guava"
      },
      {
       "n": "പപ്പായ",
       "t": "pappāya",
       "e": "Papaya"
      },
      {
       "n": "മാതളനാരങ്ങ",
       "t": "mātaḷanāraṅṅa",
       "e": "Pomegranate"
      },
      {
       "n": "തണ്ണിമത്തൻ",
       "t": "taṇṇimattan",
       "e": "Watermelon"
      },
      {
       "n": "ചെറുനാരങ്ങ",
       "t": "cheṟunāraṅṅa",
       "e": "Lemon"
      },
      {
       "n": "കൈതച്ചക്ക",
       "t": "kaitachchakka",
       "e": "Pineapple"
      },
      {
       "n": "പുളി",
       "t": "puḷi",
       "e": "Tamarind"
      },
      {
       "n": "മുസംബി",
       "t": "musambi",
       "e": "Sweet lime (mosambi)"
      }
     ],
     "sentences": [
      {
       "n": "എനിക്ക് മാമ്പഴം ഇഷ്ടമാണ്",
       "t": "enikku māmpazham ishṭamāṇu",
       "e": "I like mangoes"
      },
      {
       "n": "ഈ ആപ്പിൾ മധുരമുള്ളതാണ്",
       "t": "ī āppiḷ madhuramuḷḷatāṇu",
       "e": "This apple is sweet"
      },
      {
       "n": "ചെറുനാരങ്ങ പുളിയാണ്",
       "t": "cheṟunāraṅṅa puḷiyāṇu",
       "e": "The lemon is sour"
      },
      {
       "n": "എനിക്ക് ഇളനീർ തരൂ",
       "t": "enikku iḷanīr tarū",
       "e": "Give me coconut water"
      }
     ]
    },
    {
     "id": "veg",
     "title": "Vegetables",
     "icon": "🥕",
     "items": [
      {
       "n": "ഉരുളക്കിഴങ്ങ്",
       "t": "uruḷakkizhaṅṅu",
       "e": "Potato"
      },
      {
       "n": "ഉള്ളി",
       "t": "uḷḷi",
       "e": "Onion"
      },
      {
       "n": "തക്കാളി",
       "t": "takkāḷi",
       "e": "Tomato"
      },
      {
       "n": "വഴുതനങ്ങ",
       "t": "vazhutanaṅṅa",
       "e": "Brinjal"
      },
      {
       "n": "വെണ്ടയ്ക്ക",
       "t": "veṇṭaykka",
       "e": "Okra (lady's finger)"
      },
      {
       "n": "കാരറ്റ്",
       "t": "kāraṟṟu",
       "e": "Carrot"
      },
      {
       "n": "കാബേജ്",
       "t": "kābēju",
       "e": "Cabbage"
      },
      {
       "n": "കോളിഫ്ലവർ",
       "t": "kōḷiphlavar",
       "e": "Cauliflower"
      },
      {
       "n": "പച്ചമുളക്",
       "t": "pachchamuḷaku",
       "e": "Green chilli"
      },
      {
       "n": "വെളുത്തുള്ളി",
       "t": "veḷuttuḷḷi",
       "e": "Garlic"
      },
      {
       "n": "ഇഞ്ചി",
       "t": "inchi",
       "e": "Ginger"
      },
      {
       "n": "ചീര",
       "t": "chīra",
       "e": "Spinach"
      }
     ],
     "sentences": [
      {
       "n": "എനിക്ക് ഒരു കിലോ ഉള്ളി വേണം",
       "t": "enikku oru kilō uḷḷi vēṇam",
       "e": "I need one kilo of onions"
      },
      {
       "n": "തക്കാളി ചുവന്നതാണ്",
       "t": "takkāḷi chuvannatāṇu",
       "e": "The tomatoes are red"
      },
      {
       "n": "മുളകിന് നല്ല എരിവാണ്",
       "t": "muḷakinu nalla erivāṇu",
       "e": "The chilli is very spicy"
      },
      {
       "n": "വഴുതനങ്ങ കറി രുചിയുള്ളതാണ്",
       "t": "vazhutanaṅṅa kaṟi ruchiyuḷḷatāṇu",
       "e": "The brinjal curry is tasty"
      }
     ]
    },
    {
     "id": "home",
     "title": "House & Home",
     "icon": "🛋️",
     "items": [
      {
       "n": "മുറി",
       "t": "muṟi",
       "e": "Room"
      },
      {
       "n": "ജനൽ",
       "t": "janal",
       "e": "Window"
      },
      {
       "n": "ചുമര്",
       "t": "chumaru",
       "e": "Wall"
      },
      {
       "n": "മേൽക്കൂര",
       "t": "mēlkkūra",
       "e": "Roof"
      },
      {
       "n": "അടുക്കള",
       "t": "aṭukkaḷa",
       "e": "Kitchen"
      },
      {
       "n": "കട്ടിൽ",
       "t": "kaṭṭil",
       "e": "Bed"
      },
      {
       "n": "കസേര",
       "t": "kasēra",
       "e": "Chair"
      },
      {
       "n": "മേശ",
       "t": "mēśa",
       "e": "Table"
      },
      {
       "n": "വിളക്ക്",
       "t": "viḷakku",
       "e": "Lamp"
      },
      {
       "n": "ഫാൻ",
       "t": "phān",
       "e": "Fan"
      },
      {
       "n": "താക്കോൽ",
       "t": "tākkōl",
       "e": "Key"
      },
      {
       "n": "കുളിമുറി",
       "t": "kuḷimuṟi",
       "e": "Bathroom"
      }
     ],
     "sentences": [
      {
       "n": "ജനൽ തുറക്കൂ",
       "t": "janal tuṟakkū",
       "e": "Open the window"
      },
      {
       "n": "വാതിൽ അടയ്ക്കൂ",
       "t": "vātil aṭaykkū",
       "e": "Close the door"
      },
      {
       "n": "അമ്മ അടുക്കളയിലാണ്",
       "t": "amma aṭukkaḷayilāṇu",
       "e": "Mother is in the kitchen"
      },
      {
       "n": "താക്കോൽ എവിടെ?",
       "t": "tākkōl eviṭe?",
       "e": "Where is the key?"
      }
     ]
    },
    {
     "id": "kitchen",
     "title": "Kitchen & Cooking",
     "icon": "🍳",
     "items": [
      {
       "n": "എണ്ണ",
       "t": "eṇṇa",
       "e": "Oil"
      },
      {
       "n": "നെയ്യ്",
       "t": "neyyu",
       "e": "Ghee"
      },
      {
       "n": "മാവ്",
       "t": "māvu",
       "e": "Flour"
      },
      {
       "n": "മുളകുപൊടി",
       "t": "muḷakupoṭi",
       "e": "Chilli powder"
      },
      {
       "n": "പ്ലേറ്റ്",
       "t": "plēṟṟu",
       "e": "Plate"
      },
      {
       "n": "ഗ്ലാസ്",
       "t": "glās",
       "e": "Glass"
      },
      {
       "n": "സ്പൂൺ",
       "t": "spūṇ",
       "e": "Spoon"
      },
      {
       "n": "കത്തി",
       "t": "katti",
       "e": "Knife"
      },
      {
       "n": "പാത്രം",
       "t": "pātram",
       "e": "Pot (vessel)"
      },
      {
       "n": "അടുപ്പ്",
       "t": "aṭuppu",
       "e": "Stove"
      },
      {
       "n": "പാചകം ചെയ്യ്",
       "t": "pāchakam cheyyu",
       "e": "Cook (verb)"
      },
      {
       "n": "ചപ്പാത്തി",
       "t": "chappātti",
       "e": "Roti (bread)"
      }
     ],
     "sentences": [
      {
       "n": "അമ്മ പാചകം ചെയ്യുന്നു",
       "t": "amma pāchakam cheyyunnu",
       "e": "Mother is cooking"
      },
      {
       "n": "ഒരു ഗ്ലാസ് വെള്ളം തരൂ",
       "t": "oru glās veḷḷam tarū",
       "e": "Give me a glass of water"
      },
      {
       "n": "ഭക്ഷണം തയ്യാറാണ്",
       "t": "bhakshaṇam tayyāṟāṇu",
       "e": "The food is ready"
      },
      {
       "n": "പ്ലേറ്റുകൾ കഴുകൂ",
       "t": "plēṟṟukaḷ kazhukū",
       "e": "Wash the plates"
      }
     ]
    },
    {
     "id": "wear",
     "title": "Clothes & Jewellery",
     "icon": "👗",
     "items": [
      {
       "n": "സാരി",
       "t": "sāri",
       "e": "Saree"
      },
      {
       "n": "ഷർട്ട്",
       "t": "sharṭṭu",
       "e": "Shirt"
      },
      {
       "n": "മുണ്ട്",
       "t": "muṇṭu",
       "e": "Dhoti"
      },
      {
       "n": "ചെരിപ്പ്",
       "t": "cherippu",
       "e": "Sandals"
      },
      {
       "n": "ഷൂസ്",
       "t": "shūs",
       "e": "Shoes"
      },
      {
       "n": "തൊപ്പി",
       "t": "toppi",
       "e": "Cap"
      },
      {
       "n": "വള",
       "t": "vaḷa",
       "e": "Bangles"
      },
      {
       "n": "മോതിരം",
       "t": "mōtiram",
       "e": "Ring"
      },
      {
       "n": "മാല",
       "t": "māla",
       "e": "Necklace"
      },
      {
       "n": "സ്വർണം",
       "t": "svarṇam",
       "e": "Gold"
      },
      {
       "n": "വെള്ളി",
       "t": "veḷḷi",
       "e": "Silver"
      },
      {
       "n": "ധരിക്ക്",
       "t": "dharikku",
       "e": "Wear"
      }
     ],
     "sentences": [
      {
       "n": "അവൾ സാരി ഉടുത്തിരിക്കുന്നു",
       "t": "avaḷ sāri uṭuttirikkunnu",
       "e": "She is wearing a saree"
      },
      {
       "n": "ഈ ഷർട്ട് പുതിയതാണ്",
       "t": "ī sharṭṭu putiyatāṇu",
       "e": "This shirt is new"
      },
      {
       "n": "ഇത് സ്വർണ മോതിരമാണ്",
       "t": "itu svarṇa mōtiramāṇu",
       "e": "This is a gold ring"
      },
      {
       "n": "ചെരിപ്പ് അഴിക്കൂ",
       "t": "cherippu azhikkū",
       "e": "Take off your footwear"
      }
     ]
    },
    {
     "id": "weather",
     "title": "Weather & Seasons",
     "icon": "🌦️",
     "items": [
      {
       "n": "കാലാവസ്ഥ",
       "t": "kālāvastha",
       "e": "Weather"
      },
      {
       "n": "കാറ്റ്",
       "t": "kāṟṟu",
       "e": "Wind"
      },
      {
       "n": "മേഘം",
       "t": "mēgham",
       "e": "Cloud"
      },
      {
       "n": "ആകാശം",
       "t": "ākāśam",
       "e": "Sky"
      },
      {
       "n": "നക്ഷത്രം",
       "t": "nakshatram",
       "e": "Star"
      },
      {
       "n": "വേനൽ",
       "t": "vēnal",
       "e": "Summer"
      },
      {
       "n": "മഞ്ഞുകാലം",
       "t": "maññukālam",
       "e": "Winter"
      },
      {
       "n": "മഴക്കാലം",
       "t": "mazhakkālam",
       "e": "Rainy season"
      },
      {
       "n": "മിന്നൽ",
       "t": "minnal",
       "e": "Lightning"
      },
      {
       "n": "ഇടി",
       "t": "iṭi",
       "e": "Thunder"
      },
      {
       "n": "കൊടുങ്കാറ്റ്",
       "t": "koṭuṅkāṟṟu",
       "e": "Storm (cyclone)"
      },
      {
       "n": "മൂടൽമഞ്ഞ്",
       "t": "mūṭalmaññu",
       "e": "Fog"
      }
     ],
     "sentences": [
      {
       "n": "ഇന്ന് നല്ല ചൂടാണ്",
       "t": "innu nalla chūṭāṇu",
       "e": "It is very hot today"
      },
      {
       "n": "ആകാശം നീലയാണ്",
       "t": "ākāśam nīlayāṇu",
       "e": "The sky is blue"
      },
      {
       "n": "തണുത്ത കാറ്റ് വീശുന്നു",
       "t": "taṇutta kāṟṟu vīśunnu",
       "e": "A cold wind is blowing"
      },
      {
       "n": "നാളെ മഴ പെയ്യും",
       "t": "nāḷe mazha peyyum",
       "e": "It will rain tomorrow"
      }
     ]
    },
    {
     "id": "days",
     "title": "Days of the Week",
     "icon": "📅",
     "items": [
      {
       "n": "ഞായറാഴ്ച",
       "t": "ñāyaṟāzhcha",
       "e": "Sunday"
      },
      {
       "n": "തിങ്കളാഴ്ച",
       "t": "tiṅkaḷāzhcha",
       "e": "Monday"
      },
      {
       "n": "ചൊവ്വാഴ്ച",
       "t": "chovvāzhcha",
       "e": "Tuesday"
      },
      {
       "n": "ബുധനാഴ്ച",
       "t": "budhanāzhcha",
       "e": "Wednesday"
      },
      {
       "n": "വ്യാഴാഴ്ച",
       "t": "vyāzhāzhcha",
       "e": "Thursday"
      },
      {
       "n": "വെള്ളിയാഴ്ച",
       "t": "veḷḷiyāzhcha",
       "e": "Friday"
      },
      {
       "n": "ശനിയാഴ്ച",
       "t": "śaniyāzhcha",
       "e": "Saturday"
      },
      {
       "n": "അവധി",
       "t": "avadhi",
       "e": "Holiday"
      },
      {
       "n": "മറ്റന്നാൾ",
       "t": "maṟṟannāḷ",
       "e": "Day after tomorrow"
      },
      {
       "n": "എല്ലാ ദിവസവും",
       "t": "ellā divasavum",
       "e": "Every day"
      },
      {
       "n": "തീയതി",
       "t": "tīyati",
       "e": "Date"
      },
      {
       "n": "അടുത്ത ആഴ്ച",
       "t": "aṭutta āzhcha",
       "e": "Next week"
      }
     ],
     "sentences": [
      {
       "n": "ഇന്ന് തിങ്കളാഴ്ചയാണ്",
       "t": "innu tiṅkaḷāzhchayāṇu",
       "e": "Today is Monday"
      },
      {
       "n": "ഞായറാഴ്ച അവധിയാണ്",
       "t": "ñāyaṟāzhcha avadhiyāṇu",
       "e": "Sunday is a holiday"
      },
      {
       "n": "ഇന്ന് എത്രയാണ് തീയതി?",
       "t": "innu etrayāṇu tīyati?",
       "e": "What is today's date?"
      },
      {
       "n": "ഞാൻ എല്ലാ ദിവസവും അമ്പലത്തിൽ പോകും",
       "t": "ñān ellā divasavum ampalattil pōkum",
       "e": "I go to the temple every day"
      }
     ]
    },
    {
     "id": "feel",
     "title": "Feelings",
     "icon": "😊",
     "items": [
      {
       "n": "സന്തോഷം",
       "t": "santōsham",
       "e": "Happiness"
      },
      {
       "n": "സങ്കടം",
       "t": "saṅkaṭam",
       "e": "Sadness"
      },
      {
       "n": "ദേഷ്യം",
       "t": "dēshyam",
       "e": "Anger"
      },
      {
       "n": "പേടി",
       "t": "pēṭi",
       "e": "Fear"
      },
      {
       "n": "സ്നേഹം",
       "t": "snēham",
       "e": "Love"
      },
      {
       "n": "ക്ഷീണം",
       "t": "kshīṇam",
       "e": "Tiredness"
      },
      {
       "n": "വിശപ്പ്",
       "t": "viśappu",
       "e": "Hunger"
      },
      {
       "n": "ദാഹം",
       "t": "dāham",
       "e": "Thirst"
      },
      {
       "n": "അത്ഭുതം",
       "t": "atbhutam",
       "e": "Surprise"
      },
      {
       "n": "നാണം",
       "t": "nāṇam",
       "e": "Shyness"
      },
      {
       "n": "വിഷമം",
       "t": "vishamam",
       "e": "Worry"
      },
      {
       "n": "ശാന്തി",
       "t": "śānti",
       "e": "Peace (calm)"
      }
     ],
     "sentences": [
      {
       "n": "എനിക്ക് വളരെ സന്തോഷമുണ്ട്",
       "t": "enikku vaḷare santōshamuṇṭu",
       "e": "I am very happy"
      },
      {
       "n": "എനിക്ക് ക്ഷീണമുണ്ട്",
       "t": "enikku kshīṇamuṇṭu",
       "e": "I am tired"
      },
      {
       "n": "എനിക്ക് ദാഹിക്കുന്നു",
       "t": "enikku dāhikkunnu",
       "e": "I am thirsty"
      },
      {
       "n": "വിഷമിക്കേണ്ട",
       "t": "vishamikkēṇṭa",
       "e": "Don't worry"
      },
      {
       "n": "നിങ്ങൾക്ക് എന്തിനാണ് ദേഷ്യം?",
       "t": "niṅṅaḷkku entināṇu dēshyam?",
       "e": "Why are you angry?"
      }
     ]
    },
    {
     "id": "people",
     "title": "People & Pronouns",
     "icon": "👥",
     "items": [
      {
       "n": "നീ",
       "t": "nī",
       "e": "You (informal)"
      },
      {
       "n": "അവൻ",
       "t": "avan",
       "e": "He"
      },
      {
       "n": "അവൾ",
       "t": "avaḷ",
       "e": "She"
      },
      {
       "n": "ഞങ്ങൾ",
       "t": "ñaṅṅaḷ",
       "e": "We"
      },
      {
       "n": "അവർ",
       "t": "avar",
       "e": "They"
      },
      {
       "n": "ഇത്",
       "t": "itu",
       "e": "This"
      },
      {
       "n": "അത്",
       "t": "atu",
       "e": "That"
      },
      {
       "n": "പുരുഷൻ",
       "t": "purushan",
       "e": "Man"
      },
      {
       "n": "സ്ത്രീ",
       "t": "strī",
       "e": "Woman"
      },
      {
       "n": "ആൺകുട്ടി",
       "t": "āṇkuṭṭi",
       "e": "Boy"
      },
      {
       "n": "പെൺകുട്ടി",
       "t": "peṇkuṭṭi",
       "e": "Girl"
      },
      {
       "n": "എല്ലാവരും",
       "t": "ellāvarum",
       "e": "Everyone"
      }
     ],
     "sentences": [
      {
       "n": "ഞങ്ങൾ സുഹൃത്തുക്കളാണ്",
       "t": "ñaṅṅaḷ suhṛttukkaḷāṇu",
       "e": "We are friends"
      },
      {
       "n": "ആ പെൺകുട്ടി എന്റെ അനിയത്തിയാണ്",
       "t": "ā peṇkuṭṭi ente aniyattiyāṇu",
       "e": "That girl is my younger sister"
      },
      {
       "n": "എല്ലാവരും ഇവിടെ വരൂ",
       "t": "ellāvarum iviṭe varū",
       "e": "Everyone come here"
      },
      {
       "n": "അവർ സ്കൂളിൽ പോകുന്നു",
       "t": "avar skūḷil pōkunnu",
       "e": "They are going to school"
      }
     ]
    },
    {
     "id": "jobs",
     "title": "Jobs",
     "icon": "👩‍🏫",
     "items": [
      {
       "n": "അധ്യാപകൻ",
       "t": "adhyāpakan",
       "e": "Teacher"
      },
      {
       "n": "ഡോക്ടർ",
       "t": "ḍōkṭar",
       "e": "Doctor"
      },
      {
       "n": "കർഷകൻ",
       "t": "karshakan",
       "e": "Farmer"
      },
      {
       "n": "പോലീസ്",
       "t": "pōlīs",
       "e": "Police"
      },
      {
       "n": "ഡ്രൈവർ",
       "t": "ḍraivar",
       "e": "Driver"
      },
      {
       "n": "എഞ്ചിനീയർ",
       "t": "enchinīyar",
       "e": "Engineer"
      },
      {
       "n": "വിദ്യാർത്ഥി",
       "t": "vidyārthi",
       "e": "Student"
      },
      {
       "n": "കടക്കാരൻ",
       "t": "kaṭakkāran",
       "e": "Shopkeeper"
      },
      {
       "n": "തയ്യൽക്കാരൻ",
       "t": "tayyalkkāran",
       "e": "Tailor"
      },
      {
       "n": "പാചകക്കാരൻ",
       "t": "pāchakakkāran",
       "e": "Cook (person)"
      },
      {
       "n": "ജോലി",
       "t": "jōli",
       "e": "Work"
      },
      {
       "n": "ഓഫീസ്",
       "t": "ōphīs",
       "e": "Office"
      }
     ],
     "sentences": [
      {
       "n": "എന്റെ അച്ഛൻ കർഷകനാണ്",
       "t": "ente achchhan karshakanāṇu",
       "e": "My father is a farmer"
      },
      {
       "n": "ഞാൻ ഒരു വിദ്യാർത്ഥിയാണ്",
       "t": "ñān oru vidyārthiyāṇu",
       "e": "I am a student"
      },
      {
       "n": "ഡോക്ടർ എവിടെയാണ്?",
       "t": "ḍōkṭar eviṭeyāṇu?",
       "e": "Where is the doctor?"
      },
      {
       "n": "ഞാൻ ഓഫീസിലേക്ക് പോകുന്നു",
       "t": "ñān ōphīsilēkku pōkunnu",
       "e": "I am going to the office"
      }
     ]
    },
    {
     "id": "study",
     "title": "School & Study",
     "icon": "🎒",
     "items": [
      {
       "n": "പേന",
       "t": "pēna",
       "e": "Pen"
      },
      {
       "n": "പെൻസിൽ",
       "t": "pensil",
       "e": "Pencil"
      },
      {
       "n": "കടലാസ്",
       "t": "kaṭalās",
       "e": "Paper"
      },
      {
       "n": "ക്ലാസ്",
       "t": "klās",
       "e": "Class"
      },
      {
       "n": "പാഠം",
       "t": "pāṭham",
       "e": "Lesson"
      },
      {
       "n": "പരീക്ഷ",
       "t": "parīksha",
       "e": "Exam"
      },
      {
       "n": "ചോദ്യം",
       "t": "chōdyam",
       "e": "Question"
      },
      {
       "n": "ഉത്തരം",
       "t": "uttaram",
       "e": "Answer"
      },
      {
       "n": "ഭാഷ",
       "t": "bhāsha",
       "e": "Language"
      },
      {
       "n": "വാക്ക്",
       "t": "vākku",
       "e": "Word"
      },
      {
       "n": "അക്ഷരം",
       "t": "aksharam",
       "e": "Letter (of the alphabet)"
      },
      {
       "n": "ഗൃഹപാഠം",
       "t": "gṛhapāṭham",
       "e": "Homework"
      }
     ],
     "sentences": [
      {
       "n": "എനിക്ക് നാളെ പരീക്ഷയുണ്ട്",
       "t": "enikku nāḷe parīkshayuṇṭu",
       "e": "I have an exam tomorrow"
      },
      {
       "n": "എനിക്ക് ഒരു പേന തരൂ",
       "t": "enikku oru pēna tarū",
       "e": "Give me a pen"
      },
      {
       "n": "മലയാളം ഒരു മനോഹരമായ ഭാഷയാണ്",
       "t": "Malayāḷam oru manōharamāya bhāshayāṇu",
       "e": "Malayalam is a beautiful language"
      },
      {
       "n": "എനിക്ക് ഉത്തരം അറിയാം",
       "t": "enikku uttaram aṟiyām",
       "e": "I know the answer"
      }
     ]
    },
    {
     "id": "travel",
     "title": "Travel",
     "icon": "🚆",
     "items": [
      {
       "n": "കാർ",
       "t": "kār",
       "e": "Car"
      },
      {
       "n": "സൈക്കിൾ",
       "t": "saikkiḷ",
       "e": "Bicycle"
      },
      {
       "n": "ഓട്ടോ",
       "t": "ōṭṭō",
       "e": "Auto-rickshaw"
      },
      {
       "n": "വിമാനം",
       "t": "vimānam",
       "e": "Aeroplane"
      },
      {
       "n": "വള്ളം",
       "t": "vaḷḷam",
       "e": "Boat"
      },
      {
       "n": "ടിക്കറ്റ്",
       "t": "ṭikkaṟṟu",
       "e": "Ticket"
      },
      {
       "n": "യാത്ര",
       "t": "yātra",
       "e": "Journey"
      },
      {
       "n": "വിമാനത്താവളം",
       "t": "vimānattāvaḷam",
       "e": "Airport"
      },
      {
       "n": "ലഗേജ്",
       "t": "lagēju",
       "e": "Luggage"
      },
      {
       "n": "വേഗം",
       "t": "vēgam",
       "e": "Fast"
      },
      {
       "n": "പതുക്കെ",
       "t": "patukke",
       "e": "Slowly"
      },
      {
       "n": "നിർത്തൂ",
       "t": "nirttū",
       "e": "Stop"
      }
     ],
     "sentences": [
      {
       "n": "ഒരു ടിക്കറ്റ് തരൂ",
       "t": "oru ṭikkaṟṟu tarū",
       "e": "Give me one ticket"
      },
      {
       "n": "ഇവിടെ നിർത്തൂ",
       "t": "iviṭe nirttū",
       "e": "Stop here"
      },
      {
       "n": "സ്റ്റേഷൻ എത്ര ദൂരെയാണ്?",
       "t": "sṟṟēshan etra dūreyāṇu?",
       "e": "How far is the station?"
      },
      {
       "n": "ശുഭയാത്ര",
       "t": "śubhayātra",
       "e": "Have a good journey"
      }
     ]
    },
    {
     "id": "nature",
     "title": "Nature",
     "icon": "🏞️",
     "items": [
      {
       "n": "മല",
       "t": "mala",
       "e": "Mountain"
      },
      {
       "n": "കടൽ",
       "t": "kaṭal",
       "e": "Sea"
      },
      {
       "n": "കാട്",
       "t": "kāṭu",
       "e": "Forest"
      },
      {
       "n": "ഭൂമി",
       "t": "bhūmi",
       "e": "Earth"
      },
      {
       "n": "മണൽ",
       "t": "maṇal",
       "e": "Sand"
      },
      {
       "n": "ഇല",
       "t": "ila",
       "e": "Leaf"
      },
      {
       "n": "തീ",
       "t": "tī",
       "e": "Fire"
      },
      {
       "n": "പുല്ല്",
       "t": "pullu",
       "e": "Grass"
      },
      {
       "n": "കുളം",
       "t": "kuḷam",
       "e": "Pond"
      },
      {
       "n": "വിത്ത്",
       "t": "vittu",
       "e": "Seed"
      },
      {
       "n": "വെള്ളച്ചാട്ടം",
       "t": "veḷḷachchāṭṭam",
       "e": "Waterfall"
      },
      {
       "n": "കടൽത്തീരം",
       "t": "kaṭalttīram",
       "e": "Beach"
      }
     ],
     "sentences": [
      {
       "n": "കടൽ വളരെ വലുതാണ്",
       "t": "kaṭal vaḷare valutāṇu",
       "e": "The sea is very big"
      },
      {
       "n": "കടുവകൾ കാട്ടിൽ ജീവിക്കുന്നു",
       "t": "kaṭuvakaḷ kāṭṭil jīvikkunnu",
       "e": "Tigers live in the forest"
      },
      {
       "n": "ഇലകൾ പച്ചയാണ്",
       "t": "ilakaḷ pachchayāṇu",
       "e": "The leaves are green"
      },
      {
       "n": "നമുക്ക് കടൽത്തീരത്ത് പോകാം",
       "t": "namukku kaṭalttīrattu pōkām",
       "e": "Let's go to the beach"
      }
     ]
    },
    {
     "id": "routine",
     "title": "Daily Routine",
     "icon": "🌅",
     "items": [
      {
       "n": "എഴുന്നേൽക്ക്",
       "t": "ezhunnēlkku",
       "e": "Wake up"
      },
      {
       "n": "കുളിക്ക്",
       "t": "kuḷikku",
       "e": "Bathe"
      },
      {
       "n": "പല്ല് തേയ്ക്ക്",
       "t": "pallu tēykku",
       "e": "Brush your teeth"
      },
      {
       "n": "കഴുക്",
       "t": "kazhuku",
       "e": "Wash"
      },
      {
       "n": "ജോലി ചെയ്യ്",
       "t": "jōli cheyyu",
       "e": "Do work"
      },
      {
       "n": "ഓട്",
       "t": "ōṭu",
       "e": "Run"
      },
      {
       "n": "നടക്ക്",
       "t": "naṭakku",
       "e": "Walk"
      },
      {
       "n": "തുറക്ക്",
       "t": "tuṟakku",
       "e": "Open"
      },
      {
       "n": "അടയ്ക്ക്",
       "t": "aṭaykku",
       "e": "Close"
      },
      {
       "n": "വിളിക്ക്",
       "t": "viḷikku",
       "e": "Call"
      },
      {
       "n": "കാത്തിരിക്ക്",
       "t": "kāttirikku",
       "e": "Wait"
      },
      {
       "n": "സഹായിക്ക്",
       "t": "sahāyikku",
       "e": "Help"
      }
     ],
     "sentences": [
      {
       "n": "ഞാൻ ആറ് മണിക്ക് എഴുന്നേൽക്കും",
       "t": "ñān āṟu maṇikku ezhunnēlkkum",
       "e": "I wake up at six"
      },
      {
       "n": "കുറച്ച് കാത്തിരിക്കൂ",
       "t": "kuṟachchu kāttirikkū",
       "e": "Wait a little"
      },
      {
       "n": "ദയവായി എന്നെ സഹായിക്കൂ",
       "t": "dayavāyi enne sahāyikkū",
       "e": "Please help me"
      },
      {
       "n": "ഞാൻ എല്ലാ ദിവസവും നടക്കും",
       "t": "ñān ellā divasavum naṭakkum",
       "e": "I walk every day"
      }
     ]
    },
    {
     "id": "opp",
     "title": "Opposites",
     "icon": "↔️",
     "items": [
      {
       "n": "ഉയരമുള്ള",
       "t": "uyaramuḷḷa",
       "e": "Tall"
      },
      {
       "n": "പൊക്കം കുറഞ്ഞ",
       "t": "pokkam kuṟañña",
       "e": "Short (height)"
      },
      {
       "n": "ഭാരമുള്ള",
       "t": "bhāramuḷḷa",
       "e": "Heavy"
      },
      {
       "n": "ഭാരം കുറഞ്ഞ",
       "t": "bhāram kuṟañña",
       "e": "Light (weight)"
      },
      {
       "n": "നിറഞ്ഞ",
       "t": "niṟañña",
       "e": "Full"
      },
      {
       "n": "ഒഴിഞ്ഞ",
       "t": "ozhiñña",
       "e": "Empty"
      },
      {
       "n": "വൃത്തിയുള്ള",
       "t": "vṛttiyuḷḷa",
       "e": "Clean"
      },
      {
       "n": "വൃത്തികെട്ട",
       "t": "vṛttikeṭṭa",
       "e": "Dirty"
      },
      {
       "n": "പണക്കാരൻ",
       "t": "paṇakkāran",
       "e": "Rich"
      },
      {
       "n": "പാവപ്പെട്ട",
       "t": "pāvappeṭṭa",
       "e": "Poor"
      },
      {
       "n": "എളുപ്പം",
       "t": "eḷuppam",
       "e": "Easy"
      },
      {
       "n": "പ്രയാസം",
       "t": "prayāsam",
       "e": "Difficult"
      }
     ],
     "sentences": [
      {
       "n": "ഈ സഞ്ചിക്ക് നല്ല ഭാരമുണ്ട്",
       "t": "ī sanchikku nalla bhāramuṇṭu",
       "e": "This bag is heavy"
      },
      {
       "n": "ഗ്ലാസ് ഒഴിഞ്ഞതാണ്",
       "t": "glās ozhiññatāṇu",
       "e": "The glass is empty"
      },
      {
       "n": "മലയാളം എളുപ്പമാണ്",
       "t": "Malayāḷam eḷuppamāṇu",
       "e": "Malayalam is easy"
      },
      {
       "n": "മുറി വൃത്തിയുള്ളതാണ്",
       "t": "muṟi vṛttiyuḷḷatāṇu",
       "e": "The room is clean"
      }
     ]
    },
    {
     "id": "num2",
     "title": "Numbers 30–1000",
     "icon": "💯",
     "items": [
      {
       "n": "ഇരുപത്തഞ്ച്",
       "t": "irupattanchu",
       "e": "Twenty-five (25)"
      },
      {
       "n": "മുപ്പത്",
       "t": "muppatu",
       "e": "Thirty (30)"
      },
      {
       "n": "നാൽപത്",
       "t": "nālpatu",
       "e": "Forty (40)"
      },
      {
       "n": "അമ്പത്",
       "t": "ampatu",
       "e": "Fifty (50)"
      },
      {
       "n": "അറുപത്",
       "t": "aṟupatu",
       "e": "Sixty (60)"
      },
      {
       "n": "എഴുപത്",
       "t": "ezhupatu",
       "e": "Seventy (70)"
      },
      {
       "n": "എൺപത്",
       "t": "eṇpatu",
       "e": "Eighty (80)"
      },
      {
       "n": "തൊണ്ണൂറ്",
       "t": "toṇṇūṟu",
       "e": "Ninety (90)"
      },
      {
       "n": "നൂറ്",
       "t": "nūṟu",
       "e": "Hundred (100)"
      },
      {
       "n": "ആയിരം",
       "t": "āyiram",
       "e": "Thousand (1000)"
      },
      {
       "n": "പകുതി",
       "t": "pakuti",
       "e": "Half"
      },
      {
       "n": "ഒന്നാമത്തെ",
       "t": "onnāmatte",
       "e": "First"
      }
     ],
     "sentences": [
      {
       "n": "ഇതിന് അമ്പത് രൂപയാണ്",
       "t": "itinu ampatu rūpayāṇu",
       "e": "This costs fifty rupees"
      },
      {
       "n": "എന്റെ അപ്പൂപ്പന് എൺപത് വയസ്സായി",
       "t": "ente appūppanu eṇpatu vayassāyi",
       "e": "My grandfather is eighty years old"
      },
      {
       "n": "എനിക്ക് പകുതി തരൂ",
       "t": "enikku pakuti tarū",
       "e": "Give me half"
      },
      {
       "n": "നൂറ് വിദ്യാർത്ഥികളുണ്ട്",
       "t": "nūṟu vidyārthikaḷuṇṭu",
       "e": "There are a hundred students"
      }
     ]
    },
    {
     "id": "fest",
     "title": "Festivals & Culture",
     "icon": "🪔",
     "items": [
      {
       "n": "ഉത്സവം",
       "t": "utsavam",
       "e": "Festival"
      },
      {
       "n": "ദീപാവലി",
       "t": "dīpāvali",
       "e": "Diwali"
      },
      {
       "n": "ഓണം",
       "t": "ōṇam",
       "e": "Onam (harvest festival)"
      },
      {
       "n": "വിഷു",
       "t": "vishu",
       "e": "Vishu (Malayali New Year)"
      },
      {
       "n": "തിരുവാതിര",
       "t": "tiruvātira",
       "e": "Thiruvathira (festival dance)"
      },
      {
       "n": "കല്യാണം",
       "t": "kalyāṇam",
       "e": "Wedding"
      },
      {
       "n": "സമ്മാനം",
       "t": "sammānam",
       "e": "Gift"
      },
      {
       "n": "പാട്ട്",
       "t": "pāṭṭu",
       "e": "Song"
      },
      {
       "n": "നൃത്തം",
       "t": "nṛttam",
       "e": "Dance"
      },
      {
       "n": "ദൈവം",
       "t": "daivam",
       "e": "God"
      },
      {
       "n": "പ്രാർത്ഥന",
       "t": "prārthana",
       "e": "Prayer"
      },
      {
       "n": "പൂക്കളം",
       "t": "pūkkaḷam",
       "e": "Pookalam (flower carpet)"
      }
     ],
     "sentences": [
      {
       "n": "ഓണാശംസകൾ",
       "t": "ōṇāśaṁsakaḷ",
       "e": "Happy Onam"
      },
      {
       "n": "ഞങ്ങൾ ദീപാവലി ആഘോഷിക്കുന്നു",
       "t": "ñaṅṅaḷ dīpāvali āghōshikkunnu",
       "e": "We celebrate Diwali"
      },
      {
       "n": "വിഷു മലയാളികളുടെ പുതുവർഷമാണ്",
       "t": "vishu malayāḷikaḷuṭe putuvarshamāṇu",
       "e": "Vishu is the Malayali New Year"
      },
      {
       "n": "കല്യാണത്തിന് വരൂ",
       "t": "kalyāṇattinu varū",
       "e": "Come to the wedding"
      }
     ]
    },
    {
     "id": "farm",
     "title": "Village & Farming",
     "icon": "🌾",
     "items": [
      {
       "n": "വയൽ",
       "t": "vayal",
       "e": "Field"
      },
      {
       "n": "വിള",
       "t": "viḷa",
       "e": "Crop"
      },
      {
       "n": "നെല്ല്",
       "t": "nellu",
       "e": "Paddy"
      },
      {
       "n": "കിണർ",
       "t": "kiṇar",
       "e": "Well (for water)"
      },
      {
       "n": "കലപ്പ",
       "t": "kalappa",
       "e": "Plough"
      },
      {
       "n": "കാള",
       "t": "kāḷa",
       "e": "Bullock"
      },
      {
       "n": "മണ്ണ്",
       "t": "maṇṇu",
       "e": "Soil"
      },
      {
       "n": "കൊയ്ത്ത്",
       "t": "koyttu",
       "e": "Harvest"
      },
      {
       "n": "വണ്ടി",
       "t": "vaṇṭi",
       "e": "Cart"
      },
      {
       "n": "കുടിൽ",
       "t": "kuṭil",
       "e": "Hut"
      },
      {
       "n": "തെങ്ങ്",
       "t": "teṅṅu",
       "e": "Coconut tree"
      },
      {
       "n": "കരിമ്പ്",
       "t": "karimpu",
       "e": "Sugarcane"
      }
     ],
     "sentences": [
      {
       "n": "കർഷകൻ വയലിൽ ജോലി ചെയ്യുന്നു",
       "t": "karshakan vayalil jōli cheyyunnu",
       "e": "The farmer works in the field"
      },
      {
       "n": "നെല്ല് പച്ചയാണ്",
       "t": "nellu pachchayāṇu",
       "e": "The paddy is green"
      },
      {
       "n": "കിണറ്റിൽ വെള്ളമുണ്ട്",
       "t": "kiṇaṟṟil veḷḷamuṇṭu",
       "e": "There is water in the well"
      },
      {
       "n": "ഗ്രാമജീവിതം ശാന്തമാണ്",
       "t": "grāmajīvitam śāntamāṇu",
       "e": "Village life is peaceful"
      }
     ]
    },
    {
     "id": "phrases",
     "title": "Useful Phrases",
     "icon": "💬",
     "items": [
      {
       "n": "ഒന്ന് കേൾക്കൂ",
       "t": "onnu kēḷkkū",
       "e": "Excuse me (to get attention)"
      },
      {
       "n": "കുഴപ്പമില്ല",
       "t": "kuzhappamilla",
       "e": "No problem"
      },
      {
       "n": "തീർച്ചയായും",
       "t": "tīrchchayāyum",
       "e": "Of course"
      },
      {
       "n": "ഒരുപക്ഷേ",
       "t": "orupakshē",
       "e": "Maybe"
      },
      {
       "n": "എനിക്കറിയാം",
       "t": "enikkaṟiyām",
       "e": "I know"
      },
      {
       "n": "എനിക്കറിയില്ല",
       "t": "enikkaṟiyilla",
       "e": "I don't know"
      },
      {
       "n": "മതി",
       "t": "mati",
       "e": "Enough"
      },
      {
       "n": "കുറച്ച്",
       "t": "kuṟachchu",
       "e": "A little"
      },
      {
       "n": "ഒരു മിനിറ്റ്",
       "t": "oru miniṟṟu",
       "e": "One minute"
      },
      {
       "n": "അഭിനന്ദനങ്ങൾ",
       "t": "abhinandanaṅṅaḷ",
       "e": "Congratulations"
      },
      {
       "n": "ശുഭരാത്രി",
       "t": "śubharātri",
       "e": "Good night"
      },
      {
       "n": "ശ്രദ്ധിക്കണേ",
       "t": "śraddhikkaṇē",
       "e": "Take care"
      }
     ],
     "sentences": [
      {
       "n": "നിങ്ങൾ ഇംഗ്ലീഷ് സംസാരിക്കുമോ?",
       "t": "niṅṅaḷ iṁglīshu saṁsārikkumō?",
       "e": "Do you speak English?"
      },
      {
       "n": "ഒന്നുകൂടി പറയൂ",
       "t": "onnukūṭi paṟayū",
       "e": "Please say that again"
      },
      {
       "n": "ഇതിന്റെ അർത്ഥം എന്താണ്?",
       "t": "itinṟe arttham entāṇu?",
       "e": "What does this mean?"
      },
      {
       "n": "എനിക്ക് കുറച്ച് മലയാളം അറിയാം",
       "t": "enikku kuṟachchu Malayāḷam aṟiyām",
       "e": "I know a little Malayalam"
      }
     ]
    }
   ],
   "alphabet": {
    "vowels": [
     [
      "അ",
      "a"
     ],
     [
      "ആ",
      "ā"
     ],
     [
      "ഇ",
      "i"
     ],
     [
      "ഈ",
      "ī"
     ],
     [
      "ഉ",
      "u"
     ],
     [
      "ഊ",
      "ū"
     ],
     [
      "ഋ",
      "ru"
     ],
     [
      "എ",
      "e"
     ],
     [
      "ഏ",
      "ē"
     ],
     [
      "ഐ",
      "ai"
     ],
     [
      "ഒ",
      "o"
     ],
     [
      "ഓ",
      "ō"
     ],
     [
      "ഔ",
      "au"
     ]
    ],
    "consonants": [
     [
      "ക",
      "ka"
     ],
     [
      "ഖ",
      "kha"
     ],
     [
      "ഗ",
      "ga"
     ],
     [
      "ഘ",
      "gha"
     ],
     [
      "ങ",
      "ṅa"
     ],
     [
      "ച",
      "cha"
     ],
     [
      "ഛ",
      "chha"
     ],
     [
      "ജ",
      "ja"
     ],
     [
      "ഝ",
      "jha"
     ],
     [
      "ഞ",
      "ña"
     ],
     [
      "ട",
      "ṭa"
     ],
     [
      "ഠ",
      "ṭha"
     ],
     [
      "ഡ",
      "ḍa"
     ],
     [
      "ഢ",
      "ḍha"
     ],
     [
      "ണ",
      "ṇa"
     ],
     [
      "ത",
      "ta"
     ],
     [
      "ഥ",
      "tha"
     ],
     [
      "ദ",
      "da"
     ],
     [
      "ധ",
      "dha"
     ],
     [
      "ന",
      "na"
     ],
     [
      "പ",
      "pa"
     ],
     [
      "ഫ",
      "pha"
     ],
     [
      "ബ",
      "ba"
     ],
     [
      "ഭ",
      "bha"
     ],
     [
      "മ",
      "ma"
     ],
     [
      "യ",
      "ya"
     ],
     [
      "ര",
      "ra"
     ],
     [
      "ല",
      "la"
     ],
     [
      "വ",
      "va"
     ],
     [
      "ശ",
      "śa"
     ],
     [
      "ഷ",
      "sha"
     ],
     [
      "സ",
      "sa"
     ],
     [
      "ഹ",
      "ha"
     ],
     [
      "ള",
      "ḷa"
     ],
     [
      "ഴ",
      "zha"
     ],
     [
      "റ",
      "ṟa"
     ]
    ]
   }
  }
  /*END ml*/
};
