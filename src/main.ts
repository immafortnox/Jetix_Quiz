import './index.css';
import { QUESTIONS_DB, type QuizQuestion } from './data/questions';
import { MASCOT_SVG, LOGO_TITLE_RU, LOGO_TITLE_EN } from './data/assets';
import { I18N, type ClassicModeId, type GameModeId, type Lang } from './data/i18n';
import {
  SHOW_GROUPS,
  computeShowMastery,
  getQuestionsForShowGroup,
  type ShowGroupId,
} from './data/shows';
import { ACHIEVEMENTS, type AchievementDef } from './data/achievements';
import { sfx } from './engine/audio';
import { confetti } from './engine/confetti';
import { tg } from './engine/telegram';
import { getRankForModeScore, getRankForSession } from './engine/ranks';
import {
  flushTelegramCloudSync,
  isClassicMode,
  loadPlayerStats,
  savePlayerStats,
  syncStatsWithTelegramCloud,
  type PlayerStats,
} from './engine/storage';

type AppScreen = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type MenuTab = 'modes' | 'shows';

interface OptionMapping {
  origIdx: number;
  isCorrect: boolean;
}

interface SessionMistake {
  question: QuizQuestion;
  pickedOrigIdx: number | null;
  isTimeout: boolean;
}

interface ActiveGameState {
  screen: AppScreen;
  menuTab: MenuTab;
  mode: GameModeId;
  selectedClassicMode: ClassicModeId;
  selectedShowId: ShowGroupId;
  pool: QuizQuestion[];
  currentIndex: number;
  score: number;
  correctCount: number;
  answeredCount: number;
  speedBonusCount: number;
  streak: number;
  maxStreakSession: number;
  lives: number;
  hints5050: number;
  hintsShield: number;
  hintsSkip: number;
  usedAnyLifeline: boolean;
  shieldActive: boolean;
  used5050Current: boolean;
  answeredCurrent: boolean;
  lastAnswerStatus: 'correct' | 'wrong' | 'timeout' | null;
  lastRunWasNewRecord: boolean;
  mistakesExpanded: boolean;
  timerIv: number | null;
  autoAdvanceTimer: number | null;
  pendingAutoAdvance: boolean;
  timerPaused: boolean;
  timeLeft: number;
  lastTickSecond: number;
  currentOptionsMap: OptionMapping[];
  sessionMistakes: SessionMistake[];
}

const SOUND_ON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const SOUND_OFF_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

let playerStats: PlayerStats = loadPlayerStats();
let activeProgressTab: 'overview' | 'achievements' = 'overview';

const gameState: ActiveGameState = {
  screen: 'TITLE_MENU',
  menuTab: 'modes',
  mode: 'classic50',
  selectedClassicMode: 'classic50',
  selectedShowId: 'naruto',
  pool: [],
  currentIndex: 0,
  score: 0,
  correctCount: 0,
  answeredCount: 0,
  speedBonusCount: 0,
  streak: 0,
  maxStreakSession: 0,
  lives: 3,
  hints5050: 3,
  hintsShield: 2,
  hintsSkip: 2,
  usedAnyLifeline: false,
  shieldActive: false,
  used5050Current: false,
  answeredCurrent: false,
  lastAnswerStatus: null,
  lastRunWasNewRecord: false,
  mistakesExpanded: false,
  timerIv: null,
  autoAdvanceTimer: null,
  pendingAutoAdvance: false,
  timerPaused: false,
  timeLeft: 15,
  lastTickSecond: 15,
  currentOptionsMap: [],
  sessionMistakes: [],
};

function el<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing DOM element #${id}`);
  return node as T;
}

function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function clearTimers(): void {
  if (gameState.timerIv !== null) {
    clearInterval(gameState.timerIv);
    gameState.timerIv = null;
  }
  if (gameState.autoAdvanceTimer !== null) {
    clearTimeout(gameState.autoAdvanceTimer);
    gameState.autoAdvanceTimer = null;
  }
}

function scrollToTop(): void {
  try {
    window.scrollTo({ top: 0, behavior: 'auto' });
  } catch {
    window.scrollTo(0, 0);
  }
}

/* ==================== TOASTS ==================== */

function showToast(title: string, subtitle?: string, iconSvg?: string): void {
  const stack = el('toastStack');
  const toast = document.createElement('div');
  toast.className = 'jetix-toast';

  if (iconSvg) {
    const iconBox = document.createElement('div');
    iconBox.style.width = '28px';
    iconBox.style.height = '28px';
    iconBox.style.borderRadius = '8px';
    iconBox.style.background = 'rgba(245, 10, 10, 0.22)';
    iconBox.style.color = '#FF6B6B';
    iconBox.style.display = 'flex';
    iconBox.style.alignItems = 'center';
    iconBox.style.justifyContent = 'center';
    iconBox.style.flexShrink = '0';
    iconBox.innerHTML = iconSvg;
    const svg = iconBox.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', '16');
      svg.setAttribute('height', '16');
    }
    toast.appendChild(iconBox);
  }

  const col = document.createElement('div');
  col.style.flex = '1';
  col.style.minWidth = '0';

  const tEl = document.createElement('div');
  tEl.style.fontSize = '12px';
  tEl.style.fontWeight = '900';
  tEl.style.letterSpacing = '0.04em';
  tEl.style.color = '#FFFFFF';
  tEl.textContent = title;
  col.appendChild(tEl);

  if (subtitle) {
    const sEl = document.createElement('div');
    sEl.style.fontSize = '11.5px';
    sEl.style.fontWeight = '600';
    sEl.style.color = '#D1D5DB';
    sEl.style.marginTop = '2px';
    sEl.textContent = subtitle;
    col.appendChild(sEl);
  }

  toast.appendChild(col);
  stack.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('toast-leaving');
    window.setTimeout(() => toast.remove(), 200);
  }, 2600);
}

/* ==================== ACHIEVEMENTS ==================== */

function unlockAchievement(id: string): void {
  if (playerStats.achievements[id]) return;
  const def: AchievementDef | undefined = ACHIEVEMENTS.find((a) => a.id === id);
  if (!def) return;
  playerStats.achievements[id] = Date.now();
  savePlayerStats(playerStats);
  sfx.achievement();
  tg.notify('success');

  const lang = playerStats.lang;
  const t = I18N[lang];
  showToast(
    `${t.achievementToastPrefix}: ${lang === 'en' ? def.titleEn : def.titleRu}`,
    lang === 'en' ? def.descEn : def.descRu,
    def.iconSvg
  );
}

function checkLiveAchievements(): void {
  if (gameState.streak >= 5) unlockAchievement('streak_5');
  if (gameState.streak >= 10) unlockAchievement('streak_10');
  if (gameState.mode === 'survival' && gameState.correctCount >= 20) {
    unlockAchievement('survivor_pro');
  }
  if (playerStats.masteredIds.length >= 50) unlockAchievement('archive_50');
  if (playerStats.masteredIds.length >= QUESTIONS_DB.length) unlockAchievement('archive_150');

  const mastery = computeShowMastery(QUESTIONS_DB, playerStats.masteredIds);
  if (mastery.some((m) => m.group.id !== 'classics' && m.percent === 100)) {
    unlockAchievement('show_master');
  }
}

