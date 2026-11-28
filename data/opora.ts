/**
 * Данные и модели студии групповых тренировок «Опора»
 * Два зала: «Светлый зал» (растяжка, йога, пилатес, барре) и «Силовой зал» (силовые, HIIT, петли TRX, функционал)
 */

export type TrainingDirection =
  | "yoga"
  | "pilates"
  | "stretching"
  | "strength"
  | "hiit"
  | "barre";

export type TrainingLevel = "beginner" | "intermediate" | "advanced" | "all";
export type TimeOfDay = "morning" | "day" | "evening";

export interface Trainer {
  id: string;
  name: string;
  role: string;
  directions: TrainingDirection[];
  directionLabels: string[];
  experienceYears: number;
  education: string;
  certificates: string[];
  scheduleSchedule: string; // e.g. "Пн, Ср, Пт (утро и вечер)"
  photoUrl: string;
  firstPersonBio: string;
}

export interface TrainingSession {
  id: string;
  title: string;
  direction: TrainingDirection;
  directionLabel: string;
  level: TrainingLevel;
  levelLabel: string;
  dateStr: string; // YYYY-MM-DD
  dayLabel: string; // "Сегодня, 28 ноя", "Завтра, 29 ноя"
  timeStart: string; // "08:30"
  timeEnd: string; // "09:25"
  durationMin: number;
  timeOfDay: TimeOfDay;
  trainer: Trainer;
  room: "Зал 1: Светлый" | "Зал 2: Силовой";
  capacityMax: number;
  spotsLeft: number;
  priceSingleRub: number;
  description: string;
  whoIsItFor: string;
  whatToBring: string[];
  cancelPolicy: string;
  isCancelled?: boolean;
}

export interface PassPricing {
  id: string;
  name: string;
  priceRub: number;
  sessionsCount: number | "unlimited";
  validityDays: number;
  freezeDays: number;
  badge?: string;
  popular?: boolean;
  included: string[];
  notIncluded: string[];
}

export interface UserBooking {
  id: string;
  sessionId: string;
  sessionTitle: string;
  dateStr: string;
  timeStart: string;
  room: string;
  trainerName: string;
  status: "active" | "completed" | "cancelled";
  bookedAt: string;
  canCancelUntil: string;
  pricePaidRub: number;
}

export interface UserPassProfile {
  activePassName: string;
  remainingSessions: number;
  validUntil: string;
  freezeDaysAvailable: number;
  isFrozen: boolean;
  userPhone: string;
  userName: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
}

export const TRAINERS: Trainer[] = [
  {
    id: "elena-voronova",
    name: "Елена Воронова",
    role: "Старший тренер направлений Mind & Body",
    directions: ["pilates", "yoga", "stretching"],
    directionLabels: ["Пилатес", "Хатха-йога", "Мягкий стретчинг"],
    experienceYears: 8,
    education: "РГУФКСМиТ (ГЦОЛИФК), кафедра адаптивной физической культуры и ЛФК",
    certificates: [
      "Polestar Pilates Comprehensive (Studio & Mat)",
      "Йога Альянс RYT-200 (Hatha & Vinyasa)",
      "Анатомические поезда в движении (Kinesis UK)",
    ],
    scheduleSchedule: "Пн, Ср, Пт: 07:30 – 12:00, 18:30 – 21:00",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    firstPersonBio:
      "Я не верю в упражнения через боль в пояснице и выкрученные колени. Моя задача — чтобы вы вышли после тренировки с легкой спиной, собранным центром и чувством, что тело работает согласованно. Если у вас старая травма или зажимы от сидения за монитором — мы адаптируем движение под вас прямо на коврике.",
  },
  {
    id: "dmitry-morozov",
    name: "Дмитрий Морозов",
    role: "Тренер силовых программ и HIIT",
    directions: ["strength", "hiit"],
    directionLabels: ["Силовой тренинг", "Функциональный HIIT", "TRX"],
    experienceYears: 7,
    education: "МГАФК, специалист по физической культуре и спорту",
    certificates: [
      "FPA (Ассоциация Профессионалов Фитнеса) — Персональный тренер",
      "TRX Suspension Training Course (STC)",
      "Periodization & Energy Systems in Cross-training",
    ],
    scheduleSchedule: "Вт, Чт, Сб: 08:00 – 13:00, 19:00 – 21:30",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    firstPersonBio:
      "В силовом зале мы не бросаем штанги об пол ради шума и не загоняем пульс до тошноты. Мы учим поднимать вес с нейтральным позвоночником, дышать диафрагмой и постепенно прибавлять нагрузку. Усталость будет настоящей и приятной, но колени и плечи останутся целыми.",
  },
  {
    id: "anna-savina",
    name: "Анна Савина",
    role: "Тренер направлений Барре и Здоровая спина",
    directions: ["barre", "stretching", "pilates"],
    directionLabels: ["Барре", "Глубокая растяжка", "Мобильность суставов"],
    experienceYears: 6,
    education: "Московская государственная академия хореографии (МГАХ), педагогическое отделение",
    certificates: [
      "Barre Concept International Instructor",
      "FMS (Functional Movement Screen) Level 1",
      "Миофасциальный релиз (МФР) и работа с триггерными точками",
    ],
    scheduleSchedule: "Пн, Вт, Чт, Сб: 10:00 – 14:00, 18:00 – 20:30",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    firstPersonBio:
      "Барре часто путают с балетом у станка. На деле это точечная работа на выносливость постуральных мышц: мелкая амплитуда, работа с весом собственного тела и резинами, которая подтягивает мышцы без перегрузки суставов. Никаких шпагатов с первой недели — только безопасная мобильность шаг за шагом.",
  },
];

