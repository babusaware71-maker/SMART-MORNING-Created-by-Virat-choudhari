import { Language } from '../types';

export interface FixedSongContent {
  heading: string;
  composerNote: string;
  stanzas: string[];
}

export const NATIONAL_ANTHEM_TEXT: Record<Language, FixedSongContent> = {
  mr: {
    heading: 'राष्ट्रगीत — जन गण मन',
    composerNote: 'रचनाकार: गुरुदेव रवींद्रनाथ टागोर',
    stanzas: [
      'जन गण मन अधिनायक जय हे\nभारत भाग्य विधाता।',
      'पंजाब सिंधु गुजरात मराठा\nद्राविड उत्कल बंग।',
      'विंध्य हिमाचल यमुना गंगा\nउच्छल जलधि तरंग।',
      'तव शुभ नामे जागे,\nतव शुभ आशिष मागे,\nगाहे तव जयगाथा।',
      'जन गण मंगलदायक जय हे\nभारत भाग्य विधाता।\nजय हे, जय हे, जय हे,\nजय जय जय जय हे॥',
    ],
  },
  hi: {
    heading: 'राष्ट्रगान — जन गण मन',
    composerNote: 'रचयिता: गुरुदेव रवींद्रनाथ टैगोर',
    stanzas: [
      'जन गण मन अधिनायक जय हे\nभारत भाग्य विधाता।',
      'पंजाब सिंधु गुजरात मराठा\nद्राविड़ उत्कल बंग।',
      'विंध्य हिमाचल यमुना गंगा\nउच्छल जलधि तरंग।',
      'तव शुभ नामे जागे,\nतव शुभ आशिष मागे,\nगाहे तव जयगाथा।',
      'जन गण मंगलदायक जय हे\nभारत भाग्य विधाता।\nजय हे, जय हे, जय हे,\nजय जय जय जय हे॥',
    ],
  },
  en: {
    heading: 'National Anthem — Jana Gana Mana',
    composerNote: 'Composed by Rabindranath Tagore',
    stanzas: [
      'Jana-gana-mana-adhinayaka, jaya he\nBharata-bhagya-vidhata.',
      'Punjab-Sindh-Gujarat-Maratha\nDravida-Utkala-Banga.',
      'Vindhya-Himachala-Yamuna-Ganga\nUchchala-Jaladhi-taranga.',
      'Tava shubha name jage,\nTava shubha asisa mage,\nGahe tava jaya gatha.',
      'Jana-gana-mangala-dayaka jaya he\nBharata-bhagya-vidhata.\nJaya he, jaya he, jaya he,\nJaya jaya jaya, jaya he!',
    ],
  },
};