function checkEndOfRoundAchievements(accuracy: number, rankTier: string): void {
  unlockAchievement('first_game');
  if (gameState.mode === 'blitz20' && gameState.speedBonusCount >= 5) {
    unlockAchievement('speed_demon');
  }
  if (!gameState.usedAnyLifeline && gameState.answeredCount >= 10 && accuracy >= 80) {
    unlockAchievement('pure_instinct');
  }
  if (rankTier === 'hokage') {
    unlockAchievement('hokage_rank');
  }
  checkLiveAchievements();
}

/* ==================== MODALS & TELEGRAM BACK ==================== */

function getOpenModalId(): string | null {
  for (const id of ['modalConfirmExit', 'modalProgress', 'modalAuthors']) {
    if (!el(id).classList.contains('hidden')) return id;
  }
  return null;
}

function syncTelegramBackButton(): void {
  const openModalId = getOpenModalId();
  if (openModalId) {
    tg.setBackButton(true, () => closeModal(openModalId));
    return;
  }
  if (gameState.screen === 'PLAYING') {
    tg.setBackButton(true, () => requestReturnToMenu());
    return;
  }
  if (gameState.screen !== 'TITLE_MENU') {
    tg.setBackButton(true, () => returnToMenu());
    return;
  }
  tg.setBackButton(false);
}

function openModal(id: string): void {
  sfx.click();
  tg.impact('light');
  el(id).classList.remove('hidden');
  document.body.classList.add('modal-open');
  if (id === 'modalProgress') renderProgressModal();
  syncTelegramBackButton();
}

function closeModal(id: string): void {
  sfx.click();
  el(id).classList.add('hidden');
  const shouldResumeAutoAdvance = id === 'modalConfirmExit' && gameState.pendingAutoAdvance;
  if (id === 'modalConfirmExit') {
    gameState.timerPaused = false;
    gameState.pendingAutoAdvance = false;
  }
  if (!getOpenModalId()) {
    document.body.classList.remove('modal-open');
  }
  syncTelegramBackButton();
  if (shouldResumeAutoAdvance && gameState.screen === 'PLAYING') {
    advanceQuestion();
  }
}

function requestReturnToMenu(): void {
  if (
    gameState.screen === 'PLAYING' &&
    (gameState.answeredCount > 0 || gameState.mode === 'blitz20' || gameState.usedAnyLifeline)
  ) {
    gameState.timerPaused = true;
    if (gameState.autoAdvanceTimer !== null) {
      clearTimeout(gameState.autoAdvanceTimer);
      gameState.autoAdvanceTimer = null;
      gameState.pendingAutoAdvance = true;
    }
    openModal('modalConfirmExit');
    return;
  }
  returnToMenu();
}

/* ==================== MENU UI ==================== */

function updateSoundButtonUI(): void {
  const t = I18N[playerStats.lang];
  const btn = el('btnToggleSound');
  el('soundIconWrap').innerHTML = sfx.enabled ? SOUND_ON_SVG : SOUND_OFF_SVG;
  btn.classList.toggle('is-muted', !sfx.enabled);
  btn.title = sfx.enabled ? t.soundTitleOn : t.soundTitleOff;
}

function renderShowsPickerGrid(): void {
  const container = el('showsPickerGrid');
  const lang = playerStats.lang;
  const mastery = computeShowMastery(QUESTIONS_DB, playerStats.masteredIds);

  container.innerHTML = '';
  for (const row of mastery) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `show-pick-btn ${gameState.selectedShowId === row.group.id ? 'active' : ''}`;

    const top = document.createElement('div');
    top.className = 'show-pick-top';

    const name = document.createElement('span');
    name.className = 'show-pick-name';
    name.textContent = lang === 'en' ? row.group.nameEn : row.group.nameRu;

    const meta = document.createElement('span');
    meta.className = 'show-pick-meta tabular-nums';
    meta.textContent = `${row.mastered}/${row.total}`;

    top.append(name, meta);

    const bar = document.createElement('div');
    bar.className = 'show-pick-bar';
    const fill = document.createElement('div');
    fill.className = 'show-pick-fill';
    fill.style.width = `${row.percent}%`;
    fill.style.background = row.percent === 100 ? '#15803D' : row.group.accent;
    bar.appendChild(fill);

    btn.append(top, bar);
    btn.addEventListener('click', () => {
      sfx.click();
      tg.selection();
      gameState.selectedShowId = row.group.id;
      renderShowsPickerGrid();
      updateMenuStateUI();
    });
    container.appendChild(btn);
  }
}

function updateMenuStateUI(): void {
  const lang = playerStats.lang;
  const t = I18N[lang];

  const isModesTab = gameState.menuTab === 'modes';
  el('menuTabModes').classList.toggle('active', isModesTab);
  el('menuTabModes').setAttribute('aria-selected', String(isModesTab));
  el('menuTabShows').classList.toggle('active', !isModesTab);
  el('menuTabShows').setAttribute('aria-selected', String(!isModesTab));

  el('menuPaneModes').classList.toggle('hidden', !isModesTab);
  el('menuPaneShows').classList.toggle('hidden', isModesTab);

  // Header subtle archive progress (compact on mobile, full on desktop)
  const mastered = playerStats.masteredIds.length;
  const total = QUESTIONS_DB.length;
  const pct = Math.round((mastered / total) * 100);
  const isWide = window.matchMedia('(min-width: 640px)').matches;
  el('menuArchiveHeader').textContent = isWide
    ? t.overallArchiveLbl(mastered, total, pct)
    : `${t.overallArchiveCompact(mastered, total)} · ${pct}%`;

  // Sync active pill with selectedClassicMode
  document.querySelectorAll<HTMLButtonElement>('.mode-pill[data-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-mode') === gameState.selectedClassicMode);
  });

  // Mode tab meta + Start button label
  const mode = gameState.selectedClassicMode;
  const rec = playerStats.modeRecords[mode];
  const rk = getRankForModeScore(rec.bestScore, mode, lang);
  el('menuHighScoreBadge').textContent = `${t.recordPrefix}: ${rec.bestScore} · ${rk.title}`;

  const ruleMap: Record<ClassicModeId, string> = {
    classic50: t.classicRuleNote,
    marathon150: t.marathonRuleNote,
    blitz20: t.blitzRuleNote,
    survival: t.survivalRuleNote,
  };
  el('modeRuleNote').textContent = ruleMap[mode];

  if (isModesTab) {
    el('btnStartGame').textContent = t.startBtn;
  } else {
    const showMeta =
      SHOW_GROUPS.find((g) => g.id === gameState.selectedShowId) ?? SHOW_GROUPS[0];
    const count = getQuestionsForShowGroup(QUESTIONS_DB, showMeta.id).length;
    const label = lang === 'en' ? showMeta.nameEn : showMeta.nameRu;
    el('btnStartGame').textContent = t.startShowBtn(label, count);
  }
}

