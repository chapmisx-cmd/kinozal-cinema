/**
 * Данные и сущности микро-кинотеатра и киноклуба «Кинозал»
 * 1 зал на 40 мест, плёночный проектор 35 мм (КПТ-7 / Kinoton) + 4K DCI, особняк XIX века.
 */

export type FilmCarrier = "film35" | "film16" | "dcp4k" | "restored_digital";
export type ScreeningType = "regular" | "club_discussion" | "secret_screening" | "special_event";
export type AgeRating = "12+" | "16+" | "18+";

export interface Curator {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
}

export interface FilmItem {
  id: string;
  titleRu: string;
  titleOriginal: string;
  year: number;
  director: string;
  country: string;
  durationMin: number;
  carrier: FilmCarrier;
  carrierLabel: string;
  carrierBadge: string;
  carrierDetails: string;
  screeningType: ScreeningType;
  screeningTypeLabel: string;
  posterUrl: string;
  ageRating: AgeRating;
  language: string;
  subtitles: string;
  genre: string[];
  
  // Curator voice
  curator: Curator;
  curatorText: string;
  whyWatchNow: string;
  watchBeforeAndAfter: {
    before: string;
    after: string;
  };

  // Sessions and club
  dateStr: string; // "2026-11-29"
  dayLabel: string; // "Воскресенье, 29 ноября"
  timeStart: string; // "19:00"
  timeEnd: string; // "21:30"
  hasDiscussion: boolean;
  discussionModerator?: string;
  discussionDetails?: string;

  priceRub: number;
  capacityMax: number;
  spotsLeft: number;
  hallName: string;
  hallSpecs: string;
}

export interface SecretScreeningMystery {
  id: string;
  number: number;
  monthYear: string; // "Декабрь 2026"
  dateStr: string; // "2026-12-05"
  timeStart: string; // "20:00"
  carrier: FilmCarrier;
  carrierLabel: string;
  genre: string;
  country: string;
  decade: string;
  ageRating: AgeRating;
  spotsLeft: number;
  capacityMax: number;
  priceRub: number;
  
  clue1: {
    text: string;
    unlocked: boolean;
    unlockDate: string;
  };
  clue2: {
    text: string;
    unlocked: boolean;
    unlockDate: string;
  };
  clue3: {
    text: string;
    unlocked: boolean;
    unlockDate: string;
  };

  curatorNote: string;
  rules: string[];
}

export interface PastSecretScreening {
  id: string;
  number: number;
  dateStr: string;
  filmTitleRu: string;
  filmTitleOriginal: string;
  year: number;
  director: string;
  carrier: string;
  cluesRecap: string[];
  revealNote: string;
  posterUrl: string;
  attendancePercent: number;
}

export interface TicketPass {
  id: string;
  name: string;
  priceRub: number;
  ticketsCount: number | "unlimited";
  validityDays: number;
  badge?: string;
  popular?: boolean;
  features: string[];
  rules: string;
}

export interface UserTicket {
  id: string;
  filmTitle: string;
  dateStr: string;
  timeStart: string;
  seatNumber: number;
  rowNumber: number;
  carrierLabel: string;
  hasClubDiscussion: boolean;
  status: "active" | "attended" | "cancelled";
  priceRub: number;
  qrCodeMock: string;
}

export interface BlogStory {
  id: string;
  slug: string;
  title: string;
  readTime: string;
  author: string;
  dateStr: string;
  excerpt: string;
  content: string[];
}

