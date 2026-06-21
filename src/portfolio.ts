export type Language = 'en' | 'ru';

export type Project = {
  title: string;
  short: string;
  type: string;
  image: string;
  gallery: string[];
  body: string;
};

export type VideoItem = {
  title: string;
  type: 'short' | 'wide';
  src: string;
  href: string;
};

export type PortfolioContent = {
  name: string;
  brandSubtitle: string;
  nav: {
    projects: string;
    videos: string;
    cooperation: string;
    certificates: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    summary: string;
    primaryAction: string;
    secondaryAction: string;
    highlights: Array<{ text: string; icon: string }>;
  };
  projectsHeading: {
    eyebrow: string;
    title: string;
    description: string;
  };
  projects: Project[];
  videosHeading: {
    eyebrow: string;
    title: string;
    description: string;
    openAction: string;
  };
  videos: VideoItem[];
  cooperationHeading: {
    eyebrow: string;
    title: string;
  };
  cooperation: Array<{
    title: string;
    body: string;
  }>;
  certificatesHeading: {
    eyebrow: string;
    title: string;
  };
  certificates: Array<{ title: string; issuer: string; image: string }>;
  cv: {
    title: string;
    description: string;
    action: string;
  };
  contact: {
    title: string;
    description: string;
    phone: string;
    phoneHref: string;
    telegram: string;
    telegramHref: string;
    email: string;
    emailHref: string;
  };
};

const projectsEn: Project[] = [
  {
    title: 'Hilton Vnukovo',
    short: 'Hilton',
    type: 'Hotel AV / conference spaces',
    image: '/projects/hilton/cover.jpg',
    gallery: [
      '/projects/hilton/gallery-01.jpg',
      '/projects/hilton/gallery-02.jpg',
      '/projects/hilton/gallery-03.jpg',
    ],
    body:
      'Design, configuration, diagnostics and technical support for hotel conference rooms and public spaces with projection, professional displays, audio systems, microphones, AV switching and control systems.',
  },
  {
    title: 'IBM Client Center',
    short: 'IBM',
    type: 'Client center / meeting rooms',
    image: '/projects/ibm/cover.jpeg',
    gallery: [
      '/projects/ibm/gallery-01.jpg',
      '/projects/ibm/gallery-02.jpg',
      '/projects/ibm/gallery-03.jpg',
      '/projects/ibm/gallery-04.jpg',
      '/projects/ibm/gallery-05.jpg',
      '/projects/ibm/gallery-06.jpg',
    ],
    body:
      'Configuration, diagnostics and technical support for meeting spaces with professional displays, audio systems, microphones, AV switching and control systems.',
  },
  {
    title: 'Ozon',
    short: 'Ozon',
    type: 'Meeting rooms / conference halls',
    image: '/projects/ozon/cover.jpeg',
    gallery: [
      '/projects/ozon/gallery-01.jpg',
      '/projects/ozon/gallery-02.jpg',
      '/projects/ozon/gallery-03.jpg',
      '/projects/ozon/gallery-04.jpg',
      '/projects/ozon/gallery-05.jpg',
      '/projects/ozon/gallery-06.jpg',
    ],
    body:
      'AV design, installation support, configuration and troubleshooting for meeting rooms and conference halls: displays, projection, microphones, audio systems and switching.',
  },
  {
    title: 'SberBank',
    short: 'Sber',
    type: 'Meeting rooms / conference halls',
    image: '/projects/sberbank/cover.png',
    gallery: [
      '/projects/sberbank/gallery-01.jpg',
      '/projects/sberbank/gallery-02.jpg',
      '/projects/sberbank/gallery-03.jpg',
      '/projects/sberbank/gallery-04.jpg',
      '/projects/sberbank/gallery-05.jpg',
    ],
    body:
      'Connection, signal checks, image and sound setup, diagnostics and technical support for professional multimedia systems in corporate meeting spaces.',
  },
  {
    title: 'Lukoil Museum',
    short: 'Lukoil',
    type: 'Oil museum / interactive AV',
    image: '/projects/lukoil/cover.png',
    gallery: [
      '/projects/lukoil/gallery-01.jpg',
      '/projects/lukoil/gallery-02.jpg',
      '/projects/lukoil/gallery-03.jpg',
      '/projects/lukoil/gallery-04.jpg',
      '/projects/lukoil/gallery-05.jpg',
      '/projects/lukoil/gallery-06.jpg',
      '/projects/lukoil/gallery-07.jpg',
      '/projects/lukoil/gallery-08.jpg',
    ],
    body:
      'Configuration, diagnostics and technical support for a multimedia oil museum with projectors, professional displays, audio systems, microphones, switching and control systems, interactive devices, projection blending, system backup and event support.',
  },
  {
    title: 'Situation Center',
    short: 'SC',
    type: 'Control room / city camera display',
    image: '/projects/situation-center/cover.png',
    gallery: [
      '/projects/situation-center/gallery-01.jpg',
      '/projects/situation-center/gallery-02.jpg',
      '/projects/situation-center/gallery-03.jpg',
      '/projects/situation-center/gallery-04.jpg',
      '/projects/situation-center/gallery-05.jpg',
    ],
    body:
      'Support for a situation center with a call-center system and city camera display infrastructure, including professional displays, audio systems, microphones, switching and control systems.',
  },
];

