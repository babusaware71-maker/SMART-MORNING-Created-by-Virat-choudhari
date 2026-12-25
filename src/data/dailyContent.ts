import { GkItem, Language, ProverbItem, StoryItem } from '../types';

export const DAILY_THOUGHTS: Record<Language, string[]> = {
  mr: [
    'शिक्षण हे जगातील सर्वात शक्तिशाली साधन आहे; त्याचा वापर जग अधिक सुंदर करण्यासाठी करा.',
    'प्रयत्नांतून आत्मविश्वास जन्माला येतो आणि आत्मविश्वासातून यश घडते.',
    'वेळेचा आदर करा, कारण वेळ कधीच कोणासाठी थांबत नाही.',
    'प्रामाणिकपणा ही अशी ठेव आहे जी कोणत्याही परिस्थितीत तुमचा मान उंचावते.',
    'मोठी स्वप्ने पहा आणि ती पूर्ण करण्यासाठी दररोज एक छोटे पाऊल टाका.',
    'नम्रता आणि गोड बोलणे यामुळे प्रत्येक हृदय जिंकता येते.',
    'चूक झाली तर घाबरू नका; प्रत्येक चूक हा यशाकडे नेणारा नवीन धडा असतो.',
    'स्वच्छ मन, स्वच्छ विचार आणि स्वच्छ परिसर हेच आनंदी जीवनाचे रहस्य आहे.',
    'इतरांची मदत करताना जो आनंद मिळतो, त्याची तुलना कशाशीच होऊ शकत नाही.',
    'वाचाल तर वाचाल; दररोज काही पाने चांगले साहित्य नक्की वाचा.',
    'शिस्त म्हणजे स्वातंत्र्याचा अडथळा नव्हे, तर यशाची शिडी आहे.',
    'सूर्यासारखे तेजाने चमकायचे असेल, तर प्रथम सूर्यासारखे नियमित उठा आणि परिश्रम करा.',
    'सत्य बोलणारा माणूस कधीही घाबरत नाही, कारण त्याच्या पाठीशी आत्मबळ असते.',
    'आपली स्पर्धा इतरांशी नव्हे, तर स्वतःच्या कालच्या कामाशी असली पाहिजे.',
    'कृतज्ञतेचा भाव मनात असेल, तर प्रत्येक सकाळ सणासारखी आनंदी वाटते.',
  ],
  hi: [
    'शिक्षा वह शक्ति है जिससे आप पूरे संसार में सकारात्मक बदलाव ला सकते हैं।',
    'निरंतर परिश्रम और धैर्य से कठिन से कठिन लक्ष्य भी आसान हो जाता है।',
    'समय का सम्मान कीजिए, क्योंकि बीता हुआ समय कभी लौटकर नहीं आता।',
    'ईमानदारी और विनम्रता विद्यार्थी के सबसे अनमोल आभूषण हैं।',
    'बड़े सपने देखिए और उन्हें साकार करने के लिए प्रतिदिन छोटा कदम बढ़ाइए।',
    'मीठी वाणी और अच्छा आचरण हर व्यक्ति के हृदय में सम्मान जगाता है।',
    'गलतियाँ हमें कमज़ोर नहीं बनातीं, वे हमें और बेहतर बनने की सीख देती हैं।',
    'स्वच्छ विचार, स्वच्छ मन और स्वच्छ विद्यालय ही स्वस्थ जीवन की पहचान हैं।',
    'दूसरों की सहायता करने से मिलने वाली खुशी सबसे सच्ची और गहरी होती है।',
    'अच्छी पुस्तकें मनुष्य की सबसे विश्वसनीय मार्गदर्शक होती हैं।',
    'अनुशासन बंधन नहीं, बल्कि सफलता की सबसे मजबूत सीढ़ी है।',
    'सफलता उन्हीं के कदम चूमती है जो आशावादी रहकर निरंतर प्रयास करते हैं।',
    'सत्य की राह थोड़ी कठिन अवश्य हो सकती है, पर उसमें सदा विजय होती है।',
    'अपनी तुलना दूसरों से नहीं, बल्कि अपने बीते कल से कीजिए।',
    'कृतज्ञ हृदय के साथ हर नई सुबह एक नया अवसर लेकर आती है।',
  ],
  en: [
    'Education is the brightest lantern you can carry into the future.',
    'Consistency turns small daily efforts into remarkable achievements.',
    'Respect time, for every quiet minute holds a fresh opportunity to learn.',
    'Honesty and kindness build friendships that last a lifetime.',
    'Dream bravely, plan carefully, and take one steady step forward today.',
    'Gentle words and a sincere smile make any classroom feel like home.',
    'Mistakes are not failures; they are stepping stones toward mastery.',
    'A tidy desk, a clean campus, and a calm mind spark great ideas.',
    'Helping someone without expecting praise brings the deepest joy.',
    'Reading opens doors to worlds you have never yet seen.',
    'Discipline is not a wall; it is the bridge between goals and accomplishment.',
    'Be curious enough to ask good questions and patient enough to seek true answers.',
    'Courage grows each time you choose to do what is right.',
    'Compete with yesterday’s effort rather than someone else’s pace.',
    'A grateful heart turns an ordinary morning into a wonderful day.',
  ],
};