export const INITIAL_SESSIONS: TrainingSession[] = [
  {
    id: "session-1",
    title: "Утренний Пилатес: Мобильность и осанка",
    direction: "pilates",
    directionLabel: "Пилатес",
    level: "beginner",
    levelLabel: "Для любого уровня",
    dateStr: "2026-11-28",
    dayLabel: "Сегодня, 28 ноя",
    timeStart: "08:30",
    timeEnd: "09:25",
    durationMin: 55,
    timeOfDay: "morning",
    trainer: TRAINERS[0],
    room: "Зал 1: Светлый",
    capacityMax: 8,
    spotsLeft: 2,
    priceSingleRub: 1200,
    description:
      "Мягкое пробуждение позвоночника, работа с глубокими стабилизаторами корпуса и дыханием. Идеально для тех, кто просыпается с затекшей шеей или много сидит за рабочим столом.",
    whoIsItFor:
      "Подходит начинающим, людям с сидячей работой, а также тем, кто восстанавливается после перерыва в тренировках.",
    whatToBring: [
      "Удобная одежда, не стесняющая ребер (без жестких молний)",
      "Занимаемся босиком или в нескользящих носках",
      "Коврики и пропсы студия выдает",
    ],
    cancelPolicy:
      "Отмена брони без списания — не позднее чем за 3 часа до начала. Если отменить позже, сгорает занятие абонемента или оплата.",
  },
  {
    id: "session-2",
    title: "Силовая база: Корсет и ягодицы",
    direction: "strength",
    directionLabel: "Силовые",
    level: "intermediate",
    levelLabel: "Средний уровень",
    dateStr: "2026-11-28",
    dayLabel: "Сегодня, 28 ноя",
    timeStart: "19:00",
    timeEnd: "19:55",
    durationMin: 55,
    timeOfDay: "evening",
    trainer: TRAINERS[1],
    room: "Зал 2: Силовой",
    capacityMax: 6,
    spotsLeft: 1,
    priceSingleRub: 1400,
    description:
      "Работа с гантелями умеренного веса, гирями и резиновыми амортизаторами. Акцент на технику приседа, тяги и стабильность корпуса без осевой компрессии.",
    whoIsItFor:
      "Для тех, кто хочет укрепить мышцы, придать телу тонус и научиться безопасной технике базовых упражнений.",
    whatToBring: [
      "Чистые кроссовки на плоской устойчивой подошве",
      "Бутылка для воды (в студии есть фильтрованная вода)",
      "Одежда для активного движения",
    ],
    cancelPolicy:
      "Отмена брони без списания — за 3 часа. В зале всего 6 человек, поэтому место важно для других.",
  },
  {
    id: "session-3",
    title: "Вечерний Стретчинг & МФР ролл",
    direction: "stretching",
    directionLabel: "Стретчинг",
    level: "all",
    levelLabel: "Для всех",
    dateStr: "2026-11-28",
    dayLabel: "Сегодня, 28 ноя",
    timeStart: "20:15",
    timeEnd: "21:10",
    durationMin: 55,
    timeOfDay: "evening",
    trainer: TRAINERS[2],
    room: "Зал 1: Светлый",
    capacityMax: 8,
    spotsLeft: 4,
    priceSingleRub: 1200,
    description:
      "Снятие мышечных зажимов после рабочего дня с помощью массажных роллов Blackroll и мягкая статико-динамическая растяжка под спокойный эмбиент.",
    whoIsItFor:
      "Для всех, кто чувствует усталость в ногах и спине к концу дня. Никакого агрессивного шпагата.",
    whatToBring: [
      "Мягкие леггинсы или штаны, носки",
      "Студия предоставляет индивидуальные роллы и пледы для расслабления",
    ],
    cancelPolicy:
      "Отмена брони без списания — не позднее чем за 3 часа.",
  },
  {
    id: "session-4",
    title: "Хатха-йога: Баланс и дыхание",
    direction: "yoga",
    directionLabel: "Йога",
    level: "beginner",
    levelLabel: "Для новичков",
    dateStr: "2026-11-29",
    dayLabel: "Завтра, 29 ноя",
    timeStart: "09:00",
    timeEnd: "10:15",
    durationMin: 75,
    timeOfDay: "morning",
    trainer: TRAINERS[0],
    room: "Зал 1: Светлый",
    capacityMax: 8,
    spotsLeft: 5,
    priceSingleRub: 1300,
    description:
      "Классические асаны с отстройкой от стоп. Учимся не задерживать дыхание в статических положениях и понимать сигналы своего тела.",
    whoIsItFor:
      "Даже если вы ни разу в жизни не стояли на коврике и думаете, что вы «деревянный». Тренер дает вариации с блоками.",
    whatToBring: [
      "Удобная одежда из натуральных или дышащих тканей",
      "Коврики Manduka подготовлены в зале",
    ],
    cancelPolicy: "Отмена брони за 3 часа до начала.",
  },
  {
    id: "session-5",
    title: "Функциональный HIIT & TRX",
    direction: "hiit",
    directionLabel: "HIIT",
    level: "advanced",
    levelLabel: "Продвинутый",
    dateStr: "2026-11-29",
    dayLabel: "Завтра, 29 ноя",
    timeStart: "12:00",
    timeEnd: "12:50",
    durationMin: 50,
    timeOfDay: "day",
    trainer: TRAINERS[1],
    room: "Зал 2: Силовой",
    capacityMax: 6,
    spotsLeft: 3,
    priceSingleRub: 1400,
    description:
      "Интервальная тренировка высокой плотности: работа по таймеру 40/20 с петлями TRX, медболами и собственным весом. Развивает силовую выносливость.",
    whoIsItFor:
      "Для людей с регулярным опытом тренировок от 3–6 месяцев. Не рекомендуется при острых проблемах с сердечно-сосудистой системой.",
    whatToBring: [
      "Кроссовки для кросс-тренинга, спортивная форма, полотенце для лица",
    ],
    cancelPolicy: "Бесплатная отмена за 3 часа.",
  },
  {
    id: "session-6",
    title: "Барре Скульпт: Тонус и осанка",
    direction: "barre",
    directionLabel: "Барре",
    level: "intermediate",
    levelLabel: "Любой уровень",
    dateStr: "2026-11-29",
    dayLabel: "Завтра, 29 ноя",
    timeStart: "18:30",
    timeEnd: "19:25",
    durationMin: 55,
    timeOfDay: "evening",
    trainer: TRAINERS[2],
    room: "Зал 1: Светлый",
    capacityMax: 8,
    spotsLeft: 2,
    priceSingleRub: 1300,
    description:
      "Интенсивная низкоударная тренировка у балетного станка: маленькие амплитуды, работа на жжение в целевых мышцах, укрепление стоп и осанки.",
    whoIsItFor:
      "Отлично подходит тем, кому противопоказаны осевые нагрузки и прыжки, но хочется ощутимой мышечной работы.",
    whatToBring: [
      "Облегающая форма (чтобы тренер видел положение коленей и таза), носки с противоскользящими точками",
    ],
    cancelPolicy: "Отмена брони за 3 часа до начала тренировки.",
  },
];