const projectsRu: Project[] = [
  {
    title: 'Hilton Vnukovo',
    short: 'Hilton',
    type: 'Отель / конференц-залы',
    image: '/projects/hilton/cover.jpg',
    gallery: [
      '/projects/hilton/gallery-01.jpg',
      '/projects/hilton/gallery-02.jpg',
      '/projects/hilton/gallery-03.jpg',
    ],
    body:
      'Проектирование, настройка, диагностика и техническое сопровождение мультимедиа-систем для отеля, конференц-залов и общественных пространств.',
  },
  {
    title: 'IBM Client Center',
    short: 'IBM',
    type: 'Клиентский центр / переговорные',
    image: '/projects/ibm/cover.jpeg',
    gallery: [
      '/projects/ibm/gallery-01.jpg',
      '/projects/ibm/gallery-02.jpg',
      '/projects/ibm/gallery-03.jpg',
      '/projects/ibm/gallery-04.jpg',
      '/projects/ibm/gallery-05.jpg',
      '/projects/ibm/gallery-06.jpg',
    ],
    body:
      'Настройка, диагностика и техническое сопровождение переговорных пространств: дисплеи, звук, микрофоны, AV-коммутация и системы управления.',
  },
  {
    title: 'Ozon',
    short: 'Ozon',
    type: 'Переговорные комнаты / конференц-залы',
    image: '/projects/ozon/cover.jpeg',
    gallery: [
      '/projects/ozon/gallery-01.jpg',
      '/projects/ozon/gallery-02.jpg',
      '/projects/ozon/gallery-03.jpg',
      '/projects/ozon/gallery-04.jpg',
      '/projects/ozon/gallery-05.jpg',
      '/projects/ozon/gallery-06.jpg',
    ],
    body:
      'Поддержка проектирования, подключения, настройки и диагностики AV-систем для переговорных комнат и конференц-залов: дисплеи, проекция, микрофоны, звук и коммутация.',
  },
  {
    title: 'Сбербанк',
    short: 'Sber',
    type: 'Переговорные комнаты / конференц-залы',
    image: '/projects/sberbank/cover.png',
    gallery: [
      '/projects/sberbank/gallery-01.jpg',
      '/projects/sberbank/gallery-02.jpg',
      '/projects/sberbank/gallery-03.jpg',
      '/projects/sberbank/gallery-04.jpg',
      '/projects/sberbank/gallery-05.jpg',
    ],
    body:
      'Подключение оборудования, проверка сигналов, настройка изображения и звука, диагностика и техническое сопровождение профессиональных мультимедиа-систем.',
  },
  {
    title: 'Lukoil Museum',
    short: 'Lukoil',
    type: 'Музей нефти / интерактивные AV-системы',
    image: '/projects/lukoil/cover.png',
    gallery: [
      '/projects/lukoil/gallery-01.jpg',
      '/projects/lukoil/gallery-02.jpg',
      '/projects/lukoil/gallery-03.jpg',
      '/projects/lukoil/gallery-04.jpg',
      '/projects/lukoil/gallery-05.jpg',
      '/projects/lukoil/gallery-06.jpg',
      '/projects/lukoil/gallery-07.jpg',
      '/projects/lukoil/gallery-08.jpg',
    ],
    body:
      'Настройка, диагностика и техническое сопровождение мультимедийного музея нефти: проекторы, профессиональные дисплеи, аудиосистемы, микрофоны, коммутация и управление, интерактивные устройства, проекционная сшивка, резервирование комплекса и сопровождение мероприятий.',
  },
  {
    title: 'Ситуационный центр',
    short: 'SC',
    type: 'Ситуационный центр / отображение городских камер',
    image: '/projects/situation-center/cover.png',
    gallery: [
      '/projects/situation-center/gallery-01.jpg',
      '/projects/situation-center/gallery-02.jpg',
      '/projects/situation-center/gallery-03.jpg',
      '/projects/situation-center/gallery-04.jpg',
      '/projects/situation-center/gallery-05.jpg',
    ],
    body:
      'Ситуационный центр с системой колл-центра и отображением уличных камер города: профессиональные дисплеи, аудиосистемы, микрофоны, коммутация и управление.',
  },
];