export const STATE_ANTHEM_TEXT: Record<Language, FixedSongContent> = {
  mr: {
    heading: 'महाराष्ट्र राज्यगीत — गर्जा महाराष्ट्र माझा',
    composerNote: 'गीतकार: राजा बढे',
    stanzas: [
      'जय जय महाराष्ट्र माझा, गर्जा महाराष्ट्र माझा\nजय जय महाराष्ट्र माझा, गर्जा महाराष्ट्र माझा॥',
      'रेवा वरदा, कृष्ण कोयना, भद्रा गोदावरी\nएकपणाचे भरती पाणी मातीच्या घागरी\nभीमथडीच्या तट्टांना या यमुनेचे पाणी पाजा\nजय महाराष्ट्र माझा॥',
      'भीती न आम्हा तुझी मुळी ही गडगडणाऱ्या नभा\nअस्मानाच्या सुलतानीला जवाब देती जीभा\nसह्याद्रीचा सिंह गर्जतो, शिवशंभू राजा\nदरीदरीतून नाद गुंजला महाराष्ट्र माझा॥',
      'काळ्या छातीवरी कोरली अभिमानाची लेणी\nपोलादी मनगटे खेळती खेळ जीवघेणी\nदारिद्र्याच्या उन्हात शिजला, निढळाच्या घामाने भिजला\nदेशगौरवासाठी झिजला\nदिल्लीचेही तख्त राखितो, महाराष्ट्र माझा॥',
    ],
  },
  hi: {
    heading: 'महाराष्ट्र राज्यगीत — गर्जा महाराष्ट्र माझा',
    composerNote: 'गीतकार: राजा बढ़े',
    stanzas: [
      'जय जय महाराष्ट्र माझा, गर्जा महाराष्ट्र माझा\nजय जय महाराष्ट्र माझा, गर्जा महाराष्ट्र माझा॥',
      'रेवा वरदा, कृष्ण कोयना, भद्रा गोदावरी\nएकपणाचे भरती पाणी मातीच्या घागरी\nभीमथडीच्या तट्टांना या यमुनेचे पाणी पाजा\nजय महाराष्ट्र माझा॥',
      'भीती न आम्हा तुझी मुळी ही गडगडणाऱ्या नभा\nअस्मानाच्या सुलतानीला जवाब देती जीभा\nसह्याद्रीचा सिंह गर्जतो, शिवशंभू राजा\nदरीदरीतून नाद गुंजला महाराष्ट्र माझा॥',
      'काळ्या छातीवरी कोरली अभिमानाची लेणी\nपोलादी मनगटे खेळती खेळ जीवघेणी\nदारिद्र्याच्या उन्हात शिजला, निढळाच्या घामाने भिजला\nदेशगौरवासाठी झिजला\nदिल्लीचेही तख्त राखितो, महाराष्ट्र माझा॥',
    ],
  },
  en: {
    heading: 'State Anthem — Garja Maharashtra Maza',
    composerNote: 'Written by Raja Badhe · Official Song of Maharashtra',
    stanzas: [
      'Jaya jaya Maharashtra maza, garja Maharashtra maza\nJaya jaya Maharashtra maza, garja Maharashtra maza.',
      'Reva Varada, Krishna Koyna, Bhadra Godavari\nEkapanache bharati pani matichya ghagari\nBhimathadichya tattanna ya Yamuneche pani paja\nJaya Maharashtra maza.',
      'Bhiti na amha tujhi muli hi gadgadnarya nabha\nAsmanachya sultanila jawab deti jibha\nSahyadricha sinha garjato, Shivshambhu raja\nDaridaritun nad gunjala Maharashtra maza.',
      'Kalya chhativari korali abhimanachi leni\nPoladi mangate khelati khel jivagheni\nDaridryachya unhat shijala, nidhalachya ghamane bhijala\nDeshagauravasathi jhijala\nDillichehi takhta rakhito, Maharashtra maza.',
    ],
  },
};

export const PRAYER_TEXT: Record<Language, FixedSongContent> = {
  mr: {
    heading: 'सकाळची प्रार्थना',
    composerNote: 'दैनिक शालेय प्रार्थना',
    stanzas: [
      'सद्बुद्धी दे आम्हा देवा,\nघडू दे सदैव जनसेवा।\nसत्याचा मार्ग आम्हा दाखवा,\nप्रेमाचा दीप उजळवा॥',
      'आई-वडील आणि गुरूजन,\nयांचे करू आम्ही नमन।\nविद्या, नम्रता आणि शील,\nहेच आमचे खरे धन॥',
      'कोणाचाही न होऊ दे द्वेष,\nमनात राहू दे आनंद विशेष।\nभारतभूमीची सेवा करुनी,\nवाढवू तिचा मान आणि यश॥',
      'हे ईश्वरा, सर्व सुखी होऊ दे,\nसर्वांना उत्तम आरोग्य लाभू दे।\nसुंदर, शांत आणि प्रामाणिक,\nअसे जीवन आम्हा घडू दे॥',
    ],
  },
  hi: {
    heading: 'प्रातःकालीन प्रार्थना',
    composerNote: 'दैनिक विद्यालय प्रार्थना',
    stanzas: [
      'इतनी शक्ति हमें देना दाता,\nमन का विश्वास कमज़ोर हो ना।\nहम चलें नेक रस्ते पे हमसे,\nभूलकर भी कोई भूल हो ना॥',
      'दूर अज्ञान के हों अँधेरे,\nतू हमें ज्ञान की रोशनी दे।\nहर बुराई से बचके रहें हम,\nजितनी भी दे भली ज़िन्दगी दे॥',
      'बैर हो ना किसी का किसी से,\nभावना मन में बदले की हो ना।\nहम न सोचें हमें क्या मिला है,\nहम ये सोचें किया क्या है अर्पण॥',
      'फूल खुशियों के बाँटें सभी को,\nसबका जीवन ही बन जाए मधुबन।\nअपनी करुणा का जल तू बहा दे,\nकर दे पावन हर इक मन का कोना॥',
    ],
  },
  en: {
    heading: 'Morning School Prayer — Thank You God',
    composerNote: 'Classic English Morning Prayer',
    stanzas: [
      'Thank You God for the world so sweet,\nThank You God for the food we eat.\nThank You God for the birds that sing,\nThank You God for everything.',
      'Thank You God for our parents dear,\nFor loving teachers who guide us here.\nHelp us be kind in all we do,\nHonest, gentle, brave, and true.',
      'Bless our school and friends today,\nShow us wisdom along the way.\nFill our hearts with peace and light,\nHelp us always choose the right.',
    ],
  },
};