function applyLanguageUI(): void {
  const lang: Lang = playerStats.lang;
  const t = I18N[lang];
  document.documentElement.lang = lang;

  const logoSrc = lang === 'en' ? LOGO_TITLE_EN : LOGO_TITLE_RU;
  el<HTMLImageElement>('heroTitleImg').src = logoSrc;
  el<HTMLImageElement>('visualTitleImg').src = logoSrc;
  el<HTMLImageElement>('heroMascotImg').src = MASCOT_SVG;
  el<HTMLImageElement>('visualMascotImg').src = MASCOT_SVG;

  el('langBtnTxt').textContent = t.langBtn;
  updateSoundButtonUI();

  el('lblMenuBtn').textContent = t.menuBtn;
  el('lblProgressBtn').textContent = t.progressBtn;
  el('btnOpenAuthors').title = t.authorsBtn;
  el('btnOpenProgress').title = t.progressBtn;

  el('lblScoreHud').textContent = t.scoreHud;
  el('lblQuestionHud').textContent = t.questionHud;
  el('menuTabModes').textContent = t.tabModes;
  el('menuTabShows').textContent = t.tabShows;

  el('modeBtn50').textContent = t.mode50;
  el('modeBtn150').textContent = t.mode150;
  el('modeBtnBlitz').textContent = t.modeBlitz;
  el('modeBtnSurv').textContent = t.modeSurv;
  el('lblShowFacts').textContent = t.showFactsLbl;

  el('lblHintShield').textContent = t.hintShield;
  el('lblHintSkip').textContent = t.hintSkip;
  el('shieldActiveBanner').textContent = t.shieldActiveBanner;
  el('btnNextQuestion').textContent = t.nextBtn;

  el('lblYourRank').textContent = t.yourRankLbl;
  el('resNewRecordBadge').textContent = t.newRecordBadge;
  el('lblResScore').textContent = t.resScoreLbl;
  el('lblResAccuracy').textContent = t.resAccLbl;
  el('lblResStreak').textContent = t.resStreakLbl;
  el('lblResSpeed').textContent = t.resSpeedLbl;
  el('btnPlayAgain').textContent = t.playAgainBtn;
  el('btnShareResult').textContent = t.shareBtn;
  el('btnResToMenu').textContent = t.toMenuBtn;
  el('noMistakesBanner').textContent = t.noMistakesBanner;

  el('lblModalAuthorsTitle').textContent = t.modalAuthorsTitle;
  el('lblModalProgressTitle').textContent = t.modalProgressTitle;
  el('tabBtnOverview').textContent = t.tabProgressOverview;
  el('tabBtnAchievements').textContent = t.tabProgressAch;

  el('lblConfirmExitTitle').textContent = t.confirmExitTitle;
  el('lblConfirmExitDesc').textContent = t.confirmExitDesc;
  el('btnConfirmExitCancel').textContent = t.confirmExitStay;
  el('btnConfirmExitLeave').textContent = t.confirmExitLeave;

  renderShowsPickerGrid();
  updateMenuStateUI();

  if (gameState.screen === 'PLAYING') {
    refreshActiveQuestionLanguage();
  } else if (gameState.screen === 'ROUND_SUMMARY') {
    renderResultsDetails();
  }

  if (!el('modalProgress').classList.contains('hidden')) {
    renderProgressModal();
  }
}

/* ==================== GAMEPLAY ENGINE ==================== */

function spawnFloatingScore(pointsEarned: number, gotSpeedBonus: boolean): void {
  const layer = el('floatScoreLayer');
  layer.innerHTML = '';

  const pop = document.createElement('div');
  pop.className = 'float-score-pop tabular-nums';
  pop.textContent = `+${pointsEarned}`;
  layer.appendChild(pop);

  if (gotSpeedBonus) {
    const speedTag = document.createElement('div');
    speedTag.className = 'float-speed-pop';
    speedTag.textContent = I18N[playerStats.lang].speedBonusTag;
    layer.appendChild(speedTag);
  }
}

function setMascotMood(mood: 'idle' | 'streak' | 'correct' | 'wrong' | 'shield'): void {
  const img = el('visualMascotImg');
  img.className = 'visual-mascot-img';
  if (mood === 'streak') img.classList.add('mascot-streak');
  else if (mood === 'correct') img.classList.add('mascot-correct');
  else if (mood === 'wrong') img.classList.add('mascot-wrong');
  else if (mood === 'shield') img.classList.add('mascot-shield');
}

function setHeaderForScreen(screen: AppScreen): void {
  const inGame = screen === 'PLAYING';
  const inMenu = screen === 'TITLE_MENU';

  el('topHeader').classList.toggle('is-playing', inGame);
  el('hudLeftMenu').classList.toggle('hidden', !inMenu);
  el('hudLeftGame').classList.toggle('hidden', !inGame);
  el('hudCenterGame').classList.toggle('hidden', !inGame);

  // Header actions:
  // Menu/Results: RU/EN, Sound, Progress, Authors (clean 4 buttons)
  // Playing: Sound + Menu (clean 2 buttons!)
  el('btnToggleLang').classList.toggle('hidden', inGame);
  el('btnOpenProgress').classList.toggle('hidden', inGame);
  el('btnOpenAuthors').classList.toggle('hidden', inGame);
  el('btnBackToMenu').classList.toggle('hidden', !inGame);
}

function startGame(options?: {
  overrideMode?: GameModeId;
  showId?: ShowGroupId;
  customPool?: QuizQuestion[];
}): void {
  sfx.click();
  tg.impact('medium');
  clearTimers();
  confetti.stop();
  gameState.timerPaused = false;
  gameState.pendingAutoAdvance = false;

  let targetMode: GameModeId;
  if (options?.overrideMode) {
    targetMode = options.overrideMode;
  } else {
    targetMode = gameState.menuTab === 'shows' ? 'show' : gameState.selectedClassicMode;
  }
  gameState.mode = targetMode;

  if (options?.showId) {
    gameState.selectedShowId = options.showId;
  }

  let ordered: QuizQuestion[];
  if (options?.customPool && options.customPool.length > 0) {
    ordered = shuffleArray(options.customPool);
  } else if (targetMode === 'show') {
    ordered = shuffleArray(getQuestionsForShowGroup(QUESTIONS_DB, gameState.selectedShowId));
  } else {
    ordered = shuffleArray(QUESTIONS_DB);
    if (targetMode === 'classic50') {
      ordered = ordered.slice(0, 50);
    } else if (targetMode === 'blitz20') {
      ordered = ordered.slice(0, 20);
    }
  }

  gameState.screen = 'PLAYING';
  gameState.pool = ordered;
  gameState.currentIndex = 0;
  gameState.score = 0;
  gameState.correctCount = 0;
  gameState.answeredCount = 0;
  gameState.speedBonusCount = 0;
  gameState.streak = 0;
  gameState.maxStreakSession = 0;
  gameState.lives = 3;
  const compactHints = ordered.length <= 15;
  gameState.hints5050 = compactHints ? 2 : 3;
  gameState.hintsShield = compactHints ? 1 : 2;
  gameState.hintsSkip = compactHints ? 1 : 2;
  gameState.usedAnyLifeline = false;
  gameState.shieldActive = false;
  gameState.used5050Current = false;
  gameState.answeredCurrent = false;
  gameState.lastAnswerStatus = null;
  gameState.lastRunWasNewRecord = false;
  gameState.mistakesExpanded = false;
  gameState.sessionMistakes = [];

  const appRoot = el('appRoot');
  appRoot.classList.remove('bg-menu-screen');
  appRoot.classList.add('bg-game-screen');

  el('screenMenu').classList.add('hidden');
  el('screenResults').classList.add('hidden');
  el('screenGame').classList.remove('hidden');

  setHeaderForScreen('PLAYING');
  syncTelegramBackButton();
  scrollToTop();
  renderQuestion();
}

