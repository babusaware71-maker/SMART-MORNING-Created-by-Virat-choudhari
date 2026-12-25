import { DinvisheshResult, Language } from '../types';
import { getDayOfYear, getMonthDayKey, localizeDigits, parseIsoDate } from '../utils/dateUtils';

interface CuratedDayEntry {
  title: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

// Priority 1: Extensive curated Indian & World Special Days map (MM-DD)
export const CURATED_DINVISHESH: Record<string, CuratedDayEntry> = {
  '01-01': {
    title: { mr: 'नववर्ष दिन आणि जागतिक कुटुंब दिन', hi: 'नववर्ष दिवस एवं विश्व परिवार दिवस', en: 'New Year’s Day & Global Family Day' },
    highlights: {
      mr: ['नव्या संकल्पांसह आणि सकारात्मक विचारांसह नवीन वर्षाचे स्वागत केले जाते.', 'जागतिक कुटुंब दिन शांतता, एकता आणि परस्पर स्नेहाचा संदेश देतो.'],
      hi: ['नए संकल्पों और सकारात्मक विचारों के साथ नववर्ष का स्वागत किया जाता है।', 'विश्व परिवार दिवस शांति, एकता और आपसी स्नेह का संदेश देता है।'],
      en: ['Welcomes the new year with fresh learning goals and kindness.', 'Global Family Day celebrates peace, unity, and caring across nations.'],
    },
  },
  '01-03': {
    title: { mr: 'क्रांतीज्योती सावित्रीबाई फुले जयंती (बालिका दिन)', hi: 'क्रांतिज्योति सावित्रीबाई फुले जयंती (बालिका दिवस)', en: 'Savitribai Phule Jayanti (Girls’ Education Day)' },
    highlights: {
      mr: ['भारताच्या पहिल्या महिला शिक्षिका सावित्रीबाई फुले यांचा जन्म १८३१ मध्ये नायगाव येथे झाला.', '१८४८ मध्ये पुण्यात पहिली मुलींची शाळा सुरू करून त्यांनी स्त्री शिक्षणाची क्रांती घडवली.'],
      hi: ['भारत की प्रथम महिला शिक्षिका सावित्रीबाई फुले का जन्म १८३१ में नायगाँव में हुआ।', '१८४८ में पुणे में प्रथम बालिका विद्यालय खोलकर उन्होंने शिक्षा की ज्योति जलाई।'],
      en: ['Born in 1831, Savitribai Phule was India’s first female teacher and social reformer.', 'In 1848, she co-founded India’s first school for girls in Pune.'],
    },
  },
  '01-12': {
    title: { mr: 'स्वामी विवेकानंद जयंती (राष्ट्रीय युवा दिन)', hi: 'स्वामी विवेकानंद जयंती (राष्ट्रीय युवा दिवस)', en: 'Swami Vivekananda Jayanti (National Youth Day)' },
    highlights: {
      mr: ['युवकांचे प्रेरणास्थान स्वामी विवेकानंद यांचा जन्म १८६३ मध्ये कोलकाता येथे झाला.', '“उठा, जागे व्हा आणि ध्येय साध्य होईपर्यंत थांबू नका” हा त्यांचा अजरामर संदेश आहे.'],
      hi: ['युवाओं के प्रेरणास्रोत स्वामी विवेकानंद का जन्म १८६३ में कोलकाता में हुआ।', '“उठो, जागो और तब तक मत रुको जब तक लक्ष्य प्राप्त न हो जाए।”'],
      en: ['Marks the birth anniversary of Swami Vivekananda, born in 1863.', 'Celebrates youth courage, character, self-belief, and service to society.'],
    },
  },
  '01-15': {
    title: { mr: 'भारतीय सेना दिन', hi: 'भारतीय थल सेना दिवस', en: 'Indian Army Day' },
    highlights: {
      mr: ['१९४९ मध्ये जनरल के. एम. करिअप्पा यांनी भारतीय लष्कराची धुरा सांभाळली.', 'देशाचे रक्षण करणाऱ्या शूर जवानांच्या शौर्याला आणि त्यागाला आज सलाम केला जातो.'],
      hi: ['१९४९ में जनरल के. एम. करिअप्पा ने भारतीय सेना की कमान सँभाली थी।', 'मातृभूमि की रक्षा करने वाले वीर सैनिकों के साहस को आज नमन किया जाता है।'],
      en: ['Honors General K. M. Cariappa becoming the first Indian Commander-in-Chief in 1949.', 'Salutes the bravery, discipline, and sacrifice of Indian soldiers.'],
    },
  },
  '01-23': {
    title: { mr: 'नेताजी सुभाषचंद्र बोस जयंती (पराक्रम दिन)', hi: 'नेताजी सुभाषचंद्र बोस जयंती (पराक्रम दिवस)', en: 'Netaji Subhas Chandra Bose Jayanti (Parakram Diwas)' },
    highlights: {
      mr: ['आझाद हिंद सेनेचे संस्थापक नेताजी सुभाषचंद्र बोस यांचा जन्म १८९७ मध्ये कटक येथे झाला.', 'त्यांच्या अदम्य धैर्याचा आणि देशभक्तीचा सन्मान म्हणून हा दिवस पराक्रम दिन म्हणून साजरा होतो.'],
      hi: ['आज़ाद हिंद फ़ौज के महानायक नेताजी सुभाषचंद्र बोस का जन्म १८९७ में कटक में हुआ।', 'उनके अदम्य साहस और देशप्रेम की स्मृति में यह दिन पराक्रम दिवस कहलाता है।'],
      en: ['Remembers the birth of freedom fighter Netaji Subhas Chandra Bose in 1897.', 'Observed as Parakram Diwas to honor fearless patriotism and leadership.'],
    },
  },
  '01-24': {
    title: { mr: 'राष्ट्रीय बालिका दिन आणि आंतरराष्ट्रीय शिक्षण दिन', hi: 'राष्ट्रीय बालिका दिवस एवं अंतर्राष्ट्रीय शिक्षा दिवस', en: 'National Girl Child Day & International Day of Education' },
    highlights: {
      mr: ['प्रत्येक मुलीला समान शिक्षण, आरोग्य आणि सुरक्षिततेचा अधिकार मिळवून देण्याचा आजचा दिवस आहे.', 'जागतिक स्तरावर शांतता व विकासासाठी शिक्षणाचे महत्त्व अधोरेखित केले जाते.'],
      hi: ['प्रत्येक बालिका को समान शिक्षा, स्वास्थ्य और अवसर दिलाने का संकल्प लिया जाता है।', 'विश्वभर में शांत और समृद्ध समाज के लिए शिक्षा के महत्व को रेखांकित किया जाता है।'],
      en: ['Promotes equal rights, safety, health, and education for every girl child.', 'Highlights education as the foundation for peace and progress.'],
    },
  },
  '01-26': {
    title: { mr: 'भारतीय प्रजासत्ताक दिन', hi: 'भारतीय गणतंत्र दिवस', en: 'Republic Day of India' },
    highlights: {
      mr: ['२६ जानेवारी १९५० रोजी भारताची राज्यघटना लागू झाली आणि भारत सार्वभौम प्रजासत्ताक बनला.', 'भारतरत्न डॉ. बाबासाहेब आंबेडकर यांच्या अध्यक्षतेखालील मसुदा समितीने संविधान तयार केले.'],
      hi: ['२६ जनवरी १९५० को भारत का संविधान लागू हुआ और भारत गणराज्य बना।', 'यह दिवस न्याय, स्वतंत्रता, समता और बंधुता के आदर्शों को स्मरण कराता है।'],
      en: ['On 26 January 1950, the Constitution of India came into effect.', 'Celebrates justice, liberty, equality, fraternity, and national unity.'],
    },
  },
  '01-30': {
    title: { mr: 'हुतात्मा दिन (महात्मा गांधी पुण्यतिथी)', hi: 'शहीद दिवस (महात्मा गांधी पुण्यतिथि)', en: 'Martyrs’ Day (Mahatma Gandhi Punyatithi)' },
    highlights: {
      mr: ['राष्ट्रपिता महात्मा गांधी यांनी सत्य आणि अहिंसेचा मार्ग संपूर्ण जगाला दाखवला.', 'स्वातंत्र्यासाठी बलिदान दिलेल्या सर्व हुतात्म्यांना आज श्रद्धांजली अर्पण केली जाते.'],
      hi: ['राष्ट्रपिता महात्मा गांधी ने विश्व को सत्य और अहिंसा का अमर संदेश दिया।', 'आज देश के लिए बलिदान देने वाले सभी शहीदों को श्रद्धांजलि दी जाती है।'],
      en: ['Pays tribute to Mahatma Gandhi and all freedom fighters who sacrificed for India.', 'Inspires us to practice truth, peace, and non-violence every day.'],
    },
  },
  '02-19': {
    title: { mr: 'छत्रपती शिवाजी महाराज जयंती', hi: 'छत्रपति शिवाजी महाराज जयंती', en: 'Chhatrapati Shivaji Maharaj Jayanti' },
    highlights: {
      mr: ['१६३० मध्ये शिवनेरी किल्ल्यावर स्वराज्यसंस्थापक छत्रपती शिवाजी महाराजांचा जन्म झाला.', 'कुशल प्रशासक, प्रजाहितदक्ष राजा आणि भारतीय नौदलाचे जनक म्हणून ते अजरामर आहेत.'],
      hi: ['१६३० में शिवनेरी दुर्ग पर स्वराज्य के संस्थापक छत्रपति शिवाजी महाराज का जन्म हुआ।', 'उन्हें कुशल शासक, वीर योद्धा और भारतीय नौसेना के जनक के रूप में स्मरण किया जाता है।'],
      en: ['Born at Shivneri Fort in 1630, Shivaji Maharaj founded the Hindavi Swarajya.', 'Celebrated for just governance, courage, and pioneering India’s modern navy.'],
    },
  },
  '02-27': {
    title: { mr: 'मराठी भाषा गौरव दिन (कुसुमाग्रज जयंती)', hi: 'मराठी भाषा गौरव दिवस (कुसुमाग्रज जयंती)', en: 'Marathi Bhasha Gaurav Din' },
    highlights: {
      mr: ['ज्ञानपीठ विजेते कवी कुसुमाग्रज (वि. वा. शिरवाडकर) यांच्या जन्मदिनी हा उत्सव साजरा केला जातो.', 'मराठी साहित्य, संस्कृती आणि मातृभाषेचा अभिमान जपण्याचा हा दिवस आहे.'],
      hi: ['ज्ञानपीठ पुरस्कार विजेता कवि कुसुमाग्रज की जयंती पर यह दिवस मनाया जाता है।', 'यह मराठी साहित्य, संस्कृति और मातृभाषा के सम्मान का प्रतीक है।'],
      en: ['Celebrated on the birthday of renowned poet and Jnanpith awardee Kusumagraj.', 'Honors the rich literary heritage and beauty of the Marathi language.'],
    },
  },
  '02-28': {
    title: { mr: 'राष्ट्रीय विज्ञान दिन', hi: 'राष्ट्रीय विज्ञान दिवस', en: 'National Science Day' },
    highlights: {
      mr: ['१९२८ मध्ये भारतीय शास्त्रज्ञ सर सी. व्ही. रामन यांनी “रामन परिणाम” हा शोध लावला.', 'या शोधासाठी त्यांना १९३० मध्ये भौतिकशास्त्रातील नोबेल पारितोषिक मिळाले.'],
      hi: ['१९२८ में सर सी. वी. रमन ने “रमन प्रभाव” की ऐतिहासिक खोज की थी।', 'इस योगदान के लिए उन्हें १९३० में भौतिकी का नोबेल पुरस्कार मिला।'],
      en: ['Marks Sir C. V. Raman’s discovery of the Raman Effect in 1928.', 'Encourages scientific curiosity, experiments, and logical thinking among students.'],
    },
  },
  '03-08': {
    title: { mr: 'आंतरराष्ट्रीय महिला दिन', hi: 'अंतर्राष्ट्रीय महिला दिवस', en: 'International Women’s Day' },
    highlights: {
      mr: ['शिक्षण, विज्ञान, क्रीडा, कला आणि समाजकारणातील महिलांच्या योगदानाचा आज गौरव होतो.', 'समानता, सन्मान आणि सशक्तीकरणाचा संदेश जगभरात दिला जातो.'],
      hi: ['शिक्षा, विज्ञान, खेल, कला और समाज सेवा में महिलाओं के योगदान का सम्मान किया जाता है।', 'यह दिवस समानता, गरिमा और सशक्तिकरण का संदेश देता है।'],
      en: ['Honors the achievements of women in science, education, sports, and leadership.', 'Promotes fairness, dignity, and equal opportunities for all.'],
    },
  },
  '03-14': {
    title: { mr: 'आंतरराष्ट्रीय गणित दिन (पाय दिन)', hi: 'अंतर्राष्ट्रीय गणित दिवस (पाई दिवस)', en: 'International Day of Mathematics (Pi Day)' },
    highlights: {
      mr: ['पाय (π = ३.१४) या गणितीय स्थिरांकाचा उत्सव म्हणून १४ मार्च साजरा केला जातो.', 'निसर्ग, वास्तुकला आणि तंत्रज्ञानातील गणिताचे सौंदर्य विद्यार्थ्यांना दाखवले जाते.'],
      hi: ['पाई (π = ३.१४) के सम्मान में प्रतिवर्ष १४ मार्च को गणित दिवस मनाया जाता है।', 'यह दिवस प्रकृति और विज्ञान में गणित की महत्वपूर्ण भूमिका दर्शाता है।'],
      en: ['Celebrates the mathematical constant Pi (π ≈ 3.14) across the globe.', 'Showcases how math shapes music, nature, architecture, and space exploration.'],
    },
  },
  '03-22': {
    title: { mr: 'जागतिक जल दिन', hi: 'विश्व जल दिवस', en: 'World Water Day' },
    highlights: {
      mr: ['पिण्याच्या शुद्ध पाण्याचे महत्त्व आणि जलसंवर्धनाची जाणीव जागवली जाते.', 'पाण्याचा प्रत्येक थेंब वाचवणे ही आपल्या सर्वांची नैतिक जबाबदारी आहे.'],
      hi: ['स्वच्छ जल के महत्व और जल संरक्षण के प्रति जागरूकता बढ़ाई जाती है।', 'पानी की प्रत्येक बूँद बचाना हम सभी का दायित्व है।'],
      en: ['Raises awareness about conserving clean freshwater for every living being.', 'Reminds us that saving every drop protects our future.'],
    },
  },
  '03-23': {
    title: { mr: 'शहीद दिन (भगतसिंग, सुखदेव व राजगुरू बलिदान दिन)', hi: 'शहीद दिवस (भगत सिंह, सुखदेव एवं राजगुरु बलिदान दिवस)', en: 'Shaheed Diwas (Bhagat Singh, Sukhdev & Rajguru)' },
    highlights: {
      mr: ['१९३१ मध्ये क्रांतिकारक भगतसिंग, सुखदेव आणि राजगुरू यांनी देशासाठी हसत हसत बलिदान दिले.', 'त्यांच्या त्यागातून तरुण पिढीला देशसेवेची आणि धैर्याची प्रेरणा मिळते.'],
      hi: ['१९३१ में क्रांतिकारी भगत सिंह, सुखदेव और राजगुरु ने देश के लिए प्राण न्यौछावर किए।', 'उनका बलिदान हमें देशभक्ति और निडरता की प्रेरणा देता है।'],
      en: ['Remembers the supreme sacrifice of Bhagat Singh, Sukhdev, and Rajguru in 1931.', 'Inspires courage, unity, and selfless love for the nation.'],
    },
  },
  '04-07': {
    title: { mr: 'जागतिक आरोग्य दिन', hi: 'विश्व स्वास्थ्य दिवस', en: 'World Health Day' },
    highlights: {
      mr: ['१९४८ मध्ये जागतिक आरोग्य संघटनेची स्थापना झाली, त्यानिमित्त हा दिवस पाळला जातो.', 'संतुलित आहार, स्वच्छता आणि नियमित व्यायाम हे निरोगी जीवनाचे सूत्र आहे.'],
      hi: ['१९४८ में विश्व स्वास्थ्य संगठन की स्थापना हुई थी।', 'संतुलित आहार, स्वच्छता और नियमित व्यायाम स्वस्थ जीवन की आधारशिला हैं।'],
      en: ['Marks the founding of the World Health Organization in 1948.', 'Encourages balanced nutrition, clean habits, sleep, and daily exercise.'],
    },
  },
  '04-11': {
    title: { mr: 'महात्मा जोतीराव फुले जयंती', hi: 'महात्मा जोतीराव फुले जयंती', en: 'Mahatma Jyotirao Phule Jayanti' },
    highlights: {
      mr: ['थोर समाजसुधारक महात्मा जोतीराव फुले यांचा जन्म १८२७ मध्ये झाला.', 'सत्य, समता आणि सर्वांसाठी शिक्षण या मूल्यांसाठी त्यांनी संपूर्ण आयुष्य वेचले.'],
      hi: ['महान समाज सुधारक महात्मा जोतीराव फुले का जन्म १८२७ में हुआ।', 'उन्होंने समानता, न्याय और सबके लिए शिक्षा के लिए आजीवन कार्य किया।'],
      en: ['Honors the birth of great social reformer Mahatma Jyotirao Phule in 1827.', 'He championed universal education, equality, and dignity for all communities.'],
    },
  },
  '04-14': {
    title: { mr: 'भारतरत्न डॉ. बाबासाहेब आंबेडकर जयंती', hi: 'भारतरत्न डॉ. भीमराव आंबेडकर जयंती', en: 'Dr. B. R. Ambedkar Jayanti' },
    highlights: {
      mr: ['भारतीय राज्यघटनेचे शिल्पकार डॉ. बाबासाहेब आंबेडकर यांचा जन्म १८९१ मध्ये झाला.', 'शिक्षित व्हा, संघटित व्हा आणि संघर्ष करा हा त्यांचा प्रेरणादायी संदेश आहे.'],
      hi: ['भारतीय संविधान के शिल्पकार डॉ. भीमराव आंबेडकर का जन्म १८९१ में हुआ।', 'उन्होंने न्याय, समानता और शिक्षा को लोकतंत्र की नींव बताया।'],
      en: ['Celebrates Dr. B. R. Ambedkar, chief architect of the Indian Constitution.', 'His life exemplifies lifelong reading, equality, and constitutional justice.'],
    },
  },
  '04-22': {
    title: { mr: 'जागतिक वसुंधरा दिन', hi: 'विश्व पृथ्वी दिवस', en: 'Earth Day' },
    highlights: {
      mr: ['पृथ्वीचे संरक्षण, वृक्षलागवड आणि प्लास्टिकमुक्तीचा संकल्प आज केला जातो.', 'आपण सर्वजण मिळून पृथ्वीला अधिक हिरवीगार आणि स्वच्छ बनवू शकतो.'],
      hi: ['पृथ्वी के संरक्षण, वृक्षारोपण और स्वच्छ पर्यावरण का संकल्प लिया जाता है।', 'ऊर्जा बचाकर और कचरा घटाकर हम अपनी धरती की रक्षा कर सकते हैं।'],
      en: ['Inspires students worldwide to plant trees, reduce plastic, and save energy.', 'Protecting our planet begins with small daily green habits at school and home.'],
    },
  },
  '04-23': {
    title: { mr: 'जागतिक पुस्तक आणि वाचन दिन', hi: 'विश्व पुस्तक एवं पठन दिवस', en: 'World Book Day' },
    highlights: {
      mr: ['वाचन संस्कृती वाढवण्यासाठी आणि पुस्तकांशी मैत्री करण्यासाठी हा दिवस साजरा होतो.', 'पुस्तके ही आपल्या ज्ञान, कल्पनाशक्ती आणि संस्कारांची सर्वोत्तम सोबती आहेत.'],
      hi: ['पठन संस्कृति को बढ़ावा देने और पुस्तकों से मित्रता जोड़ने का यह उत्सव है।', 'अच्छी पुस्तकें मनुष्य की सबसे सच्ची और बुद्धिमान मित्र होती हैं।'],
      en: ['Celebrates the joy of reading, storytelling, and visiting libraries.', 'Books widen our imagination and introduce us to ideas across centuries.'],
    },
  },
  '05-01': {
    title: { mr: 'महाराष्ट्र दिन आणि आंतरराष्ट्रीय कामगार दिन', hi: 'महाराष्ट्र दिवस एवं अंतर्राष्ट्रीय श्रमिक दिवस', en: 'Maharashtra Day & International Labour Day' },
    highlights: {
      mr: ['१ मे १९६० रोजी संयुक्त महाराष्ट्राच्या लढ्यातून महाराष्ट्र राज्याची स्थापना झाली.', 'समाजाच्या प्रगतीसाठी राबणाऱ्या सर्व कष्टकरी व कामगार बांधवांचा आज सन्मान होतो.'],
      hi: ['१ मई १९६० को महाराष्ट्र राज्य की स्थापना हुई थी।', 'राष्ट्र निर्माण में योगदान देने वाले सभी परिश्रमी नागरिकों का सम्मान किया जाता है।'],
      en: ['Marks the formation of the state of Maharashtra on 1 May 1960.', 'Also honors workers everywhere whose dedication builds our communities.'],
    },
  },
  '05-11': {
    title: { mr: 'राष्ट्रीय तंत्रज्ञान दिन', hi: 'राष्ट्रीय प्रौद्योगिकी दिवस', en: 'National Technology Day' },
    highlights: {
      mr: ['१९९८ मधील भारताच्या वैज्ञानिक व तांत्रिक प्रगतीच्या स्मरणार्थ हा दिवस साजरा होतो.', 'भारतीय शास्त्रज्ञ आणि अभियंत्यांच्या नवकल्पनांचा सन्मान केला जातो.'],
      hi: ['१९९८ की वैज्ञानिक और तकनीकी उपलब्धियों की स्मृति में यह दिवस मनाया जाता है।', 'भारत के वैज्ञानिकों और नवोन्मेषकों के योगदान को सलाम किया जाता है।'],
      en: ['Commemorates India’s scientific and engineering breakthroughs of May 1998.', 'Celebrates homegrown innovation in space, medicine, and digital technology.'],
    },
  },
  '05-31': {
    title: { mr: 'पुण्यश्लोक अहिल्याबाई होळकर जयंती', hi: 'पुण्यश्लोक अहिल्याबाई होल्कर जयंती', en: 'Ahilyabai Holkar Jayanti' },
    highlights: {
      mr: ['न्यायप्रिय, दानशूर आणि कुशल प्रशासक अहिल्याबाई होळकर यांचा जन्म १७२५ मध्ये चौंडी येथे झाला.', 'पाण्याचे तलाव, घाट आणि धर्मशाळा उभारून त्यांनी लोककल्याणाचा आदर्श ठेवला.'],
      hi: ['न्यायप्रिय और कुशल शासक अहिल्याबाई होल्कर का जन्म १७२५ में हुआ।', 'उन्होंने जनकल्याण, न्याय और स्वच्छ शासन का अनुपम आदर्श प्रस्तुत किया।'],
      en: ['Honors Rani Ahilyabai Holkar, born in 1725, admired for wise and compassionate rule.', 'She built wells, rest houses, and river ghats benefiting people across India.'],
    },
  },
  '06-05': {
    title: { mr: 'जागतिक पर्यावरण दिन', hi: 'विश्व पर्यावरण दिवस', en: 'World Environment Day' },
    highlights: {
      mr: ['निसर्ग, जंगल, नद्या आणि हवा शुद्ध ठेवण्यासाठी जागतिक स्तरावर जागरूकता निर्माण केली जाते.', 'प्रत्येक विद्यार्थ्याने किमान एक रोप लावून त्याची काळजी घेण्याचा संकल्प करावा.'],
      hi: ['प्रकृति, वन, नदियों और वायु की स्वच्छता के लिए जन-जागरूकता फैलाई जाती है।', 'प्रत्येक विद्यार्थी एक पौधा लगाकर उसकी देखभाल का संकल्प ले सकता है।'],
      en: ['Encourages action to protect forests, rivers, wildlife, and clean air.', 'Planting and caring for trees keeps our campuses cool and thriving.'],
    },
  },
  '06-21': {
    title: { mr: 'आंतरराष्ट्रीय योग दिन', hi: 'अंतर्राष्ट्रीय योग दिवस', en: 'International Day of Yoga' },
    highlights: {
      mr: ['भारताची प्राचीन योगविद्या आज संपूर्ण जगभरात आरोग्य आणि मनःशांतीसाठी स्वीकारली जाते.', 'नियमित योगासने व प्राणायामामुळे एकाग्रता, लवचिकता आणि उत्साह वाढतो.'],
      hi: ['भारत की प्राचीन योग परंपरा पूरे विश्व को स्वस्थ तन और शांत मन की राह दिखाती है।', 'नियमित योगाभ्यास और प्राणायाम से एकाग्रता व ऊर्जा बढ़ती है।'],
      en: ['Celebrates India’s timeless gift of yoga for healthy bodies and calm minds.', 'Simple stretching and breathing exercises improve student focus every day.'],
    },
  },
  '06-26': {
    title: { mr: 'राजर्षी छत्रपती शाहू महाराज जयंती (सामाजिक न्याय दिन)', hi: 'राजर्षि छत्रपति शाहू महाराज जयंती (सामाजिक न्याय दिवस)', en: 'Rajarshi Chhatrapati Shahu Maharaj Jayanti' },
    highlights: {
      mr: ['मोफत व सक्तीच्या शिक्षणाचे जनक छत्रपती शाहू महाराज यांनी कोल्हापूर संस्थानात क्रांती घडवली.', 'त्यांनी समता, कला आणि क्रीडा क्षेत्राला मोठा आश्रय दिला.'],
      hi: ['निःशुल्क और अनिवार्य शिक्षा के प्रणेता शाहू महाराज का जन्म १८७४ में हुआ।', 'उन्होंने सामाजिक न्याय, कला और खेलों को व्यापक प्रोत्साहन दिया।'],
      en: ['Honors Rajarshi Shahu Maharaj of Kolhapur, pioneer of free primary education.', 'Remembered for advancing social justice, libraries, arts, and wrestling.'],
    },
  },
  '07-01': {
    title: { mr: 'राष्ट्रीय डॉक्टर दिन आणि कृषी दिन', hi: 'राष्ट्रीय चिकित्सक दिवस एवं कृषि दिवस', en: 'National Doctors’ Day & Krishi Din' },
    highlights: {
      mr: ['महान वैद्यकीय तज्ज्ञ डॉ. बिधानचंद्र रॉय यांच्या स्मरणार्थ राष्ट्रीय डॉक्टर दिन साजरा होतो.', 'महाराष्ट्रात वसंतराव नाईक यांच्या जन्मदिनी शेती व शेतकऱ्यांचा सन्मान केला जातो.'],
      hi: ['प्रख्यात चिकित्सक डॉ. बिधानचंद्र रॉय की स्मृति में चिकित्सक दिवस मनाया जाता है।', 'आज जीवन बचाने वाले चिकित्सकों और अन्नदाता किसानों का धन्यवाद किया जाता है।'],
      en: ['Honors doctors in memory of physician Dr. Bidhan Chandra Roy.', 'Also celebrates farmers in Maharashtra on Krishi Din (Vasantrao Naik Jayanti).'],
    },
  },
  '07-11': {
    title: { mr: 'जागतिक लोकसंख्या दिन', hi: 'विश्व जनसंख्या दिवस', en: 'World Population Day' },
    highlights: {
      mr: ['शाश्वत विकास, शिक्षण आणि आरोग्य सेवांचे योग्य नियोजन करण्यासाठी हा दिवस पाळला जातो.', 'निसर्ग संसाधनांचा समतोल वापर करणे सर्वांसाठी आवश्यक आहे.'],
      hi: ['संतुलित विकास, शिक्षा और स्वास्थ्य संसाधनों के महत्व को समझाया जाता है।', 'प्रकृति और मानव जीवन के बीच संतुलन बनाए रखना आवश्यक है।'],
      en: ['Focuses attention on sustainable growth, healthcare, and quality education for all.', 'Encourages responsible planning for our shared planet and resources.'],
    },
  },
  '07-23': {
    title: { mr: 'लोकमान्य बाळ गंगाधर टिळक जयंती', hi: 'लोकमान्य बाल गंगाधर तिलक जयंती', en: 'Lokmanya Bal Gangadhar Tilak Jayanti' },
    highlights: {
      mr: ['“स्वराज्य हा माझा जन्मसिद्ध हक्क आहे आणि तो मी मिळवणारच” अशी गर्जना लोकमान्य टिळकांनी केली.', 'सार्वजनिक गणेशोत्सव व शिवजयंती उत्सवांद्वारे त्यांनी समाजात एकता निर्माण केली.'],
      hi: ['“स्वराज्य मेरा जन्मसिद्ध अधिकार है और मैं इसे लेकर रहूँगा” का उद्घोष तिलक जी ने किया।', 'वे निर्भीक पत्रकार, विद्वान और स्वतंत्रता आंदोलन के प्रमुख स्तंभ थे।'],
      en: ['Remembers Lokmanya Tilak, scholar, journalist, and fearless freedom leader.', 'He inspired unity across India through education and public festivals.'],
    },
  },
  '07-26': {
    title: { mr: 'कारगिल विजय दिन', hi: 'कारगिल विजय दिवस', en: 'Kargil Vijay Diwas' },
    highlights: {
      mr: ['१९९९ मध्ये भारतीय जवानांनी कारगिलच्या उंच शिखरांवर अतुलनीय शौर्य गाजवून विजय मिळवला.', 'देशाच्या अखंडतेसाठी लढलेल्या वीर सैनिकांचे आज स्मरण केले जाते.'],
      hi: ['१९९९ में भारतीय सैनिकों ने कारगिल में अद्वितीय शौर्य से विजय प्राप्त की थी।', 'मातृभूमि के रक्षकों के बलिदान और साहस को आज सलाम किया जाता है।'],
      en: ['Commemorates India’s victory in the 1999 Kargil War.', 'Pays heartfelt respect to the bravery of our armed forces.'],
    },
  },
  '08-01': {
    title: { mr: 'लोकमान्य टिळक पुण्यतिथी व साहित्यरत्न अण्णाभाऊ साठे जयंती', hi: 'लोकमान्य तिलक पुण्यतिथि एवं अण्णाभाऊ साठे जयंती', en: 'Lokmanya Tilak Punyatithi & Annabhau Sathe Jayanti' },
    highlights: {
      mr: ['थोर स्वातंत्र्यसेनानी लोकमान्य टिळक यांना आज विनम्र अभिवादन केले जाते.', 'कष्टकरी समाजाचे जीवन साहित्यातून मांडणारे अण्णाभाऊ साठे यांचा आज जन्मदिवस आहे.'],
      hi: ['महान स्वतंत्रता सेनानी लोकमान्य तिलक को आज भावपूर्ण श्रद्धांजलि दी जाती है।', 'महान लोकसाहित्यकार अण्णाभाऊ साठे की जयंती भी आज मनाई जाती है।'],
      en: ['Remembers Lokmanya Bal Gangadhar Tilak’s enduring legacy of freedom.', 'Celebrates acclaimed Marathi writer and folk poet Annabhau Sathe.'],
    },
  },
  '08-09': {
    title: { mr: 'ऑगस्ट क्रांती दिन', hi: 'अगस्त क्रांति दिवस', en: 'August Kranti Din (Quit India Day)' },
    highlights: {
      mr: ['९ ऑगस्ट १९४२ रोजी “चले जाव” आंदोलनाने भारतीय स्वातंत्र्यलढ्याला निर्णायक वेग दिला.', 'भारतीयांच्या एकजूटीने स्वातंत्र्याचा मार्ग अधिक प्रशस्त केला.'],
      hi: ['९ अगस्त १९४२ को भारत छोड़ो आंदोलन ने स्वतंत्रता संग्राम को नई ऊर्जा दी।', 'देशवासियों की एकता ने आज़ादी के संकल्प को अटल बनाया।'],
      en: ['Marks the launch of the Quit India Movement on 9 August 1942.', 'Honors millions of citizens who united peacefully for independence.'],
    },
  },
  '08-15': {
    title: { mr: 'भारतीय स्वातंत्र्य दिन', hi: 'भारतीय स्वतंत्रता दिवस', en: 'Independence Day of India' },
    highlights: {
      mr: ['१५ ऑगस्ट १९४७ रोजी भारत स्वतंत्र झाला आणि लाल किल्ल्यावर तिरंगा डौलाने फडकला.', 'असंख्य स्वातंत्र्यवीरांच्या बलिदानामुळे मिळालेले स्वातंत्र्य जपणे आपले कर्तव्य आहे.'],
      hi: ['१५ अगस्त १९४७ को भारत को स्वतंत्रता प्राप्त हुई और तिरंगा लहराया।', 'यह दिवस एकता, शांति और देश के प्रति अपने कर्तव्य की याद दिलाता है।'],
      en: ['Celebrates India attaining freedom on 15 August 1947.', 'A joyful day to honor our flag, freedom fighters, and democratic values.'],
    },
  },
  '08-29': {
    title: { mr: 'राष्ट्रीय क्रीडा दिन (मेजर ध्यानचंद जयंती)', hi: 'राष्ट्रीय खेल दिवस (मेजर ध्यानचंद जयंती)', en: 'National Sports Day (Major Dhyan Chand Jayanti)' },
    highlights: {
      mr: ['हॉकीचे जादूगार मेजर ध्यानचंद यांनी भारताला तीन ऑलिंपिक सुवर्णपदके मिळवून दिली.', 'खेळ आपल्याला शिस्त, संघभावना, खिलाडूवृत्ती आणि आरोग्य शिकवतात.'],
      hi: ['हॉकी के जादूगर मेजर ध्यानचंद की स्मृति में यह दिवस मनाया जाता है।', 'खेल हमारे जीवन में अनुशासन, स्वास्थ्य और टीम भावना बढ़ाते हैं।'],
      en: ['Honors hockey legend Major Dhyan Chand, winner of three Olympic gold medals.', 'Celebrates teamwork, sportsmanship, fairness, and active outdoor play.'],
    },
  },
  '09-05': {
    title: { mr: 'शिक्षक दिन (डॉ. सर्वपल्ली राधाकृष्णन जयंती)', hi: 'शिक्षक दिवस (डॉ. सर्वपल्ली राधाकृष्णन जयंती)', en: 'Teachers’ Day' },
    highlights: {
      mr: ['भारताचे दुसरे राष्ट्रपती व थोर तत्त्वज्ञ डॉ. सर्वपल्ली राधाकृष्णन यांच्या जन्मदिनी हा दिवस साजरा होतो.', 'विद्यार्थ्यांचे भविष्य घडवणाऱ्या सर्व शिक्षकांप्रति कृतज्ञता व्यक्त केली जाते.'],
      hi: ['भारत के द्वितीय राष्ट्रपति डॉ. सर्वपल्ली राधाकृष्णन की जयंती पर मनाया जाता है।', 'सभी गुरुजनों के मार्गदर्शन और समर्पण के प्रति आभार व्यक्त किया जाता है।'],
      en: ['Celebrated on the birthday of scholar and President Dr. Sarvepalli Radhakrishnan.', 'A day to thank every teacher who guides, inspires, and believes in students.'],
    },
  },
  '09-08': {
    title: { mr: 'आंतरराष्ट्रीय साक्षरता दिन', hi: 'अंतर्राष्ट्रीय साक्षरता दिवस', en: 'International Literacy Day' },
    highlights: {
      mr: ['वाचण्याची व लिहिण्याची क्षमता ही मानवी प्रगतीची पहिली पायरी आहे.', 'प्रत्येक नागरिक साक्षर आणि सुजाण होण्याचा संकल्प आज केला जातो.'],
      hi: ['पढ़ने और लिखने की शक्ति व्यक्ति और समाज को आत्मनिर्भर बनाती है।', 'हर बच्चे और वयस्क तक शिक्षा पहुँचाने का संकल्प दोहराया जाता है।'],
      en: ['Highlights reading and writing as essential tools for confidence and opportunity.', 'Encourages sharing books and supporting lifelong learning for everyone.'],
    },
  },
  '09-14': {
    title: { mr: 'राष्ट्रीय हिंदी दिन', hi: 'राष्ट्रीय हिंदी दिवस', en: 'Hindi Diwas' },
    highlights: {
      mr: ['१४ सप्टेंबर १९४९ रोजी संविधान सभेने हिंदी भाषेला राजभाषेचा दर्जा दिला.', 'विविध भाषांमधील सलोखा आणि संवाद वाढवणारी ही सुंदर भाषा आहे.'],
      hi: ['१४ सितंबर १९४९ को संविधान सभा ने हिंदी को राजभाषा के रूप में अपनाया।', 'यह दिवस भाषाई एकता, सरलता और समृद्ध साहित्य का उत्सव है।'],
      en: ['Marks the adoption of Hindi as an official language of the Union in 1949.', 'Celebrates linguistic heritage and unity across India’s many languages.'],
    },
  },
  '09-15': {
    title: { mr: 'अभियंता दिन (मोक्षगुंडम विश्वेश्वरय्या जयंती)', hi: 'अभियंता दिवस (मोक्षगुंडम विश्वेश्वरैया जयंती)', en: 'Engineers’ Day' },
    highlights: {
      mr: ['भारतरत्न सर मोक्षगुंडम विश्वेश्वरय्या यांनी धरणे व पूल बांधणीत जागतिक कीर्ती मिळवली.', 'अभियंत्यांच्या कल्पकतेमुळे आपले दैनंदिन जीवन सुरक्षित आणि सोपे झाले आहे.'],
      hi: ['भारतरत्न सर मोक्षगुंडम विश्वेश्वरैया के योगदान की स्मृति में यह दिवस मनाया जाता है।', 'अभियंताओं की रचनात्मकता देश के विकास की नींव रखती है।'],
      en: ['Honors Bharat Ratna Sir M. Visvesvaraya for pioneering civil engineering works.', 'Celebrates problem solvers who design bridges, clean energy, and helpful tools.'],
    },
  },
  '10-02': {
    title: { mr: 'महात्मा गांधी व लालबहादूर शास्त्री जयंती', hi: 'महात्मा गांधी एवं लाल बहादुर शास्त्री जयंती', en: 'Gandhi Jayanti & Lal Bahadur Shastri Jayanti' },
    highlights: {
      mr: ['सत्य, अहिंसा आणि स्वच्छतेचे पुरस्कर्ते राष्ट्रपिता महात्मा गांधी यांची आज जयंती आहे.', '“जय जवान, जय किसान” हा मंत्र देणारे माजी पंतप्रधान लालबहादूर शास्त्री यांनाही आज वंदन.'],
      hi: ['सत्य और अहिंसा के प्रतीक महात्मा गांधी का जन्मदिवस अंतर्राष्ट्रीय अहिंसा दिवस भी है।', '“जय जवान, जय किसान” का संदेश देने वाले लाल बहादुर शास्त्री को भी नमन।'],
      en: ['Honors Mahatma Gandhi on International Day of Non-Violence.', 'Also remembers Prime Minister Lal Bahadur Shastri, champion of farmers and soldiers.'],
    },
  },
  '10-15': {
    title: { mr: 'डॉ. ए. पी. जे. अब्दुल कलाम जयंती (वाचन प्रेरणा दिन)', hi: 'डॉ. ए. पी. जे. अब्दुल कलाम जयंती (विश्व विद्यार्थी दिवस)', en: 'Dr. A. P. J. Abdul Kalam Jayanti (World Students’ Day)' },
    highlights: {
      mr: ['मिसाईल मॅन आणि लोकांचे राष्ट्रपती डॉ. कलाम यांनी विद्यार्थ्यांना मोठी स्वप्ने पाहण्यास शिकवले.', 'महाराष्ट्रात हा दिवस वाचन प्रेरणा दिन म्हणून मोठ्या उत्साहाने साजरा होतो.'],
      hi: ['भारत के पूर्व राष्ट्रपति एवं मिसाइल मैन डॉ. कलाम ने युवाओं को बड़े सपने देखने की सीख दी।', 'उनके जन्मदिन को विश्व विद्यार्थी दिवस के रूप में मनाया जाता है।'],
      en: ['Celebrates beloved scientist and former President Dr. A. P. J. Abdul Kalam.', 'Observed in Maharashtra as Reading Inspiration Day for all students.'],
    },
  },
  '10-24': {
    title: { mr: 'संयुक्त राष्ट्र दिन', hi: 'संयुक्त राष्ट्र दिवस', en: 'United Nations Day' },
    highlights: {
      mr: ['१९४५ मध्ये जागतिक शांतता, सहकार्य आणि मानवाधिकारांच्या रक्षणासाठी संयुक्त राष्ट्रांची स्थापना झाली.', 'जगातील सर्व देशांनी एकोप्याने प्रगती करावी असा संदेश आज दिला जातो.'],
      hi: ['१९४५ में विश्व शांति, सहयोग और विकास के लिए संयुक्त राष्ट्र की स्थापना हुई।', 'यह दिवस सभी देशों के आपसी सद्भाव का प्रतीक है।'],
      en: ['Marks the founding of the United Nations on 24 October 1945.', 'Promotes global peace, friendship, climate care, and cooperation.'],
    },
  },
  '10-31': {
    title: { mr: 'राष्ट्रीय एकता दिन (सरदार वल्लभभाई पटेल जयंती)', hi: 'राष्ट्रीय एकता दिवस (सरदार वल्लभभाई पटेल जयंती)', en: 'National Unity Day (Sardar Vallabhbhai Patel Jayanti)' },
    highlights: {
      mr: ['भारताचे लोहपुरुष सरदार वल्लभभाई पटेल यांनी ५६२ संस्थाने जोडून अखंड भारत घडवला.', 'देशाची एकता, अखंडता आणि सुरक्षा अबाधित ठेवण्याची शपथ आज घेतली जाते.'],
      hi: ['लौहपुरुष सरदार वल्लभभाई पटेल ने सभी रियासतों का एकीकरण कर अखंड भारत बनाया।', 'देश की एकता और अखंडता बनाए रखने का संकल्प दोहराया जाता है।'],
      en: ['Honors Sardar Vallabhbhai Patel, the Iron Man who unified India.', 'Celebrates harmony across every state, culture, and language.'],
    },
  },
  '11-11': {
    title: { mr: 'राष्ट्रीय शिक्षण दिन (मौलाना अबुल कलाम आझाद जयंती)', hi: 'राष्ट्रीय शिक्षा दिवस (मौलाना अबुल कलाम आज़ाद जयंती)', en: 'National Education Day' },
    highlights: {
      mr: ['स्वतंत्र भारताचे पहिले शिक्षणमंत्री मौलाना अबुल कलाम आझाद यांचा आज जन्मदिन आहे.', 'उच्च शिक्षण संस्था व वैज्ञानिक संशोधनाची मजबूत पायाभरणी त्यांनी केली.'],
      hi: ['स्वतंत्र भारत के प्रथम शिक्षा मंत्री मौलाना अबुल कलाम आज़ाद की जयंती है।', 'उन्होंने देश में वैज्ञानिक और उच्च शिक्षा संस्थानों की नींव रखी।'],
      en: ['Remembers Maulana Abul Kalam Azad, India’s first Minister of Education.', 'Highlights access to creative, inclusive education for every child.'],
    },
  },
  '11-14': {
    title: { mr: 'बालदिन (पंडित जवाहरलाल नेहरू जयंती)', hi: 'बाल दिवस (पंडित जवाहरलाल नेहरू जयंती)', en: 'Children’s Day' },
    highlights: {
      mr: ['स्वतंत्र भारताचे पहिले पंतप्रधान पंडित जवाहरलाल नेहरू यांना मुले अतिशय प्रिय होती.', 'मुलांचा आनंद, खेळ, शिक्षण आणि हक्क जपण्यासाठी बालदिन साजरा केला जातो.'],
      hi: ['स्वतंत्र भारत के प्रथम प्रधानमंत्री पंडित जवाहरलाल नेहरू को बच्चों से बहुत स्नेह था।', 'यह दिन बच्चों की मुस्कान, रचनात्मकता और उज्ज्वल भविष्य का उत्सव है।'],
      en: ['Celebrates the birthday of India’s first Prime Minister, Jawaharlal Nehru.', 'Honors every child’s right to curiosity, play, safety, and learning.'],
    },
  },
  '11-26': {
    title: { mr: 'भारतीय संविधान दिन', hi: 'भारतीय संविधान दिवस', en: 'Constitution Day of India' },
    highlights: {
      mr: ['२६ नोव्हेंबर १९४९ रोजी संविधान सभेने भारतीय राज्यघटना स्वीकारली.', 'प्रस्तावनेतील न्याय, स्वातंत्र्य, समता आणि बंधुता या मूल्यांचे स्मरण केले जाते.'],
      hi: ['२६ नवंबर १९४९ को संविधान सभा ने भारत का संविधान अंगीकार किया था।', 'आज नागरिक अपने मौलिक अधिकारों और कर्तव्यों का स्मरण करते हैं।'],
      en: ['Marks the adoption of the Constitution of India on 26 November 1949.', 'Reminds us to honor both our rights and our civic duties as citizens.'],
    },
  },
  '12-01': {
    title: { mr: 'जागतिक एड्स जनजागृती दिन', hi: 'विश्व एड्स जागरूकता दिवस', en: 'World AIDS Awareness Day' },
    highlights: {
      mr: ['आरोग्यविषयक योग्य माहिती, सहानुभूती आणि काळजी याबद्दल समाजाला जागृत केले जाते.', 'वैज्ञानिक जाणीव आणि स्वच्छ आरोग्य सवयी समाजाला सुरक्षित ठेवतात.'],
      hi: ['स्वास्थ्य के प्रति सही जानकारी, सावधानी और संवेदनशीलता का संदेश दिया जाता है।', 'जागरूक समाज ही स्वस्थ समाज की पहचान है।'],
      en: ['Promotes accurate health awareness, compassion, and community support.', 'Encourages empathy and informed healthcare choices worldwide.'],
    },
  },
  '12-04': {
    title: { mr: 'भारतीय नौदल दिन', hi: 'भारतीय नौसेना दिवस', en: 'Indian Navy Day' },
    highlights: {
      mr: ['भारताच्या विस्तीर्ण सागरी सीमेचे रक्षण करणाऱ्या नौदलाच्या शौर्याचा आज गौरव होतो.', 'सागरी व्यापार आणि आपत्ती निवारणात भारतीय नौदलाची भूमिका मोलाची आहे.'],
      hi: ['भारत की समुद्री सीमाओं की रक्षा करने वाली नौसेना के पराक्रम को नमन किया जाता है।', 'आपदा राहत और सुरक्षा में भारतीय नौसेना सदा अग्रणी रहती है।'],
      en: ['Celebrates the strength, vigilance, and courage of the Indian Navy.', 'Honors sailors who protect India’s coastlines and assist during rescues.'],
    },
  },
  '12-06': {
    title: { mr: 'महापरिनिर्वाण दिन (डॉ. बाबासाहेब आंबेडकर स्मृतिदिन)', hi: 'महापरिनिर्वाण दिवस (डॉ. भीमराव आंबेडकर पुण्यतिथि)', en: 'Mahaparinirvan Din' },
    highlights: {
      mr: ['भारतरत्न डॉ. बाबासाहेब आंबेडकर यांनी दिलेले समता आणि शिक्षणाचे विचार आजही मार्गदर्शक आहेत.', 'देशभरातील नागरिक आज त्यांच्या स्मृतीस विनम्र अभिवादन करतात.'],
      hi: ['डॉ. भीमराव आंबेडकर के समता, बंधुता और शिक्षा के विचार सदा प्रेरणा देते हैं।', 'आज देशभर में उन्हें विनम्र श्रद्धांजलि अर्पित की जाती है।'],
      en: ['Pays solemn tribute to Bharat Ratna Dr. B. R. Ambedkar.', 'Reflects on his lifelong devotion to justice, dignity, and constitutional values.'],
    },
  },
  '12-10': {
    title: { mr: 'जागतिक मानवाधिकार दिन', hi: 'विश्व मानवाधिकार दिवस', en: 'Human Rights Day' },
    highlights: {
      mr: ['१९४८ मध्ये संयुक्त राष्ट्रांनी मानवाधिकारांचा वैश्विक जाहीरनामा स्वीकारला.', 'प्रत्येक माणसाला सन्मान, सुरक्षितता आणि समान न्याय मिळण्याचा अधिकार आहे.'],
      hi: ['१९४८ में मानवाधिकारों की सार्वभौम घोषणा को स्वीकार किया गया था।', 'प्रत्येक व्यक्ति को सम्मान, सुरक्षा और समान अवसर का अधिकार है।'],
      en: ['Commemorates the Universal Declaration of Human Rights adopted in 1948.', 'Reminds us to treat every classmate and neighbor with dignity and fairness.'],
    },
  },
  '12-14': {
    title: { mr: 'राष्ट्रीय ऊर्जा संवर्धन दिन', hi: 'राष्ट्रीय ऊर्जा संरक्षण दिवस', en: 'National Energy Conservation Day' },
    highlights: {
      mr: ['वीज बचत आणि सौरऊर्जेसारख्या स्वच्छ ऊर्जा स्रोतांचा वापर वाढवण्याचा संदेश दिला जातो.', 'वर्गाबाहेर जाताना पंखे व दिवे बंद करणे ही चांगली सवय आहे.'],
      hi: ['बिजली की बचत और सौर ऊर्जा जैसे स्वच्छ साधनों के उपयोग को बढ़ावा दिया जाता है।', 'कमरे से निकलते समय पंखे और लाइट बंद करना सरल पर बड़ा योगदान है।'],
      en: ['Promotes saving electricity and adopting clean solar and wind energy.', 'Switching off unused lights and fans protects our environment every day.'],
    },
  },
  '12-16': {
    title: { mr: 'विजय दिन', hi: 'विजय दिवस', en: 'Vijay Diwas' },
    highlights: {
      mr: ['१९७१ मध्ये भारतीय सशस्त्र दलांनी मिळवलेल्या ऐतिहासिक विजयाचे स्मरण आज केले जाते.', 'आपल्या जवानांचे शौर्य आणि कर्तव्यनिष्ठा संपूर्ण देशाला प्रेरणा देते.'],
      hi: ['१९७१ के ऐतिहासिक सैन्य विजय की स्मृति में आज विजय दिवस मनाया जाता है।', 'हमारे वीर सैनिकों का अदम्य साहस सदैव स्मरणीय है।'],
      en: ['Marks India’s historic military victory of 16 December 1971.', 'Honors the courage, unity, and dedication of the Indian Armed Forces.'],
    },
  },
  '12-22': {
    title: { mr: 'राष्ट्रीय गणित दिन (श्रीनिवास रामानुजन जयंती)', hi: 'राष्ट्रीय गणित दिवस (श्रीनिवास रामानुजन जयंती)', en: 'National Mathematics Day (Srinivasa Ramanujan Jayanti)' },
    highlights: {
      mr: ['महान भारतीय गणितज्ज्ञ श्रीनिवास रामानुजन यांनी संख्याशास्त्रात अद्वितीय शोध लावले.', 'त्यांच्या प्रेरणेने गणिताकडे कुतूहल आणि आनंदाने पाहण्याची वृत्ती वाढते.'],
      hi: ['महान भारतीय गणितज्ञ श्रीनिवास रामानुजन ने संख्या सिद्धांत में अद्वितीय योगदान दिया।', 'उनकी प्रतिभा आज भी विश्वभर के गणित विद्यार्थियों को प्रेरित करती है।'],
      en: ['Celebrates legendary Indian mathematician Srinivasa Ramanujan, born in 1887.', 'Inspires students to explore patterns, puzzles, and the beauty of numbers.'],
    },
  },
  '12-23': {
    title: { mr: 'राष्ट्रीय किसान दिन', hi: 'राष्ट्रीय किसान दिवस', en: 'National Farmers’ Day (Kisan Diwas)' },
    highlights: {
      mr: ['माजी पंतप्रधान चौधरी चरणसिंग यांच्या जन्मदिनी अन्नदाता शेतकऱ्यांचा सन्मान केला जातो.', 'ताटातील अन्नाचा एकही कण वाया न घालवणे हा शेतकऱ्यांचा खरा आदर आहे.'],
      hi: ['पूर्व प्रधानमंत्री चौधरी चरण सिंह की जयंती पर अन्नदाता किसानों का सम्मान होता है।', 'अन्न का एक भी दाना व्यर्थ न करना किसानों के प्रति सच्चा आभार है।'],
      en: ['Honors India’s hardworking farmers on the birthday of Chaudhary Charan Singh.', 'Reminds us to value our food and never waste a single grain.'],
    },
  },
  '12-25': {
    title: { mr: 'ख्रिसमस आणि सुशासन दिन (अटलबिहारी वाजपेयी जयंती)', hi: 'क्रिसमस एवं सुशासन दिवस (अटल बिहारी वाजपेयी जयंती)', en: 'Christmas & Good Governance Day' },
    highlights: {
      mr: ['ख्रिसमस प्रेम, करुणा, क्षमा आणि आनंदाचा संदेश संपूर्ण जगाला देतो.', 'भारतरत्न अटलबिहारी वाजपेयी यांच्या जन्मदिनी सुशासन दिन साजरा केला जातो.'],
      hi: ['क्रिसमस प्रेम, दया, भाईचारे और आनंद का संदेश फैलाता है।', 'भारतरत्न अटल बिहारी वाजपेयी की जयंती को सुशासन दिवस के रूप में मनाया जाता है।'],
      en: ['Christmas shares the timeless spirit of kindness, generosity, and joy.', 'Good Governance Day honors former Prime Minister Bharat Ratna Atal Bihari Vajpayee.'],
    },
  },
};

// Priority 3: Meaningful monthly/daily historical fallback pool (ZERO generic filler!)
const MONTHLY_FALLBACK: Record<number, Record<Language, { title: string; highlights: string[]; events: string[] }>> = {
  0: {
    mr: {
      title: 'जानेवारी — भारतीय संस्कृती आणि विज्ञानाचे योगदान',
      highlights: ['थंडीच्या महिन्यात सूर्य उत्तरेकडे प्रयाण करतो, याला उत्तरायण म्हणतात.'],
      events: ['१८९४: महान भारतीय शास्त्रज्ञ सत्येंद्रनाथ बोस यांचा जन्म झाला.', '१९०५: भारतातील आधुनिक उद्योग व विज्ञानाच्या विकासाला नवी गती मिळाली.', '१९५०: भारतीय निवडणूक आयोगाची स्थापना २५ जानेवारी रोजी झाली.'],
    },
    hi: {
      title: 'जनवरी — भारत का विज्ञान और संविधान माह',
      highlights: ['जनवरी माह में सूर्य के उत्तरायण होने से नई ऊर्जा और फसलों का स्वागत होता है।'],
      events: ['१८९४: महान भौतिक विज्ञानी सत्येंद्रनाथ बोस का जन्म हुआ।', '१९५०: भारत के सर्वोच्च न्यायालय की स्थापना २८ जनवरी को हुई।', '१९५४: देश के सर्वोच्च नागरिक सम्मान भारतरत्न की शुरुआत हुई।'],
    },
    en: {
      title: 'January — Milestones in Science & Democracy',
      highlights: ['January marks the beginning of Uttarayan and India’s constitutional journey.'],
      events: ['1894: Indian physicist Satyendra Nath Bose was born in Kolkata.', '1950: The Election Commission of India was established on 25 January.', '1954: India instituted the Bharat Ratna, its highest civilian honor.'],
    },
  },
  1: {
    mr: {
      title: 'फेब्रुवारी — विज्ञान, भाषा आणि स्वराज्याचा गौरव',
      highlights: ['हा महिना शोध, मातृभाषा गौरव आणि छत्रपती शिवरायांच्या शौर्यासाठी ओळखला जातो.'],
      events: ['१६७०: तानाजी मालुसरे यांच्या शौर्याने कोंढाणा (सिंहगड) जिंकला गेला.', '१९०२: प्रख्यात मराठी साहित्यिक वि. स. खांडेकर यांनी वाचनसंस्कृती समृद्ध केली.', '१९२८: रामन परिणामाच्या शोधाने भारतीय विज्ञानाला जागतिक मान मिळवून दिला.'],
    },
    hi: {
      title: 'फ़रवरी — विज्ञान, भाषा और शौर्य का माह',
      highlights: ['यह माह वैज्ञानिक खोजों, भाषा सम्मान और ऐतिहासिक वीरता से भरा है।'],
      events: ['१८३४: आवर्त सारणी के जनक दिमित्री मेंडेलीव का जन्म हुआ।', '१९२८: सर सी. वी. रमन ने प्रकाश प्रकीर्णन से जुड़ा रमन प्रभाव खोजा।', '१९७६: अंतरिक्ष और कृषि विज्ञान में भारत ने अनेक नई उपलब्धियाँ जोड़ीं।'],
    },
    en: {
      title: 'February — Discovery, Language & Heritage',
      highlights: ['February celebrates scientific breakthroughs and regional literary pride.'],
      events: ['1834: Chemist Dmitri Mendeleev, creator of the periodic table, was born.', '1928: Sir C. V. Raman unveiled the Nobel-winning Raman Effect in Kolkata.', '1968: India’s space research expanded rapidly with coastal launch stations.'],
    },
  },
  2: {
    mr: {
      title: 'मार्च — निसर्ग, जलसंवर्धन आणि समता',
      highlights: ['मार्च महिन्यात वसंत ऋतूचे आगमन होऊन झाडांना नवीन पालवी फुटते.'],
      events: ['१८७६: अलेक्झांडर ग्रॅहॅम बेल यांना टेलिफोनचे पेटंट मिळाले.', '१९३०: महात्मा गांधींनी मिठाच्या सत्याग्रहासाठी दांडीयात्रा सुरू केली.', '१९५५: भारतातील सागरी व जलसंवर्धन प्रकल्पांना नवी दिशा मिळाली.'],
    },
    hi: {
      title: 'मार्च — वसंत, जल संरक्षण और नवजागरण',
      highlights: ['मार्च माह में वसंत ऋतु के साथ प्रकृति में नई हरियाली और फूल खिलते हैं।'],
      events: ['१८७६: अलेक्ज़ेंडर ग्राहम बेल को टेलीफ़ोन का पेटेंट मिला।', '१९३०: महात्मा गांधी ने साबरमती से ऐतिहासिक दांडी यात्रा प्रारंभ की।', '१९९५: भारत ने शिक्षा और टीकाकरण अभियान को गाँव-गाँव पहुँचाया।'],
    },
    en: {
      title: 'March — Spring, Water & Civic Awakening',
      highlights: ['March welcomes spring blossoms and emphasizes caring for freshwater.'],
      events: ['1876: Alexander Graham Bell received the patent for the telephone.', '1930: Mahatma Gandhi began the peaceful Dandi Salt March on 12 March.', '1973: India strengthened wildlife conservation with Project Tiger plans.'],
    },
  },
  3: {
    mr: {
      title: 'एप्रिल — ज्ञान, समता आणि वसुंधरा संरक्षण',
      highlights: ['एप्रिल महिन्यात भारतीय अंतराळ आणि सामाजिक क्रांतीतील सुवर्ण पाने लिहिली गेली.'],
      events: ['१९७५: भारताचा पहिला उपग्रह “आर्यभट्ट” अंतराळात यशस्वीपणे प्रक्षेपित झाला.', '१९८४: राकेश शर्मा हे अंतराळात जाणारे पहिले भारतीय नागरिक ठरले.', '१९१०: शिक्षण व विज्ञानातील आधुनिक प्रयोगांची भारतात सुरुवात झाली.'],
    },
    hi: {
      title: 'अप्रैल — अंतरिक्ष, शिक्षा और धरती का सम्मान',
      highlights: ['अप्रैल में भारत ने अंतरिक्ष विज्ञान में ऐतिहासिक कदम रखा था।'],
      events: ['१९७५: भारत का प्रथम उपग्रह “आर्यभट्ट” १९ अप्रैल को प्रक्षेपित हुआ।', '१९८४: राकेश शर्मा अंतरिक्ष यात्रा करने वाले प्रथम भारतीय बने।', '१९४८: विश्व स्वास्थ्य संगठन का संविधान प्रभावी हुआ।'],
    },
    en: {
      title: 'April — Spaceflight, Books & Earth Care',
      highlights: ['April marks landmark achievements in Indian space exploration and equality.'],
      events: ['1975: India launched its very first satellite, Aryabhata, on 19 April.', '1984: Rakesh Sharma became the first Indian citizen to journey into space.', '1948: The World Health Organization formally began its mission.'],
    },
  },
  4: {
    mr: {
      title: 'मे — कष्ट, संस्कृती आणि विज्ञानाचे यश',
      highlights: ['उन्हाळ्याच्या सुट्टीत वाचन, निसर्गभ्रमंती आणि कौशल्य विकासाची उत्तम संधी मिळते.'],
      events: ['१८६१: गुरुदेव रवींद्रनाथ टागोर यांचा जन्म ७ मे रोजी झाला.', '१९५३: एडमंड हिलरी व तेनझिंग नोर्गे यांनी माउंट एव्हरेस्ट शिखर सर केले.', '१९६०: मराठी भाषकांचे महाराष्ट्र राज्य १ मे रोजी अस्तित्वात आले.'],
    },
    hi: {
      title: 'मई — परिश्रम, साहित्य और साहस',
      highlights: ['यह माह कविता, पर्वतारोहण और परिश्रम के सम्मान से जुड़ा है।'],
      events: ['१८६१: नोबेल विजेता कवि रवींद्रनाथ टैगोर का जन्म हुआ।', '१९५३: तेनजिंग नोर्गे और एडमंड हिलेरी ने माउंट एवरेस्ट फतह किया।', '१९६०: महाराष्ट्र और गुजरात राज्यों की स्थापना हुई।'],
    },
    en: {
      title: 'May — Poetry, Exploration & Dedication',
      highlights: ['May honors creativity, labour, and extraordinary human perseverance.'],
      events: ['1861: Nobel laureate poet Rabindranath Tagore was born on 7 May.', '1953: Tenzing Norgay and Edmund Hillary summited Mount Everest.', '1960: Maharashtra and Gujarat became separate states on 1 May.'],
    },
  },
  5: {
    mr: {
      title: 'जून — नवीन शैक्षणिक वर्ष, योग आणि हरित क्रांती',
      highlights: ['पावसाच्या पहिल्या सरींसह शाळेच्या नव्या वर्षाची उत्साही सुरुवात होते.'],
      events: ['१६७४: ६ जून रोजी रायगडावर छत्रपती शिवाजी महाराजांचा राज्याभिषेक झाला.', '१९७२: स्टॉकहोम येथे पहिल्या जागतिक पर्यावरण परिषदेचे आयोजन झाले.', '१९९५: भारतातील माहिती तंत्रज्ञान क्षेत्राचा वेगवान विस्तार सुरू झाला.'],
    },
    hi: {
      title: 'जून — मानसून, योग और पर्यावरण संकल्प',
      highlights: ['पहली वर्षा के साथ विद्यालय में नए सत्र और उत्साह की शुरुआत होती है।'],
      events: ['१६७४: रायगढ़ दुर्ग में छत्रपति शिवाजी महाराज का राज्याभिषेक हुआ।', '१९७२: पर्यावरण संरक्षण पर पहली वैश्विक सम्मेलन आयोजित हुई।', '२०१५: पहला अंतर्राष्ट्रीय योग दिवस विश्वभर में मनाया गया।'],
    },
    en: {
      title: 'June — Monsoon, Renewal & Mindful Wellness',
      highlights: ['June heralds the arrival of rains, new academic terms, and green drives.'],
      events: ['1674: Chhatrapati Shivaji Maharaj was crowned at Raigad Fort.', '1972: The first global UN conference on the human environment convened.', '2015: The very first International Day of Yoga united millions worldwide.'],
    },
  },
  6: {
    mr: {
      title: 'जुलै — अंतराळ झेप आणि निसर्ग संरक्षण',
      highlights: ['जुलै महिना हिरवळ, वनमहोत्सव आणि भारतीय अंतराळ मोहिमांसाठी प्रसिद्ध आहे.'],
      events: ['१९६९: अपोलो ११ मोहिमेद्वारे मानवाने प्रथम चंद्रावर पाऊल ठेवले.', '२०१९: भारताचे चंद्रयान-२ यान श्रीहरिकोटा येथून यशस्वीपणे झेपावले.', '२०२३: १४ जुलै रोजी चंद्रयान-३ चे यशस्वी प्रक्षेपण झाले.'],
    },
    hi: {
      title: 'जुलाई — चंद्र अभियान और वन महोत्सव',
      highlights: ['यह माह हरियाली बढ़ाने और अंतरिक्ष उपलब्धियों का प्रतीक है।'],
      events: ['१९६९: मानव ने पहली बार चंद्रमा की सतह पर कदम रखा।', '२०१९: भारत का चंद्रयान-२ मिशन सफलतापूर्वक प्रक्षेपित हुआ।', '२०२३: १४ जुलाई को भारत ने चंद्रयान-३ को अंतरिक्ष में भेजा।'],
    },
    en: {
      title: 'July — Lunar Journeys & Forest Care',
      highlights: ['July celebrates Van Mahotsav tree planting and historic lunar missions.'],
      events: ['1969: Humans stepped onto the Moon for the first time during Apollo 11.', '2019: India’s Chandrayaan-2 mission lifted off from Sriharikota.', '2023: Chandrayaan-3 launched on 14 July toward the Moon’s south pole.'],
    },
  },
  7: {
    mr: {
      title: 'ऑगस्ट — स्वातंत्र्य, अभिमान आणि क्रीडा कौशल्य',
      highlights: ['ऑगस्ट महिना भारतमातेच्या स्वातंत्र्याचा आणि विजयाचा उत्सव साजरा करतो.'],
      events: ['१९१९: भारतीय अंतराळ कार्यक्रमाचे जनक डॉ. विक्रम साराभाई यांचा जन्म झाला.', '१९६९: १५ ऑगस्ट रोजी भारतीय अंतराळ संशोधन संस्थेची (इस्रो) स्थापना झाली.', '२०२३: २३ ऑगस्ट रोजी चंद्रयान-३ ने चंद्राच्या दक्षिण ध्रुवावर यशस्वी लँडिंग केले.'],
    },
    hi: {
      title: 'अगस्त — स्वतंत्रता, विज्ञान और खेल गौरव',
      highlights: ['अगस्त माह देशभक्ति, राष्ट्रीय एकता और खेल भावना का उत्सव है।'],
      events: ['१९१९: भारतीय अंतरिक्ष कार्यक्रम के जनक डॉ. विक्रम साराभाई का जन्म हुआ।', '१९६९: १५ अगस्त को भारतीय अंतरिक्ष अनुसंधान संगठन (इसरो) की स्थापना हुई।', '२०२३: २३ अगस्त को चंद्रयान-३ ने चंद्रमा के दक्षिणी ध्रुव पर सफलतापूर्वक कदम रखा।'],
    },
    en: {
      title: 'August — Freedom, Space Triumphs & Sports',
      highlights: ['August unites patriotism with remarkable scientific and athletic feats.'],
      events: ['1919: Dr. Vikram Sarabhai, father of India’s space program, was born.', '1969: The Indian Space Research Organisation (ISRO) was founded on 15 August.', '2023: Chandrayaan-3 landed safely near the lunar south pole on 23 August.'],
    },
  },
  8: {
    mr: {
      title: 'सप्टेंबर — गुरुवंदना, साक्षरता आणि अभियांत्रिकी',
      highlights: ['सप्टेंबर महिना शिक्षक, भाषा आणि विज्ञान-तंत्रज्ञानाचा सन्मान करतो.'],
      events: ['१९२६: प्रसिद्ध गायक व भारतरत्न डॉ. भूपेन हजारिका यांचा जन्म झाला.', '२०१४: भारताचे मंगळयान पहिल्याच प्रयत्नात मंगळाच्या कक्षेत यशस्वीपणे पोहोचले.', '२०२३: आदित्य-एल१ हे भारताचे पहिले सौर निरीक्षण यान प्रक्षेपित झाले.'],
    },
    hi: {
      title: 'सितंबर — गुरु सम्मान, साक्षरता और नवप्रवर्तन',
      highlights: ['यह माह शिक्षा, साहित्य और अंतरिक्ष खोजों के लिए स्मरणीय है।'],
      events: ['२०१४: भारत का मंगलयान प्रथम प्रयास में मंगल की कक्षा में पहुँचा।', '२०२३: सूर्य के अध्ययन हेतु आदित्य-एल१ मिशन का प्रक्षेपण हुआ।', '१९९५: भारत ने पल्स पोलियो टीकाकरण से लाखों बच्चों को सुरक्षा दी।'],
    },
    en: {
      title: 'September — Teachers, Literacy & Deep Space',
      highlights: ['September honors mentors, engineering minds, and cosmic exploration.'],
      events: ['2014: India’s Mars Orbiter Mission (Mangalyaan) entered Martian orbit.', '2023: Aditya-L1, India’s first solar observatory mission, lifted off.', '1949: Hindi was adopted as an official language of the Union on 14 September.'],
    },
  },
  9: {
    mr: {
      title: 'ऑक्टोबर — शांतता, स्वच्छता आणि वाचन प्रेरणा',
      highlights: ['ऑक्टोबर महिना अहिंसा, देशएकता आणि पुस्तकप्रेमाचा संदेश देतो.'],
      events: ['१९०४: माजी पंतप्रधान लालबहादूर शास्त्री यांचा जन्म झाला.', '१९५७: पहिला कृत्रिम उपग्रह स्पुतनिक-१ अवकाशात सोडण्यात आला.', '२००८: भारताने चंद्रयान-१ हे आपले पहिले चंद्रयान यशस्वीपणे पाठवले.'],
    },
    hi: {
      title: 'अक्टूबर — अहिंसा, एकता और पठन प्रेरणा',
      highlights: ['अक्टूबर माह शांति, स्वच्छता और विद्यार्थी जीवन की प्रेरणा से जुड़ा है।'],
      events: ['१९०४: पूर्व प्रधानमंत्री लाल बहादुर शास्त्री का जन्म २ अक्टूबर को हुआ।', '१९५७: मानव इतिहास का पहला कृत्रिम उपग्रह स्पुतनिक-१ प्रक्षेपित हुआ।', '२००८: भारत ने अपना पहला चंद्र मिशन चंद्रयान-१ सफलतापूर्वक भेजा।'],
    },
    en: {
      title: 'October — Peace, Unity & Curiosity',
      highlights: ['October pairs non-violence and cleanliness with reading and exploration.'],
      events: ['1904: Prime Minister Lal Bahadur Shastri was born on 2 October.', '1957: Sputnik-1 opened the global space age on 4 October.', '2008: India launched Chandrayaan-1, discovering water molecules on the Moon.'],
    },
  },
  10: {
    mr: {
      title: 'नोव्हेंबर — बालपण, संविधान आणि विज्ञान',
      highlights: ['नोव्हेंबर महिना बालकांचा आनंद आणि भारतीय राज्यघटनेचा अभिमान वाढवतो.'],
      events: ['१८८८: नोबेल विजेते भारतीय शास्त्रज्ञ सर सी. व्ही. रामन यांचा जन्म झाला.', '१९४९: २६ नोव्हेंबर रोजी भारताने आपली राज्यघटना स्वीकारली.', '२०१३: भारताची पहिली मंगळ मोहीम (मंगळयान) ५ नोव्हेंबर रोजी सुरू झाली.'],
    },
    hi: {
      title: 'नवंबर — बाल उत्सव, विज्ञान और संविधान',
      highlights: ['यह माह शिक्षा, बाल अधिकारों और लोकतांत्रिक मूल्यों को नमन करता है।'],
      events: ['१८८८: महान वैज्ञानिक सर सी. वी. रमन का जन्म ७ नवंबर को हुआ।', '१९४९: संविधान सभा ने २६ नवंबर को भारतीय संविधान अंगीकार किया।', '२०१३: भारत ने ऐतिहासिक मंगलयान मिशन का सफलतापूर्वक प्रक्षेपण किया।'],
    },
    en: {
      title: 'November — Children, Science & the Constitution',
      highlights: ['November celebrates young learners, scientific legacy, and democracy.'],
      events: ['1888: Nobel physicist Sir C. V. Raman was born on 7 November.', '1949: India adopted its Constitution on 26 November.', '2013: India launched the Mars Orbiter Mission on 5 November.'],
    },
  },
  11: {
    mr: {
      title: 'डिसेंबर — गणित, मानवाधिकार आणि ऊर्जा बचत',
      highlights: ['वर्षाचा हा शेवटचा महिना कृतज्ञता, नव्या वर्षाच्या तयारी आणि शौर्याची आठवण देतो.'],
      events: ['१८८७: थोर गणितज्ज्ञ श्रीनिवास रामानुजन यांचा जन्म २२ डिसेंबर रोजी झाला.', '१९०३: राइट बंधूंनी १७ डिसेंबर रोजी पहिल्या विमानाचे यशस्वी उड्डाण केले.', '१९५३: मानवाधिकार व शांततेसाठी जागतिक स्तरावर विशेष उपक्रम सुरू झाले.'],
    },
    hi: {
      title: 'दिसंबर — गणित, ऊर्जा संरक्षण और मानवता',
      highlights: ['वर्ष का यह अंतिम माह कृतज्ञता, करुणा और नए लक्ष्यों की प्रेरणा देता है।'],
      events: ['१८८७: महान गणितज्ञ श्रीनिवास रामानुजन का जन्म २२ दिसंबर को हुआ।', '१९०३: राइट बंधुओं ने प्रथम सफल हवाई उड़ान भरकर इतिहास रचा।', '१९७१: १६ दिसंबर को भारतीय सेना ने ऐतिहासिक विजय प्राप्त की।'],
    },
    en: {
      title: 'December — Numbers, Kindness & Clean Energy',
      highlights: ['December blends gratitude, mathematical wonder, and human rights.'],
      events: ['1887: Mathematical genius Srinivasa Ramanujan was born on 22 December.', '1903: The Wright brothers achieved the first powered flight on 17 December.', '1948: The Universal Declaration of Human Rights was adopted on 10 December.'],
    },
  },
};

// Rigorous filter rejecting Wikipedia "day of the year" / calendar filler lines
export function isDayCountFiller(text: string): boolean {
  if (!text || text.trim().length < 12) return true;
  const normalized = text.toLowerCase();

  const fillerPatterns = [
    // English calendar boilerplate
    /\b\d+(st|nd|rd|th)\s+day\s+of\s+the\s+year\b/i,
    /\bdays?\s+remaining\s+(until|in)\b/i,
    /\bgregorian\s+calendar\b/i,
    /\bleap\s+year\b/i,
    /\bin\s+non-leap\s+years?\b/i,
    /\bis\s+a\s+public\s+holiday\b/i,
    // Marathi day-count boilerplate
    /वर्षातील\s*[०-९0-9]+\s*(वा|वे|वी|व्या)?\s*दिवस/,
    /दिवस\s*(शिल्लक|बाकी|उरले)/,
    /ग्रेगोरियन\s*दिनदर्शिका/,
    /लीप\s*वर्ष/,
    /अधिवर्ष/,
    /आजचा\s*दिवस\s*ज्ञान,?\s*शिस्त\s*आणि\s*संस्कारांचा/,
    // Hindi day-count boilerplate
    /वर्ष\s*का\s*[०-९0-9]+\s*(वाँ|वा|वां|वें|वीं)?\s*दिन/,
    /दिन\s*(शेष|बाकी)/,
    /ग्रेगोरियन\s*कैलेंडर/,
    /ग्रेगोरियन\s*पंचांग/,
    /लीप\s*वर्ष/,
    /अधिवर्ष/,
    /साल\s*का\s*[०-९0-9]+\s*(वाँ|वा|वां)?\s*दिन/,
  ];

  return fillerPatterns.some((pattern) => pattern.test(text) || pattern.test(normalized));
}

// Script purity check: ensures Marathi and Hindi views never display English Wikipedia sentences
function matchesLanguageScript(text: string, lang: Language): boolean {
  const letters = text.match(/[A-Za-z\u0900-\u097F]/g) ?? [];
  if (letters.length === 0) return false;
  const devanagariCount = (text.match(/[\u0900-\u097F]/g) ?? []).length;
  const latinCount = (text.match(/[A-Za-z]/g) ?? []).length;

  if (lang === 'mr' || lang === 'hi') {
    return devanagariCount > 0 && devanagariCount >= latinCount * 2;
  }
  return latinCount > devanagariCount;
}

function cleanWikiText(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\[\d+\]/g, '')
    .trim();
}

