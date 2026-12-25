import { QuizQuestion, SubjectId } from '../types';

export const MASTER_TEST_DURATION_SECONDS = 60 * 60; // 60:00 minutes
export const MASTER_PASS_PERCENTAGE = 60;

// ==================== 34 MARATHI MEDIUM-LEVEL MCQs ====================
const MARATHI_MASTER_MCQS: QuizQuestion[] = [
  { id: 'mm-1', subject: 'marathi', question: 'खालीलपैकी भाववाचक नाम कोणते आहे?', options: ['डोंगर', 'गोदावरी', 'धैर्य', 'शहर'], correctIndex: 2, explanation: '‘धैर्य’ हा मनाने जाणवणारा गुण असल्याने ते भाववाचक नाम आहे.' },
  { id: 'mm-2', subject: 'marathi', question: '‘सह्याद्री’ हा शब्द नामाचा कोणता प्रकार आहे?', options: ['सामान्यनाम', 'विशेषनाम', 'भाववाचक नाम', 'सर्वनाम'], correctIndex: 1, explanation: 'विशिष्ट पर्वताचे नाव असल्याने विशेषनाम आहे.' },
  { id: 'mm-3', subject: 'marathi', question: 'खालीलपैकी कोणते सामान्यनाम नाही?', options: ['पर्वत', 'नदी', 'फूल', 'नर्मदा'], correctIndex: 3, explanation: '‘नर्मदा’ हे एका विशिष्ट नदीचे विशेषनाम आहे.' },
  { id: 'mm-4', subject: 'marathi', question: '‘सौंदर्य’ या नामाचा प्रकार ओळखा.', options: ['विशेषनाम', 'भाववाचक नाम', 'सामान्यनाम', 'विशेषण'], correctIndex: 1, explanation: '‘सौंदर्य’ हा गुण/भाव दर्शवणारा शब्द आहे.' },
  { id: 'mm-5', subject: 'marathi', question: '‘मी, आम्ही’ ही कोणत्या प्रकारची सर्वनामे आहेत?', options: ['प्रथम पुरुषवाचक', 'द्वितीय पुरुषवाचक', 'दर्शक', 'प्रश्नार्थक'], correctIndex: 0, explanation: 'बोलणाऱ्यासाठी प्रथम पुरुषवाचक सर्वनामे वापरतात.' },
  { id: 'mm-6', subject: 'marathi', question: '‘जे चकाकते, ते सर्व सोने नसते.’ यातील ‘जे’ हे कोणते सर्वनाम आहे?', options: ['दर्शक', 'संबंधी', 'अनिश्चित', 'आत्मवाचक'], correctIndex: 1, explanation: '‘जे’ हे ‘ते’ शी संबंध जोडणारे संबंधी सर्वनाम आहे.' },
  { id: 'mm-7', subject: 'marathi', question: '‘आपण स्वतः यावर विचार करा.’ यातील ‘स्वतः’ काय आहे?', options: ['आत्मवाचक सर्वनाम', 'प्रश्नार्थक सर्वनाम', 'विशेषण', 'नाम'], correctIndex: 0, explanation: 'स्वतःची कृती दाखवणारे सर्वनाम आत्मवाचक असते.' },
  { id: 'mm-8', subject: 'marathi', question: '‘दार उघडा, कोणीतरी आले आहे.’ यात ‘कोणीतरी’ कोणते सर्वनाम आहे?', options: ['दर्शक', 'संबंधी', 'अनिश्चित/सामान्य', 'आत्मवाचक'], correctIndex: 2, explanation: 'निश्चित व्यक्ती न दर्शवता वापरल्याने अनिश्चित सर्वनाम आहे.' },
  { id: 'mm-9', subject: 'marathi', question: '‘तू, तुम्ही’ ही कोणती पुरुषवाचक सर्वनामे आहेत?', options: ['प्रथम', 'द्वितीय', 'तृतीय', 'दर्शक'], correctIndex: 1, explanation: 'ऐकणाऱ्यासाठी द्वितीय पुरुषवाचक सर्वनाम वापरतात.' },
  { id: 'mm-10', subject: 'marathi', question: '‘तिसरा मजला’ या शब्दसमूहात ‘तिसरा’ कोणते विशेषण आहे?', options: ['गुणविशेषण', 'संख्याविशेषण', 'सार्वनामिक विशेषण', 'भाववाचक नाम'], correctIndex: 1, explanation: 'क्रम दर्शवणारा शब्द संख्याविशेषण (क्रमवाचक) असतो.' },
  { id: 'mm-11', subject: 'marathi', question: '‘निळे आकाश’ मधील ‘निळे’ काय आहे?', options: ['गुणविशेषण', 'संख्याविशेषण', 'सार्वनामिक विशेषण', 'क्रियापद'], correctIndex: 0, explanation: 'रंग दर्शवणारे विशेषण गुणविशेषण असते.' },
  { id: 'mm-12', subject: 'marathi', question: '‘माझी वही हरवली.’ यात ‘माझी’ हे कोणते विशेषण आहे?', options: ['गुणविशेषण', 'संख्याविशेषण', 'सार्वनामिक विशेषण', 'अव्यय'], correctIndex: 2, explanation: 'सर्वनाम नामापूर्वी येऊन विशेषणाचे कार्य करते.' },
  { id: 'mm-13', subject: 'marathi', question: '‘थोडे पाणी’ यातील ‘थोडे’ कोणते विशेषण आहे?', options: ['संख्याविशेषण (अनिश्चित)', 'गुणविशेषण', 'सार्वनामिक', 'नाम'], correctIndex: 0, explanation: 'प्रमाण दर्शवणारा शब्द संख्याविशेषणात येतो.' },
  { id: 'mm-14', subject: 'marathi', question: '‘सूर्य पूर्वेला उगवला.’ या वाक्यातील ‘उगवला’ कोणते क्रियापद आहे?', options: ['सकर्मक', 'अकर्मक', 'संयुक्त', 'सहाय्यक'], correctIndex: 1, explanation: 'येथे कर्माची गरज नसल्याने अकर्मक क्रियापद आहे.' },
  { id: 'mm-15', subject: 'marathi', question: '‘सीमाने कविता लिहिली.’ यात ‘लिहिली’ कोणते क्रियापद आहे?', options: ['सकर्मक', 'अकर्मक', 'उभयान्वयी', 'शब्दयोगी'], correctIndex: 0, explanation: '‘कविता’ हे कर्म असल्याने सकर्मक क्रियापद आहे.' },
  { id: 'mm-16', subject: 'marathi', question: '‘मुले मैदानावर खेळत आहेत.’ यात ‘खेळत आहेत’ कोणते क्रियापद आहे?', options: ['अकर्मक', 'संयुक्त क्रियापद', 'सर्वनाम', 'केवलप्रयोगी'], correctIndex: 1, explanation: 'धातुसाधित + सहाय्यक क्रियापद मिळून संयुक्त क्रियापद होते.' },
  { id: 'mm-17', subject: 'marathi', question: '‘करून झाले’ यातील ‘झाले’ या शब्दाचे कार्य कोणते?', options: ['सहाय्यक क्रियापद', 'गुणविशेषण', 'विशेषनाम', 'उभयान्वयी अव्यय'], correctIndex: 0, explanation: 'मूळ क्रियेचा अर्थ पूर्ण करणारे सहाय्यक क्रियापद.' },
  { id: 'mm-18', subject: 'marathi', question: '‘पक्षी वेगाने उडतात.’ यात ‘वेगाने’ कोणते क्रियाविशेषण अव्यय आहे?', options: ['कालवाचक', 'स्थलवाचक', 'रीतीवाचक', 'परिमाणवाचक'], correctIndex: 2, explanation: 'क्रिया कशी घडते याची रीत सांगते म्हणून रीतीवाचक.' },
  { id: 'mm-19', subject: 'marathi', question: '‘तो दररोज सकाळी फिरतो.’ यातील ‘दररोज’ कोणते अव्यय आहे?', options: ['कालवाचक क्रियाविशेषण', 'स्थलवाचक क्रियाविशेषण', 'परिमाणवाचक', 'शब्दयोगी'], correctIndex: 0, explanation: 'वेळ/काळ दर्शवणारे कालवाचक क्रियाविशेषण अव्यय.' },
  { id: 'mm-20', subject: 'marathi', question: '‘पाणी येथे साठले आहे.’ यातील ‘येथे’ कोणते क्रियाविशेषण आहे?', options: ['कालवाचक', 'स्थलवाचक', 'रीतीवाचक', 'उभयान्वयी'], correctIndex: 1, explanation: 'ठिकाण दाखवणारा शब्द स्थलवाचक असतो.' },
  { id: 'mm-21', subject: 'marathi', question: '‘अत्यंत, किंचित, भरपूर’ ही कोणती क्रियाविशेषण अव्यये आहेत?', options: ['परिमाणवाचक', 'कालवाचक', 'स्थलवाचक', 'रीतीवाचक'], correctIndex: 0, explanation: 'प्रमाण किंवा मोजमाप दर्शवणारे परिमाणवाचक असतात.' },
  { id: 'mm-22', subject: 'marathi', question: '‘शाळेपर्यंत’ या शब्दात ‘पर्यंत’ हे काय आहे?', options: ['शब्दयोगी अव्यय', 'उभयान्वयी अव्यय', 'केवलप्रयोगी अव्यय', 'सर्वनाम'], correctIndex: 0, explanation: 'नामाला जोडून आलेला अविकारी शब्द शब्दयोगी अव्यय आहे.' },
  { id: 'mm-23', subject: 'marathi', question: '‘दारामागे उभा राहिला.’ मधील शब्दयोगी अव्यय ओळखा.', options: ['उभा', 'राहिला', 'दारामागे', 'कोणतेही नाही'], correctIndex: 2, explanation: '‘दारामागे’ मध्ये ‘मागे’ नामाला जोडून आले आहे.' },
  { id: 'mm-24', subject: 'marathi', question: '‘पाऊस आला, म्हणून रस्ता ओला झाला.’ यात ‘म्हणून’ काय आहे?', options: ['उभयान्वयी अव्यय', 'शब्दयोगी अव्यय', 'केवलप्रयोगी अव्यय', 'विशेषण'], correctIndex: 0, explanation: 'दोन वाक्ये जोडणारे अव्यय उभयान्वयी अव्यय आहे.' },
  { id: 'mm-25', subject: 'marathi', question: '‘अथवा’ आणि ‘किंवा’ ही कोणत्या जातीतील शब्द आहेत?', options: ['शब्दयोगी अव्यय', 'उभयान्वयी अव्यय', 'भाववाचक नाम', 'क्रियाविशेषण'], correctIndex: 1, explanation: 'विकल्प दाखवून दोन शब्द/वाक्ये जोडणारी उभयान्वयी अव्यये.' },
  { id: 'mm-26', subject: 'marathi', question: '‘अहाहा! किती सुंदर फूल आहे!’ यात ‘अहाहा!’ कोणती शब्दजात आहे?', options: ['उभयान्वयी अव्यय', 'शब्दयोगी अव्यय', 'केवलप्रयोगी अव्यय', 'नाम'], correctIndex: 2, explanation: 'आनंदाची उत्स्फूर्त भावना व्यक्त करणारे केवलप्रयोगी अव्यय.' },
  { id: 'mm-27', subject: 'marathi', question: '‘अबब! किती मोठा हत्ती!’ यात कोणती भावना व्यक्त होते?', options: ['आश्चर्य', 'राग', 'दुःख', 'संमती'], correctIndex: 0, explanation: '‘अबब!’ आश्चर्याची भावना दर्शवते.' },
  { id: 'mm-28', subject: 'marathi', question: '‘पाणी’ या शब्दाचा समानार्थी शब्द कोणता?', options: ['पवन', 'उदक', 'गगन', 'रवी'], correctIndex: 1, explanation: 'जल, नीर, उदक हे पाण्याचे समानार्थी शब्द आहेत.' },
  { id: 'mm-29', subject: 'marathi', question: '‘आकाश’ या शब्दाचा समानार्थी शब्द ओळखा.', options: ['नभ', 'धरा', 'सागर', 'दिनकर'], correctIndex: 0, explanation: 'नभ, गगन, अंबर हे आकाशाचे समानार्थी शब्द आहेत.' },
  { id: 'mm-30', subject: 'marathi', question: '‘उंच’ या शब्दाचा विरुद्धार्थी शब्द कोणता?', options: ['मोठा', 'ठेंगणा', 'लांब', 'रुंद'], correctIndex: 1, explanation: 'उंच × ठेंगणा.' },
  { id: 'mm-31', subject: 'marathi', question: '‘घर’ या शब्दाचे लिंग आणि अनेकवचन कोणते?', options: ['पुल्लिंग – घरे', 'नपुंसकलिंग – घरे', 'स्त्रीलिंग – घरी', 'पुल्लिंग – घरटे'], correctIndex: 1, explanation: 'ते घर (नपुंसकलिंग) आणि अनेकवचन घरे.' },
  { id: 'mm-32', subject: 'marathi', question: '‘फूल’ या शब्दाचे अनेकवचन काय?', options: ['फूल', 'फुले', 'फुला', 'फुलं'], correctIndex: 1, explanation: 'प्रमाण मराठीत फूल → फुले.' },
  { id: 'mm-33', subject: 'marathi', question: '‘आनंद गगनात न मावणे’ या वाक्प्रचाराचा अर्थ काय?', options: ['खूप राग येणे', 'खूप आनंद होणे', 'निराश होणे', 'भीती वाटणे'], correctIndex: 1, explanation: 'अतिशय आनंद होणे असा अर्थ आहे.' },
  { id: 'mm-34', subject: 'marathi', question: '‘एक हात टाळी वाजत नाही’ या म्हणीचा अचूक अर्थ कोणता?', options: ['टाळी जोरात वाजवावी', 'भांडणाला दोन्ही बाजू कारणीभूत असतात', 'एकट्याने काम करावे', 'घाई करू नये'], correctIndex: 1, explanation: 'संघर्ष किंवा भांडण नेहमी दोन्ही बाजूंच्या सहभागाने होते.' },
];