export const PROVERBS_POOL: Record<Language, ProverbItem[]> = {
  mr: [
    { text: 'थेंबे थेंबे तळे साचे.', meaning: 'थोड्या-थोड्या बचतीतून व प्रयत्नांतून मोठी कामगिरी घडते.' },
    { text: 'प्रयत्नांती परमेश्वर.', meaning: 'सतत कष्ट केल्यास अशक्य गोष्टही साध्य होते.' },
    { text: 'इच्छा तेथे मार्ग.', meaning: 'मनात पक्का निश्चय असेल तर उपाय नक्की सापडतो.' },
    { text: 'ऐकावे जनाचे, करावे मनाचे.', meaning: 'सर्वांचे विचार ऐकावेत पण निर्णय स्वतःच्या विवेकाने घ्यावा.' },
    { text: 'अति तेथे माती.', meaning: 'कोणत्याही गोष्टीचा अतिरेक नुकसानकारक ठरतो.' },
    { text: 'जसे करावे तसे भरावे.', meaning: 'चांगल्या कर्माचे फळ चांगले आणि वाईट कर्माचे फळ वाईट मिळते.' },
    { text: 'करावे तसे पावावे.', meaning: 'परिश्रमानुसार प्रत्येकाला योग्य फळ मिळते.' },
    { text: 'बुडत्याला काडीचा आधार.', meaning: 'कठीण प्रसंगी छोटी मदतही खूप मोठी वाटते.' },
    { text: 'हातच्या काकणाला आरसा कशाला?', meaning: 'प्रत्यक्ष दिसणाऱ्या गोष्टीला पुराव्याची गरज नसते.' },
    { text: 'नाचता येईना अंगण वाकडे.', meaning: 'स्वतःला जमत नसल्यास इतरांना किंवा परिस्थितीला दोष देणे.' },
    { text: 'गर्जेल तो पडेल काय?', meaning: 'जे खूप बडबड करतात त्यांच्याकडून प्रत्यक्ष काम कमी होते.' },
    { text: 'एकमेका साह्य करू, अवघे धरू सुपंथ.', meaning: 'एकमेकांच्या मदतीने सर्वजण चांगल्या मार्गावर पुढे जाऊ शकतात.' },
    { text: 'अडला हरी गाढवाचे पाय धरी.', meaning: 'संकटाच्या वेळी सामान्य व्यक्तीचीही मदत घ्यावी लागते.' },
    { text: 'काखेत कळसा आणि गावाला वळसा.', meaning: 'जवळ असलेली वस्तू न दिसल्याने सर्वत्र शोधत फिरणे.' },
    { text: 'केल्याने होत आहे रे, आधी केलेचि पाहिजे.', meaning: 'प्रत्यक्ष कृती केल्यासच कोणत्याही कामात यश मिळते.' },
    { text: 'दृष्टी तशी सृष्टी.', meaning: 'आपला विचार जसा असतो तसेच जग आपल्याला दिसते.' },
    { text: 'मऊ सापडले म्हणून कोपराने खणू नये.', meaning: 'कोणाच्या चांगुलपणाचा गैरफायदा घेऊ नये.' },
    { text: 'सत्यमेव जयते.', meaning: 'अखेरीस नेहमी सत्याचाच विजय होतो.' },
    { text: 'उथळ पाण्याला खळखळाट फार.', meaning: 'कमी ज्ञान असणारे लोक खूप दिखावा करतात.' },
    { text: 'शहाण्याला शब्दाचा मार.', meaning: 'समजूतदार व्यक्तीला थोड्याशा सूचनेवरूनच चूक कळते.' },
  ],
  hi: [
    { text: 'बूँद-बूँद से घड़ा भरता है।', meaning: 'थोड़े-थोड़े प्रयास और बचत से बड़ा कार्य पूरा होता है।' },
    { text: 'जहाँ चाह, वहाँ राह।', meaning: 'सच्चा संकल्प हो तो सफलता का मार्ग अवश्य निकलता है।' },
    { text: 'करत-करत अभ्यास के जड़मति होत सुजान।', meaning: 'लगातार अभ्यास से हर व्यक्ति निपुण बन सकता है।' },
    { text: 'एकता में बल है।', meaning: 'मिलजुल कर काम करने से बड़ी शक्ति प्राप्त होती है।' },
    { text: 'जैसा बोओगे, वैसा काटोगे।', meaning: 'अपने कर्मों के अनुसार ही फल मिलता है।' },
    { text: 'अति सर्वत्र वर्जयेत।', meaning: 'किसी भी वस्तु या बात की अधिकता हानिकारक होती है।' },
    { text: 'अधजल गगरी छलकत जाए।', meaning: 'कम ज्ञान वाला व्यक्ति अधिक दिखावा करता है।' },
    { text: 'डूबते को तिनके का सहारा।', meaning: 'कठिन समय में थोड़ी सहायता भी बहुत उपयोगी होती है।' },
    { text: 'सत्यमेव जयते।', meaning: 'अंत में सदा सत्य की ही विजय होती है।' },
    { text: 'समय बड़ा बलवान है।', meaning: 'समय का मूल्य पहचानकर कार्य करना चाहिए।' },
    { text: 'मन के हारे हार है, मन के जीते जीत।', meaning: 'आत्मविश्वास और सकारात्मक सोच से विजय मिलती है।' },
    { text: 'नाच न जाने आँगन टेढ़ा।', meaning: 'अपनी कमी छिपाकर दूसरों या साधनों को दोष देना।' },
    { text: 'बगल में छोरा और गाँव में ढिंढोरा।', meaning: 'पास रखी वस्तु को हर जगह खोजते फिरना।' },
    { text: 'अक्ल बड़ी या भैंस।', meaning: 'शारीरिक शक्ति से बुद्धि की शक्ति सदा श्रेष्ठ होती है।' },
    { text: 'स्वस्थ शरीर में स्वस्थ मन का वास होता है।', meaning: 'तन स्वस्थ रहने से मन और पढ़ाई दोनों उत्तम होते हैं।' },
    { text: 'विद्या धन सभी धनों में प्रधान है।', meaning: 'ज्ञान सबसे बड़ा और अविनाशी धन है।' },
    { text: 'मधुर वचन है औषधी।', meaning: 'मीठे शब्द मन को शांत और प्रसन्न रखते हैं।' },
    { text: 'जो गरजते हैं वे बरसते नहीं।', meaning: 'केवल बड़ी बातें करने वाले लोग कम कार्य करते हैं।' },
    { text: 'अंत भला तो सब भला।', meaning: 'यदि कार्य का परिणाम अच्छा हो तो पूरी मेहनत सफल मानी जाती है।' },
    { text: 'परहित सरिस धर्म नहिं भाई।', meaning: 'दूसरों की भलाई करना सबसे बड़ा धर्म है।' },
  ],
  en: [
    { text: 'Slow and steady wins the race.', meaning: 'Patient, consistent effort brings lasting success.' },
    { text: 'Where there is a will, there is a way.', meaning: 'Strong determination always finds a solution.' },
    { text: 'Actions speak louder than words.', meaning: 'What you do matters more than what you promise.' },
    { text: 'Practice makes progress.', meaning: 'Every attempt builds confidence and sharper skill.' },
    { text: 'Unity is strength.', meaning: 'Working together achieves far more than working alone.' },
    { text: 'Knowledge is power.', meaning: 'Learning equips you to make wise, independent choices.' },
    { text: 'A stitch in time saves nine.', meaning: 'Fixing a small problem early prevents a bigger trouble.' },
    { text: 'Honesty is the best policy.', meaning: 'Truthfulness builds lasting trust and peace of mind.' },
    { text: 'Look before you leap.', meaning: 'Think carefully about consequences before acting.' },
    { text: 'Every cloud has a silver lining.', meaning: 'Difficult moments often hide useful lessons and hope.' },
    { text: 'Well begun is half done.', meaning: 'A focused, organized start makes any task easier.' },
    { text: 'Kindness begets kindness.', meaning: 'Warmth and respect return to you in many ways.' },
    { text: 'Little drops make a mighty ocean.', meaning: 'Small daily habits shape extraordinary outcomes.' },
    { text: 'Time and tide wait for none.', meaning: 'Use each moment thoughtfully while it is here.' },
    { text: 'Don’t judge a book by its cover.', meaning: 'True character shines beneath outward appearances.' },
    { text: 'Health is wealth.', meaning: 'Caring for body and mind makes every goal achievable.' },
    { text: 'A friend in need is a friend indeed.', meaning: 'True friends stand beside you during hard times.' },
    { text: 'Empty vessels make the most sound.', meaning: 'True wisdom is quiet, humble, and thoughtful.' },
    { text: 'Fortune favors the brave.', meaning: 'Courageous effort opens unexpected doors.' },
    { text: 'No pain, no gain.', meaning: 'Meaningful growth takes patience and hard work.' },
  ],
};