function replayQuestionTransition(): void {
  const qEl = el('questionText');
  const gridEl = el('answersGrid');
  qEl.classList.remove('question-enter');
  gridEl.classList.remove('question-enter');
  void qEl.offsetWidth;
  qEl.classList.add('question-enter');
  gridEl.classList.add('question-enter');
}

function renderQuestion(): void {
  clearTimers();
  gameState.timerPaused = false;
  gameState.pendingAutoAdvance = false;
  gameState.answeredCurrent = false;
  gameState.shieldActive = false;
  gameState.used5050Current = false;
  gameState.lastAnswerStatus = null;

  const qObj = gameState.pool[gameState.currentIndex];
  if (!qObj) {
    finishGame();
    return;
  }

  const lang = playerStats.lang;
  const t = I18N[lang];
  const catText = lang === 'en' ? qObj.cat_en : qObj.cat;
  const qText = lang === 'en' ? qObj.q_en : qObj.q;
  const optsList = lang === 'en' ? qObj.opts_en : qObj.opts;

  el('hudScoreVal').textContent = String(gameState.score);
  el('hudQuestionCounter').textContent = `${gameState.currentIndex + 1}/${gameState.pool.length}`;

  const vbox = el('questionVisualBox');
  vbox.className = 'visual-screen-box';
  el('visualShowBadge').textContent = catText.toUpperCase();
  el('shieldActiveBanner').classList.add('hidden');
  el('floatScoreLayer').innerHTML = '';

  setMascotMood(gameState.streak >= 3 ? 'streak' : 'idle');
  if (window.scrollY > 4) scrollToTop();

  const comboEl = el('hudComboBadge');
  if (gameState.streak >= 3) {
    const mult = Math.min(3, 1 + Math.floor(gameState.streak / 3));
    comboEl.textContent = `${t.streakPrefix} x${mult} (${gameState.streak})`;
    comboEl.classList.remove('is-invisible');
  } else {
    comboEl.classList.add('is-invisible');
  }

  const livesWrap = el('hudLivesWrap');
  if (gameState.mode === 'survival') {
    livesWrap.textContent =
      '❤️'.repeat(Math.max(0, gameState.lives)) +
      '🖤'.repeat(Math.max(0, 3 - gameState.lives));
    livesWrap.classList.remove('hidden');
  } else {
    livesWrap.classList.add('hidden');
  }

  el('count5050').textContent = String(gameState.hints5050);
  el('countShield').textContent = String(gameState.hintsShield);
  el('countSkip').textContent = String(gameState.hintsSkip);
  el<HTMLButtonElement>('btnHint5050').disabled = gameState.hints5050 <= 0;
  el<HTMLButtonElement>('btnHintShield').disabled = gameState.hintsShield <= 0;
  el('btnHintShield').classList.remove('is-active-shield');
  el<HTMLButtonElement>('btnHintSkip').disabled = gameState.hintsSkip <= 0;

  el('questionText').textContent = qText;
  el('factBanner').classList.add('hidden');

  const indexedOpts: OptionMapping[] = shuffleArray(
    [0, 1, 2, 3].map((idx) => ({
      origIdx: idx,
      isCorrect: idx === qObj.ans,
    }))
  );
  gameState.currentOptionsMap = indexedOpts;

  const btns = document.querySelectorAll<HTMLButtonElement>('.ans-btn');
  btns.forEach((btn, i) => {
    btn.disabled = false;
    btn.className = 'ans-btn jetix-btn';
    const labelSpan = btn.querySelector('.ans-label');
    if (labelSpan) {
      labelSpan.textContent = optsList[indexedOpts[i].origIdx];
    }
  });

  replayQuestionTransition();

  const timerWrap = el('hudTimerWrap');
  const timerBar = el('hudTimerBar');
  timerWrap.classList.remove('timer-urgent');

  if (gameState.mode === 'blitz20') {
    timerWrap.classList.remove('hidden');
    gameState.timeLeft = 15;
    gameState.lastTickSecond = 15;
    timerBar.style.transform = 'scaleX(1)';

    gameState.timerIv = window.setInterval(() => {
      if (gameState.timerPaused) return;
      gameState.timeLeft = Math.max(0, gameState.timeLeft - 0.1);
      timerBar.style.transform = `scaleX(${Math.max(0, gameState.timeLeft / 15)})`;

      const secCeil = Math.ceil(gameState.timeLeft);
      if (secCeil <= 5 && secCeil > 0 && secCeil < gameState.lastTickSecond) {
        gameState.lastTickSecond = secCeil;
        timerWrap.classList.add('timer-urgent');
        sfx.tick(secCeil <= 2);
        tg.selection();
      }

      if (gameState.timeLeft <= 0) {
        clearTimers();
        handleAnswer(-1);
      }
    }, 100);
  } else {
    timerWrap.classList.add('hidden');
  }
}

function refreshActiveQuestionLanguage(): void {
  const qObj = gameState.pool[gameState.currentIndex];
  if (!qObj) return;
  const lang = playerStats.lang;
  const t = I18N[lang];

  el('visualShowBadge').textContent = (lang === 'en' ? qObj.cat_en : qObj.cat).toUpperCase();
  el('questionText').textContent = lang === 'en' ? qObj.q_en : qObj.q;

  if (gameState.streak >= 3) {
    const mult = Math.min(3, 1 + Math.floor(gameState.streak / 3));
    el('hudComboBadge').textContent = `${t.streakPrefix} x${mult} (${gameState.streak})`;
  }

  const optsList = lang === 'en' ? qObj.opts_en : qObj.opts;
  document.querySelectorAll<HTMLButtonElement>('.ans-btn').forEach((btn, i) => {
    const mapItem = gameState.currentOptionsMap[i];
    const labelSpan = btn.querySelector('.ans-label');
    if (mapItem && labelSpan) {
      labelSpan.textContent = optsList[mapItem.origIdx];
    }
  });

  if (gameState.answeredCurrent) {
    const badge = el('factStatusBadge');
    if (gameState.lastAnswerStatus === 'correct') badge.textContent = t.statusCorrect;
    else if (gameState.lastAnswerStatus === 'timeout') badge.textContent = t.statusTimeout;
    else badge.textContent = t.statusWrong;
    el('factTextContent').textContent = lang === 'en' ? qObj.fact_en : qObj.fact;
  }
}

