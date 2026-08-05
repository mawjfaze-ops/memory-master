const LEVELS = [
  {
    id: 1, name: { en: 'Color Match', ar: 'تطابق الألوان' },
    type: 'color', mechanic: 'remember-colors',
    grid: [2, 2], memorizeTime: 3000, lives: 3,
    colors: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC'],
    description: { en: 'Remember the highlighted colors', ar: 'تذكر الألوان المضيئة' }
  },
  {
    id: 2, name: { en: 'Number Recall', ar: 'استذكار الأرقام' },
    type: 'number', mechanic: 'remember-numbers',
    grid: [2, 2], memorizeTime: 4000, lives: 3,
    range: [1, 9], description: { en: 'Remember the numbers in order', ar: 'تذكر الأرقام بالترتيب' }
  },
  {
    id: 3, name: { en: 'Emoji Memory', ar: 'ذاكرة الإيموجي' },
    type: 'emoji', mechanic: 'remember-images',
    grid: [2, 3], memorizeTime: 4000, lives: 3,
    emojis: ['🐶','🐱','🐭','🐹','🐰','🦊'],
    description: { en: 'Remember the emoji positions', ar: 'تذكر مواقع الإيموجي' }
  },
  {
    id: 4, name: { en: 'Position Pattern', ar: 'نمط الموضع' },
    type: 'position', mechanic: 'remember-positions',
    grid: [3, 3], memorizeTime: 3500, lives: 3,
    count: 4, description: { en: 'Remember which positions lit up', ar: 'تذكر المواقع المضيئة' }
  },
  {
    id: 5, name: { en: 'Mixed Colors', ar: 'ألوان مختلطة' },
    type: 'color', mechanic: 'remember-colors',
    grid: [3, 3], memorizeTime: 4000, lives: 3,
    colors: ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF','#06FFB4'],
    description: { en: 'More colors, more challenge', ar: 'المزيد من الألوان، المزيد من التحدي' }
  },
  {
    id: 6, name: { en: 'Image Sequence', ar: 'تسلسل الصور' },
    type: 'sequence-emoji', mechanic: 'remember-sequence',
    grid: [1, 4], memorizeTime: 5000, lives: 3,
    emojis: ['⭐','🌙','☀️','⚡','❄️','🔥'], sequenceLength: 4,
    description: { en: 'Remember the sequence of emojis', ar: 'تذكر تسلسل الإيموجي' }
  },
  {
    id: 7, name: { en: 'Number Sequence', ar: 'تسلسل الأرقام' },
    type: 'sequence-number', mechanic: 'remember-sequence',
    grid: [2, 3], memorizeTime: 5000, lives: 3,
    range: [1, 12], sequenceLength: 5,
    description: { en: 'Remember the number sequence', ar: 'تذكر تسلسل الأرقام' }
  },
  {
    id: 8, name: { en: 'Symbol Match', ar: 'تطابق الرموز' },
    type: 'symbol', mechanic: 'remember-symbols',
    grid: [3, 3], memorizeTime: 4500, lives: 3,
    symbols: ['★','♦','♠','♣','♥','▲','■','●','◆'],
    description: { en: 'Remember the symbols', ar: 'تذكر الرموز' }
  },
  {
    id: 9, name: { en: 'Shape Memory', ar: 'ذاكرة الأشكال' },
    type: 'shape', mechanic: 'remember-shapes',
    grid: [3, 3], memorizeTime: 4500, lives: 3,
    shapes: ['circle','square','triangle','diamond','pentagon','hexagon','star','heart','cross'],
    description: { en: 'Remember the shapes', ar: 'تذكر الأشكال' }
  },
  {
    id: 10, name: { en: 'Colors + Numbers', ar: 'ألوان + أرقام' },
    type: 'mixed-color-number', mechanic: 'dual-task',
    grid: [3, 3], memorizeTime: 5000, lives: 3,
    colors: ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF'],
    range: [1, 9],
    description: { en: 'Remember both colors and numbers', ar: 'تذكر الألوان والأرقام معاً' }
  },
  {
    id: 11, name: { en: 'Images + Positions', ar: 'صور + مواقع' },
    type: 'mixed-emoji-position', mechanic: 'spatial-visual',
    grid: [4, 4], memorizeTime: 6000, lives: 4,
    emojis: ['🍎','🍌','🍇','🍉','🍓','🍒','🍑','🍍','🥝','🥥','🍋','🍊'],
    count: 6,
    description: { en: 'Remember emojis and their positions', ar: 'تذكر الإيموجي ومواقعها' }
  },
  {
    id: 12, name: { en: 'Symbols + Colors', ar: 'رموز + ألوان' },
    type: 'mixed-symbol-color', mechanic: 'association',
    grid: [3, 4], memorizeTime: 5500, lives: 4,
    symbols: ['★','♦','♠','♣','♥','▲','■','●','◆','✦','✹','✻'],
    colors: ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF','#06FFB4'],
    description: { en: 'Match symbols with their colors', ar: 'طابق الرموز مع ألوانها' }
  },
  {
    id: 13, name: { en: 'Mixed Challenge', ar: 'تحدي مختلط' },
    type: 'mixed-random', mechanic: 'random-combo',
    grid: [4, 4], memorizeTime: 6000, lives: 4,
    rounds: 3,
    description: { en: 'Random mechanics each round', ar: 'آليات عشوائية في كل جولة' }
  },
  {
    id: 14, name: { en: 'Fast Memory', ar: 'ذاكرة سريعة' },
    type: 'speed', mechanic: 'fast-challenge',
    grid: [4, 4], memorizeTime: 2000, lives: 3,
    colors: ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF','#06FFB4','#FF4081','#00E676'],
    count: 5,
    description: { en: 'Very short time to memorize!', ar: 'وقت قصير جداً للحفظ!' }
  },
  {
    id: 15, name: { en: 'Ultimate Challenge', ar: 'التحدي النهائي' },
    type: 'ultimate', mechanic: 'everything',
    grid: [5, 5], memorizeTime: 8000, lives: 5,
    colors: ['#FF006E','#FB5607','#FFBE0B','#8338EC','#3A86FF','#06FFB4','#FF4081','#00E676','#FFD740','#E040FB'],
    emojis: ['🦁','🐯','🐻','🐨','🐼','🐸','🐙','🦄','🦋','🐞'],
    symbols: ['★','♦','♠','♣','♥','▲','■','●','◆','✦'],
    shapes: ['circle','square','triangle','diamond','pentagon','hexagon','star','heart','cross','moon'],
    count: 8,
    description: { en: 'Everything combined. The ultimate test.', ar: 'كل شيء مجتمع. الاختبار النهائي.' }
  }
];