export const GROUP_SONG_TEXT: Record<Language, FixedSongContent> = {
  mr: {
    heading: 'प्रेरणादायी समूहगीत',
    composerNote: 'एकता आणि देशप्रेम गीत',
    stanzas: [
      'उठा उठा रे नवपिढीच्या वीरांनो,\nनव्या युगाची नवी पहाट ही आली।\nहाती धरा ज्ञानाची मशाल उज्वल,\nउन्नतीची नवी वाट ही दिसली॥',
      'श्रम करूया, ध्यास धरूया,\nघडवूया सुंदर देश आपुला।\nजात-पात आणि भेद विसरुनी,\nजुळवूया प्रेमाचा हा धागा भला॥',
      'झाडे लावू, पाणी वाचवू,\nस्वच्छ ठेवूया शाळा आणि गाव।\nसत्याचा ध्वज उंच फडकवू,\nजगात गाजू दे भारताचे नाव॥',
    ],
  },
  hi: {
    heading: 'प्रेरणादायक समूहगीत',
    composerNote: 'एकता और देशभक्ति गीत',
    stanzas: [
      'हम होंगे कामयाब, हम होंगे कामयाब,\nहम होंगे कामयाब एक दिन।\nहो हो मन में है विश्वास, पूरा है विश्वास,\nहम होंगे कामयाब एक दिन॥',
      'होगी शांति चारों ओर, होगी शांति चारों ओर,\nहोगी शांति चारों ओर एक दिन।\nहो हो मन में है विश्वास, पूरा है विश्वास,\nहोगी शांति चारों ओर एक दिन॥',
      'हम चलेंगे साथ-साथ, डाल हाथों में हाथ,\nहम चलेंगे साथ-साथ एक दिन।\nनहीं डर किसी का आज, नहीं डर किसी का आज,\nहम होंगे कामयाब एक दिन॥',
    ],
  },
  en: {
    heading: 'Inspirational Group Song',
    composerNote: 'Song of Unity & Courage',
    stanzas: [
      'We shall overcome, we shall overcome,\nWe shall overcome some day.\nOh, deep in my heart, I do believe,\nWe shall overcome some day.',
      'We will walk hand in hand, we will walk hand in hand,\nWe will walk hand in hand some day.\nOh, deep in my heart, I do believe,\nWe shall overcome some day.',
      'We shall live in peace, we shall live in peace,\nWe shall live in peace some day.\nOh, deep in my heart, I do believe,\nWe shall overcome some day.',
    ],
  },
};

