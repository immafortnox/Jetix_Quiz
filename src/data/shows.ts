import type { QuizQuestion } from './questions';

export type ShowGroupId =
  | 'naruto'
  | 'shaman'
  | 'andy'
  | 'louie'
  | 'room402'
  | 'spies'
  | 'witch'
  | 'football'
  | 'sonic'
  | 'spiderman'
  | 'kidvskat'
  | 'classics';

export interface ShowGroupMeta {
  id: ShowGroupId;
  nameRu: string;
  nameEn: string;
  accent: string;
  bgStart: string;
  bgEnd: string;
  catsRu: string[];
}

export const SHOW_GROUPS: ShowGroupMeta[] = [
  {
    id: 'naruto',
    nameRu: 'Наруто',
    nameEn: 'Naruto',
    accent: '#EA580C',
    bgStart: '#FFF8F1',
    bgEnd: '#FFEDD5',
    catsRu: ['Наруто'],
  },
  {
    id: 'shaman',
    nameRu: 'Шаман Кинг',
    nameEn: 'Shaman King',
    accent: '#0891B2',
    bgStart: '#F0FDFA',
    bgEnd: '#CFFAFE',
    catsRu: ['Шаман Кинг'],
  },
  {
    id: 'andy',
    nameRu: 'Что с Энди?',
    nameEn: "What's with Andy?",
    accent: '#4D7C0F',
    bgStart: '#F7FEE7',
    bgEnd: '#ECFCCB',
    catsRu: ['Что с Энди?'],
  },
  {
    id: 'louie',
    nameRu: 'Жизнь с Луи',
    nameEn: 'Life with Louie',
    accent: '#1D4ED8',
    bgStart: '#EFF6FF',
    bgEnd: '#DBEAFE',
    catsRu: ['Жизнь с Луи'],
  },
  {
    id: 'room402',
    nameRu: 'Класс 402',
    nameEn: 'Room 402',
    accent: '#B45309',
    bgStart: '#FEFCE8',
    bgEnd: '#FEF3C7',
    catsRu: ['Детки из класса 402'],
  },
  {
    id: 'spies',
    nameRu: 'Тотали Спайс!',
    nameEn: 'Totally Spies!',
    accent: '#BE185D',
    bgStart: '#FDF2F8',
    bgEnd: '#FCE7F3',
    catsRu: ['Тотали Спайс!'],
  },
  {
    id: 'witch',
    nameRu: 'Чародейки',
    nameEn: 'W.I.T.C.H.',
    accent: '#6D28D9',
    bgStart: '#F5F3FF',
    bgEnd: '#EDE9FE',
    catsRu: ['Чародейки'],
  },
  {
    id: 'football',
    nameRu: 'Галактич. футбол',
    nameEn: 'Galactik Football',
    accent: '#0369A1',
    bgStart: '#F0F9FF',
    bgEnd: '#E0F2FE',
    catsRu: ['Галактический футбол'],
  },
  {
    id: 'sonic',
    nameRu: 'Соник Икс',
    nameEn: 'Sonic X',
    accent: '#2563EB',
    bgStart: '#EFF6FF',
    bgEnd: '#DBEAFE',
    catsRu: ['Соник Икс'],
  },
  {
    id: 'spiderman',
    nameRu: 'Человек-паук',
    nameEn: 'Spider-Man (1994)',
    accent: '#DC2626',
    bgStart: '#FEF2F2',
    bgEnd: '#FEE2E2',
    catsRu: ['Человек-паук (1994)'],
  },
  {
    id: 'kidvskat',
    nameRu: 'Кид vs Кэт',
    nameEn: 'Kid vs. Kat',
    accent: '#7E22CE',
    bgStart: '#FAF5FF',
    bgEnd: '#F3E8FF',
    catsRu: ['Кид vs Кэт'],
  },
  {
    id: 'classics',
    nameRu: 'Классика Jetix',
    nameEn: 'Jetix Classics',
    accent: '#F50A0A',
    bgStart: '#F5F5F5',
    bgEnd: '#E5E5E5',
    catsRu: [
      'Могучие рейнджеры',
      'Люди Икс (1992)',
      'Вуншпунш',
      'Тутенштейн',
      'H2O: Просто добавь воды',
      'Пукка',
      'Кот Ик',
      'Бешеный Джек Пират',
      'Инспектор Гаджет',
      'Обан: Звёздные гонки',
      'A.T.O.M.',
      'Инь Янь Йо!',
      'Джимми Кул',
      'Телеканал Jetix',
    ],
  },
];

export function getShowGroupForQuestion(q: QuizQuestion): ShowGroupMeta {
  const found = SHOW_GROUPS.find((g) => g.catsRu.includes(q.cat));
  return found ?? SHOW_GROUPS[SHOW_GROUPS.length - 1];
}

export function getQuestionsForShowGroup(
  allQuestions: QuizQuestion[],
  groupId: ShowGroupId
): QuizQuestion[] {
  const meta = SHOW_GROUPS.find((g) => g.id === groupId);
  if (!meta) return allQuestions;
  return allQuestions.filter((q) => meta.catsRu.includes(q.cat));
}

export interface ShowMasteryRow {
  group: ShowGroupMeta;
  mastered: number;
  total: number;
  percent: number;
}

export function computeShowMastery(
  allQuestions: QuizQuestion[],
  masteredIds: number[]
): ShowMasteryRow[] {
  const masteredSet = new Set(masteredIds);
  return SHOW_GROUPS.map((group) => {
    const qs = allQuestions.filter((q) => group.catsRu.includes(q.cat));
    const total = qs.length;
    const mastered = qs.filter((q) => masteredSet.has(q.id)).length;
    const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { group, mastered, total, percent };
  });
}