const ACHIEVEMENTS = [
  { id: 'first_win', name: { en: 'First Steps', ar: 'خطوات أولى' }, desc: { en: 'Complete Level 1', ar: 'أكمل المستوى 1' } },
  { id: 'halfway', name: { en: 'Halfway Hero', ar: 'بطل منتصف الطريق' }, desc: { en: 'Reach Level 8', ar: 'بلغ المستوى 8' } },
  { id: 'perfectionist', name: { en: 'Perfectionist', ar: ' perfectionist' }, desc: { en: 'Get 3 stars on any level', ar: 'احصل على 3 نجوم في أي مستوى' } },
  { id: 'speed_demon', name: { en: 'Speed Demon', ar: 'شيطان السرعة' }, desc: { en: 'Complete a level in under 5 seconds', ar: 'أكمل مستوى في أقل من 5 ثوانٍ' } },
  { id: 'untouchable', name: { en: 'Untouchable', ar: 'لا يُقهر' }, desc: { en: 'Complete a level without losing a life', ar: 'أكمل مستوى دون خسارة حياة' } },
  { id: 'champion', name: { en: 'Memory Champion', ar: 'بطل الذاكرة' }, desc: { en: 'Complete all 15 levels', ar: 'أكمل جميع المستويات الـ 15' } },
  { id: 'collector', name: { en: 'Star Collector', ar: 'جامع النجوم' }, desc: { en: 'Collect 30 stars total', ar: 'اجمع 30 نجمة إجمالاً' } },
  { id: 'night_owl', name: { en: 'Night Owl', ar: 'بومة الليل' }, desc: { en: 'Play after midnight', ar: 'العب بعد منتصف الليل' } }
];

const TRANSLATIONS = {
  en: {
    play: 'Play', continue: 'Continue', levelSelect: 'Level Select', settings: 'Settings',
    achievements: 'Achievements', bestScore: 'Best Score', pause: 'Pause', resume: 'Resume',
    restart: 'Restart', quit: 'Quit to Menu', gameOver: 'Game Over', victory: 'Victory!',
    level: 'Level', score: 'Score', lives: 'Lives', stars: 'Stars', time: 'Time',
    memorize: 'Memorize!', recall: 'Recall!', correct: 'Correct!', wrong: 'Wrong!',
    music: 'Music', sound: 'Sound', language: 'Language', objectSize: 'Object Size',
    brightness: 'Brightness', resetProgress: 'Reset Progress', small: 'Small', medium: 'Medium',
    large: 'Large', autoFit: 'Auto Fit', confirmReset: 'Reset all progress?',
    yes: 'Yes', no: 'No', english: 'English', arabic: 'العربية', nextLevel: 'Next Level',
    tryAgain: 'Try Again', menu: 'Menu', locked: 'Locked', unlocked: 'Unlocked',
    howToPlay: 'How to Play', close: 'Close', install: 'Install App',
    colorBlind: 'Color Blind Mode', on: 'On', off: 'Off'
  },
  ar: {
    play: 'العب', continue: 'استمر', levelSelect: 'اختيار المستوى', settings: 'الإعدادات',
    achievements: 'الإنجازات', bestScore: 'أفضل نتيجة', pause: 'إيقاف مؤقت', resume: 'استئناف',
    restart: 'إعادة', quit: 'خروج للقائمة', gameOver: 'انتهت اللعبة', victory: 'فوز!',
    level: 'المستوى', score: 'النقاط', lives: 'الحياة', stars: 'النجوم', time: 'الوقت',
    memorize: 'احفظ!', recall: 'تذكر!', correct: 'صحيح!', wrong: 'خطأ!',
    music: 'الموسيقى', sound: 'الصوت', language: 'اللغة', objectSize: 'حجم العناصر',
    brightness: 'السطوع', resetProgress: 'إعادة التقدم', small: 'صغير', medium: 'متوسط',
    large: 'كبير', autoFit: 'تلقائي', confirmReset: 'إعادة تعيين كل التقدم؟',
    yes: 'نعم', no: 'لا', english: 'English', arabic: 'العربية', nextLevel: 'المستوى التالي',
    tryAgain: 'حاول مرة أخرى', menu: 'القائمة', locked: 'مقفل', unlocked: 'مفتوح',
    howToPlay: 'كيفية اللعب', close: 'إغلاق', install: 'تثبيت التطبيق',
    colorBlind: 'وضع عمى الألوان', on: 'تشغيل', off: 'إيقاف'
  }
};

function t(key) {
  const lang = Storage.getSettings().language;
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;
}