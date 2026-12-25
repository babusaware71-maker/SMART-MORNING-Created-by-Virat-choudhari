import { AssemblyItemId, Language } from '../types';

export interface UiCopy {
  appSubtitle: string;
  lockedNote: string;
  tickerMessages: string[];
  home: string;
  history: string;
  back: string;
  close: string;
  startAssembly: string;
  groupSection: string;
  timeTable: string;
  gradesLabel: string;
  step1Title: string;
  step1Subtitle: string;
  selectDateLabel: string;
  selectDayLabel: string;
  nextChooseLang: string;
  step2Title: string;
  step2Subtitle: string;
  openAssemblyMenu: string;
  preparingAssembly: string;
  preparingSubtitle: string;
  logButton: string;
  loggedButton: string;
  completedOfTen: string;
  assemblyItems: Record<AssemblyItemId, { title: string; subtitle: string }>;
  watchVideo: string;
  markCompleted: string;
  completedBadge: string;
  readOnlyLabel: string;
  moralLabel: string;
  meaningLabel: string;
  answerLabel: string;
  showAnswer: string;
  hideAnswer: string;
  revealAll: string;
  hideAll: string;
  specialDayHighlights: string;
  historicalEvents: string;
  historyTitle: string;
  historySubtitle: string;
  clearHistory: string;
  confirmClearPrompt: string;
  confirmYes: string;
  confirmCancel: string;
  noHistory: string;
  noHistorySub: string;
  openSession: string;
  itemsCompletedShort: string;
  housesTitle: string;
  housesSubtitle: string;
  timetableTitle: string;
  timetableSubtitle: string;
  timeCol: string;
  activityCol: string;
  houseCol: string;
  daysFull: string[];
  daysShort: string[];
  langNames: Record<Language, string>;
  chimesLabel: string;
  playChimes: string;
  pauseChimes: string;
  muteChimes: string;
  unmuteChimes: string;
  sundayNote: string;
  fontSmaller: string;
  fontLarger: string;
  totalDurationLabel: string;
  createdByLabel: string;
  groupStudyBrand: string;
  historyTabTests: string;
  historyTabAssembly: string;
  testHistoryLockedNote: string;
  noTestHistory: string;
  noTestHistorySub: string;
  scoreLabel: string;
  timeTakenLabel: string;
  tabSwitchNote: string;
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    appSubtitle: 'Daily School Assembly Companion · Grades 1 to 12',
    lockedNote: 'Ready-to-present read-only edition',
    tickerMessages: [
      'A bright morning begins with a grateful heart and a calm mind.',
      'Stand tall, smile wide, and welcome every day with discipline.',
      'Small daily habits create extraordinary futures.',
      'Respect teachers, help friends, and keep your school shining clean.',
      'Twenty focused minutes every morning shape a joyful school day.',
    ],
    home: 'Home',
    history: 'History',
    back: 'Back',
    close: 'Close',
    startAssembly: 'Start Assembly',
    groupSection: 'Group Section',
    timeTable: 'Time Table',
    gradesLabel: 'Grades 1 to 12 · 07:45 AM – 08:05 AM',
    step1Title: 'Step 1: Date & Day',
    step1Subtitle: 'Pick the assembly date and confirm the weekday.',
    selectDateLabel: 'Assembly Date',
    selectDayLabel: 'Day of the Week',
    nextChooseLang: 'Next',
    step2Title: 'Step 2: Choose Language',
    step2Subtitle: 'Every item will be presented strictly in your selected language.',
    openAssemblyMenu: 'Open Menu',
    preparingAssembly: 'Preparing Assembly...',
    preparingSubtitle: 'Loading special day highlights, proverbs, story, and GK.',
    logButton: 'Log',
    loggedButton: 'Logged',
    completedOfTen: 'completed',
    assemblyItems: {
      'national-anthem': { title: 'National Anthem', subtitle: 'Fixed lyrics & video' },
      'state-anthem': { title: 'State Anthem', subtitle: 'Maharashtra state song' },
      prayer: { title: 'Prayer', subtitle: 'Morning prayer & video' },
      'special-day': { title: 'Special Day', subtitle: 'Date-wise events' },
      thought: { title: 'Thought of the Day', subtitle: 'Daily inspiration' },
      proverbs: { title: 'Proverbs', subtitle: 'Five timeless sayings' },
      story: { title: 'Moral Story', subtitle: 'Short story with moral' },
      gk: { title: 'General Knowledge', subtitle: 'Seven quiz questions' },
      'group-song': { title: 'Group Song', subtitle: 'Day-wise song & lyrics' },
      pasaydan: { title: 'Pasaydan', subtitle: 'Closing prayer & video' },
    },
    watchVideo: 'Watch Video',
    markCompleted: 'Mark Done',
    completedBadge: 'Completed',
    readOnlyLabel: 'Read-only',
    moralLabel: 'Moral of the Story',
    meaningLabel: 'Meaning',
    answerLabel: 'Answer',
    showAnswer: 'Show',
    hideAnswer: 'Hide',
    revealAll: 'Show All',
    hideAll: 'Hide All',
    specialDayHighlights: 'Key Observance',
    historicalEvents: 'On This Day in History',
    historyTitle: 'Assembly History',
    historySubtitle: 'Recent logged morning assemblies saved on this device.',
    clearHistory: 'Clear',
    confirmClearPrompt: 'Clear all saved assembly records?',
    confirmYes: 'Yes, Clear',
    confirmCancel: 'Cancel',
    noHistory: 'No assemblies logged yet',
    noHistorySub: 'Open an assembly menu and press Log to record the session.',
    openSession: 'Open',
    itemsCompletedShort: 'done',
    housesTitle: 'School Houses & Duties',
    housesSubtitle: 'Fixed read-only responsibility chart for Grades 1 to 12.',
    timetableTitle: 'Daily Assembly Time Table',
    timetableSubtitle: '07:45 AM – 08:05 AM · Fixed 20-minute schedule.',
    timeCol: 'Time',
    activityCol: 'Activity',
    houseCol: 'House',
    daysFull: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    langNames: { mr: 'मराठी', hi: 'हिंदी', en: 'English' },
    chimesLabel: 'Music',
    playChimes: 'Play peaceful instrumental music',
    pauseChimes: 'Pause instrumental music',
    muteChimes: 'Mute music',
    unmuteChimes: 'Unmute music',
    sundayNote: 'Sunday uses Monday’s prayer and group song selection.',
    fontSmaller: 'Decrease text size',
    fontLarger: 'Increase text size',
    totalDurationLabel: '20 minutes',
    createdByLabel: 'Created by Virat',
    groupStudyBrand: 'SMART MORNING — Group Study',
    historyTabTests: 'Weekly Tests',
    historyTabAssembly: 'Assembly Log',
    testHistoryLockedNote: 'Read-only exam record — past scores cannot be edited or deleted.',
    noTestHistory: 'No weekly tests completed yet',
    noTestHistorySub: 'Open any subject in Group Study and tap Ready for the Test to take a locked weekly exam.',
    scoreLabel: 'Score',
    timeTakenLabel: 'Time Taken',
    tabSwitchNote: 'Tab switches',
  },
  mr: {
    appSubtitle: 'दैनिक शालेय परिपाठ मार्गदर्शिका · इयत्ता १ ते १२',
    lockedNote: 'थेट सादर करण्यासाठी स्थिर वाचन आवृत्ती',
    tickerMessages: [
      'आनंदी सकाळची सुरुवात कृतज्ञ मनाने आणि शांत चित्ताने होते.',
      'शिस्त, प्रामाणिकपणा आणि आदर हीच खऱ्या विद्यार्थ्याची ओळख आहे.',
      'दररोजचे छोटे चांगले प्रयत्न उज्ज्वल भविष्य घडवतात.',
      'शिक्षकांचा आदर करा, मित्रांना मदत करा आणि शाळा स्वच्छ ठेवा.',
      'सकाळची वीस मिनिटे संपूर्ण दिवसात नवीन उत्साह भरतात.',
    ],
    home: 'मुख्यपृष्ठ',
    history: 'नोंदी',
    back: 'मागे',
    close: 'बंद करा',
    startAssembly: 'परिपाठ सुरू करा',
    groupSection: 'गट विभाग',
    timeTable: 'वेळापत्रक',
    gradesLabel: 'इयत्ता १ ते १२ · सकाळी ०७:४५ – ०८:०५',
    step1Title: 'टप्पा १: दिनांक व वार निवडा',
    step1Subtitle: 'परिपाठाचा दिनांक निवडा आणि वार तपासा.',
    selectDateLabel: 'परिपाठ दिनांक',
    selectDayLabel: 'आठवड्याचा वार',
    nextChooseLang: 'पुढे',
    step2Title: 'टप्पा २: भाषा निवडा',
    step2Subtitle: 'संपूर्ण परिपाठ केवळ निवडलेल्या भाषेतच दिसेल.',
    openAssemblyMenu: 'सूची उघडा',
    preparingAssembly: 'परिपाठ तयार होत आहे...',
    preparingSubtitle: 'आजचा दिनविशेष, सुविचार, म्हणी, बोधकथा आणि सामान्य ज्ञान जुळवत आहे.',
    logButton: 'नोंदवा',
    loggedButton: 'नोंदवले',
    completedOfTen: 'पूर्ण',
    assemblyItems: {
      'national-anthem': { title: 'राष्ट्रगीत', subtitle: 'स्थिर गीत व व्हिडिओ' },
      'state-anthem': { title: 'राज्यगीत', subtitle: 'गर्जा महाराष्ट्र माझा' },
      prayer: { title: 'प्रार्थना', subtitle: 'वारानुसार प्रार्थना व्हिडिओ' },
      'special-day': { title: 'दिनविशेष', subtitle: 'दिनांकानुसार विशेष घटना' },
      thought: { title: 'सुविचार', subtitle: 'प्रेरणादायी विचार' },
      proverbs: { title: 'म्हणी', subtitle: 'अर्थासह पाच म्हणी' },
      story: { title: 'बोधकथा', subtitle: 'तात्पर्यासह सुंदर कथा' },
      gk: { title: 'सामान्य ज्ञान', subtitle: 'सात प्रश्न व उत्तरे' },
      'group-song': { title: 'समूहगीत', subtitle: 'वारानुसार गीत व व्हिडिओ' },
      pasaydan: { title: 'पसायदान', subtitle: 'संत ज्ञानेश्वर रचना' },
    },
    watchVideo: 'व्हिडिओ पहा',
    markCompleted: 'पूर्ण झाले',
    completedBadge: 'पूर्ण',
    readOnlyLabel: 'केवळ वाचन',
    moralLabel: 'तात्पर्य',
    meaningLabel: 'अर्थ',
    answerLabel: 'उत्तर',
    showAnswer: 'उत्तर पहा',
    hideAnswer: 'लपवा',
    revealAll: 'सर्व उत्तरे',
    hideAll: 'लपवा',
    specialDayHighlights: 'आजचे विशेष महत्त्व',
    historicalEvents: 'इतिहासातील महत्त्वाच्या घटना',
    historyTitle: 'परिपाठ नोंदी',
    historySubtitle: 'या उपकरणावर जतन केलेल्या मागील परिपाठांच्या नोंदी.',
    clearHistory: 'पुसा',
    confirmClearPrompt: 'सर्व परिपाठ नोंदी पुसायच्या का?',
    confirmYes: 'होय, पुसा',
    confirmCancel: 'रद्द करा',
    noHistory: 'अद्याप कोणतीही नोंद नाही',
    noHistorySub: 'परिपाठ सूची उघडून नोंदवा बटणावर क्लिक करा.',
    openSession: 'उघडा',
    itemsCompletedShort: 'पूर्ण',
    housesTitle: 'शालेय गट व जबाबदाऱ्या',
    housesSubtitle: 'इयत्ता १ ते १२ साठी स्थिर आणि सुरक्षित गट वाटप.',
    timetableTitle: 'दैनिक परिपाठ वेळापत्रक',
    timetableSubtitle: 'सकाळी ०७:४५ – ०८:०५ · स्थिर २० मिनिटांचे नियोजन.',
    timeCol: 'वेळ',
    activityCol: 'उपक्रम',
    houseCol: 'गट',
    daysFull: ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
    daysShort: ['रवि', 'सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    langNames: { mr: 'मराठी', hi: 'हिंदी', en: 'इंग्रजी' },
    chimesLabel: 'संगीत',
    playChimes: 'शांत वाद्यसंगीत सुरू करा',
    pauseChimes: 'संगीत थांबवा',
    muteChimes: 'आवाज बंद करा',
    unmuteChimes: 'आवाज सुरू करा',
    sundayNote: 'रविवारसाठी सोमवारची प्रार्थना व समूहगीत व्हिडिओ जोडले आहेत.',
    fontSmaller: 'अक्षरे लहान करा',
    fontLarger: 'अक्षरे मोठी करा',
    totalDurationLabel: '२० मिनिटे',
    createdByLabel: 'निर्मिती व संकल्पना: विराट',
    groupStudyBrand: 'SMART MORNING — गट अभ्यास',
    historyTabTests: 'साप्ताहिक टेस्ट नोंदी',
    historyTabAssembly: 'परिपाठ नोंदी',
    testHistoryLockedNote: 'स्थिर परीक्षा नोंद — मागील गुण बदलता किंवा पुसता येत नाहीत.',
    noTestHistory: 'अद्याप कोणतीही साप्ताहिक टेस्ट दिलेली नाही',
    noTestHistorySub: 'गट अभ्यासातून कोणताही विषय उघडा आणि टेस्टसाठी तयार बटण दाबा.',
    scoreLabel: 'गुण',
    timeTakenLabel: 'लागलेला वेळ',
    tabSwitchNote: 'टॅब बदल',
  },
  hi: {
    appSubtitle: 'दैनिक विद्यालय प्रार्थना सभा मार्गदर्शिका · कक्षा १ से १२',
    lockedNote: 'सीधे प्रस्तुति हेतु सुरक्षित पठन संस्करण',
    tickerMessages: [
      'शुभ सुबह की शुरुआत शांत मन और कृतज्ञ हृदय से होती है।',
      'अनुशासन, सत्य और विनम्रता विद्यार्थी की सबसे बड़ी शक्ति हैं।',
      'प्रतिदिन के छोटे अच्छे प्रयास उज्ज्वल भविष्य बनाते हैं।',
      'शिक्षकों का सम्मान करें, मित्रों की सहायता करें और विद्यालय स्वच्छ रखें।',
      'सुबह के बीस मिनट पूरे दिन में नया उत्साह और ऊर्जा भरते हैं।',
    ],
    home: 'मुख्यपृष्ठ',
    history: 'इतिहास',
    back: 'पीछे',
    close: 'बंद करें',
    startAssembly: 'सभा शुरू करें',
    groupSection: 'सदन विभाग',
    timeTable: 'समय सारिणी',
    gradesLabel: 'कक्षा १ से १२ · प्रातः ०७:४५ – ०८:०५',
    step1Title: 'चरण १: तिथि और वार चुनें',
    step1Subtitle: 'प्रार्थना सभा की तिथि चुनें और दिन की पुष्टि करें।',
    selectDateLabel: 'सभा तिथि',
    selectDayLabel: 'सप्ताह का दिन',
    nextChooseLang: 'आगे',
    step2Title: 'चरण २: भाषा चुनें',
    step2Subtitle: 'पूरी सामग्री केवल चुनी गई भाषा में ही प्रदर्शित होगी।',
    openAssemblyMenu: 'सूची खोलें',
    preparingAssembly: 'सभा तैयार हो रही है...',
    preparingSubtitle: 'आज का दिन विशेष, सुविचार, कहावतें, बोधकथा और सामान्य ज्ञान जुटा रहे हैं।',
    logButton: 'दर्ज करें',
    loggedButton: 'दर्ज हुआ',
    completedOfTen: 'पूर्ण',
    assemblyItems: {
      'national-anthem': { title: 'राष्ट्रगान', subtitle: 'स्थिर बोल एवं वीडियो' },
      'state-anthem': { title: 'राज्यगीत', subtitle: 'महाराष्ट्र राज्यगीत' },
      prayer: { title: 'प्रार्थना', subtitle: 'वारानुसार प्रार्थना वीडियो' },
      'special-day': { title: 'दिन विशेष', subtitle: 'तिथिवार प्रमुख घटनाएँ' },
      thought: { title: 'सुविचार', subtitle: 'दैनिक प्रेरक विचार' },
      proverbs: { title: 'कहावतें', subtitle: 'अर्थ सहित पाँच कहावतें' },
      story: { title: 'बोधकथा', subtitle: 'सीख सहित प्रेरणादायक कहानी' },
      gk: { title: 'सामान्य ज्ञान', subtitle: 'सात प्रश्न और उत्तर' },
      'group-song': { title: 'समूहगीत', subtitle: 'वारानुसार गीत एवं वीडियो' },
      pasaydan: { title: 'पसायदान', subtitle: 'संत ज्ञानेश्वर की प्रार्थना' },
    },
    watchVideo: 'वीडियो देखें',
    markCompleted: 'पूर्ण हुआ',
    completedBadge: 'पूर्ण',
    readOnlyLabel: 'केवल पठन',
    moralLabel: 'कहानी की सीख',
    meaningLabel: 'अर्थ',
    answerLabel: 'उत्तर',
    showAnswer: 'उत्तर देखें',
    hideAnswer: 'छिपाएँ',
    revealAll: 'सभी उत्तर',
    hideAll: 'छिपाएँ',
    specialDayHighlights: 'आज का विशेष महत्व',
    historicalEvents: 'इतिहास में आज का दिन',
    historyTitle: 'सभा इतिहास',
    historySubtitle: 'इस उपकरण पर सहेजे गए पिछले प्रार्थना सभा सत्र।',
    clearHistory: 'साफ़ करें',
    confirmClearPrompt: 'क्या सभी दर्ज सभा सत्र हटाएँ?',
    confirmYes: 'हाँ, हटाएँ',
    confirmCancel: 'रद्द करें',
    noHistory: 'अभी कोई सत्र दर्ज नहीं है',
    noHistorySub: 'सभा सूची खोलकर दर्ज करें बटन दबाएँ।',
    openSession: 'खोलें',
    itemsCompletedShort: 'पूर्ण',
    housesTitle: 'विद्यालय सदन और दायित्व',
    housesSubtitle: 'कक्षा १ से १२ के लिए स्थिर और सुरक्षित कार्य विभाजन।',
    timetableTitle: 'दैनिक प्रार्थना सभा समय सारिणी',
    timetableSubtitle: 'प्रातः ०७:४५ – ०८:०५ · स्थिर २० मिनट की रूपरेखा।',
    timeCol: 'समय',
    activityCol: 'गतिविधि',
    houseCol: 'सदन',
    daysFull: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'],
    daysShort: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    langNames: { mr: 'मराठी', hi: 'हिंदी', en: 'अंग्रेज़ी' },
    chimesLabel: 'संगीत',
    playChimes: 'शांत वाद्य संगीत चलाएँ',
    pauseChimes: 'संगीत रोकें',
    muteChimes: 'ध्वनि बंद करें',
    unmuteChimes: 'ध्वनि चालू करें',
    sundayNote: 'रविवार के लिए सोमवार की प्रार्थना और समूहगीत वीडियो शामिल हैं।',
    fontSmaller: 'अक्षर छोटे करें',
    fontLarger: 'अक्षर बड़े करें',
    totalDurationLabel: '२० मिनट',
    createdByLabel: 'निर्माण एवं संकल्पना: विराट',
    groupStudyBrand: 'SMART MORNING — समूह अध्ययन',
    historyTabTests: 'साप्ताहिक टेस्ट रिकॉर्ड',
    historyTabAssembly: 'सभा इतिहास',
    testHistoryLockedNote: 'सुरक्षित परीक्षा रिकॉर्ड — पुराने अंक बदले या हटाए नहीं जा सकते।',
    noTestHistory: 'अभी कोई साप्ताहिक टेस्ट नहीं दिया गया है',
    noTestHistorySub: 'समूह अध्ययन में कोई भी विषय खोलें और टेस्ट के लिए तैयार बटन दबाएँ।',
    scoreLabel: 'अंक',
    timeTakenLabel: 'लिया गया समय',
    tabSwitchNote: 'टैब बदलाव',
  },
};

