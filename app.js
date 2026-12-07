(() => {
  'use strict';
  const D = GrammarQuestData;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const STORAGE_KEY = 'grammarquest-v1';
  const todayKey = () => new Date().toLocaleDateString('en-CA');
  const yesterdayKey = () => { const d=new Date(); d.setDate(d.getDate()-1); return d.toLocaleDateString('en-CA'); };
  const dateSeed = () => Number(todayKey().replaceAll('-',''));
  const defaultState = () => ({xp:0,completed:[],attempts:0,correct:0,streak:0,lastActive:null,answeredKeys:[],dailyDone:null,dailyCorrect:false,dailyPracticeDate:null,dailyPracticeCount:0,dailyPracticeCorrect:0,profile:'Grammar learner',bestRun:0,currentRun:0,earnedBadges:[],gameWins:0,sessionAnswers:0,speechPracticeDate:null,speechPhrasesToday:[]});
  let state = loadState();
  let language = 'en';
  let currentLesson = null;
  let activeFilter = 'all';
  let practiceSet = [];
  let practiceIndex = 0;
  let practiceAnswered = false;
  let selectedDaily = null;
  let activeGame = null;
  let gameIndex = 0;
  let recognition = null;
  let selectedPhraseIndex = 0;
  let voices = [];

  function loadState(){
    try { return {...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')}; }
    catch { return defaultState(); }
  }
  function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function text(en, as){ return language==='as' ? (as || en) : en; }
  function ui(key){ return (I18N[language] && I18N[language][key]) || I18N.en[key] || key; }
  function escapeHTML(value){ return String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
  function showToast(message, icon='✦'){
    const node=document.createElement('div'); node.className='toast'; node.innerHTML=`<span>${icon}</span><div>${escapeHTML(message)}</div>`; $('#toastRegion').append(node); setTimeout(()=>node.classList.add('visible'),10); setTimeout(()=>{node.classList.remove('visible');setTimeout(()=>node.remove(),300);},2800);
  }
  function award(points, message){
    state.xp += points; recordActivity(); save(); renderStats(); checkBadges();
    showToast(`${message || ui('wellDone')} +${points} XP`,'✦');
  }
  function recordActivity(){
    const today=todayKey();
    if(state.lastActive!==today){
      state.streak = state.lastActive===yesterdayKey() ? state.streak+1 : 1;
      state.lastActive=today;
    }
    if(state.dailyPracticeDate!==today){state.dailyPracticeDate=today;state.dailyPracticeCount=0;state.dailyPracticeCorrect=0;}
  }
  function countForAccuracy(){ return state.attempts ? Math.round(state.correct/state.attempts*100) : null; }
  function checkBadges(){
    const earned=[];
    D.badges.forEach(b=>{if(b.test(state)&&!state.earnedBadges.includes(b.id)){state.earnedBadges.push(b.id);earned.push(b);}});
    if(earned.length){save(); earned.forEach(b=>showToast(`${text(b.name,b.asName)} ${ui('badgeUnlocked')}`,'🏅'));}
    renderBadgePreview();
  }
  function formatDate(){return new Intl.DateTimeFormat(language==='as'?'as-IN':'en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());}

  const I18N = {
    en:{workspace:'WORKSPACE',dashboard:'Dashboard',learningPath:'Learning path',dailyPractice:'Daily practice',grammarGames:'Grammar games',speakingLab:'Speaking lab',yourLearning:'YOUR LEARNING',courseProgress:'Course progress',of:'of',lessonsCompleted:'lessons completed',keepShowingUp:'Keep showing up!',personalJourney:'Your learning journey',totalXP:'TOTAL XP',currentStreak:'CURRENT STREAK',yourPersonalLanguageStudio:'YOUR PERSONAL LANGUAGE STUDIO',dashboardIntro:'Build clear, confident English — one small win at a time.',todaysJourney:"TODAY'S JOURNEY",heroTitle:'A little practice.<br> A lot of progress.',heroBody:'Your next confident sentence is only a lesson away. Keep your momentum going.',continueLearning:'Continue learning',lessonsDone:'lessons done',earnedSoFar:'earned so far',totalExperience:'Total experience',everyAnswerCounts:'Every answer counts',dayStreak:'Day streak',practiceDaily:'Practice daily to grow',lessonsMastered:'Lessons mastered',steadyProgress:'Steady progress wins',quizAccuracy:'Quiz accuracy',keepLearning:'Keep learning to improve',PICK_UP_WHERE_YOU_LEFT_OFF:'PICK UP WHERE YOU LEFT OFF',continueYourJourney:'Continue your journey',viewAll:'View all',A_FRESH_CHALLENGE:'A FRESH CHALLENGE',dailyChallenge:'Daily challenge',oneQuestionToKeepYouSharp:'One question to keep you sharp',checkAnswer:'Check answer',YOUR_OVERVIEW:'YOUR OVERVIEW',learningProgress:'Learning progress',allTime:'ALL TIME',complete:'complete',completed:'Completed',remaining:'Remaining',smallStepsBigResults:'Small steps lead to big results.',MILESTONES:'MILESTONES',yourBadges:'Your badges',seeAll:'See all',learnEveryDay:'Learn a little. Grow every day.',madeForCuriousMinds:'Made for curious minds, at every age.',YOUR_LEARNING_PATH:'YOUR LEARNING PATH',buildYourFoundation:'Build your foundation.',learnIntro:'A clear, step-by-step route from the basics to confident, expressive English.',courseComplete:'course complete',allTopics:'All topics',foundations:'Foundations',intermediate:'Intermediate',advanced:'Advanced',backToLearningPath:'Back to learning path',BUILD_A_DAILY_HABIT:'BUILD A DAILY HABIT',practiceMakesProgress:'Practice makes progress.',practiceIntro:'Short, focused sessions help grammar become second nature.',YOUR_DAILY_GOAL:'YOUR DAILY GOAL',tenMinutesBetterEnglish:'10 minutes to better English',practiceHeroText:'Answer a fresh set of questions across grammar topics. Your daily effort builds your streak.',answered:'answered',MIXED_GRAMMAR_SET:'MIXED GRAMMAR SET',todaysPractice:"Today's practice",STUDY_SMARTER:'STUDY SMARTER',aGoodHabit:'A good habit beats a long session.',tipOne:'Read the full sentence before choosing an answer.',tipTwo:'Notice the subject and the verb. They work as a team.',tipThree:'Review mistakes. They show you what to learn next.',tipNote:'Consistency is more powerful than perfection.',PLAY_TO_LEARN:'PLAY TO LEARN',makeGrammarPlayful:'Make grammar playful.',gamesIntro:'Train your grammar instincts with quick games and friendly challenges.',QUICK_CHALLENGE:'QUICK CHALLENGE',sentenceRescue:'Sentence Rescue',sentenceRescueDesc:'Spot the grammar mistake and rescue the sentence before time runs out.',playNow:'Play now',WORD_CLASS_GAME:'WORD CLASS GAME',wordDetective:'Word Detective',wordDetectiveDesc:'Identify the part of speech and sharpen your word knowledge.',startGame:'Start game',SENTENCE_BUILDER:'SENTENCE BUILDER',sentenceBuilder:'Sentence Builder',sentenceBuilderDesc:'Put mixed-up words in the right order to make a clear sentence.',SPEAK_WITH_CONFIDENCE:'SPEAK WITH CONFIDENCE',findYourVoice:'Find your voice.',speakingIntro:'Listen, repeat, and practise clear English in a supportive space.',PRONUNCIATION_STUDIO:'PRONUNCIATION STUDIO',READY_TO_PRACTISE:'READY TO PRACTISE',TODAYS_PHRASE:"TODAY'S PHRASE",listenToPhrase:'Listen to phrase',startSpeaking:'Start speaking',yourSpeechWillAppear:'Your recognised speech will appear here.',voice:'Voice',speed:'Speed',HOW_TO_PRACTISE:'HOW TO PRACTISE',listenRepeatImprove:'Listen. Repeat. Improve.',listenCarefully:'Listen carefully',listenCarefullyDesc:'Hear the sentence at a comfortable pace.',speakClearly:'Speak clearly',speakClearlyDesc:'Repeat the phrase naturally, not too quickly.',reviewYourAttempt:'Review your attempt',reviewYourAttemptDesc:'Compare the words and try again.',speechBrowserNote:'Speech recognition depends on your browser and microphone permissions. Chrome or Edge usually offers the best support.',PRACTISE_IN_SMALL_STEPS:'PRACTISE IN SMALL STEPS',morePracticePhrases:'More practice phrases',CELEBRATE_YOUR_PROGRESS:'CELEBRATE YOUR PROGRESS',everyMilestoneMatters:'Every milestone matters.',badgesIntro:'Earn badges by showing up, practising consistently, and mastering new skills.',backToDashboard:'Back to dashboard',MAKE_IT_YOURS:'MAKE IT YOURS',yourLearningProfile:'Your learning profile',displayName:'Display name',cancel:'Cancel',saveProfile:'Save profile',wellDone:'Well done!',badgeUnlocked:'badge unlocked',beginLesson:'Begin lesson',resumeLesson:'Resume lesson',completedLabel:'COMPLETED',lesson:'Lesson',min:'min',readLesson:'LEARN THE CONCEPTS',keyRules:'Key rules',examples:'Examples',quickCheck:'QUICK CHECK',testYourUnderstanding:'Test your understanding',markComplete:'Mark lesson complete',lessonCompleted:'Lesson completed',correct:'Correct!',notQuite:'Not quite — try again.',nextQuestion:'Next question',tryAgain:'Try again',finishPractice:'Finish practice',practiceComplete:'Practice complete!',practiceCompleteText:'You completed today’s five-question set.',question:'Question',ofQuestions:'of',next:'Next',check:'Check',restart:'Restart game',gameComplete:'Challenge complete!',gameCompleteText:'Nice work. You earned XP for playing.',yourAnswer:'Your answer',tapWords:'Tap the words in the correct order.',clear:'Clear',checkSentence:'Check sentence',correctSentence:'That is the correct sentence!',notQuiteSentence:'Not quite. Review the word order and try again.',listenError:'Speech playback is not available in this browser.',micUnsupported:'Speech recognition is not supported here. Try Chrome or Edge.',micDenied:'Microphone access was blocked. Check your browser permissions.',listening:'LISTENING… SPEAK NOW',stopSpeaking:'Stop speaking',heard:'I heard:',close:'Close',allBadges:'All badges',locked:'Locked',earned:'Earned',noLessonsFound:'No lessons match your search.',searchPlaceholder:'Search grammar topics…',allDone:'You have completed every lesson. Excellent work!',noLessonStarted:'Start with the first lesson in your learning path.',dailyAlreadyDone:'You have completed today’s challenge. Come back tomorrow!',dailyRight:'Correct — your daily challenge is complete!',dailyWrong:'Not quite. Review the rule and keep going.',dailyNoAnswer:'Choose an answer first.',selectAnswer:'Select an answer to continue.',activitySaved:'Your progress is saved on this device.',lessonReward:'Lesson completed',questionReward:'Correct answer',practiceReward:'Daily practice answer',gameReward:'Game answer',speechMatch:'Great effort! Your words closely match the phrase.',speechTry:'Good practice. Try once more and focus on each word.',speechNoResult:'No speech was recognised. Try speaking a little more clearly.',builderHint:'Tap each word in the right order.',back:'Back',tryAgainButton:'Try again',startOver:'Start over',dailyGoalDone:'Daily goal complete',dailyGoalAlmost:'A few more questions to reach your daily goal.',active:'ACTIVE',completedOn:'Completed',topics:'topics',questions:'questions',levelFoundation:'FOUNDATION',levelIntermediate:'INTERMEDIATE',levelAdvanced:'ADVANCED'},
    as:{workspace:'কৰ্মক্ষেত্ৰ',dashboard:'ডেশ্বব’ৰ্ড',learningPath:'শিকাৰ পথ',dailyPractice:'দৈনিক অনুশীলন',grammarGames:'ব্যাকৰণৰ খেল',speakingLab:'কথন অনুশীলন',yourLearning:'আপোনাৰ শিক্ষা',courseProgress:'পাঠ্যক্ৰমৰ অগ্ৰগতি',of:'ৰ',lessonsCompleted:'টা পাঠ সম্পূৰ্ণ',keepShowingUp:'নিয়মীয়াকৈ কৰি যাওক!',personalJourney:'আপোনাৰ শিক্ষাৰ যাত্ৰা',totalXP:'মুঠ XP',currentStreak:'বৰ্তমান ধাৰাবাহিকতা',yourPersonalLanguageStudio:'আপোনাৰ ভাষা-শিক্ষাৰ ষ্টুডিঅ’',dashboardIntro:'সৰু সৰু সফলতাৰ মাজেৰে স্পষ্ট আৰু আত্মবিশ্বাসী ইংৰাজী গঢ়ক।',todaysJourney:'আজিৰ যাত্ৰা',heroTitle:'অলপ অনুশীলন।<br> বহুত উন্নতি।',heroBody:'আপোনাৰ পৰৱৰ্তী আত্মবিশ্বাসী বাক্যটো এটা পাঠৰ দূৰত্বত। অনুশীলন অব্যাহত ৰাখক।',continueLearning:'শিকা অব্যাহত ৰাখক',lessonsDone:'টা পাঠ সম্পূৰ্ণ',earnedSoFar:'এতিয়ালৈ অৰ্জন',totalExperience:'মুঠ অভিজ্ঞতা',everyAnswerCounts:'প্ৰতিটো উত্তৰৰ মূল্য আছে',dayStreak:'দিনৰ ধাৰাবাহিকতা',practiceDaily:'উন্নতিৰ বাবে প্ৰতিদিনে অনুশীলন কৰক',lessonsMastered:'আয়ত্ত কৰা পাঠ',steadyProgress:'নিয়মীয়া উন্নতিয়েই সফলতা',quizAccuracy:'কুইজৰ শুদ্ধতা',keepLearning:'উন্নতিৰ বাবে শিকি থাকক',PICK_UP_WHERE_YOU_LEFT_OFF:'য’ৰ পৰা এৰিছিল তাতে আগবাঢ়ক',continueYourJourney:'আপোনাৰ যাত্ৰা অব্যাহত ৰাখক',viewAll:'সকলো চাওক',A_FRESH_CHALLENGE:'এটা নতুন প্ৰত্যাহ্বান',dailyChallenge:'দৈনিক প্ৰত্যাহ্বান',oneQuestionToKeepYouSharp:'এটা প্ৰশ্নে জ্ঞান সতেজ ৰাখিব',checkAnswer:'উত্তৰ পৰীক্ষা কৰক',YOUR_OVERVIEW:'আপোনাৰ সাৰাংশ',learningProgress:'শিক্ষাৰ অগ্ৰগতি',allTime:'সৰ্বমুঠ',complete:'সম্পূৰ্ণ',completed:'সম্পূৰ্ণ',remaining:'বাকী',smallStepsBigResults:'সৰু পদক্ষেপে ডাঙৰ ফল দিয়ে।',MILESTONES:'মাইলষ্টোন',yourBadges:'আপোনাৰ বেজ',seeAll:'সকলো চাওক',learnEveryDay:'অলপ শিকক। প্ৰতিদিনে আগবাঢ়ক।',madeForCuriousMinds:'সকলো বয়সৰ অনুসন্ধিৎসু মনৰ বাবে।',YOUR_LEARNING_PATH:'আপোনাৰ শিক্ষাৰ পথ',buildYourFoundation:'ভেটি মজবুত কৰক।',learnIntro:'মূল কথাৰ পৰা আত্মবিশ্বাসী আৰু প্ৰকাশক্ষম ইংৰাজীলৈ এক স্পষ্ট, ধাপে ধাপে যাত্ৰা।',courseComplete:'পাঠ্যক্ৰম সম্পূৰ্ণ',allTopics:'সকলো বিষয়',foundations:'ভিত্তি',intermediate:'মধ্যম',advanced:'উন্নত',backToLearningPath:'শিক্ষাৰ পথলৈ উভতি যাওক',BUILD_A_DAILY_HABIT:'দৈনিক অভ্যাস গঢ়ক',practiceMakesProgress:'অনুশীলনে উন্নতি আনে।',practiceIntro:'সৰু আৰু মনোযোগী অনুশীলনে ব্যাকৰণ সহজ কৰি তোলে।',YOUR_DAILY_GOAL:'আপোনাৰ দৈনিক লক্ষ্য',tenMinutesBetterEnglish:'উন্নত ইংৰাজীৰ বাবে ১০ মিনিট',practiceHeroText:'বিভিন্ন ব্যাকৰণ বিষয়ৰ নতুন প্ৰশ্নৰ উত্তৰ দিয়ক। দৈনিক অনুশীলনে ধাৰাবাহিকতা গঢ়ে।',answered:'উত্তৰ দিয়া',MIXED_GRAMMAR_SET:'মিশ্ৰ ব্যাকৰণ অনুশীলন',todaysPractice:'আজিৰ অনুশীলন',STUDY_SMARTER:'বুদ্ধিদীপ্তভাৱে শিকক',aGoodHabit:'দীঘলীয়া পাঠতকৈ ভাল অভ্যাস গুৰুত্বপূৰ্ণ।',tipOne:'উত্তৰ বাছনিৰ আগতে সম্পূৰ্ণ বাক্যটো পঢ়ক।',tipTwo:'Subject আৰু verb লক্ষ্য কৰক। দুয়ো একেলগে কাম কৰে।',tipThree:'ভুলবোৰ পুনৰ চাওক। সেইবোৰে পৰৱৰ্তী পাঠ দেখুৱায়।',tipNote:'নিখুঁত হোৱাতকৈ নিয়মীয়া হোৱাটো শক্তিশালী।',PLAY_TO_LEARN:'খেলি খেলি শিকক',makeGrammarPlayful:'ব্যাকৰণক আনন্দদায়ক কৰক।',gamesIntro:'সৰু সৰু খেল আৰু প্ৰত্যাহ্বানৰ মাজেৰে ব্যাকৰণৰ দক্ষতা বঢ়াওক।',QUICK_CHALLENGE:'দ্ৰুত প্ৰত্যাহ্বান',sentenceRescue:'বাক্য উদ্ধাৰ',sentenceRescueDesc:'সময় শেষ হোৱাৰ আগতে ব্যাকৰণৰ ভুল চিনাক্ত কৰি বাক্যটো শুদ্ধ কৰক।',playNow:'এতিয়াই খেলক',WORD_CLASS_GAME:'শব্দ-শ্ৰেণীৰ খেল',wordDetective:'শব্দ অনুসন্ধানী',wordDetectiveDesc:'শব্দৰ Parts of Speech চিনাক্ত কৰি জ্ঞান বঢ়াওক।',startGame:'খেল আৰম্ভ কৰক',SENTENCE_BUILDER:'বাক্য গঠন',sentenceBuilder:'বাক্য নিৰ্মাতা',sentenceBuilderDesc:'বিশৃংখল শব্দবোৰ সঠিক ক্ৰমত সজাই স্পষ্ট বাক্য গঠন কৰক।',SPEAK_WITH_CONFIDENCE:'আত্মবিশ্বাসেৰে কওক',findYourVoice:'নিজৰ কণ্ঠ বিচাৰি লওক।',speakingIntro:'শুনক, পুনৰ কওক আৰু সহায়ক পৰিৱেশত স্পষ্ট ইংৰাজী অনুশীলন কৰক।',PRONUNCIATION_STUDIO:'উচ্চাৰণ অনুশীলন',READY_TO_PRACTISE:'অনুশীলনৰ বাবে সাজু',TODAYS_PHRASE:'আজিৰ বাক্যাংশ',listenToPhrase:'বাক্যাংশ শুনক',startSpeaking:'ক’বলৈ আৰম্ভ কৰক',yourSpeechWillAppear:'আপোনাৰ চিনাক্ত কৰা কথাখিনি ইয়াত দেখা যাব।',voice:'কণ্ঠ',speed:'গতি',HOW_TO_PRACTISE:'কেনেকৈ অনুশীলন কৰিব',listenRepeatImprove:'শুনক। পুনৰ কওক। উন্নতি কৰক।',listenCarefully:'মনোযোগেৰে শুনক',listenCarefullyDesc:'সুবিধাজনক গতিত বাক্যটো শুনক।',speakClearly:'স্পষ্টকৈ কওক',speakClearlyDesc:'বেছি খৰকৈ নহয়, স্বাভাৱিকভাৱে পুনৰ কওক।',reviewYourAttempt:'নিজৰ প্ৰচেষ্টা পৰীক্ষা কৰক',reviewYourAttemptDesc:'শব্দবোৰ তুলনা কৰি পুনৰ চেষ্টা কৰক।',speechBrowserNote:'Speech recognition আপোনাৰ browser আৰু microphone অনুমতিৰ ওপৰত নিৰ্ভৰ কৰে। Chrome বা Edge-ত সাধাৰণতে ভালদৰে চলে।',PRACTISE_IN_SMALL_STEPS:'সৰু সৰু ধাপত অনুশীলন',morePracticePhrases:'অধিক অনুশীলনৰ বাক্যাংশ',CELEBRATE_YOUR_PROGRESS:'আপোনাৰ উন্নতি উদ্‌যাপন কৰক',everyMilestoneMatters:'প্ৰতিটো মাইলষ্টোন গুৰুত্বপূৰ্ণ।',badgesIntro:'নিয়মীয়াকৈ অনুশীলন আৰু নতুন দক্ষতা আয়ত্ত কৰি বেজ অৰ্জন কৰক।',backToDashboard:'ডেশ্বব’ৰ্ডলৈ উভতি যাওক',MAKE_IT_YOURS:'নিজৰ পছন্দমতে সাজক',yourLearningProfile:'আপোনাৰ শিক্ষাৰ প্ৰফাইল',displayName:'প্ৰদৰ্শিত নাম',cancel:'বাতিল',saveProfile:'প্ৰফাইল সংৰক্ষণ',wellDone:'বৰ ভাল!',badgeUnlocked:'বেজ লাভ কৰিলে',beginLesson:'পাঠ আৰম্ভ কৰক',resumeLesson:'পাঠ অব্যাহত ৰাখক',completedLabel:'সম্পূৰ্ণ',lesson:'পাঠ',min:'মিনিট',readLesson:'মূল ধাৰণা শিকক',keyRules:'মুখ্য নিয়ম',examples:'উদাহৰণ',quickCheck:'দ্ৰুত পৰীক্ষা',testYourUnderstanding:'আপোনাৰ বুজাবুজি পৰীক্ষা কৰক',markComplete:'পাঠ সম্পূৰ্ণ বুলি চিহ্নিত কৰক',lessonCompleted:'পাঠ সম্পূৰ্ণ হৈছে',correct:'শুদ্ধ!',notQuite:'সঠিক নহয় — পুনৰ চেষ্টা কৰক।',nextQuestion:'পৰৱৰ্তী প্ৰশ্ন',tryAgain:'পুনৰ চেষ্টা কৰক',finishPractice:'অনুশীলন শেষ কৰক',practiceComplete:'অনুশীলন সম্পূৰ্ণ!',practiceCompleteText:'আজিৰ পাঁচটা প্ৰশ্নৰ অনুশীলন সম্পূৰ্ণ কৰিলে।',question:'প্ৰশ্ন',ofQuestions:'ৰ',next:'পৰৱৰ্তী',check:'পৰীক্ষা',restart:'খেল পুনৰ আৰম্ভ',gameComplete:'প্ৰত্যাহ্বান সম্পূৰ্ণ!',gameCompleteText:'বৰ ভাল। খেলৰ বাবে XP লাভ কৰিলে।',yourAnswer:'আপোনাৰ উত্তৰ',tapWords:'শব্দবোৰ সঠিক ক্ৰমত টিপক।',clear:'মচি পেলাওক',checkSentence:'বাক্য পৰীক্ষা কৰক',correctSentence:'বাক্যটো শুদ্ধ হৈছে!',notQuiteSentence:'এতিয়াও শুদ্ধ হোৱা নাই। শব্দৰ ক্ৰম পুনৰ চাওক।',listenError:'এই browser-ত speech playback উপলব্ধ নহয়।',micUnsupported:'ইয়াত speech recognition সমৰ্থিত নহয়। Chrome বা Edge চেষ্টা কৰক।',micDenied:'Microphone অনুমতি বন্ধ কৰা হৈছে। Browser permission পৰীক্ষা কৰক।',listening:'শুনা হৈছে… এতিয়া কওক',stopSpeaking:'কোৱা বন্ধ কৰক',heard:'মই শুনিলোঁ:',close:'বন্ধ কৰক',allBadges:'সকলো বেজ',locked:'লক কৰা',earned:'অৰ্জন কৰা',noLessonsFound:'আপোনাৰ সন্ধানৰ সৈতে মিল থকা পাঠ নাই।',searchPlaceholder:'ব্যাকৰণৰ বিষয় বিচাৰক…',allDone:'সকলো পাঠ সম্পূৰ্ণ কৰিলে। অসাধাৰণ কাম!',noLessonStarted:'শিক্ষাৰ পথৰ প্ৰথম পাঠৰ পৰা আৰম্ভ কৰক।',dailyAlreadyDone:'আজিৰ প্ৰত্যাহ্বান সম্পূৰ্ণ হৈছে। কাইলৈ পুনৰ আহক!',dailyRight:'শুদ্ধ — আজিৰ প্ৰত্যাহ্বান সম্পূৰ্ণ!',dailyWrong:'এতিয়াও শুদ্ধ নহয়। নিয়মটো পুনৰ চাওক।',dailyNoAnswer:'প্ৰথমে এটা উত্তৰ বাছক।',selectAnswer:'আগবাঢ়িবলৈ এটা উত্তৰ বাছক।',activitySaved:'আপোনাৰ অগ্ৰগতি এই device-ত সংৰক্ষিত হৈছে।',lessonReward:'পাঠ সম্পূৰ্ণ',questionReward:'শুদ্ধ উত্তৰ',practiceReward:'দৈনিক অনুশীলনৰ উত্তৰ',gameReward:'খেলৰ উত্তৰ',speechMatch:'বৰ ভাল চেষ্টা! আপোনাৰ শব্দবোৰ বাক্যাংশৰ সৈতে যথেষ্ট মিলিছে।',speechTry:'ভাল অনুশীলন। প্ৰতিটো শব্দত মনোযোগ দি পুনৰ চেষ্টা কৰক।',speechNoResult:'কোনো কথা চিনাক্ত নহ’ল। অলপ স্পষ্টকৈ ক’বলৈ চেষ্টা কৰক।',builderHint:'শব্দবোৰ সঠিক ক্ৰমত টিপক।',back:'উভতি যাওক',tryAgainButton:'পুনৰ চেষ্টা',startOver:'আকৌ আৰম্ভ',dailyGoalDone:'দৈনিক লক্ষ্য সম্পূৰ্ণ',dailyGoalAlmost:'দৈনিক লক্ষ্য পূৰণ কৰিবলৈ আৰু কেইটামান প্ৰশ্নৰ উত্তৰ দিয়ক।',active:'চলি আছে',completedOn:'সম্পূৰ্ণ',topics:'টা বিষয়',questions:'টা প্ৰশ্ন',levelFoundation:'ভিত্তি',levelIntermediate:'মধ্যম',levelAdvanced:'উন্নত'}
  };

  function setView(name){
    $$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));
    $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===(name==='lesson'?'learn':name)));
    const labels={dashboard:ui('dashboard'),learn:ui('learningPath'),practice:ui('dailyPractice'),games:ui('grammarGames'),speaking:ui('speakingLab'),lesson:ui('lesson'),badges:ui('yourBadges')};
    $('#breadcrumbCurrent').textContent=labels[name]||ui('dashboard');
    $('#sidebar').classList.remove('open');
    $('#pageContent').focus({preventScroll:true});
    if(name==='dashboard')renderDashboard();
    if(name==='learn')renderLessons();
    if(name==='practice')initPractice();
    if(name==='speaking')renderSpeaking();
    if(name==='badges')renderAllBadges();
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function renderStats(){
    const done=state.completed.length, pct=Math.round(done/D.lessons.length*100), acc=countForAccuracy();
    $('#topXP').textContent=`${state.xp} XP`; $('#topStreak').textContent=`${state.streak} ${state.streak===1?'day':'days'}`;
    $('#statXP').innerHTML=`${state.xp} <small>XP</small>`; $('#statStreak').innerHTML=`${state.streak} <small>${language==='as'?'দিন':'days'}</small>`;
    $('#statLessons').innerHTML=`${done} <small>/ ${D.lessons.length}</small>`; $('#statAccuracy').textContent=acc===null?'—':`${acc}%`;
    $('#sidebarProgressText').textContent=`${pct}%`; $('#sidebarProgressBar').style.width=`${pct}%`; $('#sidebarCompleted').textContent=done;
    $('#heroCompleted').textContent=`${done}/${D.lessons.length}`; $('#heroXP').textContent=`${state.xp} XP`;
    $('#donutPercent').textContent=`${pct}%`; $('#progressDonut').style.setProperty('--progress',`${pct}%`);
    $('#legendCompleted').textContent=done; $('#legendRemaining').textContent=D.lessons.length-done;
    $('#learnProgressNumber').textContent=`${pct}%`;
    $('#sidebarStreak').textContent=`${state.streak} ${state.streak===1?'day':'day'} ${ui('active')}`;
  }
  function renderDashboard(){
    renderStats(); $('#todayDate').textContent=formatDate();
    const next=D.lessons.find(l=>!state.completed.includes(l.id))||D.lessons[D.lessons.length-1];
    const isDone=state.completed.includes(next.id);
    $('#continueLesson').innerHTML=`<div class="continue-icon">${next.icon}</div><div class="continue-copy"><span class="lesson-eyebrow">${escapeHTML(text(next.level.toUpperCase(),levelAs(next.level))) } • ${ui('lesson')} ${String(D.lessons.indexOf(next)+1).padStart(2,'0')}</span><h4>${escapeHTML(text(next.title,next.asTitle))}</h4><p>${escapeHTML(text(next.intro,next.asIntro))}</p><div class="mini-progress"><span style="width:${isDone?100:0}%"></span></div><small>${isDone?ui('completedLabel'):ui('beginLesson')}</small></div><button class="circle-arrow" data-open-lesson="${next.id}" aria-label="Open lesson">↗</button>`;
    $('#dailyDay').textContent=new Date().getDate(); $('#dailyWeekday').textContent=new Intl.DateTimeFormat(language==='as'?'as-IN':'en-IN',{weekday:'long'}).format(new Date()).toUpperCase();
    initDailyChallenge(); renderBadgePreview();
  }
  function levelAs(level){return level==='foundation'?'ভিত্তি':level==='intermediate'?'মধ্যম':'উন্নত';}
  function lessonCard(l,i){
    const complete=state.completed.includes(l.id), level=ui(`level${l.level[0].toUpperCase()+l.level.slice(1)}`);
    return `<article class="lesson-card ${complete?'is-complete':''}"><div class="lesson-card-top"><span class="lesson-icon">${l.icon}</span><span class="level-tag ${l.level}">${level}</span><span class="lesson-number">${String(i+1).padStart(2,'0')}</span></div><h3>${escapeHTML(text(l.title,l.asTitle))}</h3><p>${escapeHTML(text(l.intro,l.asIntro))}</p><div class="lesson-card-meta"><span>◷ ${4+i%4} ${ui('min')}</span><span>✦ ${l.quiz.length} ${ui('questions')}</span></div><div class="lesson-card-bottom"><span class="lesson-status ${complete?'done':''}">${complete?'✓ '+ui('completedLabel'):ui('beginLesson')}</span><button class="circle-arrow" data-open-lesson="${l.id}" aria-label="Open ${escapeHTML(l.title)}">↗</button></div></article>`;
  }
  function renderLessons(){
    const q=($('#lessonSearch')?.value||'').trim().toLowerCase();
    const filtered=D.lessons.filter(l=>(activeFilter==='all'||l.level===activeFilter)&&(`${l.title} ${l.asTitle} ${l.intro}`).toLowerCase().includes(q));
    $('#lessonGrid').innerHTML=filtered.length?filtered.map(l=>lessonCard(l,D.lessons.indexOf(l))).join(''):`<div class="empty-state">${ui('noLessonsFound')}</div>`;
  }
  function openLesson(id){
    currentLesson=D.lessons.find(l=>l.id===id); if(!currentLesson)return;
    renderLessonDetail(); setView('lesson');
  }
  function renderLessonDetail(){
    const l=currentLesson, index=D.lessons.indexOf(l), done=state.completed.includes(l.id);
    const points=l.points.map((p,i)=>`<article class="concept-card"><div class="concept-index">0${i+1}</div><div><h3>${escapeHTML(text(p[0],p[1]))}</h3><p>${escapeHTML(text(p[2],p[3]))}</p></div></article>`).join('');
    const examples=l.examples.map(ex=>`<div class="example-row"><div class="example-main"><strong>${escapeHTML(ex[0])}</strong><small>${escapeHTML(ex[1])}</small></div><span>${escapeHTML(ex[2])}</span></div>`).join('');
    const expandedExamples=[...l.examples,...(l.extraExamples||[])].map(ex=>`<div class="example-row"><div class="example-main"><strong>${escapeHTML(ex[0])}</strong><small>${escapeHTML(ex[1])}</small></div><span>${escapeHTML(ex[2])}</span></div>`).join('');
    const studyTip=`<article class="study-tip-card"><span>✦ ${language==='as'?'কেনেকৈ প্ৰয়োগ কৰিব':'HOW TO APPLY'}</span><p>${escapeHTML(text(l.studyTip,l.studyTipAs))}</p></article>`;
    const quiz=l.quiz.map((q,i)=>`<article class="lesson-question" data-question="${i}"><div class="question-head"><span>${ui('question')} ${i+1}</span><span class="question-tag">${ui('quickCheck')}</span></div><h4>${escapeHTML(text(q[0],q[0]))}</h4><div class="answer-options">${q[1].map((o,j)=>`<button class="answer-option" data-lesson-q="${i}" data-option="${j}"><span class="option-letter">${String.fromCharCode(65+j)}</span>${escapeHTML(o)}</button>`).join('')}</div><div class="question-feedback" id="lessonFeedback${i}" aria-live="polite"></div><button class="small-check" data-check-lesson="${i}">${ui('check')}</button></article>`).join('');
    $('#lessonDetail').innerHTML=`<div class="lesson-detail-hero"><div><div class="eyebrow"><span class="eyebrow-line"></span>${ui('lesson')} ${String(index+1).padStart(2,'0')} / ${D.lessons.length} · ${ui(`level${l.level[0].toUpperCase()+l.level.slice(1)}`)}</div><h1 id="lessonTitle">${escapeHTML(text(l.title,l.asTitle))}</h1><p>${escapeHTML(text(l.intro,l.asIntro))}</p><p class="lesson-detail-assamese">${escapeHTML(text(l.asIntro,l.asIntro))}</p><div class="lesson-detail-meta"><span>◷ ${5+index%4} ${ui('min')}</span><span>✦ ${l.quiz.length} ${ui('questions')}</span><span>◎ ${done?ui('completedLabel'):ui('active')}</span></div></div><div class="lesson-detail-symbol">${l.icon}</div></div><div class="lesson-content-layout"><div class="lesson-main-column"><section class="lesson-section"><div class="section-heading"><span>01</span><div><small>${ui('readLesson')}</small><h2>${ui('keyRules')}</h2></div></div><div class="concept-list">${points}</div></section><section class="lesson-section"><div class="section-heading"><span>02</span><div><small>${language==='as'?'উদাহৰণ আৰু অনুশীলন':'EXAMPLES & PRACTICE'}</small><h2>${language==='as'?'সমাধানসহ উদাহৰণ':'Worked examples and practice'}</h2></div></div>${studyTip}<div class="examples-box">${expandedExamples}</div></section><section class="lesson-section"><div class="section-heading"><span>03</span><div><small>${ui('quickCheck')}</small><h2>${ui('testYourUnderstanding')}</h2></div></div><div class="lesson-quiz-list">${quiz}</div></section><div class="lesson-complete-bar"><div><strong>${done?ui('lessonCompleted'):ui('markComplete')}</strong><small>${done?ui('activitySaved'):'+'+'20 XP'}</small></div><button class="primary-button" id="completeLesson" ${done?'disabled':''}>${done?'✓ '+ui('lessonCompleted'):ui('markComplete')} <span>↗</span></button></div></div><aside class="lesson-side-column"><div class="panel lesson-outline"><span class="section-kicker">YOUR LESSON</span><h3>${escapeHTML(text(l.title,l.asTitle))}</h3><div class="outline-step active"><i>✓</i><span>${ui('keyRules')}</span></div><div class="outline-step"><i>02</i><span>${ui('examples')}</span></div><div class="outline-step"><i>03</i><span>${ui('quickCheck')}</span></div><div class="side-tip">✦ <span>${language==='as'?'প্ৰতিটো নিয়মৰ উদাহৰণ নিজে লিখি চাওক।':'Try writing your own example for every rule.'}</span></div></div><div class="panel xp-tip"><span>✦</span><div><b>+20 XP</b><small>${language==='as'?'পাঠ সম্পূৰ্ণ কৰিলে':'When you complete this lesson'}</small></div></div></aside></div>`;
  }
  function handleLessonAnswer(btn){
    const qi=Number(btn.dataset.lessonQ), oi=Number(btn.dataset.option), q=currentLesson.quiz[qi];
    const card=btn.closest('.lesson-question');
    $$('.answer-option',card).forEach(b=>b.classList.remove('selected'));
    btn.classList.add('selected'); card.dataset.selected=oi;
  }
  function checkLessonAnswer(index){
    const card=$(`[data-question="${index}"]`), selected=Number(card.dataset.selected), q=currentLesson.quiz[index], feedback=$(`#lessonFeedback${index}`);
    if(!Number.isInteger(selected)){feedback.textContent=ui('selectAnswer');return;}
    state.attempts++;
    if(selected===q[2]){
      state.correct++;state.currentRun++;state.bestRun=Math.max(state.bestRun,state.currentRun); card.classList.add('answered-correct'); feedback.innerHTML=`<b class="success-text">✓ ${ui('correct')}</b> ${escapeHTML(text(q[3],q[4]))}`;
      const key=`${currentLesson.id}:${index}`;
      if(!state.answeredKeys.includes(key)){state.answeredKeys.push(key);state.xp+=5;recordActivity();showToast(`${ui('questionReward')} +5 XP`);}
      card.querySelector('.small-check').disabled=true;
    }else{
      state.currentRun=0; feedback.innerHTML=`<b class="error-text">${ui('notQuite')}</b> ${escapeHTML(text(q[3],q[4]))}`;
    }
    save();renderStats();checkBadges();
  }
  function completeLesson(){
    if(!currentLesson)return;
    if(!state.completed.includes(currentLesson.id)){state.completed.push(currentLesson.id);award(20,ui('lessonReward'));}
    renderLessonDetail();renderStats();
  }
  function initDailyChallenge(){
    const all=D.lessons.flatMap(l=>l.quiz.map((q,qi)=>({lesson:l.id,qi,q})));
    selectedDaily=all[dateSeed()%all.length];
    const q=selectedDaily.q;
    $('#dailyPrompt').textContent=text(q[0],q[0]);
    $('#dailyOptions').innerHTML=q[1].map((o,i)=>`<button class="daily-option" data-daily-option="${i}" ${state.dailyDone===todayKey()?'disabled':''}><span>${String.fromCharCode(65+i)}</span>${escapeHTML(o)}</button>`).join('');
    $('#dailyFeedback').textContent=state.dailyDone===todayKey()?ui('dailyAlreadyDone'):'';
    $('#dailySubmit').disabled=state.dailyDone===todayKey();
  }
  function submitDaily(){
    if(state.dailyDone===todayKey()){showToast(ui('dailyAlreadyDone'));return;}
    const selected=$('.daily-option.selected');if(!selected){$('#dailyFeedback').textContent=ui('dailyNoAnswer');return;}
    const idx=Number(selected.dataset.dailyOption), q=selectedDaily.q;
    state.attempts++;const right=idx===q[2];if(right){state.correct++;state.dailyCorrect=true;state.xp+=10;$('#dailyFeedback').innerHTML=`<b class="success-text">✓ ${ui('dailyRight')}</b> ${escapeHTML(text(q[3],q[4]))}`;}else{$('#dailyFeedback').innerHTML=`<b class="error-text">${ui('dailyWrong')}</b> ${escapeHTML(text(q[3],q[4]))}`;}
    state.dailyDone=todayKey();recordActivity();save();
    $$('.daily-option').forEach(b=>{b.disabled=true;if(Number(b.dataset.dailyOption)===q[2])b.classList.add('correct-choice');});$('#dailySubmit').disabled=true;
    renderStats();checkBadges();if(right)showToast(`${ui('questionReward')} +10 XP`);
  }
  function initPractice(){
    const all=D.lessons.flatMap(l=>l.quiz.map((q,i)=>({lesson:l.id,index:i,q})));
    const start=dateSeed()%all.length;practiceSet=Array.from({length:5},(_,i)=>all[(start+i*13)%all.length]);practiceIndex=0;practiceAnswered=false;
    if(state.dailyPracticeDate!==todayKey()){state.dailyPracticeDate=todayKey();state.dailyPracticeCount=0;state.dailyPracticeCorrect=0;save();}
    renderPracticeQuestion();
  }
  function renderPracticeQuestion(){
    const host=$('#practiceQuestion');
    if(practiceIndex>=practiceSet.length){
      host.innerHTML=`<div class="practice-finished"><div class="finish-emblem">✓</div><h2>${ui('practiceComplete')}</h2><p>${ui('practiceCompleteText')}</p><strong>+${state.dailyPracticeCorrect*4} XP</strong><button class="primary-button" id="practiceAgain">${ui('startOver')} ↗</button></div>`;
      $('#practiceCounter').textContent=ui('practiceComplete');$('#goalCount').textContent=`${Math.min(state.dailyPracticeCount,5)}/5`;
      $('#dailyGoalRing').style.setProperty('--goal',`${Math.min(state.dailyPracticeCount,5)*20}%`);return;
    }
    const item=practiceSet[practiceIndex],q=item.q;
    $('#practiceCounter').textContent=`${ui('question')} ${practiceIndex+1} ${ui('ofQuestions')} 5`;
    host.innerHTML=`<div class="practice-progress"><span style="width:${(practiceIndex/5)*100}%"></span></div><div class="practice-q-number">0${practiceIndex+1}</div><h2>${escapeHTML(text(q[0],q[0]))}</h2><div class="practice-options">${q[1].map((o,i)=>`<button class="practice-option" data-practice-option="${i}"><span>${String.fromCharCode(65+i)}</span>${escapeHTML(o)}</button>`).join('')}</div><div id="practiceFeedback" class="question-feedback" aria-live="polite"></div><div class="practice-bottom"><span class="muted-label">+4 XP ${language==='as'?'প্ৰতি শুদ্ধ উত্তৰত':'per correct answer'}</span><button class="primary-button" id="practiceCheck" disabled>${ui('check')} ↗</button></div>`;
    $('#goalCount').textContent=`${Math.min(state.dailyPracticeCount,5)}/5`;
    $('#dailyGoalRing').style.setProperty('--goal',`${Math.min(state.dailyPracticeCount,5)*20}%`);
  }
  function submitPractice(){
    const q=practiceSet[practiceIndex].q,selected=$('.practice-option.selected');if(!selected)return;
    const idx=Number(selected.dataset.practiceOption);state.attempts++;
    let message='';
    if(idx===q[2]){
      state.correct++;
      let reward=0;
      if(state.dailyPracticeCorrect<5){reward=4;state.xp+=reward;state.dailyPracticeCorrect++;}
      if(state.dailyPracticeCount<5)state.dailyPracticeCount++;
      recordActivity();
      message=`<b class="success-text">✓ ${ui('correct')}${reward?` +${reward} XP`:''}</b> ${escapeHTML(text(q[3],q[4]))}`;
      state.currentRun++;state.bestRun=Math.max(state.bestRun,state.currentRun);
    }else{
      if(state.dailyPracticeCount<5)state.dailyPracticeCount++;
      state.currentRun=0;message=`<b class="error-text">${ui('notQuite')}</b> ${escapeHTML(text(q[3],q[4]))}`;
    }
    save();renderStats();checkBadges();$('#practiceFeedback').innerHTML=message;
    $$('.practice-option').forEach((b,i)=>{b.disabled=true;if(i===q[2])b.classList.add('correct-choice');if(i===idx&&idx!==q[2])b.classList.add('wrong-choice');});
    $('#practiceCheck').textContent=practiceIndex===4?ui('finishPractice'):ui('nextQuestion');$('#practiceCheck').disabled=false;practiceAnswered=true;
  }
  function nextPractice(){
    if(!practiceAnswered)return;
    practiceIndex++;practiceAnswered=false;renderPracticeQuestion();
  }
  function renderBadgePreview(){
    const earned=state.earnedBadges;const preview=D.badges.slice(0,4);
    $('#badgePreview').innerHTML=preview.map(b=>`<div class="badge-mini ${earned.includes(b.id)?'earned':'locked'}"><span>${b.icon}</span><b>${escapeHTML(text(b.name,b.asName))}</b><small>${earned.includes(b.id)?ui('earned'):ui('locked')}</small></div>`).join('');
  }
  function renderAllBadges(){
    $('#allBadges').innerHTML=D.badges.map(b=>{const yes=state.earnedBadges.includes(b.id);return `<article class="badge-card ${yes?'earned':'locked'}"><div class="badge-visual">${b.icon}</div><div><h3>${escapeHTML(text(b.name,b.asName))}</h3><p>${escapeHTML(text(b.desc,b.asDesc))}</p><span>${yes?'✓ '+ui('earned'):'◌ '+ui('locked')}</span></div></article>`;}).join('');
  }
  function renderSpeaking(){
    const phrase=D.phrases[selectedPhraseIndex];$('#speakingPhrase').textContent=phrase.en;$('#speakingTranslation').textContent=phrase.as;
    $('#phraseList').innerHTML=D.phrases.map((p,i)=>`<button class="phrase-item ${i===selectedPhraseIndex?'active':''}" data-phrase="${i}"><span class="phrase-num">0${i+1}</span><span><b>${escapeHTML(p.en)}</b><small>${escapeHTML(p.as)}</small></span><i>↗</i></button>`).join('');
  }
  function loadVoices(){
    if(!('speechSynthesis'in window))return;
    const select=$('#voiceSelect');voices=speechSynthesis.getVoices();const english=voices.filter(v=>/^en(-|_)/i.test(v.lang));
    select.innerHTML=`<option value="">${language==='as'?'ডিফল্ট ইংৰাজী কণ্ঠ':'Default English voice'}</option>`+english.map((v,i)=>`<option value="${escapeHTML(v.name)}">${escapeHTML(v.name)} (${escapeHTML(v.lang)})</option>`).join('');
  }
  function speakPhrase(){
    if(!('speechSynthesis'in window)){showToast(ui('listenError'));return;}
    speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($('#speakingPhrase').textContent);u.lang='en-US';u.rate=Number($('#speechRate').value);const v=voices.find(x=>x.name===$('#voiceSelect').value);if(v)u.voice=v;speechSynthesis.speak(u);
  }
  function startRecognition(){
    const Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Rec){showToast(ui('micUnsupported'));return;}
    if(recognition){recognition.stop();recognition=null;return;}
    recognition=new Rec();recognition.lang='en-US';recognition.interimResults=true;recognition.continuous=false;
    $('#micStatus').classList.add('recording');$('#micStatus span').textContent=ui('listening');$('#recordButton').innerHTML=`<span>■</span> ${ui('stopSpeaking')}`;
    recognition.onresult=e=>{
      const result=Array.from(e.results).map(r=>r[0].transcript).join(' ');$('#speechResult').textContent=`${ui('heard')} “${result}”`;
      if(e.results[e.results.length-1].isFinal){const expected=$('#speakingPhrase').textContent.toLowerCase().replace(/[^a-z ]/g,'').split(/\s+/);const actual=result.toLowerCase().replace(/[^a-z ]/g,'').split(/\s+/);const matches=expected.filter(w=>actual.includes(w)).length/expected.length;$('#speechResult').innerHTML=`<b>${ui('heard')}</b> “${escapeHTML(result)}”<br><span class="${matches>.72?'success-text':'muted-label'}">${matches>.72?ui('speechMatch'):ui('speechTry')}</span>`;if(state.speechPracticeDate!==todayKey()){state.speechPracticeDate=todayKey();state.speechPhrasesToday=[];}if(!state.speechPhrasesToday.includes(selectedPhraseIndex)){state.speechPhrasesToday.push(selectedPhraseIndex);state.xp+=5;recordActivity();save();renderStats();showToast(`${language==='as'?'কথন অনুশীলন':'Speaking practice'} +5 XP`,'◖');}}
    };
    recognition.onerror=e=>{if(e.error==='not-allowed')showToast(ui('micDenied'));else if(e.error!=='no-speech')showToast(ui('micUnsupported'));};
    recognition.onend=()=>{recognition=null;$('#micStatus').classList.remove('recording');$('#micStatus span').textContent=ui('READY_TO_PRACTISE');$('#recordButton').innerHTML=`<span>●</span> ${ui('startSpeaking')}`;};
    recognition.start();
  }
  function startGame(type){
    activeGame=type;gameIndex=0;$('#gameStage').classList.remove('hidden');renderGame();$('#gameStage').scrollIntoView({behavior:'smooth',block:'center'});
  }
  function renderGame(){
    const host=$('#gameStage');
    if(activeGame==='builder')return renderBuilder();
    const items=D.games[activeGame],item=items[gameIndex];
    if(gameIndex>=items.length){host.innerHTML=`<div class="game-result"><div class="finish-emblem">🏆</div><h2>${ui('gameComplete')}</h2><p>${ui('gameCompleteText')}</p><button class="primary-button" data-action="restart-game">${ui('restart')} ↗</button></div>`;return;}
    const title=activeGame==='rescue'?ui('sentenceRescue'):ui('wordDetective');
    const prompt=activeGame==='rescue'?`<div class="game-prompt">${escapeHTML(item.q)}</div>`:`<div class="detective-word">${escapeHTML(item.word)}</div>`;
    host.innerHTML=`<div class="game-stage-header"><div><span class="section-kicker">${ui('QUICK_CHALLENGE')}</span><h2>${title}</h2></div><span class="question-count">${gameIndex+1} / ${items.length}</span><button class="text-link" data-action="close-game">${ui('close')} ×</button></div>${prompt}<div class="game-answer-grid">${item.opts.map((o,i)=>`<button class="game-answer" data-game-option="${i}"><span>${String.fromCharCode(65+i)}</span>${escapeHTML(o)}</button>`).join('')}</div><div id="gameFeedback" class="question-feedback"></div><div class="game-stage-bottom"><span class="muted-label">+8 XP ${language==='as'?'প্ৰতি শুদ্ধ উত্তৰত':'for a correct answer'}</span><button id="gameNext" class="primary-button" disabled>${ui('next')} ↗</button></div>`;
  }
  function submitGameChoice(index){
    const item=D.games[activeGame][gameIndex],right=index===item.a;state.attempts++;if(right){state.correct++;state.xp+=8;state.gameWins++;state.currentRun++;state.bestRun=Math.max(state.bestRun,state.currentRun);recordActivity();}else{state.currentRun=0;}
    save();renderStats();checkBadges();
    $$('.game-answer').forEach((b,i)=>{b.disabled=true;if(i===item.a)b.classList.add('correct-choice');if(i===index&&!right)b.classList.add('wrong-choice');});
    $('#gameFeedback').innerHTML=`<b class="${right?'success-text':'error-text'}">${right?ui('correct'):ui('notQuite')}</b> ${escapeHTML(item.why)}${right?' +8 XP':''}`;$('#gameNext').disabled=false;
    $('#gameNext').onclick=()=>{gameIndex++;renderGame();};
  }
  let builderWords=[],builderOrder=[];
  function renderBuilder(){
    const host=$('#gameStage');const items=D.games.builder;const item=items[gameIndex];
    if(gameIndex>=items.length){host.innerHTML=`<div class="game-result"><div class="finish-emblem">🏆</div><h2>${ui('gameComplete')}</h2><p>${ui('gameCompleteText')}</p><button class="primary-button" data-action="restart-game">${ui('restart')} ↗</button></div>`;return;}
    builderWords=shuffle(item.words);builderOrder=[];
    host.innerHTML=`<div class="game-stage-header"><div><span class="section-kicker">${ui('SENTENCE_BUILDER')}</span><h2>${ui('sentenceBuilder')}</h2></div><span class="question-count">${gameIndex+1} / ${items.length}</span><button class="text-link" data-action="close-game">${ui('close')} ×</button></div><p>${ui('tapWords')}</p><div class="builder-answer" id="builderAnswer"><span class="builder-placeholder">${ui('yourAnswer')}</span></div><div class="word-bank" id="wordBank">${builderWords.map((w,i)=>`<button class="word-chip" data-word-index="${i}">${escapeHTML(w)}</button>`).join('')}</div><div id="gameFeedback" class="question-feedback"></div><div class="game-stage-bottom"><button class="outline-button" data-action="clear-builder">${ui('clear')}</button><button class="primary-button" id="builderCheck">${ui('checkSentence')} ↗</button></div>`;
    $('#builderCheck').onclick=checkBuilder;
  }
  function updateBuilder(){
    $('#builderAnswer').innerHTML=builderOrder.length?builderOrder.map(i=>`<button class="word-chip chosen" data-remove-word="${i}">${escapeHTML(builderWords[i])} ×</button>`).join(''):`<span class="builder-placeholder">${ui('yourAnswer')}</span>`;
    $$('[data-word-index]').forEach(b=>b.disabled=builderOrder.includes(Number(b.dataset.wordIndex)));
  }
  function checkBuilder(){
    const item=D.games.builder[gameIndex],answer=builderOrder.map(i=>builderWords[i]).join(' ').replace(/\s+([.,!?])/g,'$1');
    const normalize=s=>s.toLowerCase().replace(/[.!?]/g,'').replace(/\s+/g,' ').trim();const right=normalize(answer)===normalize(item.answer);
    if(right){state.xp+=8;state.correct++;state.attempts++;state.gameWins++;recordActivity();state.currentRun++;state.bestRun=Math.max(state.bestRun,state.currentRun);$('#gameFeedback').innerHTML=`<b class="success-text">✓ ${ui('correctSentence')}</b> +8 XP`;save();renderStats();checkBadges();}
    else{$('#gameFeedback').innerHTML=`<b class="error-text">${ui('notQuiteSentence')}</b> ${escapeHTML(item.answer)}`;state.attempts++;state.currentRun=0;save();renderStats();}
    $('#builderCheck').disabled=true;$('#builderCheck').textContent=ui('next');$('#builderCheck').onclick=()=>{gameIndex++;renderBuilder();};
  }
  function applyLanguage(){
    document.documentElement.lang=language==='as'?'as':'en';
    $$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(I18N[language][k])el.innerHTML=I18N[language][k];});
    $('#lessonSearch').placeholder=ui('searchPlaceholder');
    $$('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===language));
    renderStats();renderDashboard();renderLessons();renderSpeaking();
    if(currentLesson&&$('#view-lesson').classList.contains('active'))renderLessonDetail();
    if($('#view-practice').classList.contains('active'))initPractice();
    if($('#view-badges').classList.contains('active'))renderAllBadges();
    if(activeGame&& !$('#gameStage').classList.contains('hidden'))renderGame();
  }

  // Event delegation keeps the site lightweight and GitHub Pages friendly.
  document.addEventListener('click',e=>{
    const nav=e.target.closest('[data-view]');if(nav){setView(nav.dataset.view);return;}
    const lang=e.target.closest('[data-lang]');if(lang){language=lang.dataset.lang;applyLanguage();return;}
    const open=e.target.closest('[data-open-lesson]');if(open){openLesson(open.dataset.openLesson);return;}
    const option=e.target.closest('[data-lesson-q]');if(option){handleLessonAnswer(option);return;}
    const lessonCheck=e.target.closest('[data-check-lesson]');if(lessonCheck){checkLessonAnswer(Number(lessonCheck.dataset.checkLesson));return;}
    const daily=e.target.closest('[data-daily-option]');if(daily&&!daily.disabled){$$('.daily-option').forEach(b=>b.classList.remove('selected'));daily.classList.add('selected');return;}
    const po=e.target.closest('[data-practice-option]');if(po&&!po.disabled){$$('.practice-option').forEach(b=>b.classList.remove('selected'));po.classList.add('selected');$('#practiceCheck').disabled=false;return;}
    const go=e.target.closest('[data-action]');if(go){const action=go.dataset.action;
      if(action==='continue'){const next=D.lessons.find(l=>!state.completed.includes(l.id))||D.lessons[0];openLesson(next.id);} 
      if(action==='all-lessons')setView('learn');if(action==='badges')setView('badges');if(action==='back-learn')setView('learn');if(action==='back-dashboard')setView('dashboard');
      if(action==='close-profile')$('#profileModal').classList.add('hidden');if(action==='close-game')$('#gameStage').classList.add('hidden');if(action==='restart-game'){gameIndex=0;renderGame();}if(action==='clear-builder'){builderOrder=[];updateBuilder();$('#gameFeedback').textContent='';$('#builderCheck').disabled=false;$('#builderCheck').onclick=checkBuilder;}
      return;
    }
    const gm=e.target.closest('[data-game]');if(gm){startGame(gm.dataset.game);return;}
    const gameChoice=e.target.closest('[data-game-option]');if(gameChoice&&!gameChoice.disabled){submitGameChoice(Number(gameChoice.dataset.gameOption));return;}
    const word=e.target.closest('[data-word-index]');if(word&&!word.disabled){builderOrder.push(Number(word.dataset.wordIndex));updateBuilder();return;}
    const remove=e.target.closest('[data-remove-word]');if(remove){const n=Number(remove.dataset.removeWord);builderOrder=builderOrder.filter(i=>i!==n);updateBuilder();return;}
    const phrase=e.target.closest('[data-phrase]');if(phrase){selectedPhraseIndex=Number(phrase.dataset.phrase);renderSpeaking();return;}
  });
  document.addEventListener('click',e=>{
    if(e.target.id==='completeLesson')completeLesson();
    if(e.target.id==='dailySubmit')submitDaily();
    if(e.target.id==='practiceCheck'){if(practiceAnswered)nextPractice();else submitPractice();}
    if(e.target.id==='practiceAgain')initPractice();
    if(e.target.id==='listenButton')speakPhrase();
    if(e.target.id==='recordButton')startRecognition();
  });
  $$('.filter-pill').forEach(b=>b.addEventListener('click',()=>{$$('.filter-pill').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderLessons();}));
  $('#lessonSearch').addEventListener('input',renderLessons);
  $('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
  $('#profileButton').addEventListener('click',()=>{$('#learnerName').value=state.profile;$('#profileModal').classList.remove('hidden');});
  $('#saveProfile').addEventListener('click',()=>{state.profile=$('#learnerName').value.trim()||'Grammar learner';save();$('#profileName').textContent=state.profile;$('#profileModal').classList.add('hidden');showToast(ui('activitySaved'));});
  $('#speechRate').addEventListener('input',e=>$('#rateValue').textContent=`${Number(e.target.value).toFixed(2)}×`);
  if('speechSynthesis'in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
  if(state.dailyPracticeDate!==todayKey()){state.dailyPracticeDate=todayKey();state.dailyPracticeCount=0;state.dailyPracticeCorrect=0;save();}
  $('#profileName').textContent=state.profile;
  $('#navLessonCount').textContent=D.lessons.length;
  renderStats();renderDashboard();renderLessons();renderSpeaking();checkBadges();
})();