export const CURATORS: Curator[] = [
  {
    id: "mikhail-ratnikov",
    name: "Михаил Ратников",
    role: "Главный куратор плёночной программы и синематеки",
    bio: "Киновед, архивист Госфильмофонда (2014–2021). Считает, что цифровой ремастеринг уничтожает зернистую плотность серебра и дыхание проекционного луча.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "sofia-adamova",
    name: "Софья Адамова",
    role: "Куратор киноклуба и программ авторского кино",
    bio: "Преподаватель истории мирового кинематографа в МШК. Ведет дискуссионные клубы после вечерних показов без академического снобизма.",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
];

export const CURRENT_SECRET_SCREENING: SecretScreeningMystery = {
  id: "secret-session-08",
  number: 8,
  monthYear: "Декабрь 2026",
  dateStr: "2026-12-05",
  timeStart: "20:00",
  carrier: "film35",
  carrierLabel: "Оригинальная 35-мм плёнка (прокатная фильмокопия)",
  genre: "Психологический нуар / Экзистенциальный детектив",
  country: "Франция – Италия",
  decade: "1960-е годы",
  ageRating: "18+",
  spotsLeft: 7,
  capacityMax: 40,
  priceRub: 900,
  clue1: {
    text: "Режиссёр никогда не учился в киношколе, но его стиль копировали и Жан-Люк Годар, и Квентин Тарантино. В кадре почти нет слов, но очень много плащей и бесшумных шагов по мокрому граниту.",
    unlocked: true,
    unlockDate: "Открыта 21 ноября",
  },
  clue2: {
    text: "Главный герой делит свою комнату только с клеткой, в которой поет маленькая птица. Птица замолкает только в момент смертельной опасности.",
    unlocked: true,
    unlockDate: "Открыта 25 ноября",
  },
  clue3: {
    text: "Финальная подсказка откроется ровно за 4 часа до включения кинопроектора — 5 декабря в 16:00.",
    unlocked: false,
    unlockDate: "Откроется 5 декабря в 16:00",
  },
  curatorNote:
    "«Этот фильм невозможно смотреть на экране телефона или ноутбука. Его монохромная светотень требует луча проектора сквозь дымку зала и гул дугового угольного фонаря. Фильм открывает дыхание старого Парижа, которого больше нет». — Михаил Ратников",
  rules: [
    "Название фильма объявляется только в момент, когда в зале гаснет свет и загорается первый кадр",
    "Билет покупается вслепую — в этом суть нашего клуба доверия",
    "После показа — бокал вина и 45-минутный разбор с куратором",
    "Возврат билета возможен не позднее чем за 24 часа до начала",
  ],
};

export const PAST_SECRET_SCREENINGS: PastSecretScreening[] = [
  {
    id: "past-secret-07",
    number: 7,
    dateStr: "7 ноября 2026",
    filmTitleRu: "Ночь у Мод",
    filmTitleOriginal: "Ma nuit chez Maud",
    year: 1969,
    director: "Эрик Ромер",
    carrier: "35-мм плёнка (французская звуковая дорожка, русские субтитры)",
    cluesRecap: [
      "Десятилетие: 1960-е, Франция",
      "Подсказка: Пари Паскаля, католическая месса и снежная ночь в провинциальном городе",
      "Финал: Вся драма разворачивается за чашкой чая в одной спальне",
    ],
    revealNote: "Угадали 11 человек из 40 зрителей в зале по упоминанию паскалевского пари.",
    posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80",
    attendancePercent: 100,
  },
  {
    id: "past-secret-06",
    number: 6,
    dateStr: "12 октября 2026",
    filmTitleRu: "Разговор",
    filmTitleOriginal: "The Conversation",
    year: 1974,
    director: "Фрэнсис Форд Коппола",
    carrier: "35-мм архивная копия с оптической фонограммой",
    cluesRecap: [
      "Десятилетие: 1970-е, США",
      "Подсказка: Герой слышит то, чего не должен был слышать, через направленный микрофон на Юнион-сквер",
      "Финал: Саксофон в пустой разрушенной квартире",
    ],
    revealNote: "Зал аплодировал на титрах. 28 человек не видели фильм раньше.",
    posterUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80",
    attendancePercent: 100,
  },
  {
    id: "past-secret-05",
    number: 5,
    dateStr: "18 сентября 2026",
    filmTitleRu: "В прошлом году в Мариенбаде",
    filmTitleOriginal: "L'Année dernière à Marienbad",
    year: 1961,
    director: "Ален Рене",
    carrier: "35-мм плёнка с восстановленным оригинальным контрастом",
    cluesRecap: [
      "Десятилетие: 1960-е, Франция",
      "Подсказка: Барочные коридоры, игра со спичками и отрицание памяти",
      "Финал: Статуи в регулярном парке, где тени падают в разные стороны",
    ],
    revealNote: "Дискуссия в киноклубе затянулась до двух часов ночи.",
    posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80",
    attendancePercent: 100,
  },
];

export const FILMS_PROGRAM: FilmItem[] = [
  {
    id: "film-persona",
    titleRu: "Персона",
    titleOriginal: "Persona",
    year: 1966,
    director: "Ингмар Бергман",
    country: "Швеция",
    durationMin: 84,
    carrier: "film35",
    carrierLabel: "35-мм плёнка",
    carrierBadge: "35 MM FILM",
    carrierDetails: "Показ с механического проектора Kinoton. Оригинальная оптическая фонограмма mono.",
    screeningType: "club_discussion",
    screeningTypeLabel: "Показ + Киноклуб",
    posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85",
    ageRating: "18+",
    language: "Шведский (оригинал)",
    subtitles: "Русские субтитры",
    genre: ["Психологическая драма", "Модернизм"],
    curator: CURATORS[0],
    curatorText:
      "«Персона» — это фильм о невозможности молчания и ужасе человеческого лица крупным планом. На 35-мм копии лицо Лив Ульман словно просвечивает сквозь ткань экрана. Мы смотрим его именно сейчас, потому что в эпоху цифрового шума молчание актрисы Элизабет Фоглер звучит оглушительно.",
    whyWatchNow:
      "В цифровой реставрации убрали мягкое плёночное зерно Свена Нюквиста, сделав лица пластиковыми. На нашей 35-мм копии вы увидите фильм таким, каким его смонтировал Бергман в 1966 году.",
    watchBeforeAndAfter: {
      before: "«Причастие» (1962) — для понимания кризиса веры Бергмана.",
      after: "«Малхолланд Драйв» Дэвида Линча — как прямую постмодернистскую реплику «Персоне».",
    },
    dateStr: "2026-11-29",
    dayLabel: "Воскресенье, 29 ноября",
    timeStart: "18:00",
    timeEnd: "20:30",
    hasDiscussion: true,
    discussionModerator: "Софья Адамова (МШК)",
    discussionDetails: "Обсуждение феномена слияния идентичностей и операторской оптики Нюквиста. Чай и вино в каминном фойе.",
    priceRub: 800,
    capacityMax: 40,
    spotsLeft: 6,
    hallName: "Единственный зал на 40 мест",
    hallSpecs: "Проектор Kinoton FP30D (35 мм) • Акустика Tannoy Dual Concentric • Кресла из вишневого бархата 1952 г.",
  },
  {
    id: "film-stalker",
    titleRu: "Сталкер",
    titleOriginal: "Сталкер",
    year: 1979,
    director: "Андрей Тарковский",
    country: "СССР",
    durationMin: 161,
    carrier: "film35",
    carrierLabel: "35-мм архивная плёнка",
    carrierBadge: "35 MM АРХИВ",
    carrierDetails: "Оригинальная позитивная копия Шосткинского комбината «Свема». Характерный сепийный монохром первой части.",
    screeningType: "special_event",
    screeningTypeLabel: "Специальный показ",
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85",
    ageRating: "12+",
    language: "Русский",
    subtitles: "Без субтитров",
    genre: ["Философская притча", "Фантастика"],
    curator: CURATORS[0],
    curatorText:
      "Тарковский требовал, чтобы вода в Зоне звучала громче диалогов. Наш ламповый тракт и аналоговая фонограмма возвращают ту плотность звенящей тишины, которой нет ни на одном стриминге. Это физический опыт времени, а не просто просмотр сюжета.",
    whyWatchNow:
      "Единственный в Москве сеанс со старой плёнки без искусственного выравнивания динамического диапазона звука Артемьева.",
    watchBeforeAndAfter: {
      before: "Повесть братьев Стругацких «Пикник на обочине».",
      after: "«Дни затмения» Александра Сокурова.",
    },
    dateStr: "2026-11-30",
    dayLabel: "Понедельник, 30 ноября",
    timeStart: "19:00",
    timeEnd: "22:15",
    hasDiscussion: false,
    priceRub: 850,
    capacityMax: 40,
    spotsLeft: 3,
    hallName: "Единственный зал на 40 мест",
    hallSpecs: "Проектор КПТ-7 (35 мм) • Теплый ламповый звук • 40 мест",
  },
  {
    id: "film-tokyo-story",
    titleRu: "Токийская повесть",
    titleOriginal: "Tôkyô monogatari",
    year: 1953,
    director: "Ясудзиро Одзу",
    country: "Япония",
    durationMin: 136,
    carrier: "dcp4k",
    carrierLabel: "4K DCI Реставрация",
    carrierBadge: "4K RESTORED",
    carrierDetails: "Эталонная цифровая реставрация Японского национального киноархива. Сохранена аутентичная татами-композиция 1.37:1.",
    screeningType: "regular",
    screeningTypeLabel: "Классический сеанс",
    posterUrl: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=85",
    ageRating: "12+",
    language: "Японский",
    subtitles: "Русские субтитры",
    genre: ["Семейная сага", "Драма"],
    curator: CURATORS[1],
    curatorText:
      "Одзу ставил камеру на уровне взгляда человека, сидящего на татами (около 90 см от пола). В нашем зале с небольшим экраном и близким расположением кресел вы оказываетесь точно в той же плоскости взгляда, что и герои Норико и Шукичи.",
    whyWatchNow:
      "Тишайший шедевр мирового кино, который лечит от городской суеты и суетливого клипового мышления.",
    watchBeforeAndAfter: {
      before: "«Поздняя весна» (1949) того же Одзу.",
      after: "«Никто не узнает» Хирокадзу Корээды.",
    },
    dateStr: "2026-12-01",
    dayLabel: "Вторник, 1 декабря",
    timeStart: "19:30",
    timeEnd: "22:00",
    hasDiscussion: true,
    discussionModerator: "Михаил Ратников",
    discussionDetails: "Краткое вступительное слово о правиле 50-миллиметрового объектива Одзу перед показом.",
    priceRub: 750,
    capacityMax: 40,
    spotsLeft: 12,
    hallName: "Единственный зал на 40 мест",
    hallSpecs: "4K DCI Christie Solaria • Немецкий перфорированный экран Harkness Hall • 40 мест",
  },
  {
    id: "film-blow-up",
    titleRu: "Фотоувеличение",
    titleOriginal: "Blow-Up",
    year: 1966,
    director: "Микеланджело Антониони",
    country: "Великобритания – Италия",
    durationMin: 111,
    carrier: "film35",
    carrierLabel: "35-мм плёнка",
    carrierBadge: "35 MM FILM",
    carrierDetails: "Цветная пленка Eastman Kodak. Живая фактура свингующего Лондона 60-х и саундтрек Херби Хэнкока.",
    screeningType: "club_discussion",
    screeningTypeLabel: "Показ + Киноклуб",
    posterUrl: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800&q=85",
    ageRating: "18+",
    language: "Английский",
    subtitles: "Русские субтитры",
    genre: ["Мистический детектив", "Притча"],
    curator: CURATORS[1],
    curatorText:
      "Убийство, которого, возможно, не было. Плёнка, зерно которой распадается на абстрактные пятна при максимальном приближении в темной фотокомнате. Кино о природе иллюзии, показанное с аналогового носителя.",
    whyWatchNow:
      "Золотая пальмовая ветвь Канн 1967 года. Фильм, предсказавший эру дипфейков и сомнения в достоверности изображения.",
    watchBeforeAndAfter: {
      before: "Рассказ Хулио Кортасара «Слюни дьявола».",
      after: "«Прокол» (Blow Out) Брайана Де Пальмы.",
    },
    dateStr: "2026-12-02",
    dayLabel: "Среда, 2 декабря",
    timeStart: "20:00",
    timeEnd: "22:40",
    hasDiscussion: true,
    discussionModerator: "Софья Адамова",
    discussionDetails: "30 минут после титров: обсуждаем финальный теннисный матч невидимым мячом.",
    priceRub: 800,
    capacityMax: 40,
    spotsLeft: 8,
    hallName: "Единственный зал на 40 мест",
    hallSpecs: "Kinoton 35mm • Студийная акустика • 40 мест",
  },
];

export const TICKET_PASSES: TicketPass[] = [
  {
    id: "single-ticket",
    name: "Разовый билет",
    priceRub: 800,
    ticketsCount: 1,
    validityDays: 14,
    features: [
      "Любой сеанс регулярной программы или киноклуба",
      "Чай и фильтр-кофе в каминном фойе перед показом",
      "Выбор конкретного кресла из 40 в зале",
    ],
    rules: "Возврат без комиссии за 12 часов до начала сеанса.",
  },
  {
    id: "pass-5",
    name: "Абонемент на 5 показов",
    priceRub: 3500,
    ticketsCount: 5,
    validityDays: 60,
    popular: true,
    badge: "Выбор постоянных зрителей",
    features: [
      "700 ₽ за показ (экономия 500 ₽)",
      "Срок действия 60 дней",
      "Распространяется на 35-мм сеансы и Скрытый сеанс",
      "Приоритетное бронирование за 3 дня до открытия продаж",
    ],
    rules: "Можно делиться с другом — списание двух билетов на один сеанс разрешено.",
  },
  {
    id: "club-membership",
    name: "Клубная карта «Кинозал»",
    priceRub: 7900,
    ticketsCount: "unlimited",
    validityDays: 30,
    badge: "Всё включено",
    features: [
      "Безлимитный доступ ко всем показам месяца",
      "Гарантированное именное место на «Скрытый сеанс»",
      "Доступ на закрытые прогоны редких 35-мм копий из синематеки",
      "Книжный уголок и вино на обсуждениях киноклуба",
    ],
    rules: "Лимит: не более 1 брони на сеанс во избежание пустых мест в 40-местном зале.",
  },
];

export const INITIAL_USER_TICKETS: UserTicket[] = [
  {
    id: "tkt-901",
    filmTitle: "Персона (Ингмар Бергман, 35 мм)",
    dateStr: "29 ноября 2026",
    timeStart: "18:00",
    rowNumber: 3,
    seatNumber: 6,
    carrierLabel: "35 мм плёнка",
    hasClubDiscussion: true,
    status: "active",
    priceRub: 800,
    qrCodeMock: "KZ-2026-901-PERSONA",
  },
  {
    id: "tkt-842",
    filmTitle: "Ночь у Мод (Скрытый сеанс №7)",
    dateStr: "7 ноября 2026",
    timeStart: "20:00",
    rowNumber: 2,
    seatNumber: 8,
    carrierLabel: "35 мм плёнка",
    hasClubDiscussion: true,
    status: "attended",
    priceRub: 900,
    qrCodeMock: "KZ-2026-842-MAUD",
  },
];

export const FILMS_DATABASE = FILMS_PROGRAM;
export const USER_TICKETS_MOCK = INITIAL_USER_TICKETS;

export const BLOG_STORIES: BlogStory[] = [
  {
    id: "post-1",
    slug: "why-watch-35mm-in-2026",
    title: "Зачем смотреть на плёнке в 2026-м: разница, которую видит даже новичок",
    readTime: "4 мин",
    author: "Михаил Ратников",
    dateStr: "15 ноября 2026",
    excerpt:
      "Цифровой DCP-проектор светит холодными пикселями. Плёночный проектор Kinoton протягивает ленту 24 раза в секунду, и между кадрами заслонка обтюратора погружает зал в абсолютную тьму.",
    content: [
      "Современный кинотеатр в торговом центре транслирует цифровой файл с жесткого диска. Картинка острая, безупречная, стерильная. Но в ней нет материи.",
      "Когда вы сидите в нашем 40-местном зале, за вашей спиной крутятся 600-метровые бобины. Свет дуговой лампы пробивает эмульсию с кристаллами галогенида серебра. Кадр никогда не стоит на месте идеально жестко — он едва заметно «дышит» в фильмовом канале.",
      "Но главное — это обтюратор. Каждую секунду экран 48 раз погружается в кромешную тьму, пока мальтийский крест перемещает плёнку на следующий кадр. Человеческий мозг достраивает иллюзию движения в темноте. Плёночное кино смотрится телом иначе: глаза меньше устают, а изображение кажется объемным, как ожившая живопись.",
    ],
  },
  {
    id: "post-2",
    slug: "how-we-curate-not-top-100",
    title: "Как мы выбираем фильмы и почему здесь нет «Топ-100 Кинопоиска»",
    readTime: "5 мин",
    author: "Софья Адамова",
    dateStr: "2 ноября 2026",
    excerpt:
      "Собрать кинотеатр под «Криминальное чтиво» и «Леона» — надежный бизнес-план. Мы же собираем программу как кураторскую выставку, где каждый фильм отвечает на нерв сегодняшнего дня.",
    content: [
      "Алгоритмы стримингов создали иллюзию бесконечного выбора, в котором человек проводит 40 минут за пролистыванием превью и засыпает ни с чем. Алгоритм всегда рекомендует вам то же самое, что вы смотрели вчера.",
      "Кураторская программа устроена наоборот. Мы находим рифмы между лентой 1966 года и новостями этой недели. Мы показываем Одзу не ради галочки «классика», а потому что это единственное противоядие от тревожности.",
      "Мы лично проверяем каждую копию на монтажном столе, реставрируем склейки и честно пишем в карточке фильма: что смотреть до, что после и почему на этот показ стоит потратить два часа своей жизни.",
    ],
  },
  {
    id: "post-3",
    slug: "secret-screening-how-we-make-riddles",
    title: "Скрытый сеанс: как мы придумываем загадки и почему зал всегда полон",
    readTime: "4 мин",
    author: "Михаил Ратников & Софья Адамова",
    dateStr: "20 октября 2026",
    excerpt:
      "Раз в месяц 40 человек покупают билет, зная только три подсказки и десятилетие. Это доверие, которое мы не имеем права обмануть.",
    content: [
      "Идея родилась из простого наблюдения: самое сильное впечатление от кино случается тогда, когда у тебя нет предварительных ожиданий из трейлеров и рецензий.",
      "Правила составления загадки для Скрытого сеанса жесткие: первая подсказка дает культурный контекст или парадокс биографии автора. Вторая — точную, но неочевидную сюжетную деталь (как птица в клетке или пари со спичками). Третья — почти ключ, но открывается она всего за несколько часов до пуска проектора.",
      "Перед началом показа в зале стоит тишина, которую не встретишь в обычном кинотеатре. Люди вглядываются в титры, разгадывая кино в первую же секунду появления названия. А архив прошлых разгадок на сайте позволяет проверить свою киноведческую интуицию.",
    ],
  },
];
