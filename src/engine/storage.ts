import type { ClassicModeId, GameModeId, Lang } from '../data/i18n';
import { tg } from './telegram';

export interface ModeRecord {
  bestScore: number;
  bestAccuracy: number;
  bestStreak: number;
  gamesPlayed: number;
}

export interface PlayerStats {
  updatedAt: number;
  lang: Lang;
  soundEnabled: boolean;
  showFacts: boolean;
  highScore: number;
  gamesPlayed: number;
  bestStreak: number;
  modeRecords: Record<ClassicModeId, ModeRecord>;
  masteredIds: number[];
  achievements: Record<string, number>;
}

const STORAGE_KEY_V7 = 'jetix_quiz_save_v7';
const STORAGE_KEY_V6 = 'jetix_quiz_save_v6';
const CLOUD_KEY_STATS = 'jetix_stats_v1';
const CLOUD_KEY_MASTERED = 'jetix_mastered_v1';

let cloudPushTimer: number | null = null;
let lastCloudStatsPayload = '';
let lastCloudMasteredPayload = '';

function emptyModeRecord(): ModeRecord {
  return {
    bestScore: 0,
    bestAccuracy: 0,
    bestStreak: 0,
    gamesPlayed: 0,
  };
}

function sanitizeModeRecord(rec?: Partial<ModeRecord>): ModeRecord {
  return {
    bestScore: Math.max(0, Number(rec?.bestScore) || 0),
    bestAccuracy: Math.min(100, Math.max(0, Number(rec?.bestAccuracy) || 0)),
    bestStreak: Math.max(0, Number(rec?.bestStreak) || 0),
    gamesPlayed: Math.max(0, Number(rec?.gamesPlayed) || 0),
  };
}