// ==================== 33 ENGLISH MEDIUM-LEVEL MCQs ====================
const ENGLISH_MASTER_MCQS: QuizQuestion[] = [
  { id: 'em-1', subject: 'english', question: 'Which word has a LONG “I” vowel sound?', options: ['pin', 'sit', 'kite', 'lid'], correctIndex: 2, explanation: 'In “kite”, the vowel “i” says its own name (/aɪ/).' },
  { id: 'em-2', subject: 'english', question: 'Which word has a SHORT “E” vowel sound?', options: ['tree', 'bed', 'seat', 'green'], correctIndex: 1, explanation: '“bed” has the short /ɛ/ sound.' },
  { id: 'em-3', subject: 'english', question: 'Which word has a LONG “O” vowel sound?', options: ['pot', 'box', 'boat', 'dog'], correctIndex: 2, explanation: '“boat” has the long /oʊ/ sound.' },
  { id: 'em-4', subject: 'english', question: 'How many letters and vowels are in the English alphabet?', options: ['26 letters, 5 vowels', '24 letters, 6 vowels', '26 letters, 6 vowels', '25 letters, 5 vowels'], correctIndex: 0, explanation: '26 total letters: 5 vowels and 21 consonants.' },
  { id: 'em-5', subject: 'english', question: 'In which word does letter “c” make a soft /s/ sound?', options: ['cup', 'cake', 'pencil', 'crab'], correctIndex: 2, explanation: 'Before i, e, or y, “c” sounds like /s/.' },
  { id: 'em-6', subject: 'english', question: 'Which letter pair makes the /kw/ sound?', options: ['ph', 'qu', 'sh', 'ch'], correctIndex: 1, explanation: '“qu” as in queen and quick makes /kw/.' },
  { id: 'em-7', subject: 'english', question: 'Which word starts with the consonant blend “st”?', options: ['ship', 'stop', 'chair', 'thin'], correctIndex: 1, explanation: '“stop” starts with the blend “st”.' },
  { id: 'em-8', subject: 'english', question: 'Which word starts with the consonant blend “cr”?', options: ['crown', 'chip', 'phone', 'blue'], correctIndex: 0, explanation: '“crown” begins with the blend “cr”.' },
  { id: 'em-9', subject: 'english', question: 'Which word contains the digraph “ch”?', options: ['chalk', 'flag', 'star', 'graph'], correctIndex: 0, explanation: '“chalk” begins with the digraph “ch”.' },
  { id: 'em-10', subject: 'english', question: 'In which word does “ph” make the /f/ sound?', options: ['photo', 'chair', 'block', 'thumb'], correctIndex: 0, explanation: '“ph” in “photo” makes the /f/ sound.' },
  { id: 'em-11', subject: 'english', question: 'Which word contains the digraph “th”?', options: ['ship', 'mother', 'block', 'crop'], correctIndex: 1, explanation: '“mother” contains the digraph “th”.' },
  { id: 'em-12', subject: 'english', question: 'Which of these is a CVC word?', options: ['bike', 'map', 'rain', 'shop'], correctIndex: 1, explanation: '“map” = m (C) + a (V) + p (C).' },
  { id: 'em-13', subject: 'english', question: 'Which CVC word uses the short “u” vowel?', options: ['cup', 'cap', 'cop', 'pen'], correctIndex: 0, explanation: '“cup” uses the short /ʌ/ vowel.' },
  { id: 'em-14', subject: 'english', question: 'Choose the correct article: “He is ___ honest boy.”', options: ['a', 'an', 'the', 'none'], correctIndex: 1, explanation: '“h” in “honest” is silent → starts with vowel sound → “an”.' },
  { id: 'em-15', subject: 'english', question: 'Choose the correct article: “She goes to ___ university in Pune.”', options: ['a', 'an', 'the', 'none'], correctIndex: 0, explanation: '“university” starts with a /j/ consonant sound → “a”.' },
  { id: 'em-16', subject: 'english', question: 'Choose the correct article: “___ Ganga is a sacred river.”', options: ['A', 'An', 'The', 'None'], correctIndex: 2, explanation: 'River names take the definite article “The”.' },
  { id: 'em-17', subject: 'english', question: 'What is the plural form of “mango”?', options: ['mangos', 'mangoes', 'mangoies', 'mangon'], correctIndex: 1, explanation: 'Words ending in -o often take -es (mango → mangoes).' },
  { id: 'em-18', subject: 'english', question: 'What is the plural form of “city”?', options: ['citys', 'cities', 'cites', 'cityes'], correctIndex: 1, explanation: 'Consonant + y → -ies (city → cities).' },
  { id: 'em-19', subject: 'english', question: 'What is the plural form of “tooth”?', options: ['tooths', 'toothes', 'teeth', 'teeths'], correctIndex: 2, explanation: '“teeth” is the irregular plural of “tooth”.' },
  { id: 'em-20', subject: 'english', question: 'What is the plural form of “knife”?', options: ['knifes', 'knives', 'knifees', 'knivs'], correctIndex: 1, explanation: 'knife → knives.' },
  { id: 'em-21', subject: 'english', question: 'Choose the pronoun: “My brother and I love cricket. ___ play daily.”', options: ['They', 'He', 'We', 'It'], correctIndex: 2, explanation: 'Use “We” for a group including yourself.' },
  { id: 'em-22', subject: 'english', question: 'Choose the pronoun for “the mangoes on the table”:', options: ['It', 'He', 'She', 'They'], correctIndex: 3, explanation: 'Plural nouns are replaced by “They”.' },
  { id: 'em-23', subject: 'english', question: 'Choose the right helping verb: “The birds ___ flying high now.”', options: ['is', 'am', 'are', 'was'], correctIndex: 2, explanation: 'Plural present subject “birds” takes “are”.' },
  { id: 'em-24', subject: 'english', question: 'Choose the right helping verb: “Aarav ___ absent yesterday.”', options: ['is', 'am', 'was', 'were'], correctIndex: 2, explanation: 'Singular past subject “Aarav” takes “was”.' },
  { id: 'em-25', subject: 'english', question: 'Choose the right helping verb: “You ___ very helpful last week.”', options: ['was', 'were', 'is', 'am'], correctIndex: 1, explanation: '“You” always pairs with “were” in the past tense.' },
  { id: 'em-26', subject: 'english', question: 'Choose Simple Present: “Riya ___ to school by bus every day.”', options: ['go', 'goes', 'went', 'will go'], correctIndex: 1, explanation: 'With He/She/It in Simple Present, use “goes”.' },
  { id: 'em-27', subject: 'english', question: 'Choose Simple Past: “He ___ a beautiful poem yesterday.”', options: ['write', 'writes', 'wrote', 'will write'], correctIndex: 2, explanation: 'Simple Past of “write” is “wrote”.' },
  { id: 'em-28', subject: 'english', question: 'Choose Simple Past: “They ___ lunch at 1 PM.”', options: ['eat', 'eats', 'ate', 'will eat'], correctIndex: 2, explanation: 'Simple Past of “eat” is “ate”.' },
  { id: 'em-29', subject: 'english', question: 'Choose Simple Future: “We ___ our garden next Sunday.”', options: ['cleaned', 'clean', 'will clean', 'cleans'], correctIndex: 2, explanation: 'Future tense uses “will + base verb”.' },
  { id: 'em-30', subject: 'english', question: 'In “Students clean the classroom.”, what is the OBJECT?', options: ['Students', 'clean', 'the classroom', 'none'], correctIndex: 2, explanation: '“the classroom” receives the action (Object).' },
  { id: 'em-31', subject: 'english', question: 'In “The cat chased the mouse.”, what is the SUBJECT?', options: ['The cat', 'chased', 'the mouse', 'none'], correctIndex: 0, explanation: '“The cat” performs the action (Subject).' },
  { id: 'em-32', subject: 'english', question: 'Which sentence is punctuated correctly?', options: ['where is your book.', 'Where is your book?', 'where is your book?', 'Where is your book!'], correctIndex: 1, explanation: 'Starts with a capital letter and ends with (?).' },
  { id: 'em-33', subject: 'english', question: 'Which polite phrase asks permission to enter a room?', options: ['Open now!', 'May I come in, please?', 'I come inside.', 'Give me door.'], correctIndex: 1, explanation: '“May I come in, please?” is polite and grammatically correct.' },
];