export const PASAYDAN_TEXT: Record<Language, FixedSongContent> = {
  mr: {
    heading: 'पसायदान',
    composerNote: 'रचनाकार: संत ज्ञानेश्वर महाराज',
    stanzas: [
      'आता विश्वात्मके देवे । येणे वाग्यज्ञे तोषावे ।\nतोषोनि मज द्यावे । पसायदान हे ॥१॥',
      'जे खळांची व्यंकटी सांडो । तया सत्कर्मी रती वाढो ।\nभूतां परस्परे पडो । मैत्र जीवांचे ॥२॥',
      'दुरितांचे तिमिर जावो । विश्व स्वधर्म सूर्ये पाहो ।\nजो जे वांच्छील तो ते लाहो । प्राणिजात ॥३॥',
      'वर्षत सकळ मंगळी । ईश्वरनिष्ठांची मांदियाळी ।\nअनवरत भूमंडळी । भेटतु भूता ॥४॥',
      'चला कल्पतरूंचे आरव । चेतना चिंतामणींचे गाव ।\nबोलते जे अर्णव । पीयूषाचे ॥५॥',
      'चंद्रमे जे अलांछन । मार्तंड जे तापहीन ।\nते सर्वांही सदा सज्जन । सोयरे होतु ॥६॥',
      'किंबहुना सर्व सुखी । पूर्ण होऊनि तिहीं लोकी ।\nभजिजो आदिपुरुखी । अखंडित ॥७॥',
      'आणि ग्रंथोपजीविये । विशेषी लोकी इये ।\nदृष्टादृष्ट विजयें । होआवे जी ॥८॥',
      'येथ म्हणे श्री विश्वेश्वराओ । हा होईल दान पसावो ।\nयेणे वरे ज्ञानदेवो । सुखिया झाला ॥९॥',
    ],
  },
  hi: {
    heading: 'पसायदान',
    composerNote: 'रचयिता: संत ज्ञानेश्वर महाराज',
    stanzas: [
      'आता विश्वात्मके देवे । येणे वाग्यज्ञे तोषावे ।\nतोषोनि मज द्यावे । पसायदान हे ॥१॥',
      'जे खळांची व्यंकटी सांडो । तया सत्कर्मी रती वाढो ।\nभूतां परस्परे पडो । मैत्र जीवांचे ॥२॥',
      'दुरितांचे तिमिर जावो । विश्व स्वधर्म सूर्ये पाहो ।\nजो जे वांच्छील तो ते लाहो । प्राणिजात ॥३॥',
      'वर्षत सकळ मंगळी । ईश्वरनिष्ठांची मांदियाळी ।\nअनवरत भूमंडळी । भेटतु भूता ॥४॥',
      'चला कल्पतरूंचे आरव । चेतना चिंतामणींचे गाव ।\nबोलते जे अर्णव । पीयूषाचे ॥५॥',
      'चंद्रमे जे अलांछन । मार्तंड जे तापहीन ।\nते सर्वांही सदा सज्जन । सोयरे होतु ॥६॥',
      'किंबहुना सर्व सुखी । पूर्ण होऊनि तिहीं लोकी ।\nभजिजो आदिपुरुखी । अखंडित ॥७॥',
      'आणि ग्रंथोपजीविये । विशेषी लोकी इये ।\nदृष्टादृष्ट विजयें । होआवे जी ॥८॥',
      'येथ म्हणे श्री विश्वेश्वराओ । हा होईल दान पसावो ।\nयेणे वरे ज्ञानदेवो । सुखिया झाला ॥९॥',
    ],
  },
  en: {
    heading: 'Pasaydan (Universal Prayer)',
    composerNote: 'Composed by Sant Dnyaneshwar Maharaj',
    stanzas: [
      'Aata vishwatmake deve, yene wagyajne toshave\nToshoni maja dyave, Pasaydan he.',
      'Je khalanchi vyankati sando, taya satkarmi rati wadho\nBhuta paraspere pado, maitra jivanche.',
      'Duritanche timir jao, vishwa swadharma surye paho\nJo je wanchhil to te laho, pranijata.',
      'Varshat sakal mangali, Ishwar-nishtanchi mandiyali\nAnavarat bhumandali, bhetatu bhuta.',
      'Chala kalpatarunche aarav, chetana chintamaninche gaav\nBolate je arnav, piyushache.',
      'Chandrame je alanchhan, martanda je tapahin\nTe sarvahi sada sajjan, soyare hotu.',
      'Kimbahuna sarva sukhi, purna houni tihi loki\nBhajijo aadipurukhi, akhandit.',
      'Aani granthopajiviye, visheshi loki iye\nDrishtadrishta vijaye, hoave ji.',
      'Yeth mhane Shri Vishweshwarao, ha hoil daan pasavo\nYene vare Dnyandevo, sukhiya zala.',
    ],
  },
};
