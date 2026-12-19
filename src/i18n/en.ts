import type { Dictionary } from './pt';

const en: Dictionary = {
  meta: {
    home: {
      title: 'Campo Minado Evolution: Minesweeper game for Android',
      description:
        'Free Minesweeper for Android with three difficulty levels, a safe first tap, a tutorial and statistics. Try it in your browser.',
    },
    faq: {
      title: 'Frequently asked questions · Campo Minado Evolution',
      description:
        'Questions about how to play, difficulty levels, statistics, settings and ads in Campo Minado Evolution.',
    },
    support: {
      title: 'Support · Campo Minado Evolution',
      description:
        'How to get help and what to include when reporting a problem in Campo Minado Evolution.',
    },
    privacy: {
      title: 'Privacy policy · Campo Minado Evolution',
      description: 'How Campo Minado Evolution handles data and ads.',
    },
    notFound: {
      title: 'Page not found · Campo Minado Evolution',
      description: 'The address you tried to open does not exist.',
    },
    ogImageAlt: 'The Campo Minado Evolution logo next to a game on a phone',
  },
  common: {
    skipToContent: 'Skip to content',
    playStoreAlt: 'Get it on Google Play',
    opensInNewTab: 'opens in a new tab',
  },
  nav: {
    label: 'Main navigation',
    home: 'Home',
    demo: 'Play',
    features: 'Features',
    faq: 'FAQ',
    support: 'Support',
    getApp: 'Download',
    openMenu: 'Open menu',
    language: 'Language',
  },
  footer: {
    tagline: 'Minesweeper by Leankar.dev for Android.',
    privacy: 'Privacy policy',
    sitePrivacy: 'Website privacy',
    googlePlay: 'Google Play',
    copyright: '© {year} Leankar.dev',
    trademark:
      'Google Play and the Google Play logo are trademarks of Google LLC.',
  },
  hero: {
    title: 'Classic Minesweeper, sized to your screen',
    subtitle: 'Reveal the safe cells, flag the mines and choose from three difficulty levels. Free on Android.',
    tryIt: 'Try it here',
    menuScreenAlt: 'The game’s start screen, with Easy, Medium and Hard levels',
    gameScreenAlt: 'A game in progress, with numbers on the board and a flag',
  },
  facts: {
    free: 'Free, with ads',
    offline: 'Plays offline',
    noAccount: 'No sign-up',
    tutorial: 'Interactive tutorial',
  },
  demo: {
    badge: 'Demo',
    title: 'Give it a try',
    intro: 'A 6×6 board with 5 mines, right in your browser.',
    howTo: {
      title: 'How to play',
      reveal: 'Open a cell. The first one is always safe.',
      read: 'Each number tells you how many mines are in the 8 surrounding cells.',
      flag: 'Put a flag where you think there is a mine.',
      win: 'Win by opening every safe cell.',
    },
    controls: {
      mouse: 'Mouse: click to open, right-click to flag.',
      touch: 'Touch: tap to open, press and hold to flag.',
      keyboard: 'Keyboard: arrows to move, Enter or Space to open, F to flag.',
    },
    boardLabel: 'Demo board, 6 rows and 6 columns',
    minesLeft: 'Mines left',
    time: 'Time',
    restart: 'Restart',
    flagMode: 'Flag mode',
    flagModeOn: 'Flag mode on',
    flagModeOff: 'Flag mode off',
    status: {
      ready: 'Pick a cell to start.',
      revealedOne: '1 cell opened.',
      revealedMany: '{count} cells opened.',
      flagged: 'Flag placed.',
      unflagged: 'Flag removed.',
      won: 'You won in {time}!',
      lost: 'You hit a mine.',
    },
    playAgain: 'Play again',
    tryAgain: 'Try again',
    getApp: 'Enjoyed it? The app has three difficulty levels and statistics.',
    cell: {
      hidden: 'Closed cell, row {row}, column {col}',
      flagged: 'Flagged cell, row {row}, column {col}',
      mine: 'Mine, row {row}, column {col}',
      empty: 'Empty cell, row {row}, column {col}',
      numberOne: '1 neighbouring mine, row {row}, column {col}',
      numberMany: '{count} neighbouring mines, row {row}, column {col}',
    },
    noScript: 'To play here, turn on JavaScript. Below is a game in the app.',
    noScriptAlt: 'Screenshot of a Campo Minado Evolution game',
  },
  features: {
    title: 'What’s in the game',
    challenges: {
      title: 'Three challenges',
      text: 'Easy, Medium and Hard. The board and the number of mines are calculated to fit your screen.',
      alt: 'Menu with the three difficulty levels',
    },
    safeStart: {
      title: 'Always a safe start',
      text: 'The first cell and its neighbours never hold mines, and empty areas open in a cascade.',
      alt: 'Start of a Hard game, with an open area',
    },
    flags: {
      title: 'Flag the mines',
      text: 'Press and hold a cell to place a flag, or turn on flag mode and mark with a tap.',
      alt: 'Board with flags marking mines',
    },
    tutorial: {
      title: 'Learn by playing',
      text: 'A six-step interactive tutorial teaches the rules on the board itself.',
      alt: 'Tutorial step about what the numbers mean',
    },
    stats: {
      title: 'Track your progress',
      text: 'Wins, losses, win rate and best time for each level, stored on your device.',
      wins: 'Wins',
      losses: 'Losses',
      rate: 'Rate',
      best: 'Best',
    },
    themes: {
      title: 'Light or dark',
      text: 'Switch themes from the menu and play the way that feels best.',
      altDark: 'Game menu in the dark theme',
      altLight: 'Game menu in the light theme',
    },
    more: {
      title: 'And also',
      languages: '6 language options',
      haptics: 'Vibration feedback',
      screenReader: 'Cells described for screen readers',
    },
  },
  gallery: {
    title: 'See the game',
    label: 'Screenshots',
    previous: 'Previous screenshots',
    next: 'Next screenshots',
    captions: {
      menu: 'Choose a difficulty',
      opening: 'An open area right at the start',
      flags: 'Flags on the mines',
      gameDark: 'A game in the dark theme',
      tutorial: 'Interactive tutorial',
      menuLight: 'Menu in the light theme',
      drawer: 'Tutorial, statistics and settings in the menu',
      language: 'Language selection',
    },
  },
  faq: {
    title: 'Frequently asked questions',
    categoriesLabel: 'Categories',
    notFound: 'Didn’t find what you were looking for?',
    contact: 'Contact support',
    categories: {
      install: 'Installation',
      play: 'How to play',
      levels: 'Levels and statistics',
      settings: 'Settings',
      ads: 'Ads',
      help: 'Support',
    },
    items: {
      download: {
        question: 'Where do I download the game?',
        answer: 'On Google Play, using the button on this site. The game requires Android 7.0 or later.',
      },
      price: {
        question: 'Is the game free?',
        answer: 'Yes. It is supported by ads and has no in-app purchases.',
      },
      offline: {
        question: 'Do I need internet or an account?',
        answer: 'There is no sign-up, and the game works offline. The connection is used for ads and for opening links.',
      },
      rules: {
        question: 'How do you play?',
        answer: 'Open every cell that has no mine. If you open a mine, the game ends.',
      },
      numbers: {
        question: 'What do the numbers mean?',
        answer: 'Each number shows how many mines are in the 8 surrounding cells.',
      },
      firstTap: {
        question: 'Can I lose on the first tap?',
        answer: 'No. The first cell you open and its neighbours never hold mines.',
      },
      flag: {
        question: 'How do I place a flag?',
        answer: 'Press and hold the cell. You can also turn on flag mode, with the 🚩 button during a game, and tap the cells.',
      },
      tutorial: {
        question: 'Is there a tutorial?',
        answer: 'Yes. Open the menu and choose How to Play. At the end you can play a game on the Beginner level.',
      },
      difficulties: {
        question: 'What are the difficulty levels?',
        answer: 'Easy, Medium and Hard in the menu. The Beginner level is opened from the tutorial.',
      },
      gridSize: {
        question: 'Why does the board differ between devices?',
        answer: 'The app calculates rows, columns and mines according to the screen size.',
      },
      stats: {
        question: 'Which statistics are saved?',
        answer: 'Wins, losses, win rate and best time for each level. They stay on your device.',
      },
      resetStats: {
        question: 'Can I reset the statistics?',
        answer: 'The app has no button for that.',
      },
      resume: {
        question: 'Can I resume a game later?',
        answer: 'The PLAY button in the menu always starts a new game.',
      },
      language: {
        question: 'How do I change the language?',
        answer: 'Open the menu, go to Settings and choose under Language. There is Portuguese (Brazil and Portugal), English, Spanish, French and Italian.',
      },
      theme: {
        question: 'How do I change the theme?',
        answer: 'With the button in the top right corner of the menu screen.',
      },
      adsWhen: {
        question: 'When do ads appear?',
        answer: 'A full-screen ad may appear when you tap Play Again, between one game and the next.',
      },
      adsChoice: {
        question: 'How do I change my ad choice?',
        answer: 'On Android, open the menu, go to Settings and, under Personalized ads, tap Review.',
      },
      report: {
        question: 'How do I report a problem?',
        answer: 'See the Support page for what to include and how to get in touch.',
      },
    },
  },
  video: {
    title: 'See it in action',
    label: 'Campo Minado Evolution presentation video',
    description: 'An overview of the game: difficulty levels, how to play and app features.',
    spokenLanguage: 'The video is in Portuguese.',
    fallback: 'Your browser cannot play this video.',
  },
  faqTeaser: {
    title: 'Frequently asked questions',
    all: 'See all questions',
  },
  cta: {
    title: 'Ready for the next board?',
    text: 'Get Campo Minado Evolution on Google Play.',
  },
  support: {
    title: 'Support',
    intro: 'Found a problem or have a question? Here is how to get help.',
    faq: {
      title: 'Check the frequently asked questions first',
      link: 'Open FAQ',
    },
    report: {
      title: 'When you write, include',
      device: 'Device model and Android version',
      version: 'App version: menu → Settings → About the App → Version',
      difficulty: 'The difficulty level you were playing',
      what: 'What happened and what you expected',
      screenshot: 'A screenshot, if possible',
    },
    contact: {
      title: 'Contact',
      text: 'Send an email to the developer:',
      button: 'Send email',
      subject: 'Support: Campo Minado Evolution',
    },
  },
  privacy: {
    title: 'Privacy policy',
    updated: 'Last updated: {date}',
    toc: 'On this page',
    draft: 'Draft for review. This page is not published yet.',
  },
  notFound: {
    title: 'Page not found',
    text: 'The address you tried to open does not exist.',
    home: 'Back to home',
    faq: 'See FAQ',
  },
};

export default en;