function handleAnswer(clickedIdx: number): void {
  if (gameState.answeredCurrent) return;
  const qObj = gameState.pool[gameState.currentIndex];
  if (!qObj) return;

  const btns = document.querySelectorAll<HTMLButtonElement>('.ans-btn');
  const lang = playerStats.lang;
  const t = I18N[lang];

  // Shield absorbs 1 wrong pick
  if (
    clickedIdx >= 0 &&
    !gameState.currentOptionsMap[clickedIdx].isCorrect &&
    gameState.shieldActive
  ) {
    sfx.shieldBlock();
    tg.notify('warning');
    gameState.shieldActive = false;
    btns[clickedIdx].classList.add('ans-wrong');
    btns[clickedIdx].disabled = true;

    el('questionVisualBox').classList.remove('state-shield');
    el('shieldActiveBanner').classList.add('hidden');
    el('btnHintShield').classList.remove('is-active-shield');
    setMascotMood(gameState.streak >= 3 ? 'streak' : 'idle');
    showToast(t.hintShield, t.shieldSavedToast);
    return;
  }

  clearTimers();
  gameState.answeredCurrent = true;
  gameState.shieldActive = false;
  gameState.answeredCount++;

  el<HTMLButtonElement>('btnHint5050').disabled = true;
  el<HTMLButtonElement>('btnHintShield').disabled = true;
  el<HTMLButtonElement>('btnHintSkip').disabled = true;
  el('btnHintShield').classList.remove('is-active-shield');
  el('shieldActiveBanner').classList.add('hidden');
  el('hudTimerWrap').classList.remove('timer-urgent');

  const isCorrect =
    clickedIdx >= 0 && gameState.currentOptionsMap[clickedIdx]?.isCorrect;

  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (gameState.currentOptionsMap[i].isCorrect) {
      btn.classList.add('ans-correct');
    } else if (i === clickedIdx) {
      btn.classList.add('ans-wrong');
    }
  });

  const vbox = el('questionVisualBox');
  vbox.classList.remove('state-shield');

  if (isCorrect) {
    gameState.streak++;
    gameState.correctCount++;
    if (gameState.streak > gameState.maxStreakSession) {
      gameState.maxStreakSession = gameState.streak;
    }

    const mult = Math.min(3, 1 + Math.floor(gameState.streak / 3));
    const gotSpeedBonus = gameState.mode === 'blitz20' && gameState.timeLeft >= 10;
    const pointsEarned = mult + (gotSpeedBonus ? 1 : 0);
    gameState.score += pointsEarned;
    if (gotSpeedBonus) gameState.speedBonusCount++;

    sfx.correct(gameState.streak);
    if (gotSpeedBonus) sfx.speedBonus();
    tg.notify('success');

    vbox.classList.add('state-correct');
    setMascotMood('correct');
    spawnFloatingScore(pointsEarned, gotSpeedBonus);
    gameState.lastAnswerStatus = 'correct';

    if (!playerStats.masteredIds.includes(qObj.id)) {
      playerStats.masteredIds.push(qObj.id);
      savePlayerStats(playerStats);
    }
    checkLiveAchievements();
  } else {
    sfx.wrong();
    tg.notify('error');
    vbox.classList.add('state-wrong');
    setMascotMood('wrong');
    gameState.lastAnswerStatus = clickedIdx === -1 ? 'timeout' : 'wrong';
    gameState.streak = 0;

    gameState.sessionMistakes.push({
      question: qObj,
      pickedOrigIdx:
        clickedIdx >= 0 ? gameState.currentOptionsMap[clickedIdx].origIdx : null,
      isTimeout: clickedIdx === -1,
    });

    if (gameState.mode === 'survival') {
      gameState.lives--;
      el('hudLivesWrap').textContent =
        '❤️'.repeat(Math.max(0, gameState.lives)) +
        '🖤'.repeat(Math.max(0, 3 - gameState.lives));
    }
  }

  el('hudScoreVal').textContent = String(gameState.score);
  const comboEl = el('hudComboBadge');
  if (gameState.streak >= 3) {
    const mult = Math.min(3, 1 + Math.floor(gameState.streak / 3));
    comboEl.textContent = `${t.streakPrefix} x${mult} (${gameState.streak})`;
    comboEl.classList.remove('is-invisible');
  } else {
    comboEl.classList.add('is-invisible');
  }

  const factText = lang === 'en' ? qObj.fact_en : qObj.fact;
  const showFacts = el<HTMLInputElement>('chkShowFacts').checked;
  if (showFacts) {
    const banner = el('factBanner');
    const badge = el('factStatusBadge');
    badge.textContent = isCorrect
      ? t.statusCorrect
      : clickedIdx === -1
        ? t.statusTimeout
        : t.statusWrong;
    badge.style.color = isCorrect ? '#15803D' : '#F50A0A';
    el('factTextContent').textContent = factText;
    banner.classList.remove('hidden');
  } else {
    gameState.autoAdvanceTimer = window.setTimeout(() => advanceQuestion(), 800);
  }
}

function advanceQuestion(): void {
  clearTimers();
  if (gameState.mode === 'survival' && gameState.lives <= 0) {
    finishGame();
    return;
  }
  gameState.currentIndex++;
  if (gameState.currentIndex >= gameState.pool.length) {
    finishGame();
  } else {
    renderQuestion();
  }
}

/* ==================== RESULTS & COLLAPSIBLE MISTAKE REVIEW ==================== */

function computeSessionRank(lang: Lang) {
  const answered = gameState.answeredCount;
  if (answered === 0) {
    return getRankForSession({
      mode: gameState.mode,
      score: 0,
      correctCount: 0,
      totalQuestions: 1,
      lang,
    });
  }
  return getRankForSession({
    mode: gameState.mode,
    score: gameState.score,
    correctCount: gameState.correctCount,
    totalQuestions: answered,
    lang,
  });
}

function finishGame(): void {
  clearTimers();
  gameState.screen = 'ROUND_SUMMARY';

  const lang = playerStats.lang;
  const answered = gameState.answeredCount;
  const acc = answered > 0 ? Math.round((gameState.correctCount / answered) * 100) : 0;
  const rank = computeSessionRank(lang);

  playerStats.gamesPlayed++;
  if (gameState.score > playerStats.highScore) {
    playerStats.highScore = gameState.score;
  }
  if (gameState.maxStreakSession > playerStats.bestStreak) {
    playerStats.bestStreak = gameState.maxStreakSession;
  }

  let isNewRecord = false;
  if (isClassicMode(gameState.mode)) {
    const rec = playerStats.modeRecords[gameState.mode];
    rec.gamesPlayed++;
    if (gameState.score > rec.bestScore) {
      rec.bestScore = gameState.score;
      isNewRecord = gameState.score > 0;
    }
    if (acc > rec.bestAccuracy) rec.bestAccuracy = acc;
    if (gameState.maxStreakSession > rec.bestStreak) {
      rec.bestStreak = gameState.maxStreakSession;
    }
  }

  gameState.timerPaused = false;
  gameState.pendingAutoAdvance = false;
  gameState.lastRunWasNewRecord = isNewRecord;
  gameState.mistakesExpanded = false;
  savePlayerStats(playerStats, true);

  if (isNewRecord) {
    sfx.newRecord();
    tg.notify('success');
  } else {
    sfx.fanfare();
  }

  checkEndOfRoundAchievements(acc, rank.tier);
  renderResultsDetails();

  el('screenGame').classList.add('hidden');
  el('screenResults').classList.remove('hidden');
  setHeaderForScreen('ROUND_SUMMARY');
  syncTelegramBackButton();
  scrollToTop();

  if (isNewRecord || rank.tier === 'hokage' || (acc === 100 && answered >= 5)) {
    confetti.burst();
  }
}