export const PASS_PRICING: PassPricing[] = [
  {
    id: "trial",
    name: "Пробное занятие",
    priceRub: 500,
    sessionsCount: 1,
    validityDays: 14,
    freezeDays: 0,
    badge: "Для первого визита",
    included: [
      "Любая групповая тренировка на выбор",
      "Коврик, инвентарь и полотенце в зале",
      "Без обязательств покупки и без навязчивых звонков менеджера",
    ],
    notIncluded: ["Не распространяется на персональные занятия"],
  },
  {
    id: "single",
    name: "Разовое посещение",
    priceRub: 1300,
    sessionsCount: 1,
    validityDays: 30,
    freezeDays: 0,
    included: [
      "Любая групповая тренировка в Светлом или Силовом зале",
      "Доступ в душевые с органической косметикой",
      "Чай и фильтрованная вода на ресепшене",
    ],
    notIncluded: ["Без права заморозки"],
  },
  {
    id: "pass-4",
    name: "Абонемент на 4 занятия",
    priceRub: 4600,
    sessionsCount: 4,
    validityDays: 30,
    freezeDays: 7,
    included: [
      "1 150 ₽ за тренировку",
      "Срок действия 30 дней",
      "Заморозка до 7 дней в личном кабинете в один клик",
      "Все групповые направления студии",
    ],
    notIncluded: ["Персональные тренировки"],
  },
  {
    id: "pass-8",
    name: "Абонемент на 8 занятий",
    priceRub: 8400,
    sessionsCount: 8,
    validityDays: 45,
    freezeDays: 14,
    badge: "Оптимальный выбор",
    popular: true,
    included: [
      "1 050 ₽ за тренировку (выгода 2 000 ₽)",
      "Срок действия 45 дней",
      "Заморозка до 14 дней в личном кабинете",
      "Бронь любого слота в расписании",
    ],
    notIncluded: ["Персональные тренировки"],
  },
  {
    id: "unlimited-month",
    name: "Безлимит на 30 дней",
    priceRub: 13500,
    sessionsCount: "unlimited",
    validityDays: 30,
    freezeDays: 7,
    included: [
      "Неограниченное число групповых тренировок",
      "Срок действия 30 дней",
      "Заморозка до 7 дней",
      "Приоритетное бронирование вечерних групп",
    ],
    notIncluded: [
      "Не более 2 групповых тренировок в один день (для безопасности организма)",
    ],
  },
  {
    id: "personal-4",
    name: "Персональные тренировки (4 сессии)",
    priceRub: 14000,
    sessionsCount: 4,
    validityDays: 45,
    freezeDays: 14,
    badge: "1 на 1 с тренером",
    included: [
      "3 500 ₽ за 60 минут персональной работы",
      "Индивидуальный план под вашу осанку и цели",
      "Полная концентрация тренера на вашей биомеханике",
    ],
    notIncluded: ["Групповые слоты"],
  },
];