function sanitizeMasteredIds(ids: unknown): number[] {
  if (!Array.isArray(ids)) return [];
  return Array.from(
    new Set(
      ids.filter((id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0)
    )
  ).sort((a, b) => a - b);
}

function sanitizeAchievements(ach: unknown): Record<string, number> {
  if (!ach || typeof ach !== 'object') return {};
  const result: Record<string, number> = {};
  for (const [key, val] of Object.entries(ach as Record<string, unknown>)) {
    const num = Number(val);
    if (key && Number.isFinite(num) && num > 0) {
      result[key] = num;
    }
  }
  return result;
}

export function createDefaultStats(): PlayerStats {
  return {
    updatedAt: 0,
    lang: 'ru',
    soundEnabled: true,
    showFacts: true,
    highScore: 0,
    gamesPlayed: 0,
    bestStreak: 0,
    modeRecords: {
      classic50: emptyModeRecord(),
      marathon150: emptyModeRecord(),
      blitz20: emptyModeRecord(),
      survival: emptyModeRecord(),
    },
    masteredIds: [],
    achievements: {},
  };
}

export function loadPlayerStats(): PlayerStats {
  const defaults = createDefaultStats();
  try {
    const rawV7 = localStorage.getItem(STORAGE_KEY_V7);
    if (rawV7) {
      const parsed = JSON.parse(rawV7) as Partial<PlayerStats> & {
        modeRecords?: Record<string, Partial<ModeRecord>>;
      };
      const marathonPrev =
        parsed.modeRecords?.marathon150 ?? parsed.modeRecords?.marathon100 ?? {};
      return {
        ...defaults,
        updatedAt: Math.max(0, Number(parsed.updatedAt) || 0),
        lang: parsed.lang === 'en' ? 'en' : 'ru',
        soundEnabled: parsed.soundEnabled !== false,
        showFacts: parsed.showFacts !== false,
        highScore: Math.max(0, Number(parsed.highScore) || 0),
        gamesPlayed: Math.max(0, Number(parsed.gamesPlayed) || 0),
        bestStreak: Math.max(0, Number(parsed.bestStreak) || 0),
        modeRecords: {
          classic50: sanitizeModeRecord(parsed.modeRecords?.classic50),
          marathon150: sanitizeModeRecord(marathonPrev),
          blitz20: sanitizeModeRecord(parsed.modeRecords?.blitz20),
          survival: sanitizeModeRecord(parsed.modeRecords?.survival),
        },
        masteredIds: sanitizeMasteredIds(parsed.masteredIds),
        achievements: sanitizeAchievements(parsed.achievements),
      };
    }

    const rawV6 = localStorage.getItem(STORAGE_KEY_V6);
    if (rawV6) {
      const parsedV6 = JSON.parse(rawV6) as {
        lang?: string;
        highScore?: number;
        gamesPlayed?: number;
        bestStreak?: number;
      };
      const migrated: PlayerStats = {
        ...defaults,
        updatedAt: Date.now(),
        lang: parsedV6.lang === 'en' ? 'en' : 'ru',
        highScore: Math.max(0, Number(parsedV6.highScore) || 0),
        gamesPlayed: Math.max(0, Number(parsedV6.gamesPlayed) || 0),
        bestStreak: Math.max(0, Number(parsedV6.bestStreak) || 0),
      };
      if (migrated.highScore > 0) {
        migrated.modeRecords.classic50.bestScore = migrated.highScore;
        migrated.modeRecords.classic50.bestStreak = migrated.bestStreak;
        migrated.modeRecords.classic50.gamesPlayed = migrated.gamesPlayed;
      }
      saveLocalOnly(migrated);
      return migrated;
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return defaults;
}

function saveLocalOnly(stats: PlayerStats): void {
  try {
    localStorage.setItem(STORAGE_KEY_V7, JSON.stringify(stats));
  } catch {
    // Ignore quota errors
  }
}

function serializeCloudStats(stats: PlayerStats): string {
  return JSON.stringify({
    u: stats.updatedAt,
    l: stats.lang,
    s: stats.soundEnabled ? 1 : 0,
    f: stats.showFacts ? 1 : 0,
    h: stats.highScore,
    g: stats.gamesPlayed,
    b: stats.bestStreak,
    m: stats.modeRecords,
    a: stats.achievements,
  });
}

function serializeCloudMastered(ids: number[]): string {
  return sanitizeMasteredIds(ids).join(',');
}

async function writeToTelegramCloud(stats: PlayerStats): Promise<void> {
  if (!tg.hasCloudStorage()) return;

  const statsPayload = serializeCloudStats(stats);
  const masteredPayload = serializeCloudMastered(stats.masteredIds);

  const ops: Promise<boolean>[] = [];
  if (statsPayload !== lastCloudStatsPayload) {
    lastCloudStatsPayload = statsPayload;
    ops.push(tg.cloudSetItem(CLOUD_KEY_STATS, statsPayload));
  }
  if (masteredPayload !== lastCloudMasteredPayload) {
    lastCloudMasteredPayload = masteredPayload;
    ops.push(tg.cloudSetItem(CLOUD_KEY_MASTERED, masteredPayload));
  }
  if (ops.length > 0) {
    await Promise.all(ops);
  }
}

export function flushTelegramCloudSync(stats: PlayerStats): void {
  if (cloudPushTimer !== null) {
    clearTimeout(cloudPushTimer);
    cloudPushTimer = null;
  }
  void writeToTelegramCloud(stats);
}

export function savePlayerStats(stats: PlayerStats, immediateCloud = false): void {
  stats.updatedAt = Date.now();
  stats.masteredIds = sanitizeMasteredIds(stats.masteredIds);
  saveLocalOnly(stats);

  if (!tg.hasCloudStorage()) return;
  if (immediateCloud) {
    flushTelegramCloudSync(stats);
    return;
  }
  if (cloudPushTimer !== null) {
    clearTimeout(cloudPushTimer);
  }
  cloudPushTimer = window.setTimeout(() => {
    cloudPushTimer = null;
    void writeToTelegramCloud(stats);
  }, 450);
}

function mergeModeRecord(a: ModeRecord, b: ModeRecord): ModeRecord {
  return {
    bestScore: Math.max(a.bestScore, b.bestScore),
    bestAccuracy: Math.max(a.bestAccuracy, b.bestAccuracy),
    bestStreak: Math.max(a.bestStreak, b.bestStreak),
    gamesPlayed: Math.max(a.gamesPlayed, b.gamesPlayed),
  };
}

function parseCloudPayload(values: Record<string, string>): PlayerStats | null {
  const rawStats = values[CLOUD_KEY_STATS];
  const rawMastered = values[CLOUD_KEY_MASTERED];
  if (!rawStats && !rawMastered) return null;

  const base = createDefaultStats();
  if (rawStats) {
    try {
      const p = JSON.parse(rawStats) as {
        u?: number;
        l?: string;
        s?: number;
        f?: number;
        h?: number;
        g?: number;
        b?: number;
        m?: Record<string, Partial<ModeRecord>>;
        a?: Record<string, number>;
      };
      base.updatedAt = Math.max(0, Number(p.u) || 0);
      base.lang = p.l === 'en' ? 'en' : 'ru';
      base.soundEnabled = p.s !== 0;
      base.showFacts = p.f !== 0;
      base.highScore = Math.max(0, Number(p.h) || 0);
      base.gamesPlayed = Math.max(0, Number(p.g) || 0);
      base.bestStreak = Math.max(0, Number(p.b) || 0);
      base.modeRecords = {
        classic50: sanitizeModeRecord(p.m?.classic50),
        marathon150: sanitizeModeRecord(p.m?.marathon150),
        blitz20: sanitizeModeRecord(p.m?.blitz20),
        survival: sanitizeModeRecord(p.m?.survival),
      };
      base.achievements = sanitizeAchievements(p.a);
    } catch {
      // Ignore malformed cloud stats JSON
    }
  }

  if (rawMastered) {
    const parsedIds = rawMastered
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => Number.isInteger(n) && n > 0);
    base.masteredIds = sanitizeMasteredIds(parsedIds);
  }

  return base;
}

export function mergePlayerStats(local: PlayerStats, cloud: PlayerStats): PlayerStats {
  const cloudNewer = cloud.updatedAt > local.updatedAt;
  const achievements: Record<string, number> = { ...local.achievements };
  for (const [id, ts] of Object.entries(cloud.achievements)) {
    if (!achievements[id] || ts < achievements[id]) {
      achievements[id] = ts;
    }
  }

  return {
    updatedAt: Math.max(local.updatedAt, cloud.updatedAt),
    lang: cloudNewer ? cloud.lang : local.lang,
    soundEnabled: cloudNewer ? cloud.soundEnabled : local.soundEnabled,
    showFacts: cloudNewer ? cloud.showFacts : local.showFacts,
    highScore: Math.max(local.highScore, cloud.highScore),
    gamesPlayed: Math.max(local.gamesPlayed, cloud.gamesPlayed),
    bestStreak: Math.max(local.bestStreak, cloud.bestStreak),
    modeRecords: {
      classic50: mergeModeRecord(local.modeRecords.classic50, cloud.modeRecords.classic50),
      marathon150: mergeModeRecord(local.modeRecords.marathon150, cloud.modeRecords.marathon150),
      blitz20: mergeModeRecord(local.modeRecords.blitz20, cloud.modeRecords.blitz20),
      survival: mergeModeRecord(local.modeRecords.survival, cloud.modeRecords.survival),
    },
    masteredIds: sanitizeMasteredIds([...local.masteredIds, ...cloud.masteredIds]),
    achievements,
  };
}

export async function syncStatsWithTelegramCloud(
  local: PlayerStats,
  onMerged: (merged: PlayerStats) => void
): Promise<void> {
  if (!tg.hasCloudStorage()) return;

  const values = await tg.cloudGetItems([CLOUD_KEY_STATS, CLOUD_KEY_MASTERED]);
  if (!values) return;

  const cloud = parseCloudPayload(values);
  if (!cloud) {
    // Cloud is empty: seed it with local progress if player has any history
    if (local.gamesPlayed > 0 || local.masteredIds.length > 0 || local.updatedAt > 0) {
      await writeToTelegramCloud(local);
    }
    return;
  }

  const beforeLocal = JSON.stringify(local);
  const merged = mergePlayerStats(local, cloud);
  const afterMerged = JSON.stringify(merged);

  saveLocalOnly(merged);
  lastCloudStatsPayload = values[CLOUD_KEY_STATS] ?? '';
  lastCloudMasteredPayload = values[CLOUD_KEY_MASTERED] ?? '';
  await writeToTelegramCloud(merged);

  if (beforeLocal !== afterMerged) {
    onMerged(merged);
  }
}

export function isClassicMode(mode: GameModeId): mode is ClassicModeId {
  return (
    mode === 'classic50' ||
    mode === 'marathon150' ||
    mode === 'blitz20' ||
    mode === 'survival'
  );
}