const videoSources: Array<Omit<VideoItem, 'title'>> = [
  {
    type: 'short',
    src: 'https://www.youtube-nocookie.com/embed/czrrTlhNngo?rel=0&modestbranding=1&playsinline=1',
    href: 'https://youtube.com/shorts/czrrTlhNngo',
  },
  {
    type: 'short',
    src: 'https://www.youtube-nocookie.com/embed/Yzxbw8SbS6I?rel=0&modestbranding=1&playsinline=1',
    href: 'https://youtube.com/shorts/Yzxbw8SbS6I',
  },
  {
    type: 'wide',
    src: 'https://www.youtube-nocookie.com/embed/d-uHkr1CELA?rel=0&modestbranding=1&playsinline=1',
    href: 'https://www.youtube.com/watch?v=d-uHkr1CELA',
  },
  {
    type: 'wide',
    src: 'https://www.youtube-nocookie.com/embed/FwhXWPI3BKg?rel=0&modestbranding=1&playsinline=1',
    href: 'https://www.youtube.com/watch?v=FwhXWPI3BKg',
  },
  {
    type: 'wide',
    src: 'https://www.youtube-nocookie.com/embed/oNKtJYDKwr4?rel=0&modestbranding=1&playsinline=1',
    href: 'https://www.youtube.com/watch?v=oNKtJYDKwr4',
  },
  {
    type: 'wide',
    src: 'https://www.youtube-nocookie.com/embed/kyerNTEB79U?rel=0&modestbranding=1&playsinline=1',
    href: 'https://www.youtube.com/watch?v=kyerNTEB79U',
  },
  {
    type: 'wide',
    src: 'https://www.youtube-nocookie.com/embed/byO7bK1kphk?rel=0&modestbranding=1&playsinline=1',
    href: 'https://www.youtube.com/watch?v=byO7bK1kphk',
  },
];

