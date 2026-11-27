import type { ClassicModeId, GameModeId, Lang } from '../data/i18n';

export interface ModeRecord {
  bestScore: number;
  bestAccuracy: number;
  bestStreak: number;
  gamesPlayed: number;
}

export interface PlayerStats {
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

function emptyModeRecord(): ModeRecord {
  return {
    bestScore: 0,
    bestAccuracy: 0,
    bestStreak: 0,
    gamesPlayed: 0,
  };
}

export function createDefaultStats(): PlayerStats {
  return {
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
        lang: parsed.lang === 'en' ? 'en' : 'ru',
        soundEnabled: parsed.soundEnabled !== false,
        showFacts: parsed.showFacts !== false,
        highScore: Number(parsed.highScore) || 0,
        gamesPlayed: Number(parsed.gamesPlayed) || 0,
        bestStreak: Number(parsed.bestStreak) || 0,
        modeRecords: {
          classic50: { ...emptyModeRecord(), ...(parsed.modeRecords?.classic50 ?? {}) },
          marathon150: { ...emptyModeRecord(), ...marathonPrev },
          blitz20: { ...emptyModeRecord(), ...(parsed.modeRecords?.blitz20 ?? {}) },
          survival: { ...emptyModeRecord(), ...(parsed.modeRecords?.survival ?? {}) },
        },
        masteredIds: Array.isArray(parsed.masteredIds)
          ? Array.from(
              new Set(
                parsed.masteredIds.filter(
                  (id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0
                )
              )
            )
          : [],
        achievements:
          parsed.achievements && typeof parsed.achievements === 'object'
            ? parsed.achievements
            : {},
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
        lang: parsedV6.lang === 'en' ? 'en' : 'ru',
        highScore: Number(parsedV6.highScore) || 0,
        gamesPlayed: Number(parsedV6.gamesPlayed) || 0,
        bestStreak: Number(parsedV6.bestStreak) || 0,
      };
      if (migrated.highScore > 0) {
        migrated.modeRecords.classic50.bestScore = migrated.highScore;
        migrated.modeRecords.classic50.bestStreak = migrated.bestStreak;
        migrated.modeRecords.classic50.gamesPlayed = migrated.gamesPlayed;
      }
      savePlayerStats(migrated);
      return migrated;
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return defaults;
}

export function savePlayerStats(stats: PlayerStats): void {
  try {
    localStorage.setItem(STORAGE_KEY_V7, JSON.stringify(stats));
  } catch {
    // Ignore quota errors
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
