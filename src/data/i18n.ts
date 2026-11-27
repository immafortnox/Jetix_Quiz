export type Lang = 'ru' | 'en';
export type ClassicModeId = 'classic50' | 'marathon150' | 'blitz20' | 'survival';
export type GameModeId = ClassicModeId | 'show' | 'mistakeRetry';

export interface I18nStrings {
  langBtn: string;
  soundTitleOn: string;
  soundTitleOff: string;
  menuBtn: string;
  authorsBtn: string;
  progressBtn: string;
  scoreHud: string;
  questionHud: string;
  streakPrefix: string;
  tabModes: string;
  tabShows: string;
  recordPrefix: string;
  mode50: string;
  mode150: string;
  modeBlitz: string;
  modeSurv: string;
  showFactsLbl: string;
  startBtn: string;
  startShowBtn: (name: string, count: number) => string;
  hintShield: string;
  hintSkip: string;
  shieldActiveBanner: string;
  shieldSavedToast: string;
  speedBonusTag: string;
  nextBtn: string;
  statusCorrect: string;
  statusTimeout: string;
  statusWrong: string;
  yourRankLbl: string;
  newRecordBadge: string;
  resScoreLbl: string;
  resAccLbl: string;
  resStreakLbl: string;
  resSpeedLbl: string;
  playAgainBtn: string;
  toMenuBtn: string;
  shareBtn: string;
  shareCopied: string;
  toggleMistakesOpen: (n: number) => string;
  toggleMistakesClose: string;
  retryMistakesBtn: (n: number) => string;
  noMistakesBanner: string;
  yourAnswerLbl: string;
  correctAnswerLbl: string;
  timeoutAnswerLbl: string;
  modalAuthorsTitle: string;
  modalProgressTitle: string;
  tabProgressOverview: string;
  tabProgressAch: string;
  modeRecordsTitle: string;
  showsMasteryTitle: string;
  overallArchiveLbl: (m: number, t: number, pct: number) => string;
  overallArchiveCompact: (m: number, t: number) => string;
  achievementsUnlockedLbl: (u: number, t: number) => string;
  achievementToastPrefix: string;
  modeNames: Record<GameModeId, string>;
  guessedSummary: (c: number, t: number) => string;
  blitzRuleNote: string;
  survivalRuleNote: string;
  classicRuleNote: string;
  marathonRuleNote: string;
  questionsShort: (n: number) => string;
  confirmExitTitle: string;
  confirmExitDesc: string;
  confirmExitStay: string;
  confirmExitLeave: string;
}