export const portfolio: Record<Language, PortfolioContent> = {
  en: {
    name: 'Mikhail Smokotnin',
    brandSubtitle: 'Multimedia & AV Systems',
    nav: {
      projects: 'Projects',
      videos: 'Videos',
      cooperation: 'Cooperation',
      certificates: 'Certs',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'AV systems support for hotels',
      headline: 'Reliable Multimedia Support for Hotels',
      summary:
        '10+ years in design, installation, configuration and troubleshooting of professional AV systems for conference rooms, meeting spaces, video walls, displays, audio, microphones, video conferencing, switching, control systems and network infrastructure.',
      primaryAction: 'View projects',
      secondaryAction: 'Contact me',
      highlights: [
        { text: 'Conference rooms and event spaces', icon: '/icons/conference.jpg' },
        { text: 'Preventive maintenance and urgent troubleshooting', icon: '/icons/tools.png' },
        { text: 'Live streams, hybrid events and video meetings', icon: '/icons/hybrid.png' },
        { text: 'Procedures, checklists and spare equipment pool', icon: '/icons/server.png' },
      ],
    },
    projectsHeading: {
      eyebrow: 'Selected work',
      title: 'Project examples',
      description:
        'Examples of completed AV and multimedia work: conference rooms, meeting spaces, video walls, control systems, professional displays, audio, microphones, video conferencing and event support environments.',
    },
    projects: projectsEn,
    videosHeading: {
      eyebrow: 'Video',
      title: 'AV systems in action',
      description:
        'Short clips and walkthrough videos showing real multimedia installations, room technology and event support environments.',
      openAction: 'Open video',
    },
    videos: videoSources.map((video, index) => ({
      ...video,
      title: video.type === 'short' ? `Short demo ${index + 1}` : `Video walkthrough ${index - 1}`,
    })),
    cooperationHeading: {
      eyebrow: 'Cooperation',
      title: 'Flexible support formats',
    },
    cooperation: [
      {
        title: 'Permanent presence',
        body:
          'Best for hotels with frequent events and critical meeting rooms. Faster response, regular diagnostics, stable procedures and less dependence on external contractors.',
      },
      {
        title: 'Hybrid support',
        body:
          'Partial on-site presence with remote coordination. A balanced option for scheduled maintenance, room checks, documentation and urgent escalation when needed.',
      },
      {
        title: 'Scheduled events',
        body:
          'Technical preparation and on-site AV support for conferences, presentations, live streams, meetups, webinars and hybrid meetings.',
      },
    ],
    certificatesHeading: {
      eyebrow: 'Credentials',
      title: 'Certificates and CV',
    },
    certificates: [
      { title: 'Optoma', issuer: 'Professional AV certification', image: '/certificates/optoma.jpg' },
      { title: 'Crestron', issuer: 'Control systems certification', image: '/certificates/crestron-1.jpg' },
      { title: 'Crestron', issuer: 'Control systems certification', image: '/certificates/crestron-2.jpg' },
      { title: 'Dante', issuer: 'Audio networking certification', image: '/certificates/dante.jpg' },
      { title: 'Kramer', issuer: 'Professional AV certification', image: '/certificates/kramer.jpg' },
    ],
    cv: {
      title: 'Full CV',
      description: 'Download my resume as a PDF.',
      action: 'Download CV',
    },
    contact: {
      title: 'Contact',
      description: 'Available for hotel multimedia and AV support in Yerevan.',
      phone: '+374 41 901 924',
      phoneHref: 'tel:+37441901924',
      telegram: '@merlion_local',
      telegramHref: 'https://t.me/merlion_local',
      email: 'hypericum90@gmail.com',
      emailHref: 'mailto:hypericum90@gmail.com',
    },
  },
  ru: {
    name: 'Михаил Смокотнин',
    brandSubtitle: 'Мультимедиа и AV-системы',
    nav: {
      projects: 'Проекты',
      videos: 'Видео',
      cooperation: 'Форматы',
      certificates: 'CV',
      contact: 'Контакты',
    },
    hero: {
      eyebrow: 'Поддержка AV-систем для отелей',
      headline: 'Надежная мультимедиа-поддержка для отелей',
      summary:
        '10+ лет опыта в проектировании, установке, настройке и диагностике профессиональных AV-систем для конференц-залов, переговорных, видеостен, дисплеев, звука, микрофонов, видеоконференций, коммутации, систем управления и сетевой инфраструктуры.',
      primaryAction: 'Смотреть проекты',
      secondaryAction: 'Связаться',
      highlights: [
        { text: 'Конференц-залы и событийные пространства', icon: '/icons/conference.jpg' },
        { text: 'Профилактика и срочное устранение неисправностей', icon: '/icons/tools.png' },
        { text: 'Трансляции, гибридные события и видеовстречи', icon: '/icons/hybrid.png' },
        { text: 'Регламенты, чек-листы и пул запасного оборудования', icon: '/icons/server.png' },
      ],
    },
    projectsHeading: {
      eyebrow: 'Избранные работы',
      title: 'Примеры проектов',
      description:
        'Примеры выполненных AV и мультимедиа-проектов: конференц-залы, переговорные, видеостены, системы управления, профессиональные дисплеи, звук, микрофоны, видеоконференции и пространства для мероприятий.',
    },
    projects: projectsRu,
    videosHeading: {
      eyebrow: 'Видео',
      title: 'AV-системы в работе',
      description:
        'Короткие ролики и видеообзоры с реальными мультимедиа-инсталляциями, оборудованием залов и средой поддержки мероприятий.',
      openAction: 'Открыть видео',
    },
    videos: videoSources.map((video, index) => ({
      ...video,
      title: video.type === 'short' ? `Короткое видео ${index + 1}` : `Видеообзор ${index - 1}`,
    })),
    cooperationHeading: {
      eyebrow: 'Сотрудничество',
      title: 'Гибкие форматы поддержки',
    },
    cooperation: [
      {
        title: 'Постоянное присутствие',
        body:
          'Лучший вариант для отелей с частыми мероприятиями и критичными залами. Быстрая реакция, регулярная диагностика, стабильные процедуры и меньше зависимости от внешних подрядчиков.',
      },
      {
        title: 'Гибридное сопровождение',
        body:
          'Частичное присутствие на объекте плюс удаленная координация. Подходит для планового обслуживания, проверок залов, документации и срочной эскалации при необходимости.',
      },
      {
        title: 'На время мероприятий',
        body:
          'Техническая подготовка и поддержка на месте для конференций, презентаций, трансляций, митапов, вебинаров и гибридных встреч.',
      },
    ],
    certificatesHeading: {
      eyebrow: 'Квалификация',
      title: 'Сертификаты и CV',
    },
    certificates: [
      { title: 'Optoma', issuer: 'Сертификация по профессиональному AV', image: '/certificates/optoma.jpg' },
      { title: 'Crestron', issuer: 'Сертификация по системам управления', image: '/certificates/crestron-1.jpg' },
      { title: 'Crestron', issuer: 'Сертификация по системам управления', image: '/certificates/crestron-2.jpg' },
      { title: 'Dante', issuer: 'Сертификация по аудиосетям', image: '/certificates/dante.jpg' },
      { title: 'Kramer', issuer: 'Сертификация по профессиональному AV', image: '/certificates/kramer.jpg' },
    ],
    cv: {
      title: 'Полное CV',
      description: 'Резюме доступно для скачивания в PDF.',
      action: 'Скачать CV',
    },
    contact: {
      title: 'Контакты',
      description: 'Доступен для мультимедиа и AV-поддержки отелей в Ереване.',
      phone: '+374 41 901 924',
      phoneHref: 'tel:+37441901924',
      telegram: '@merlion_local',
      telegramHref: 'https://t.me/merlion_local',
      email: 'hypericum90@gmail.com',
      emailHref: 'mailto:hypericum90@gmail.com',
    },
  },
};