function renderResultsDetails(): void {
  const lang = playerStats.lang;
  const t = I18N[lang];
  const answered = gameState.answeredCount;
  const acc = answered > 0 ? Math.round((gameState.correctCount / answered) * 100) : 0;
  const rank = computeSessionRank(lang);

  el('resScore').textContent = String(gameState.score);
  el('resAccuracy').textContent = `${acc}%`;
  el('resBestStreak').textContent = String(gameState.maxStreakSession);
  el('resRankTitle').textContent = rank.title;
  el('resSubText').textContent =
    `${rank.sub} (${t.guessedSummary(gameState.correctCount, answered)})`;

  el('resNewRecordBadge').classList.toggle('hidden', !gameState.lastRunWasNewRecord);

  const statsGrid = el('resStatsGrid');
  const speedCard = el('resSpeedCard');
  if (gameState.mode === 'blitz20') {
    statsGrid.classList.add('has-speed');
    speedCard.classList.remove('hidden');
    el('resSpeedCount').textContent = `+${gameState.speedBonusCount}`;
  } else {
    statsGrid.classList.remove('has-speed');
    speedCard.classList.add('hidden');
  }

  const mistakes = gameState.sessionMistakes;
  const footer = el('mistakeReviewFooter');
  const noMistakes = el('noMistakesBanner');
  const toggleRow = el('mistakeToggleRow');
  const drawer = el('mistakeDrawer');
  const list = el('mistakeList');

  if (mistakes.length === 0) {
    toggleRow.classList.add('hidden');
    drawer.classList.add('hidden');
    if (gameState.correctCount > 0) {
      footer.classList.remove('hidden');
      noMistakes.classList.remove('hidden');
    } else {
      footer.classList.add('hidden');
      noMistakes.classList.add('hidden');
    }
    return;
  }

  footer.classList.remove('hidden');
  noMistakes.classList.add('hidden');
  toggleRow.classList.remove('hidden');
  el('btnToggleMistakes').textContent = gameState.mistakesExpanded
    ? t.toggleMistakesClose
    : t.toggleMistakesOpen(mistakes.length);
  el('btnRetryMistakes').textContent = t.retryMistakesBtn(mistakes.length);
  drawer.classList.toggle('hidden', !gameState.mistakesExpanded);

  list.innerHTML = '';
  if (!gameState.mistakesExpanded) return;

  for (const item of mistakes) {
    const q = item.question;
    const opts = lang === 'en' ? q.opts_en : q.opts;
    const card = document.createElement('div');
    card.className = 'mistake-item';

    const catLine = document.createElement('div');
    catLine.style.fontSize = '10.5px';
    catLine.style.fontWeight = '800';
    catLine.style.color = '#F50A0A';
    catLine.style.textTransform = 'uppercase';
    catLine.textContent = lang === 'en' ? q.cat_en : q.cat;

    const qLine = document.createElement('div');
    qLine.style.fontSize = '12.5px';
    qLine.style.fontWeight = '800';
    qLine.style.color = '#141414';
    qLine.style.marginTop = '3px';
    qLine.textContent = lang === 'en' ? q.q_en : q.q;

    const ansLine = document.createElement('div');
    ansLine.style.fontSize = '11.5px';
    ansLine.style.fontWeight = '700';
    ansLine.style.marginTop = '5px';
    ansLine.style.display = 'flex';
    ansLine.style.flexWrap = 'wrap';
    ansLine.style.gap = '6px';

    const wrongSpan = document.createElement('span');
    wrongSpan.style.color = '#B91C1C';
    wrongSpan.textContent = `${t.yourAnswerLbl}: ${
      item.isTimeout || item.pickedOrigIdx === null
        ? t.timeoutAnswerLbl
        : opts[item.pickedOrigIdx]
    }`;

    const sep = document.createElement('span');
    sep.style.color = '#9CA3AF';
    sep.textContent = '·';

    const rightSpan = document.createElement('span');
    rightSpan.style.color = '#15803D';
    rightSpan.textContent = `${t.correctAnswerLbl}: ${opts[q.ans]}`;

    ansLine.append(wrongSpan, sep, rightSpan);

    const factLine = document.createElement('div');
    factLine.style.fontSize = '11.5px';
    factLine.style.fontWeight = '600';
    factLine.style.color = '#4B5563';
    factLine.style.marginTop = '4px';
    factLine.style.lineHeight = '1.4';
    factLine.textContent = lang === 'en' ? q.fact_en : q.fact;

    card.append(catLine, qLine, ansLine, factLine);
    list.appendChild(card);
  }
}

async function handleShareResult(): Promise<void> {
  sfx.click();
  tg.impact('light');
  const lang = playerStats.lang;
  const t = I18N[lang];
  const answered = gameState.answeredCount;
  const acc = answered > 0 ? Math.round((gameState.correctCount / answered) * 100) : 0;
  const rank = computeSessionRank(lang);

  let modeLabel = t.modeNames[gameState.mode];
  if (gameState.mode === 'show') {
    const meta = SHOW_GROUPS.find((g) => g.id === gameState.selectedShowId);
    if (meta) modeLabel = lang === 'en' ? meta.nameEn : meta.nameRu;
  }

  const lines = [
    `JETIX: ${lang === 'en' ? 'QUIZ' : 'КВИЗ'} · ${modeLabel}`,
    `${t.yourRankLbl}: ${rank.title}`,
    `${t.resScoreLbl}: ${gameState.score} · ${t.resAccLbl}: ${acc}% · ${t.resStreakLbl}: ${gameState.maxStreakSession}`,
  ];
  if (gameState.mode === 'blitz20' && gameState.speedBonusCount > 0) {
    lines.push(`${t.resSpeedLbl}: +${gameState.speedBonusCount}`);
  }

  const res = await tg.shareText(lines.join('\n'));
  if (res === 'clipboard') {
    showToast(t.shareBtn, t.shareCopied);
  }
}

function returnToMenu(): void {
  sfx.click();
  tg.impact('light');
  clearTimers();
  confetti.stop();
  gameState.timerPaused = false;
  gameState.pendingAutoAdvance = false;
  el('modalConfirmExit').classList.add('hidden');
  if (!getOpenModalId()) {
    document.body.classList.remove('modal-open');
  }
  gameState.screen = 'TITLE_MENU';

  const appRoot = el('appRoot');
  appRoot.classList.remove('bg-game-screen');
  appRoot.classList.add('bg-menu-screen');

  el('screenGame').classList.add('hidden');
  el('screenResults').classList.add('hidden');
  el('screenMenu').classList.remove('hidden');

  setHeaderForScreen('TITLE_MENU');
  renderShowsPickerGrid();
  updateMenuStateUI();
  syncTelegramBackButton();
  scrollToTop();
}

/* ==================== PROGRESS MODAL ==================== */