// ==================== 33 MATHS MEDIUM-LEVEL MCQs ====================
const MATHS_MASTER_MCQS: QuizQuestion[] = [
  { id: 'mmt-1', subject: 'maths', question: 'What is 356 + 279?', options: ['625', '635', '645', '535'], correctIndex: 1, explanation: '356 + 279 = 635.' },
  { id: 'mmt-2', subject: 'maths', question: 'What is 485 + 215?', options: ['690', '700', '710', '600'], correctIndex: 1, explanation: '485 + 215 = 700.' },
  { id: 'mmt-3', subject: 'maths', question: 'What is 128 + 347 + 25?', options: ['490', '500', '510', '495'], correctIndex: 1, explanation: '128 + 347 = 475; 475 + 25 = 500.' },
  { id: 'mmt-4', subject: 'maths', question: 'What is 800 − 346?', options: ['444', '454', '464', '554'], correctIndex: 1, explanation: '800 − 346 = 454.' },
  { id: 'mmt-5', subject: 'maths', question: 'What is 603 − 258?', options: ['345', '355', '365', '335'], correctIndex: 0, explanation: '603 − 258 = 345.' },
  { id: 'mmt-6', subject: 'maths', question: 'What is 1000 − 475?', options: ['515', '525', '535', '625'], correctIndex: 1, explanation: '1000 − 475 = 525.' },
  { id: 'mmt-7', subject: 'maths', question: 'What is 18 × 9?', options: ['152', '162', '172', '168'], correctIndex: 1, explanation: '18 × 9 = 162.' },
  { id: 'mmt-8', subject: 'maths', question: 'What is 14 × 13?', options: ['172', '182', '192', '168'], correctIndex: 1, explanation: '14 × 10 + 14 × 3 = 140 + 42 = 182.' },
  { id: 'mmt-9', subject: 'maths', question: 'What is 15 × 12?', options: ['160', '170', '180', '190'], correctIndex: 2, explanation: '15 × 12 = 180.' },
  { id: 'mmt-10', subject: 'maths', question: 'What is 20 × 17?', options: ['320', '340', '360', '270'], correctIndex: 1, explanation: '20 × 17 = 340.' },
  { id: 'mmt-11', subject: 'maths', question: 'What is 168 ÷ 12?', options: ['12', '13', '14', '15'], correctIndex: 2, explanation: '12 × 14 = 168.' },
  { id: 'mmt-12', subject: 'maths', question: 'In 59 ÷ 8, what are the quotient and remainder?', options: ['Q=7, R=3', 'Q=6, R=11', 'Q=7, R=5', 'Q=8, R=3'], correctIndex: 0, explanation: '8 × 7 = 56; 59 − 56 = 3.' },
  { id: 'mmt-13', subject: 'maths', question: 'What is 225 ÷ 15?', options: ['13', '14', '15', '16'], correctIndex: 2, explanation: '15 × 15 = 225.' },
  { id: 'mmt-14', subject: 'maths', question: 'How many corners does a Hexagon have?', options: ['4', '5', '6', '8'], correctIndex: 2, explanation: 'A hexagon has 6 sides and 6 corners.' },
  { id: 'mmt-15', subject: 'maths', question: 'Which 2D shape has 4 equal sides and 4 right angles?', options: ['Rectangle', 'Triangle', 'Square', 'Pentagon'], correctIndex: 2, explanation: 'A square has 4 equal sides and 4 corners of 90°.' },
  { id: 'mmt-16', subject: 'maths', question: 'What is the total number of sides of a Triangle + a Pentagon?', options: ['7', '8', '9', '6'], correctIndex: 1, explanation: '3 + 5 = 8 sides.' },
  { id: 'mmt-17', subject: 'maths', question: 'How many straight sides does an Oval have?', options: ['0', '1', '2', '4'], correctIndex: 0, explanation: 'An oval is curved with 0 straight sides.' },
  { id: 'mmt-18', subject: 'maths', question: 'How many edges does a Cuboid have?', options: ['6', '8', '10', '12'], correctIndex: 3, explanation: 'A cuboid has 6 faces, 12 edges, and 8 vertices.' },
  { id: 'mmt-19', subject: 'maths', question: 'How many flat circular faces does a Cylinder have?', options: ['0', '1', '2', '3'], correctIndex: 2, explanation: 'A cylinder has 2 flat circular ends and 1 curved face.' },
  { id: 'mmt-20', subject: 'maths', question: 'Which 3D shape looks like a birthday party hat?', options: ['Cylinder', 'Cube', 'Cone', 'Sphere'], correctIndex: 2, explanation: 'A cone has a circular base and 1 top vertex.' },
  { id: 'mmt-21', subject: 'maths', question: 'How many vertices does a Cube have?', options: ['4', '6', '8', '12'], correctIndex: 2, explanation: 'A cube has 8 corners (vertices).' },
  { id: 'mmt-22', subject: 'maths', question: 'Convert 3 km 250 m into metres (m).', options: ['325 m', '3025 m', '3250 m', '3500 m'], correctIndex: 2, explanation: '3000 m + 250 m = 3250 m.' },
  { id: 'mmt-23', subject: 'maths', question: 'How many millimetres are in 12 cm?', options: ['12 mm', '120 mm', '1200 mm', '24 mm'], correctIndex: 1, explanation: '12 × 10 = 120 mm.' },
  { id: 'mmt-24', subject: 'maths', question: 'Convert 5 m 40 cm into centimetres (cm).', options: ['54 cm', '504 cm', '540 cm', '90 cm'], correctIndex: 2, explanation: '500 cm + 40 cm = 540 cm.' },
  { id: 'mmt-25', subject: 'maths', question: 'How many grams are in 3/4 kg?', options: ['250 g', '500 g', '750 g', '800 g'], correctIndex: 2, explanation: '3 × 250 g = 750 g.' },
  { id: 'mmt-26', subject: 'maths', question: 'A bottle holds 2 L 500 ml of juice. How many ml is that?', options: ['250 ml', '2050 ml', '2500 ml', '5200 ml'], correctIndex: 2, explanation: '2000 ml + 500 ml = 2500 ml.' },
  { id: 'mmt-27', subject: 'maths', question: 'How many grams are needed to add to 650 g to make 1 kg?', options: ['250 g', '350 g', '450 g', '300 g'], correctIndex: 1, explanation: '1000 − 650 = 350 g.' },
  { id: 'mmt-28', subject: 'maths', question: 'How many minutes are in 3 hours 20 minutes?', options: ['180 min', '200 min', '220 min', '320 min'], correctIndex: 1, explanation: '180 + 20 = 200 minutes.' },
  { id: 'mmt-29', subject: 'maths', question: 'You buy 3 pens at ₹15 each and pay ₹50. What is the change?', options: ['₹5', '₹10', '₹15', '₹20'], correctIndex: 0, explanation: '3 × ₹15 = ₹45; ₹50 − ₹45 = ₹5.' },
  { id: 'mmt-30', subject: 'maths', question: 'Convert 4 rupees 50 paise into paise.', options: ['45 p', '405 p', '450 p', '540 p'], correctIndex: 2, explanation: '400 p + 50 p = 450 paise.' },
  { id: 'mmt-31', subject: 'maths', question: 'What is 5/9 − 2/9?', options: ['3/18', '3/9', '7/9', '2/9'], correctIndex: 1, explanation: '(5 − 2)/9 = 3/9.' },
  { id: 'mmt-32', subject: 'maths', question: 'Find the perimeter of a rectangle with length 9 cm and breadth 5 cm.', options: ['14 cm', '28 cm', '45 cm', '24 cm'], correctIndex: 1, explanation: '2 × (9 + 5) = 2 × 14 = 28 cm.' },
  { id: 'mmt-33', subject: 'maths', question: 'Find the area of a square whose side is 8 cm.', options: ['16 cm²', '32 cm²', '64 cm²', '72 cm²'], correctIndex: 2, explanation: 'Area = side × side = 8 × 8 = 64 cm².' },
];

export const MASTER_TEST_QUESTIONS: QuizQuestion[] = [
  ...MARATHI_MASTER_MCQS,
  ...ENGLISH_MASTER_MCQS,
  ...MATHS_MASTER_MCQS,
];

export const MASTER_SUBJECT_TOTALS: Record<SubjectId, number> = {
  marathi: MARATHI_MASTER_MCQS.length, // 34
  english: ENGLISH_MASTER_MCQS.length, // 33
  maths: MATHS_MASTER_MCQS.length, // 33
};