export const INITIAL_USER_PROFILE: UserPassProfile = {
  activePassName: "Абонемент на 8 занятий",
  remainingSessions: 5,
  validUntil: "2026-12-25",
  freezeDaysAvailable: 14,
  isFrozen: false,
  userName: "Анна Смирнова",
  userPhone: "+7 (916) 420-19-88",
};

export const INITIAL_USER_BOOKINGS: UserBooking[] = [
  {
    id: "bk-101",
    sessionId: "session-2",
    sessionTitle: "Силовая база: Корсет и ягодицы",
    dateStr: "2026-11-28",
    timeStart: "19:00",
    room: "Зал 2: Силовой",
    trainerName: "Дмитрий Морозов",
    status: "active",
    bookedAt: "2026-11-27 14:10",
    canCancelUntil: "2026-11-28 16:00",
    pricePaidRub: 0, // списано с абонемента
  },
  {
    id: "bk-102",
    sessionId: "session-4",
    sessionTitle: "Хатха-йога: Баланс и дыхание",
    dateStr: "2026-11-29",
    timeStart: "09:00",
    room: "Зал 1: Светлый",
    trainerName: "Елена Воронова",
    status: "active",
    bookedAt: "2026-11-27 18:40",
    canCancelUntil: "2026-11-29 06:00",
    pricePaidRub: 0,
  },
  {
    id: "bk-099",
    sessionId: "past-session-0",
    sessionTitle: "Утренний Пилатес: Мобильность и осанка",
    dateStr: "2026-11-25",
    timeStart: "08:30",
    room: "Зал 1: Светлый",
    trainerName: "Елена Воронова",
    status: "completed",
    bookedAt: "2026-11-24 10:00",
    canCancelUntil: "2026-11-25 05:30",
    pricePaidRub: 0,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    slug: "choose-first-direction",
    title: "Как выбрать первое направление, если вы никогда не занимались",
    readTime: "4 мин",
    category: "Старт",
    excerpt:
      "Почему не стоит начинать с кроссфита и как не испугаться йоги, если вы не достаете руками до пола.",
    content: [
      "Большинство людей, которые бросают спорт на второй неделе, совершают одну и ту же ошибку: выбирают направление по картинкам в соцсетях. Кажется, что если пойти на интенсивный HIIT, результат появится быстрее. На деле организм, не привыкший к нагрузкам, выдает жестокий откат: головная боль, разбитость и нежелание возвращаться.",
      "Если у вас был перерыв больше года или вы вообще никогда не тренировались систематически — ваш первый выбор это пилатес или мягкий стретчинг с элементами суставной гимнастики. На этих классах учат включать мышцы живота без задержки дыхания и контролировать положение поясницы.",
      "Через 3–4 недели такого фундамента можно спокойно добавлять одну силовую тренировку с небольшими весами или попробовать барре. Тело уже будет понимать, как держать нейтраль, и вы не сорвете спину.",
    ],
  },
  {
    id: "art-2",
    slug: "what-to-bring",
    title: "Что взять на первую тренировку: чек-лист без лишних покупок",
    readTime: "3 мин",
    category: "Практика",
    excerpt:
      "Не нужно скупать брендовую экипировку за 20 тысяч. Реальный минимум для первого похода в студию.",
    content: [
      "В фитнес-маркетинге принято внушать, что без специального компрессионного комбинезона и дизайнерской бутылки вход в зал закрыт. Это чепуха.",
      "Вот честный список того, что вам действительно нужно в «Опоре»:",
      "1. Форма: любые удобные лосины, шорты или треники, которые не сползают при наклонах, и обычная футболка. Главное — отсутствие металлических замков, которые врезаются в тело на коврике.",
      "2. Обувь: на йогу, пилатес, стретчинг и барре обувь не нужна вовсе. Занимаемся босиком или в носках с прорезиненной подошвой. На силовые и HIIT — чистые кроссовки с плоской, устойчивой подошвой (беговые кроссовки с мягкой пеной не подходят для приседа, они заваливают стопу).",
      "3. Вода: в студии стоит кулер с многоступенчатой фильтрацией. Вы можете взять свою бутылку или воспользоваться нашими стаканами.",
      "Коврики, валики, резины, гири, полотенца в душевых и даже резинки для волос у нас уже есть. Вы просто приходите за 10 минут до начала.",
    ],
  },
  {
    id: "art-3",
    slug: "muscle-soreness",
    title: "Почему болит после занятия и когда это нормально",
    readTime: "5 мин",
    category: "Физиология",
    excerpt:
      "Разница между здоровой крепатурой и воспалением сустава. Что делать, если на второй день тяжело встать с кровати.",
    content: [
      "Мышечная боль через 24–48 часов после тренировки (синдром отсроченной мышечной болезненности, или DOMS) — это не скопление молочной кислоты, как учили в старых учебниках. Молочная кислота выводится из мышц уже через 40–60 минут после завершения нагрузки.",
      "Крепатура — это микроповреждения мышечных волокон и фасции, когда тело адаптируется к новому объему работы. Здоровая боль — тянущая, симметричная, усиливается при напряжении мышцы и постепенно стихает при легкой разминке или теплой ванне.",
      "Когда бить тревогу? Если боль острая, простреливающая, локализована в самом суставе (в коленной чашечке, плече, поясничных позвонках) или сопровождается отеком. В этом случае сразу скажите тренеру — мы заменим упражнения или порекомендуем паузу.",
    ],
  },
  {
    id: "art-4",
    slug: "dont-quit-one-month",
    title: "Как не бросить через месяц: правило двух занятий в неделю",
    readTime: "4 мин",
    category: "Привычка",
    excerpt:
      "Честный разговор об энтузиазме, неизбежном спаде мотивации и единственной рабочей стратегии дисциплины.",
    content: [
      "В первые две недели работает эйфория новизны. Человек покупает безлимит, ходит 5 раз в неделю, чувствует прилив сил. На третьей неделе накапливается недосып, на работе случается дедлайн — и пропуск одного занятия превращается в двухмесячную паузу со стыдом и самобичеванием.",
      "Единственная стратегия, подтвержденная исследованиями спортивной психологии: правило минимальной дозы. Планируйте ровно ДВА занятия в неделю и закрепите за ними точные дни и часы (например, вторник 19:00 и суббота 11:00).",
      "Две тренировки в неделю можно удерживать годами сквозь любые простуды, авралы и отпуска. Это сохраняет мышечный корсет, не перегружает нервную систему и превращает движение в естественную гигиену жизни, как чистку зубов.",
    ],
  },
];