function renderProgressModal(): void {
  const lang = playerStats.lang;
  const t = I18N[lang];

  el('tabBtnOverview').classList.toggle('active', activeProgressTab === 'overview');
  el('tabBtnAchievements').classList.toggle('active', activeProgressTab === 'achievements');

  const panelOverview = el('panelProgressOverview');
  const panelAch = el('panelAchievements');

  if (activeProgressTab === 'overview') {
    panelOverview.classList.remove('hidden');
    panelAch.classList.add('hidden');

    const totalMastered = playerStats.masteredIds.length;
    const totalPct = Math.round((totalMastered / QUESTIONS_DB.length) * 100);
    el('progressSummaryLine').textContent = t.overallArchiveLbl(
      totalMastered,
      QUESTIONS_DB.length,
      totalPct
    );

    panelOverview.innerHTML = '';

    // 4 classic mode records
    const recTitle = document.createElement('div');
    recTitle.className = 'font-jetix-display';
    recTitle.style.fontSize = '12px';
    recTitle.style.color = '#374151';
    recTitle.style.marginBottom = '8px';
    recTitle.textContent = t.modeRecordsTitle;
    panelOverview.appendChild(recTitle);

    const recGrid = document.createElement('div');
    recGrid.className = 'mode-records-grid';

    const modesOrder: ClassicModeId[] = ['classic50', 'marathon150', 'blitz20', 'survival'];
    for (const modeId of modesOrder) {
      const rec = playerStats.modeRecords[modeId];
      const rk = getRankForModeScore(rec.bestScore, modeId, lang);

      const card = document.createElement('div');
      card.className = 'mode-record-card';

      const name = document.createElement('div');
      name.className = 'font-jetix-display';
      name.style.fontSize = '11px';
      name.style.color = '#F50A0A';
      name.textContent = t.modeNames[modeId];

      const val = document.createElement('div');
      val.className = 'font-jetix-display tabular-nums';
      val.style.fontSize = '20px';
      val.style.color = '#141414';
      val.style.marginTop = '2px';
      val.textContent = String(rec.bestScore);

      const meta = document.createElement('div');
      meta.className = 'font-jetix-body tabular-nums';
      meta.style.fontSize = '11px';
      meta.style.fontWeight = '700';
      meta.style.color = '#6B7280';
      meta.style.marginTop = '2px';
      meta.textContent = `${rk.title} · ${rec.bestAccuracy}%`;

      card.append(name, val, meta);
      recGrid.appendChild(card);
    }
    panelOverview.appendChild(recGrid);

    // Per-show mastery
    const showTitle = document.createElement('div');
    showTitle.className = 'font-jetix-display';
    showTitle.style.fontSize = '12px';
    showTitle.style.color = '#374151';
    showTitle.style.marginBottom = '8px';
    showTitle.textContent = t.showsMasteryTitle;
    panelOverview.appendChild(showTitle);

    const mastery = computeShowMastery(QUESTIONS_DB, playerStats.masteredIds);
    for (const row of mastery) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'mastery-row';

      const topRow = document.createElement('div');
      topRow.style.display = 'flex';
      topRow.style.alignItems = 'center';
      topRow.style.justifyContent = 'space-between';
      topRow.style.gap = '8px';

      const name = document.createElement('span');
      name.className = 'font-jetix-display';
      name.style.fontSize = '12px';
      name.style.color = '#141414';
      name.textContent = lang === 'en' ? row.group.nameEn : row.group.nameRu;

      const right = document.createElement('span');
      right.className = 'font-jetix-body tabular-nums';
      right.style.fontSize = '11.5px';
      right.style.fontWeight = '800';
      right.style.color = row.percent === 100 ? '#15803D' : '#374151';
      right.textContent = `${row.mastered}/${row.total} · ${row.percent}% ›`;

      topRow.append(name, right);

      const track = document.createElement('div');
      track.className = 'mastery-bar-track';
      const fill = document.createElement('div');
      fill.className = 'mastery-bar-fill';
      fill.style.width = `${row.percent}%`;
      fill.style.background = row.percent === 100 ? '#15803D' : row.group.accent;
      track.appendChild(fill);

      item.append(topRow, track);
      item.addEventListener('click', () => {
        closeModal('modalProgress');
        gameState.menuTab = 'shows';
        gameState.selectedShowId = row.group.id;
        startGame({ overrideMode: 'show', showId: row.group.id });
      });

      panelOverview.appendChild(item);
    }
  } else {
    panelOverview.classList.add('hidden');
    panelAch.classList.remove('hidden');

    const unlockedCount = Object.keys(playerStats.achievements).filter((id) =>
      ACHIEVEMENTS.some((a) => a.id === id)
    ).length;
    el('progressSummaryLine').textContent = t.achievementsUnlockedLbl(
      unlockedCount,
      ACHIEVEMENTS.length
    );

    panelAch.innerHTML = '';
    for (const ach of ACHIEVEMENTS) {
      const unlocked = Boolean(playerStats.achievements[ach.id]);
      const card = document.createElement('div');
      card.className = `ach-card ${unlocked ? 'unlocked' : 'locked'}`;

      const icon = document.createElement('div');
      icon.className = 'ach-icon';
      icon.innerHTML = ach.iconSvg;

      const body = document.createElement('div');
      const title = document.createElement('div');
      title.style.fontSize = '12px';
      title.style.fontWeight = '900';
      title.style.color = '#141414';
      title.textContent = lang === 'en' ? ach.titleEn : ach.titleRu;

      const desc = document.createElement('div');
      desc.style.fontSize = '11px';
      desc.style.fontWeight = '600';
      desc.style.color = '#4B5563';
      desc.style.marginTop = '2px';
      desc.style.lineHeight = '1.35';
      desc.textContent = lang === 'en' ? ach.descEn : ach.descRu;

      body.append(title, desc);
      card.append(icon, body);
      panelAch.appendChild(card);
    }
  }
}

/* ==================== BOOTSTRAP ==================== */