export const MORAL_STORIES: Record<Language, StoryItem[]> = {
  mr: [
    {
      title: 'सोनेरी अंड्यांची कोंबडी आणि संयम',
      paragraphs: [
        'एका छोट्या गावात रामू नावाचा शेतकरी राहत होता. त्याच्याकडे एक अद्भुत कोंबडी होती जी दररोज एक चमकणारे सोन्याचे अंडे देत असे. ते अंडे विकून रामू आणि त्याचे कुटुंब आनंदाने व समाधानाने जगत होते.',
        'हळूहळू रामूच्या मनात लोभ निर्माण झाला. त्याला वाटले, “रोज फक्त एक अंडे मिळते; जर मी सर्व अंडी एकदम काढली तर मी एका दिवसात गावातला सर्वात श्रीमंत माणूस बनेन.” त्याच्या पत्नीने त्याला समजावले की संयम ठेवणे गरजेचे आहे, पण रामूने ऐकले नाही.',
        'दुसऱ्या दिवशी त्याने लोभापोटी चुकीचा निर्णय घेतला आणि कोंबडीला गमावून बसला. त्यानंतर त्याला समजले की त्याच्या जवळचे रोजचे सोन्याचे अंडेही आता कायमचे बंद झाले आहे. त्या दिवशीपासून त्याने ठरवले की आयुष्यात कधीही अतिलोभ करायचा नाही.',
      ],
      moral: 'अतिलोभ केल्याने हातातलेही निसटून जाते; संयम आणि समाधान हीच खरी श्रीमंती आहे.',
    },
    {
      title: 'तहानलेला कावळा आणि युक्तीची ताकद',
      paragraphs: [
        'उन्हाळ्याच्या कडक दुपारी एक कावळा पाण्याच्या शोधात दूरदूर फिरत होता. त्याला खूप तहान लागली होती आणि उडता-उडता त्याचे पंख थकून गेले होते. इतक्यात त्याला एका झाडाखाली मातीचे मडके दिसले.',
        'आनंदाने तो मडक्यावर बसला, पण आत पाहिले तेव्हा पाणी खूप खाली होते. त्याची चोच पाण्यापर्यंत पोहोचत नव्हती. तो निराश झाला नाही. त्याने शांत मनाने आजूबाजूला पाहिले आणि काही छोटे दगड मडक्याजवळ पडलेले दिसले.',
        'कावळ्याने एक-एक दगड चोचीत धरून मडक्यात टाकायला सुरुवात केली. हळूहळू पाणी वर येत गेले आणि अखेर कावळ्याने मनसोक्त पाणी पिऊन आपली तहान भागवली.',
      ],
      moral: 'संकटाच्या वेळी न घाबरता बुद्धी आणि संयमाचा वापर केला, तर नक्की मार्ग सापडतो.',
    },
    {
      title: 'चार मित्रांची एकजूट',
      paragraphs: [
        'एका जंगलात हिरण, कावळा, उंदीर आणि कासव हे चार घनिष्ठ मित्र राहत होते. एक दिवस कासव शिकार्याच्या जाळ्यात अडकले. हे पाहून कासव खूप घाबरले, पण त्याच्या मित्रांनी धीर सोडला नाही.',
        'कावळ्याने तातडीने आकाशातून पाहून शिकारी कोणत्या बाजूने येत आहे हे शोधले. हिरणाने जाऊन शिकारीसमोर लंगडण्याचे नाटक केले आणि त्याला लांब नेले. त्याच वेळी उंदराने आपल्या तीक्ष्ण दातांनी जाळे झटपट कापून कासवाला मुक्त केले.',
        'जेव्हा शिकारी परत आला तेव्हा चारही मित्र सुरक्षितपणे आपापल्या घरी पोहोचले होते. सर्वांच्या योग्य वेळेतील मदतीने मित्राचा जीव वाचला.',
      ],
      moral: 'एकजुटीत आणि खऱ्या मैत्रीत कोणतीही अडचण दूर करण्याची मोठी शक्ती असते.',
    },
    {
      title: 'खरे सोने कुठे असते?',
      paragraphs: [
        'एका वृद्ध शेतकऱ्याचे चार मुले खूप आळशी होते. ते दिवसभर इकडे-तिकडे फिरत असत. आजारी पडल्यावर शेतकऱ्याने मुलांना जवळ बोलावले आणि सांगितले की त्यांच्या शेतात जमिनीखाली मोठा खजिना पुरलेला आहे.',
        'शेतकऱ्याच्या निधनानंतर मुलांनी खजिना शोधण्यासाठी संपूर्ण शेत खोलवर नांगरले, पण त्यांना सोने सापडले नाही. शेवटी एका वृद्ध शेजाऱ्याने सांगितले की शेत आता इतके छान नांगरले आहे, तर त्यात धान्य पेरा.',
        'त्या वर्षी मुसळधार पाऊस पडला आणि शेतात अफाट धान्याचे पीक आले. पीक विकून त्यांना भरघोस उत्पन्न मिळाले. तेव्हा त्यांना समजले की वडिलांनी सांगितलेला खजिना म्हणजे कष्टाचे फळ होते.',
      ],
      moral: 'प्रामाणिक कष्ट हेच आयुष्यातील सर्वात मोठे आणि खरे सोने आहे.',
    },
    {
      title: 'लहान मुंगी आणि मोठा हत्ती',
      paragraphs: [
        'एका जंगलात एक अभिमानी हत्ती राहत होता. त्याला आपल्या मोठ्या शरीराचा आणि ताकदीचा खूप गर्व होता. तो लहान प्राण्यांना नेहमी हसत असे. एक दिवस त्याने एका छोट्या मुंगीच्या घरावर पाय ठेवला.',
        'मुंगीने शांतपणे सांगितले, “मोठेपणाचा गर्व करू नकोस, प्रत्येक जीवाचे स्वतःचे महत्त्व असते.” काही दिवसांनी तो हत्ती शिकारीने टाकलेल्या मजबूत जाळ्यात अडकला आणि जोरात ओरडू लागला.',
        'त्या लहान मुंगीने आपल्या सर्व मैत्रिणींना बोलावले आणि जाळ्याचे धागे कुरतडून हत्तीला मदत केली. तेव्हापासून हत्तीला कळले की कोणीही लहान किंवा कमी महत्त्वाचे नसते.',
      ],
      moral: 'कधीही आपल्या ताकदीचा गर्व करू नये आणि सर्वांचा आदर करावा.',
    },
    {
      title: 'प्रामाणिक लाकूडतोड्या',
      paragraphs: [
        'नदीच्या काठावर एक गरीब पण प्रामाणिक लाकूडतोड्या लाकडे तोडत होता. अचानक त्याची लोखंडी कुऱ्हाड हातातून निसटून खोल नदीत पडली. आता आपल्या कुटुंबाचा उदरनिर्वाह कसा होईल या चिंतेने तो रडू लागला.',
        'त्याचे प्रामाणिक अश्रू पाहून जलदेवता प्रकट झाली. तिने आधी सोन्याची आणि नंतर चांदीची कुऱ्हाड दाखवून विचारले की ही तुझी आहे का? लाकूडतोड्याने नम्रपणे नकार दिला आणि म्हणाला, “माझी कुऱ्हाड फक्त साधी लोखंडाची आहे.”',
        'त्याच्या सत्यवचनाने प्रसन्न होऊन जलदेवतेने त्याला त्याची लोखंडी कुऱ्हाड तर दिलीच, शिवाय बक्षीस म्हणून सोन्याची आणि चांदीची कुऱ्हाडही भेट दिली.',
      ],
      moral: 'प्रामाणिकपणाचे फळ नेहमी गोड आणि शाश्वत असते.',
    },
  ],
  hi: [
    {
      title: 'प्यासा कौआ और बुद्धि की शक्ति',
      paragraphs: [
        'गर्मी की तपती दोपहर में एक कौआ पानी की तलाश में भटक रहा था। दूर-दूर तक उड़ने के बाद उसकी थकान और प्यास बढ़ती जा रही थी। तभी उसे एक पेड़ के नीचे मिट्टी का घड़ा दिखाई दिया।',
        'घड़े में झाँककर देखा तो पानी बहुत नीचे था। उसकी चोंच पानी तक नहीं पहुँच पा रही थी। उसने हार नहीं मानी और आसपास पड़े छोटे कंकड़ों को एक-एक कर घड़े में डालना शुरू किया।',
        'धीरे-धीरे पानी घड़े के ऊपर तक आ गया। कौए ने अपनी प्यास बुझाई और खुशी-खुशी उड़ गया।',
      ],
      moral: 'कठिन स्थिति में धैर्य और बुद्धि का उपयोग करने से हर समस्या का हल मिल जाता है।',
    },
    {
      title: 'ईमानदार लकड़हारा',
      paragraphs: [
        'एक गरीब लकड़हारा नदी किनारे लकड़ियाँ काट रहा था। अचानक उसकी लोहे की कुल्हाड़ी नदी के गहरे पानी में गिर गई। वही कुल्हाड़ी उसकी आजीविका का एकमात्र सहारा थी। वह उदास होकर रोने लगा।',
        'उसकी सच्ची चिंता देखकर जलदेवता प्रकट हुए। पहले सोने की और फिर चाँदी की कुल्हाड़ी दिखाकर पूछा कि क्या यह तुम्हारी है? लकड़हारे ने सच्चाई से कहा कि उसकी कुल्हाड़ी तो केवल साधारण लोहे की थी।',
        'उसकी ईमानदारी से प्रसन्न होकर जलदेवता ने उसकी लोहे की कुल्हाड़ी के साथ सोने और चाँदी की कुल्हाड़ियाँ भी उपहार में दे दीं।',
      ],
      moral: 'ईमानदारी सबसे बड़ा गुण है और इसका फल सदा उत्तम मिलता है।',
    },
    {
      title: 'एकता में सच्ची शक्ति',
      paragraphs: [
        'एक किसान के चार बेटे आपस में बहुत झगड़ते थे। किसान उनकी यह आदत देखकर बहुत चिंतित था। एक दिन उसने चारों बेटों को बुलाकर सूखी लकड़ियों का एक गट्ठर दिया और तोड़ने को कहा।',
        'सभी बेटों ने पूरी ताकत लगाई, पर बँधा हुआ गट्ठर कोई नहीं तोड़ पाया। तब पिता ने गट्ठर खोलकर एक-एक लकड़ी दी, जिसे उन्होंने चुटकियों में तोड़ दिया।',
        'किसान ने मुस्कुराकर समझाया, “यदि तुम सब एकजुट रहोगे तो कोई भी तुम्हें नुकसान नहीं पहुँचा पाएगा, परंतु अलग होने पर तुम कमज़ोर पड़ जाओगे।”',
      ],
      moral: 'मिलजुल कर रहने और एकता से कार्य करने में असीम शक्ति होती है।',
    },
    {
      title: 'सच्चा खजाना क्या है?',
      paragraphs: [
        'एक वृद्ध किसान के बेटे आलसी थे और खेत में काम करने से कतराते थे। एक दिन किसान ने उन्हें बताया कि उनके खेत में गहरा खजाना छिपा है। कुछ समय बाद किसान का देहांत हो गया।',
        'खजाने की आशा में बेटों ने पूरा खेत गहराई तक खोद डाला, पर उन्हें कुछ नहीं मिला। गाँव के एक बुजुर्ग ने सलाह दी कि अब जुता हुआ खेत तैयार है, इसमें गेहूँ बो दो।',
        'कुछ महीनों बाद खेत लहलहाती फसल से भर गया और बेटों को खूब धन मिला। तब उन्हें समझ आया कि परिश्रम से उगा अन्न ही पिता का बताया असली खजाना था।',
      ],
      moral: 'कठोर परिश्रम ही जीवन का सबसे सच्चा और अनमोल खजाना है।',
    },
    {
      title: 'कछुआ और खरगोश — नया दृष्टिकोण',
      paragraphs: [
        'एक जंगल में खरगोश अपनी तेज़ रफ़्तार पर बहुत घमंड करता था। एक दिन उसने धीमे चलने वाले कछुए को दौड़ की चुनौती दी। दौड़ शुरू हुई और खरगोश बहुत आगे निकल गया।',
        'घमंड में आकर वह एक पेड़ के नीचे सो गया। उधर कछुआ बिना रुके, लगातार अपने छोटे कदमों से आगे बढ़ता रहा और खरगोश से पहले मंज़िल पर पहुँच गया।',
        'नींद खुलने पर खरगोश को अपनी गलती का एहसास हुआ। उसने समझ लिया कि घमंड से नहीं, बल्कि निरंतर प्रयास से जीत मिलती है।',
      ],
      moral: 'निरंतर और धैर्यपूर्ण प्रयास करने वाला व्यक्ति सदैव सफल होता है।',
    },
    {
      title: 'नन्हीं चिड़िया का साहस',
      paragraphs: [
        'एक विशाल जंगल में अचानक आग लग गई। सभी बड़े जानवर डरकर सुरक्षित स्थान की ओर भागने लगे। उसी जंगल में एक छोटी चिड़िया रहती थी। उसने अपनी चोंच में पानी की बूँद भरी और आग पर डालने लगी।',
        'एक हाथी ने हँसकर कहा, “तुम्हारी एक बूँद से इतनी बड़ी आग कैसे बुझेगी?” चिड़िया ने शांत स्वर में उत्तर दिया, “मैं यह नहीं जानती कि आग बुझेगी या नहीं, लेकिन मैं अपना पूरा कर्तव्य निभा रही हूँ।”',
        'उसकी इस भावना को देखकर दूसरे पक्षी भी पानी लाने लगे और देखते-ही-देखते सबने मिलकर आग को काबू में कर लिया।',
      ],
      moral: 'बड़े बदलाव की शुरुआत हमेशा एक छोटे, ईमानदार प्रयास से होती है।',
    },
  ],
  en: [
    {
      title: 'The Little Sparrow and the Forest Fire',
      paragraphs: [
        'One summer evening, a fire broke out in a quiet forest. Tall animals rushed to safety as warm sparks drifted across the canopy. High above, a tiny sparrow flew down to a stream, filled her little beak with water, and flew back to drop it on the blaze.',
        'An elephant watching nearby asked kindly, “How can a single drop put out such a huge fire?” The sparrow paused and replied, “I may not extinguish it alone, yet I am doing my part with all the strength I have.”',
        'Moved by her courage, dozens of birds joined her, fetching water from the stream together. Soon, gentle rain also arrived, and their shared hope helped protect the forest.',
      ],
      moral: 'No good effort is ever too small when everyone contributes sincerely.',
    },
    {
      title: 'The Bundle of Sticks',
      paragraphs: [
        'An elderly weaver noticed his four children often arguing over small chores. One morning, he tied four sturdy sticks together with a cotton ribbon and handed the bundle to each child, asking them to snap it in half.',
        'Each child tried with both hands, yet the bound sticks would not bend or break. The father then untied the ribbon and placed one stick in each child’s palm. Instantly, every single stick snapped with ease.',
        '“When you stand together like the bundle,” the father smiled, “no difficulty can divide you. When you drift apart, small troubles grow strong.”',
      ],
      moral: 'Kindness and teamwork multiply everyone’s strength.',
    },
    {
      title: 'The Honest Woodcutter',
      paragraphs: [
        'By a sparkling river, a hardworking woodcutter accidentally dropped his worn iron axe into deep water. Worried about how he would earn his livelihood, he sat on the bank with heavy shoulders.',
        'A kind river spirit emerged holding a golden axe, asking if it belonged to him. The woodcutter politely shook his head. Next came a silver axe, and again he declined gently, saying his own axe was plain iron.',
        'Impressed by his complete honesty, the spirit returned his iron axe along with the golden and silver ones as a reward for telling the truth.',
      ],
      moral: 'Honesty earns lasting trust and unexpected rewards.',
    },
    {
      title: 'The Clever Crow and the Pitcher',
      paragraphs: [
        'On a sunny afternoon, a thirsty crow searched high and low for water until he spotted a tall clay pitcher near a garden wall. Looking inside, he saw cool water resting near the bottom—just out of reach of his beak.',
        'Instead of giving up, the crow thought calmly and noticed smooth pebbles scattered beside the path. One by one, he picked up pebbles and dropped them gently into the pitcher.',
        'With every pebble, the water climbed a little higher. Soon, the crow took a refreshing drink and flew proudly back into the bright sky.',
      ],
      moral: 'Calm thinking and patience help solve even tricky problems.',
    },
    {
      title: 'The Hidden Treasure in the Field',
      paragraphs: [
        'A wise farmer wanted his three grown children to learn the joy of steady work. Before passing away, he told them that a rich treasure lay hidden beneath the soil of their family field.',
        'Eager to find it, the children dug every corner of the field deeply, turning over the soil week after week. Though they found no chest of coins, a neighbor suggested planting wheat seeds in the beautifully prepared land.',
        'By harvest time, golden grain stretched across the horizon. Selling the plentiful crop brought prosperity—and the children smiled, realizing their father’s treasure was hard work itself.',
      ],
      moral: 'Diligent effort creates real, lasting abundance.',
    },
    {
      title: 'The Ant and the Dove',
      paragraphs: [
        'A tiny ant slipped into a swift brook and struggled to stay afloat. A gentle dove perched overhead quickly plucked a broad green leaf and dropped it beside the ant, carrying her safely back to dry grass.',
        'Weeks later, a hunter crept quietly beneath the tree, aiming his net toward the resting dove. Spotting the danger, the grateful ant hurried up and gave the hunter a sharp pinch on his ankle, making him drop the net in surprise.',
        'Startled by the rustle, the dove soared safely above the clouds, thankful that even the smallest friend can save the day.',
      ],
      moral: 'Every act of kindness circles back when you need it most.',
    },
  ],
};

