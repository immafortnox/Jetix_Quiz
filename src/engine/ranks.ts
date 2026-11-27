import type { GameModeId, Lang } from '../data/i18n';

export type RankTier = 'academy' | 'genin' | 'chunin' | 'jonin' | 'hokage';

export interface RankInfo {
  tier: RankTier;
  title: string;
  sub: string;
}

const RANK_COPY: Record<Lang, Record<RankTier, { title: string; sub: string }>> = {
  ru: {
    hokage: {
      title: 'ХОКАГЕ',
      sub: 'Безупречное знание классики Jetix.',
    },
    jonin: {
      title: 'ДЖОНИН',
      sub: 'Отличный уровень, ты помнишь почти каждую деталь.',
    },
    chunin: {
      title: 'ЧУНИН',
      sub: 'Уверенный результат настоящего фаната Jetix.',
    },
    genin: {
      title: 'ГЕНИН',
      sub: 'Хорошая база, но главные испытания еще впереди.',
    },
    academy: {
      title: 'УЧЕНИК АКАДЕМИИ',
      sub: 'Самое время освежить память и пересмотреть классику.',
    },
  },
  en: {
    hokage: {
      title: 'HOKAGE',
      sub: 'Flawless mastery of the golden Jetix era.',
    },
    jonin: {
      title: 'JONIN',
      sub: 'Impressive score — you remember almost every detail.',
    },
    chunin: {
      title: 'CHUNIN',
      sub: 'Strong result of a true Jetix fan.',
    },
    genin: {
      title: 'GENIN',
      sub: 'Solid start, with bigger challenges still ahead.',
    },
    academy: {
      title: 'ACADEMY STUDENT',
      sub: 'Time to refresh your memory and rewatch the classics.',
    },
  },
};

export function getRankForSession(params: {
  mode: GameModeId;
  score: number;
  correctCount: number;
  totalQuestions: number;
  lang: Lang;
}): RankInfo {
  const { mode, score, correctCount, totalQuestions, lang } = params;
  let tier: RankTier = 'academy';

  if (mode === 'survival') {
    if (score >= 55 || correctCount >= 28) tier = 'hokage';
    else if (score >= 30 || correctCount >= 16) tier = 'jonin';
    else if (score >= 15 || correctCount >= 9) tier = 'chunin';
    else if (score >= 6 || correctCount >= 4) tier = 'genin';
  } else {
    const denom = Math.max(1, totalQuestions);
    const acc = (correctCount / denom) * 100;
    if (acc >= 88) tier = 'hokage';
    else if (acc >= 70) tier = 'jonin';
    else if (acc >= 50) tier = 'chunin';
    else if (acc >= 28) tier = 'genin';
  }

  return { tier, ...RANK_COPY[lang][tier] };
}

export function getRankForModeScore(
  score: number,
  mode: GameModeId,
  lang: Lang
): RankInfo {
  const thresholds: Record<GameModeId, [number, number, number, number]> = {
    blitz20: [10, 22, 34, 46],
    survival: [6, 15, 30, 55],
    classic50: [15, 35, 60, 85],
    marathon150: [30, 80, 150, 230],
    show: [4, 9, 14, 20],
    mistakeRetry: [3, 6, 10, 15],
  };

  const [geninMin, chuninMin, joninMin, hokageMin] = thresholds[mode];
  let tier: RankTier = 'academy';
  if (score >= hokageMin) tier = 'hokage';
  else if (score >= joninMin) tier = 'jonin';
  else if (score >= chuninMin) tier = 'chunin';
  else if (score >= geninMin) tier = 'genin';

  return { tier, ...RANK_COPY[lang][tier] };
}