function bootstrap(): void {
  tg.init();

  sfx.enabled = playerStats.soundEnabled;
  el<HTMLInputElement>('chkShowFacts').checked = playerStats.showFacts;

  document.addEventListener('visibilitychange', () => {
    sfx.setSystemMute(document.hidden);
    if (document.hidden) {
      flushTelegramCloudSync(playerStats);
    }
  });

  setHeaderForScreen('TITLE_MENU');
  applyLanguageUI();

  // Background non-blocking sync with Telegram CloudStorage
  void syncStatsWithTelegramCloud(playerStats, (merged) => {
    const activeLang = playerStats.lang;
    playerStats = merged;
    if (gameState.screen === 'TITLE_MENU') {
      sfx.enabled = playerStats.soundEnabled;
      el<HTMLInputElement>('chkShowFacts').checked = playerStats.showFacts;
      applyLanguageUI();
    } else {
      // Keep active session language uninterrupted while merging progress cleanly
      playerStats.lang = activeLang;
      updateMenuStateUI();
    }
  });

  // Header controls
  el('btnToggleLang').addEventListener('click', () => {
    sfx.click();
    tg.selection();
    playerStats.lang = playerStats.lang === 'ru' ? 'en' : 'ru';
    savePlayerStats(playerStats);
    applyLanguageUI();
  });

  el('btnToggleSound').addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    playerStats.soundEnabled = sfx.enabled;
    savePlayerStats(playerStats);
    updateSoundButtonUI();
    if (sfx.enabled) sfx.click();
  });

  el('btnOpenProgress').addEventListener('click', () => openModal('modalProgress'));
  el('btnOpenAuthors').addEventListener('click', () => openModal('modalAuthors'));
  el('btnBackToMenu').addEventListener('click', requestReturnToMenu);

  // Menu tabs (Modes vs By Show)
  el('menuTabModes').addEventListener('click', () => {
    if (gameState.menuTab === 'modes') return;
    sfx.click();
    tg.selection();
    gameState.menuTab = 'modes';
    updateMenuStateUI();
  });

  el('menuTabShows').addEventListener('click', () => {
    if (gameState.menuTab === 'shows') return;
    sfx.click();
    tg.selection();
    gameState.menuTab = 'shows';
    renderShowsPickerGrid();
    updateMenuStateUI();
  });

  // Classic mode pills
  document.querySelectorAll<HTMLButtonElement>('.mode-pill[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.click();
      tg.selection();
      document
        .querySelectorAll('.mode-pill[data-mode]')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      gameState.selectedClassicMode = btn.getAttribute('data-mode') as ClassicModeId;
      updateMenuStateUI();
    });
  });

  el('chkShowFacts').addEventListener('change', (e) => {
    playerStats.showFacts = (e.target as HTMLInputElement).checked;
    savePlayerStats(playerStats);
  });

  // Start / Play again / Results actions
  el('btnStartGame').addEventListener('click', () => startGame());
  el('btnPlayAgain').addEventListener('click', () => {
    if (gameState.mode === 'mistakeRetry') {
      startGame({
        overrideMode: gameState.menuTab === 'shows' ? 'show' : gameState.selectedClassicMode,
      });
    } else if (gameState.mode === 'show') {
      startGame({ overrideMode: 'show', showId: gameState.selectedShowId });
    } else {
      startGame({ overrideMode: gameState.mode });
    }
  });
  el('btnShareResult').addEventListener('click', handleShareResult);
  el('btnResToMenu').addEventListener('click', returnToMenu);

  el('btnToggleMistakes').addEventListener('click', () => {
    sfx.click();
    tg.selection();
    gameState.mistakesExpanded = !gameState.mistakesExpanded;
    renderResultsDetails();
  });

  el('btnRetryMistakes').addEventListener('click', () => {
    const missed = gameState.sessionMistakes.map((m) => m.question);
    if (missed.length === 0) return;
    startGame({ overrideMode: 'mistakeRetry', customPool: missed });
  });

  el('btnNextQuestion').addEventListener('click', () => {
    sfx.click();
    tg.impact('light');
    advanceQuestion();
  });

  // Answer buttons
  document.querySelectorAll<HTMLButtonElement>('.ans-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx') ?? '-1', 10);
      if (idx >= 0) handleAnswer(idx);
    });
  });

  // Lifelines
  el('btnHint5050').addEventListener('click', () => {
    if (gameState.answeredCurrent || gameState.hints5050 <= 0 || gameState.used5050Current) {
      return;
    }
    const btns = document.querySelectorAll<HTMLButtonElement>('.ans-btn');
    const wrongIndices = gameState.currentOptionsMap
      .map((o, idx) => (!o.isCorrect && !btns[idx].disabled ? idx : -1))
      .filter((idx) => idx !== -1);
    const removeCount = Math.min(2, Math.max(0, wrongIndices.length - 1));
    if (removeCount <= 0) return;

    sfx.fiftyFifty();
    tg.impact('medium');
    gameState.hints5050--;
    gameState.used5050Current = true;
    gameState.usedAnyLifeline = true;
    el('count5050').textContent = String(gameState.hints5050);
    el<HTMLButtonElement>('btnHint5050').disabled = true;

    shuffleArray(wrongIndices)
      .slice(0, removeCount)
      .forEach((i) => {
        btns[i].classList.add('ans-hidden-5050');
        btns[i].disabled = true;
      });
  });

  el('btnHintShield').addEventListener('click', () => {
    if (gameState.answeredCurrent || gameState.hintsShield <= 0 || gameState.shieldActive) {
      return;
    }
    sfx.shieldOn();
    tg.impact('medium');
    gameState.hintsShield--;
    gameState.shieldActive = true;
    gameState.usedAnyLifeline = true;
    el('countShield').textContent = String(gameState.hintsShield);
    el<HTMLButtonElement>('btnHintShield').disabled = true;
    el('btnHintShield').classList.add('is-active-shield');
    el('questionVisualBox').classList.add('state-shield');
    el('shieldActiveBanner').classList.remove('hidden');
    setMascotMood('shield');
  });

  el('btnHintSkip').addEventListener('click', () => {
    if (gameState.answeredCurrent || gameState.hintsSkip <= 0) return;
    sfx.skip();
    tg.impact('light');
    gameState.hintsSkip--;
    gameState.usedAnyLifeline = true;
    el('countSkip').textContent = String(gameState.hintsSkip);
    advanceQuestion();
  });

  // Modal tabs & closing
  el('tabBtnOverview').addEventListener('click', () => {
    sfx.click();
    tg.selection();
    activeProgressTab = 'overview';
    renderProgressModal();
  });

  el('tabBtnAchievements').addEventListener('click', () => {
    sfx.click();
    tg.selection();
    activeProgressTab = 'achievements';
    renderProgressModal();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-close-modal');
      if (target) closeModal(target);
    });
  });

  el('btnConfirmExitCancel').addEventListener('click', () => {
    closeModal('modalConfirmExit');
  });

  el('btnConfirmExitLeave').addEventListener('click', () => {
    returnToMenu();
  });

  ['modalProgress', 'modalAuthors', 'modalConfirmExit'].forEach((id) => {
    el(id).addEventListener('click', (e) => {
      if (e.target === el(id)) closeModal(id);
    });
  });

  // Sync compact vs full header archive label when viewport crosses 640px
  const wideMedia = window.matchMedia('(min-width: 640px)');
  wideMedia.addEventListener?.('change', () => {
    if (gameState.screen === 'TITLE_MENU') updateMenuStateUI();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.key === 'Escape') {
      const openId = getOpenModalId();
      if (openId) closeModal(openId);
      return;
    }
    if (getOpenModalId()) return;
    if (gameState.screen !== 'PLAYING') return;

    if (['1', '2', '3', '4'].includes(e.key) && !gameState.answeredCurrent) {
      const idx = parseInt(e.key, 10) - 1;
      const btn = document.querySelectorAll<HTMLButtonElement>('.ans-btn')[idx];
      if (btn && !btn.disabled) handleAnswer(idx);
    } else if ((e.key === 'Enter' || e.key === ' ') && gameState.answeredCurrent) {
      e.preventDefault();
      advanceQuestion();
    }
  });
}

let hasBootstrapped = false;
function safeBootstrap(): void {
  if (hasBootstrapped) return;
  hasBootstrapped = true;
  bootstrap();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', safeBootstrap, { once: true });
} else {
  safeBootstrap();
}