const dinvisheshCache = new Map<string, DinvisheshResult>();

export function getCachedDinvishesh(isoDate: string, lang: Language): DinvisheshResult | null {
  const key = `${lang}:${getMonthDayKey(isoDate)}`;
  return dinvisheshCache.get(key) ?? null;
}

// Priority 1 -> Curated Map, Priority 2 -> Language-Matched Wikipedia onthisday API, Priority 3 -> Monthly Fallback
export async function fetchDinvishesh(isoDate: string, lang: Language): Promise<DinvisheshResult> {
  const dateKey = getMonthDayKey(isoDate);
  const cacheKey = `${lang}:${dateKey}`;
  const cached = dinvisheshCache.get(cacheKey);
  if (cached) return cached;

  const [mm, dd] = dateKey.split('-');
  const parsed = parseIsoDate(isoDate);
  const monthIdx = parsed.getMonth();
  const curated = CURATED_DINVISHESH[dateKey];
  const fallback = MONTHLY_FALLBACK[monthIdx];

  let wikiEvents: string[] = [];

  // Priority 2: Wikipedia onthisday REST API strictly matched to selected language (mr, hi, or en)
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 3500);

  try {
    const url = `https://${lang}.wikipedia.org/api/rest_v1/feed/onthisday/events/${mm}/${dd}`;
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      const data = (await response.json()) as {
        events?: Array<{ year?: number; text?: string }>;
      };
      const rawEvents = Array.isArray(data?.events) ? data.events : [];
      const cleanList: string[] = [];
      const seenTexts = new Set<string>();

      for (const ev of rawEvents) {
        if (!ev || typeof ev.text !== 'string' || typeof ev.year !== 'number') continue;
        if (ev.year < 1400 || ev.year > 2026) continue;
        const cleaned = cleanWikiText(ev.text);
        if (isDayCountFiller(cleaned)) continue;
        if (!matchesLanguageScript(cleaned, lang)) continue;
        if (cleaned.length > 220) continue;

        const dedupeKey = `${ev.year}:${cleaned.slice(0, 32)}`;
        if (seenTexts.has(dedupeKey)) continue;
        seenTexts.add(dedupeKey);

        const yearText = localizeDigits(ev.year, lang);
        cleanList.push(`• ${yearText}: ${cleaned}`);
        if (cleanList.length >= 3) break;
      }

      wikiEvents = cleanList;
    }
  } catch {
    // Gracefully fall back without showing errors or raw URLs
  } finally {
    window.clearTimeout(timeoutId);
  }

  // Build final strictly language-matched Dinvishesh
  const monthFallback = fallback[lang];
  const dayOffset = getDayOfYear(isoDate) % monthFallback.events.length;
  const rotatedFallbackEvents = [
    monthFallback.events[dayOffset],
    monthFallback.events[(dayOffset + 1) % monthFallback.events.length],
    monthFallback.events[(dayOffset + 2) % monthFallback.events.length],
  ].map((line) => (line.startsWith('•') ? line : `• ${line}`));

  const result: DinvisheshResult = {
    dateKey,
    lang,
    title: curated ? curated.title[lang] : monthFallback.title,
    highlights: curated ? curated.highlights[lang] : monthFallback.highlights,
    events: wikiEvents.length >= 2 ? wikiEvents : wikiEvents.length === 1
      ? [wikiEvents[0], rotatedFallbackEvents[0], rotatedFallbackEvents[1]]
      : rotatedFallbackEvents,
  };

  dinvisheshCache.set(cacheKey, result);
  return result;
}