export const GK_POOL: Record<Language, GkItem[]> = {
  mr: [
    { question: 'भारताची राजधानी कोणती आहे?', answer: 'नवी दिल्ली.' },
    { question: 'महाराष्ट्राची राजधानी आणि उपराजधानी कोणती?', answer: 'राजधानी मुंबई आणि उपराजधानी नागपूर.' },
    { question: 'भारताचे राष्ट्रीय फूल कोणते आहे?', answer: 'कमळ.' },
    { question: 'भारताचे राष्ट्रीय प्राणी आणि राष्ट्रीय पक्षी कोणते?', answer: 'पट्टेरी वाघ आणि मोर.' },
    { question: 'सूर्यमालेतील सर्वात मोठा ग्रह कोणता आहे?', answer: 'गुरू ग्रह.' },
    { question: 'पृथ्वीला स्वतःभोवती एक फेरी पूर्ण करण्यास किती तास लागतात?', answer: 'सुमारे २४ तास (एक दिवस).' },
    { question: 'आपल्या राष्ट्रीय ध्वजातील अशोक चक्राला किती आरे आहेत?', answer: '२४ आरे.' },
    { question: 'मानवी शरीरात एकूण किती हाडे असतात?', answer: '२०६ हाडे.' },
    { question: 'भारताची सर्वात लांब नदी कोणती आहे?', answer: 'गंगा नदी.' },
    { question: 'महाराष्ट्राचे राज्यगीत कोणते आहे?', answer: 'जय जय महाराष्ट्र माझा (गीतकार: राजा बढे).' },
    { question: '“मिसाईल मॅन ऑफ इंडिया” म्हणून कोणाला ओळखले जाते?', answer: 'डॉ. ए. पी. जे. अब्दुल कलाम.' },
    { question: 'इंद्रधनुष्यात एकूण किती रंग असतात?', answer: 'सात रंग.' },
    { question: 'वनस्पती अन्न तयार करण्यासाठी कोणती क्रिया करतात?', answer: 'प्रकाशसंश्लेषण.' },
    { question: 'जगातील सर्वात उंच पर्वतशिखर कोणते आहे?', answer: 'माउंट एव्हरेस्ट.' },
    { question: 'भारताची पहिली महिला शिक्षिका कोण होती?', answer: 'क्रांतीज्योती सावित्रीबाई फुले.' },
    { question: 'सौरमालेतील “लाल ग्रह” म्हणून कोणता ग्रह ओळखला जातो?', answer: 'मंगळ ग्रह.' },
    { question: 'आपल्याला श्वास घेण्यासाठी कोणता वायू आवश्यक आहे?', answer: 'ऑक्सिजन (प्राणवायू).' },
    { question: 'भारताचे राष्ट्रीय फळ कोणते आहे?', answer: 'आंबा.' },
    { question: 'लीप वर्षात एकूण किती दिवस असतात?', answer: '३६६ दिवस.' },
    { question: 'भारतीय राज्यघटनेचे शिल्पकार कोण आहेत?', answer: 'भारतरत्न डॉ. बाबासाहेब आंबेडकर.' },
    { question: 'संगणकाचा मेंदू कशाला म्हणतात?', answer: 'सी.पी.यू. (केंद्रीय प्रक्रिया एकक).' },
  ],
  hi: [
    { question: 'भारत की राजधानी क्या है?', answer: 'नई दिल्ली।' },
    { question: 'भारत का राष्ट्रीय पशु और राष्ट्रीय पक्षी कौन-से हैं?', answer: 'बाघ और मोर।' },
    { question: 'सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?', answer: 'बृहस्पति (गुरु) ग्रह।' },
    { question: 'हमारे राष्ट्रीय ध्वज के अशोक चक्र में कितनी तीलियाँ हैं?', answer: '२४ तीलियाँ।' },
    { question: 'पृथ्वी को अपनी धुरी पर एक चक्कर लगाने में कितना समय लगता है?', answer: 'लगभग २४ घंटे।' },
    { question: 'भारत की सबसे लंबी नदी कौन-सी है?', answer: 'गंगा नदी।' },
    { question: 'मनुष्य के शरीर में कुल कितनी हड्डियाँ होती हैं?', answer: '२०६ हड्डियाँ।' },
    { question: '“मिसाइल मैन ऑफ़ इंडिया” किसे कहा जाता है?', answer: 'डॉ. ए. पी. जे. अब्दुल कलाम।' },
    { question: 'पौधे अपना भोजन किस प्रक्रिया से बनाते हैं?', answer: 'प्रकाश संश्लेषण।' },
    { question: 'सौरमंडल में “लाल ग्रह” किसे कहते हैं?', answer: 'मंगल ग्रह।' },
    { question: 'इंद्रधनुष में कितने रंग होते हैं?', answer: 'सात रंग।' },
    { question: 'भारत की प्रथम महिला शिक्षिका कौन थीं?', answer: 'सावित्रीबाई फुले।' },
    { question: 'विश्व का सबसे ऊँचा पर्वत शिखर कौन-सा है?', answer: 'माउंट एवरेस्ट।' },
    { question: 'हमें साँस लेने के लिए कौन-सी गैस आवश्यक है?', answer: 'ऑक्सीजन।' },
    { question: 'भारत का राष्ट्रीय फल और फूल क्या हैं?', answer: 'आम और कमल।' },
    { question: 'लीप वर्ष में कितने दिन होते हैं?', answer: '३६६ दिन।' },
    { question: 'भारतीय संविधान के मुख्य शिल्पकार कौन थे?', answer: 'डॉ. भीमराव आंबेडकर।' },
    { question: 'कंप्यूटर का मस्तिष्क किसे कहा जाता है?', answer: 'सी.पी.यू. (केंद्रीय संसाधन इकाई)।' },
    { question: 'महाराष्ट्र की राजधानी कौन-सी है?', answer: 'मुंबई।' },
    { question: 'भारत का राष्ट्रीय वृक्ष कौन-सा है?', answer: 'बरगद का वृक्ष।' },
    { question: 'सूर्य से पृथ्वी को मुख्य रूप से क्या प्राप्त होता है?', answer: 'प्रकाश और ऊष्मा ऊर्जा।' },
  ],
  en: [
    { question: 'What is the capital city of India?', answer: 'New Delhi.' },
    { question: 'Which is the largest planet in our solar system?', answer: 'Jupiter.' },
    { question: 'How many spokes are there in the Ashoka Chakra on India’s flag?', answer: '24 spokes.' },
    { question: 'Which gas do plants absorb to make food through photosynthesis?', answer: 'Carbon dioxide.' },
    { question: 'Who is known as the Missile Man of India?', answer: 'Dr. A. P. J. Abdul Kalam.' },
    { question: 'How many bones are there in an adult human body?', answer: '206 bones.' },
    { question: 'Which planet is called the Red Planet?', answer: 'Mars.' },
    { question: 'What is the longest river flowing through India?', answer: 'The Ganga (Ganges) River.' },
    { question: 'How many colors appear in a rainbow?', answer: 'Seven colors.' },
    { question: 'Which is the highest mountain peak on Earth?', answer: 'Mount Everest.' },
    { question: 'Who was India’s first female teacher?', answer: 'Savitribai Phule.' },
    { question: 'How many days are there in a leap year?', answer: '366 days.' },
    { question: 'Which organ pumps blood throughout the human body?', answer: 'The heart.' },
    { question: 'What is the capital of Maharashtra?', answer: 'Mumbai (with Nagpur as winter capital).' },
    { question: 'Which Indian spacecraft landed near the Moon’s south pole in 2023?', answer: 'Chandrayaan-3.' },
    { question: 'Which instrument is used to measure temperature?', answer: 'A thermometer.' },
    { question: 'What is the national animal and national bird of India?', answer: 'The Bengal Tiger and the Indian Peacock.' },
    { question: 'Which continent is the largest by land area?', answer: 'Asia.' },
    { question: 'What is the hardest naturally occurring substance on Earth?', answer: 'Diamond.' },
    { question: 'Who wrote the Indian National Anthem, Jana Gana Mana?', answer: 'Rabindranath Tagore.' },
    { question: 'Which gas do humans need to breathe in order to live?', answer: 'Oxygen.' },
  ],
};

// Deterministic selectors using dayOfYear so every day displays distinct curated content
export function getDailyThought(dayOfYear: number, lang: Language): string {
  const pool = DAILY_THOUGHTS[lang];
  return pool[dayOfYear % pool.length];
}

export function getDailyProverbs(dayOfYear: number, lang: Language): ProverbItem[] {
  const pool = PROVERBS_POOL[lang];
  const results: ProverbItem[] = [];
  const start = (dayOfYear * 5) % pool.length;
  for (let i = 0; i < 5; i++) {
    results.push(pool[(start + i) % pool.length]);
  }
  return results;
}

export function getDailyStory(dayOfYear: number, lang: Language): StoryItem {
  const pool = MORAL_STORIES[lang];
  return pool[dayOfYear % pool.length];
}

export function getDailyGkQuestions(dayOfYear: number, lang: Language): GkItem[] {
  const pool = GK_POOL[lang];
  const results: GkItem[] = [];
  const start = (dayOfYear * 7) % pool.length;
  for (let i = 0; i < 7; i++) {
    results.push(pool[(start + i) % pool.length]);
  }
  return results;
}
