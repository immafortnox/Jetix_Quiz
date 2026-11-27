export interface AchievementDef {
  id: string;
  titleRu: string;
  titleEn: string;
  descRu: string;
  descEn: string;
  iconSvg: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_game',
    titleRu: 'Первый раунд',
    titleEn: 'First Round',
    descRu: 'Заверши первую игру в любом режиме',
    descEn: 'Finish your first game in any mode',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  },
  {
    id: 'streak_5',
    titleRu: 'Отличный темп',
    titleEn: 'On a Roll',
    descRu: 'Ответь верно на 5 вопросов подряд',
    descEn: 'Get 5 correct answers in a row',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1.5 3.5 5 5.5 5 10a5 5 0 1 1-10 0c0-2 1-4 2.5-5.5C9.5 8 10.5 9 11 9.5 11 6.5 11.5 4 12 2z"/></svg>',
  },
  {
    id: 'streak_10',
    titleRu: 'Неприкасаемый',
    titleEn: 'Untouchable',
    descRu: 'Ответь верно на 10 вопросов подряд',
    descEn: 'Get 10 correct answers in a row',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  },
  {
    id: 'speed_demon',
    titleRu: 'Молния Блица',
    titleEn: 'Blitz Lightning',
    descRu: 'Собери 5+ бонусов скорости за один Блиц',
    descEn: 'Earn 5+ speed bonuses in one Blitz round',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  },
  {
    id: 'pure_instinct',
    titleRu: 'Без подсказок',
    titleEn: 'Pure Instinct',
    descRu: 'Пройди 10+ вопросов с точностью 80%+ без подсказок',
    descEn: 'Finish 10+ questions with 80%+ accuracy using no hints',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21"/></svg>',
  },
  {
    id: 'survivor_pro',
    titleRu: 'Выживший',
    titleEn: 'Survivor',
    descRu: 'Дай 20+ верных ответов в режиме «3 жизни»',
    descEn: 'Get 20+ correct answers in 3 Lives mode',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  },
  {
    id: 'show_master',
    titleRu: 'Знаток сериала',
    titleEn: 'Show Master',
    descRu: 'Ответь верно на 100% вопросов любого мультсериала',
    descEn: 'Reach 100% mastery in any featured Jetix show',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  },
  {
    id: 'archive_50',
    titleRu: '50 вопросов пройдено',
    titleEn: '50 Questions Mastered',
    descRu: 'Верно ответь на 50 разных вопросов из базы',
    descEn: 'Answer 50 unique questions correctly',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  },
  {
    id: 'archive_150',
    titleRu: 'Легенда Jetix',
    titleEn: 'Jetix Legend',
    descRu: 'Ответь верно на все 150 вопросов викторины',
    descEn: 'Master all 150 quiz questions',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
  },
  {
    id: 'hokage_rank',
    titleRu: 'Ранг Хокаге',
    titleEn: 'Hokage Rank',
    descRu: 'Получи высший ранг Хокаге в любом режиме',
    descEn: 'Achieve the Hokage rank in any mode',
    iconSvg:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h20l-2-10-4.5 4.5L12 5l-3.5 7.5L4 8 2 18z"/></svg>',
  },
];