export const I18N: Record<Lang, I18nStrings> = {
  ru: {
    langBtn: 'RU',
    soundTitleOn: 'Звук включен',
    soundTitleOff: 'Звук выключен',
    menuBtn: 'МЕНЮ',
    authorsBtn: 'АВТОРЫ',
    progressBtn: 'ПРОГРЕСС',
    scoreHud: 'БАЛЛЫ',
    questionHud: 'ВОПРОС',
    streakPrefix: 'СЕРИЯ',
    tabModes: 'РЕЖИМЫ',
    tabShows: 'ПО СЕРИАЛАМ',
    recordPrefix: 'Рекорд',
    mode50: '50 ВОПРОСОВ',
    mode150: 'ВСЕ 150',
    modeBlitz: 'БЛИЦ (20)',
    modeSurv: '3 ЖИЗНИ',
    showFactsLbl: 'Показывать факты после ответа',
    startBtn: 'ИГРАТЬ',
    startShowBtn: (name, count) => `ИГРАТЬ · ${name} (${count})`,
    hintShield: 'ШАНС x2',
    hintSkip: 'ПРОПУСК',
    shieldActiveBanner: 'ШАНС x2 АКТИВЕН',
    shieldSavedToast: 'Щит сработал — выбери другой вариант',
    speedBonusTag: '+1 СКОРОСТЬ',
    nextBtn: 'ДАЛЕЕ →',
    statusCorrect: 'ВЕРНО!',
    statusTimeout: 'ВРЕМЯ ВЫШЛО!',
    statusWrong: 'ОШИБКА!',
    yourRankLbl: 'ТВОЙ РАНГ',
    newRecordBadge: 'НОВЫЙ РЕКОРД',
    resScoreLbl: 'БАЛЛЫ',
    resAccLbl: 'ТОЧНОСТЬ',
    resStreakLbl: 'СЕРИЯ',
    resSpeedLbl: 'СКОРОСТЬ',
    playAgainBtn: 'ЕЩЕ РАЗ',
    toMenuBtn: 'В МЕНЮ',
    shareBtn: 'ПОДЕЛИТЬСЯ',
    shareCopied: 'Результат скопирован',
    toggleMistakesOpen: (n) => `РАЗБОР ОШИБОК (${n})`,
    toggleMistakesClose: 'СКРЫТЬ ОШИБКИ',
    retryMistakesBtn: (n) => `ОТРАБОТАТЬ ОШИБКИ (${n})`,
    noMistakesBanner: 'Идеально — ни одной ошибки!',
    yourAnswerLbl: 'Твой ответ',
    correctAnswerLbl: 'Верно',
    timeoutAnswerLbl: 'Время вышло',
    modalAuthorsTitle: 'АВТОРЫ',
    modalProgressTitle: 'ПРОГРЕСС',
    tabProgressOverview: 'РЕКОРДЫ И ШОУ',
    tabProgressAch: 'ДОСТИЖЕНИЯ',
    modeRecordsTitle: 'Рекорды по режимам',
    showsMasteryTitle: 'Знание мультсериалов',
    overallArchiveLbl: (m, t, pct) => `Изучено ${m} из ${t} вопросов · ${pct}%`,
    overallArchiveCompact: (m, t) => `${m} / ${t}`,
    achievementsUnlockedLbl: (u, t) => `Открыто ${u} из ${t}`,
    achievementToastPrefix: 'ДОСТИЖЕНИЕ',
    modeNames: {
      classic50: '50 вопросов',
      marathon150: 'Все 150',
      blitz20: 'Блиц (20)',
      survival: '3 жизни',
      show: 'По сериалу',
      mistakeRetry: 'Работа над ошибками',
    },
    guessedSummary: (c, t) => `Угадано ${c} из ${t}`,
    blitzRuleNote: '15 сек на вопрос · +1 за быстрый ответ',
    survivalRuleNote: 'Игра до 3 ошибок · комбо до x3',
    classicRuleNote: '50 случайных вопросов · комбо до x3',
    marathonRuleNote: 'Вся база из 150 вопросов · комбо до x3',
    questionsShort: (n) => `${n} вопр.`,
    confirmExitTitle: 'ВЫЙТИ В МЕНЮ?',
    confirmExitDesc: 'Прогресс текущего раунда не сохранится.',
    confirmExitStay: 'ПРОДОЛЖИТЬ',
    confirmExitLeave: 'ВЫЙТИ',
  },
  en: {
    langBtn: 'EN',
    soundTitleOn: 'Sound On',
    soundTitleOff: 'Sound Off',
    menuBtn: 'MENU',
    authorsBtn: 'AUTHORS',
    progressBtn: 'PROGRESS',
    scoreHud: 'SCORE',
    questionHud: 'QUESTION',
    streakPrefix: 'STREAK',
    tabModes: 'MODES',
    tabShows: 'BY SHOW',
    recordPrefix: 'Best',
    mode50: '50 QUESTIONS',
    mode150: 'ALL 150',
    modeBlitz: 'BLITZ (20)',
    modeSurv: '3 LIVES',
    showFactsLbl: 'Show fun facts after answering',
    startBtn: 'PLAY',
    startShowBtn: (name, count) => `PLAY · ${name} (${count})`,
    hintShield: '2ND CHANCE',
    hintSkip: 'SKIP',
    shieldActiveBanner: '2ND CHANCE ACTIVE',
    shieldSavedToast: 'Shield saved you — pick another answer',
    speedBonusTag: '+1 SPEED',
    nextBtn: 'NEXT →',
    statusCorrect: 'CORRECT!',
    statusTimeout: "TIME'S UP!",
    statusWrong: 'WRONG!',
    yourRankLbl: 'YOUR RANK',
    newRecordBadge: 'NEW RECORD',
    resScoreLbl: 'SCORE',
    resAccLbl: 'ACCURACY',
    resStreakLbl: 'STREAK',
    resSpeedLbl: 'SPEED',
    playAgainBtn: 'PLAY AGAIN',
    toMenuBtn: 'MENU',
    shareBtn: 'SHARE',
    shareCopied: 'Result copied to clipboard',
    toggleMistakesOpen: (n) => `REVIEW MISTAKES (${n})`,
    toggleMistakesClose: 'HIDE MISTAKES',
    retryMistakesBtn: (n) => `RETRY MISTAKES (${n})`,
    noMistakesBanner: 'Flawless run — zero mistakes!',
    yourAnswerLbl: 'Your pick',
    correctAnswerLbl: 'Correct',
    timeoutAnswerLbl: "Time's up",
    modalAuthorsTitle: 'AUTHORS',
    modalProgressTitle: 'PROGRESS',
    tabProgressOverview: 'RECORDS & SHOWS',
    tabProgressAch: 'ACHIEVEMENTS',
    modeRecordsTitle: 'Best Scores by Mode',
    showsMasteryTitle: 'Show Mastery',
    overallArchiveLbl: (m, t, pct) => `Mastered ${m} of ${t} questions · ${pct}%`,
    overallArchiveCompact: (m, t) => `${m} / ${t}`,
    achievementsUnlockedLbl: (u, t) => `Unlocked ${u} of ${t}`,
    achievementToastPrefix: 'ACHIEVEMENT',
    modeNames: {
      classic50: '50 Questions',
      marathon150: 'All 150',
      blitz20: 'Blitz (20)',
      survival: '3 Lives',
      show: 'By Show',
      mistakeRetry: 'Mistake Practice',
    },
    guessedSummary: (c, t) => `Correct ${c} of ${t}`,
    blitzRuleNote: '15s per question · +1 speed bonus',
    survivalRuleNote: 'Play until 3 misses · up to x3 combo',
    classicRuleNote: '50 shuffled questions · up to x3 combo',
    marathonRuleNote: 'All 150 questions · up to x3 combo',
    questionsShort: (n) => `${n} q`,
    confirmExitTitle: 'EXIT TO MENU?',
    confirmExitDesc: 'Your current round progress will be lost.',
    confirmExitStay: 'CONTINUE',
    confirmExitLeave: 'EXIT',
  },
};
