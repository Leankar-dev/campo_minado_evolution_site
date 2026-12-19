import type { Dictionary } from './pt';

const es: Dictionary = {
  meta: {
    home: {
      title: 'Campo Minado Evolution: juego de Buscaminas para Android',
      description:
        'Buscaminas gratis para Android, con tres dificultades, primer toque seguro, tutorial y estadísticas. Pruébalo en el navegador.',
    },
    faq: {
      title: 'Preguntas frecuentes · Campo Minado Evolution',
      description:
        'Dudas sobre cómo jugar, dificultades, estadísticas, ajustes y anuncios de Campo Minado Evolution.',
    },
    support: {
      title: 'Soporte · Campo Minado Evolution',
      description:
        'Cómo pedir ayuda y qué indicar al informar de un problema en Campo Minado Evolution.',
    },
    privacy: {
      title: 'Política de privacidad · Campo Minado Evolution',
      description: 'Cómo Campo Minado Evolution trata los datos y los anuncios.',
    },
    notFound: {
      title: 'Página no encontrada · Campo Minado Evolution',
      description: 'La dirección que intentaste abrir no existe.',
    },
    ogImageAlt: 'El logo de Campo Minado Evolution junto a una partida en el móvil',
  },
  common: {
    skipToContent: 'Saltar al contenido',
    playStoreAlt: 'Disponible en Google Play',
    opensInNewTab: 'se abre en una pestaña nueva',
  },
  nav: {
    label: 'Navegación principal',
    home: 'Inicio',
    demo: 'Jugar',
    features: 'Funciones',
    faq: 'FAQ',
    support: 'Soporte',
    getApp: 'Descargar',
    openMenu: 'Abrir menú',
    language: 'Idioma',
  },
  footer: {
    tagline: 'El Buscaminas de Leankar.dev para Android.',
    privacy: 'Política de privacidad',
    sitePrivacy: 'Privacidad de este sitio',
    googlePlay: 'Google Play',
    copyright: '© {year} Leankar.dev',
    trademark: 'Google Play y el logotipo de Google Play son marcas de Google LLC.',
  },
  hero: {
    title: 'El Buscaminas clásico, a la medida de tu pantalla',
    subtitle: 'Descubre las casillas seguras, marca las minas y elige entre tres dificultades. Gratis en Android.',
    tryIt: 'Pruébalo aquí',
    menuScreenAlt: 'Pantalla de inicio del juego, con las dificultades Fácil, Medio y Difícil',
    gameScreenAlt: 'Partida en curso, con números en el tablero y una bandera',
  },
  facts: {
    free: 'Gratis, con anuncios',
    offline: 'Funciona sin conexión',
    noAccount: 'Sin registro',
    tutorial: 'Tutorial interactivo',
  },
  demo: {
    badge: 'Demostración',
    title: 'Pruébalo ahora',
    intro: 'Un tablero de 6×6 con 5 minas, directamente en el navegador.',
    howTo: {
      title: 'Cómo jugar',
      reveal: 'Abre una casilla. La primera siempre es segura.',
      read: 'Cada número indica cuántas minas hay en las 8 casillas de alrededor.',
      flag: 'Pon una bandera donde creas que hay una mina.',
      win: 'Gana abriendo todas las casillas seguras.',
    },
    controls: {
      mouse: 'Ratón: clic para abrir, botón derecho para marcar.',
      touch: 'Pantalla táctil: toca para abrir, mantén pulsado para marcar.',
      keyboard: 'Teclado: flechas para moverte, Intro o Espacio para abrir, F para marcar.',
    },
    boardLabel: 'Tablero de demostración, 6 filas y 6 columnas',
    minesLeft: 'Minas restantes',
    time: 'Tiempo',
    restart: 'Reiniciar',
    flagMode: 'Modo bandera',
    flagModeOn: 'Modo bandera activado',
    flagModeOff: 'Modo bandera desactivado',
    status: {
      ready: 'Elige una casilla para empezar.',
      revealedOne: '1 casilla abierta.',
      revealedMany: '{count} casillas abiertas.',
      flagged: 'Bandera puesta.',
      unflagged: 'Bandera quitada.',
      won: '¡Has ganado en {time}!',
      lost: 'Has pisado una mina.',
    },
    playAgain: 'Jugar de nuevo',
    tryAgain: 'Intentar de nuevo',
    getApp: '¿Te ha gustado? La app tiene tres dificultades y estadísticas.',
    cell: {
      hidden: 'Casilla cerrada, fila {row}, columna {col}',
      flagged: 'Casilla con bandera, fila {row}, columna {col}',
      mine: 'Mina, fila {row}, columna {col}',
      empty: 'Casilla vacía, fila {row}, columna {col}',
      numberOne: '1 mina vecina, fila {row}, columna {col}',
      numberMany: '{count} minas vecinas, fila {row}, columna {col}',
    },
    noScript: 'Para jugar aquí, activa JavaScript. Abajo, una partida en la app.',
    noScriptAlt: 'Captura de una partida de Campo Minado Evolution',
  },
  features: {
    title: 'Lo que encontrarás en el juego',
    challenges: {
      title: 'Tres desafíos',
      text: 'Fácil, Medio y Difícil. El tablero y la cantidad de minas se calculan según tu pantalla.',
      alt: 'Menú con los tres niveles de dificultad',
    },
    safeStart: {
      title: 'Un comienzo siempre seguro',
      text: 'La primera casilla y sus vecinas no tienen minas, y las zonas vacías se abren en cascada.',
      alt: 'Inicio de una partida en Difícil, con una zona abierta',
    },
    flags: {
      title: 'Marca las minas',
      text: 'Mantén pulsada una casilla para poner una bandera, o activa el modo bandera y marca con un toque.',
      alt: 'Tablero con banderas sobre las minas',
    },
    tutorial: {
      title: 'Aprende jugando',
      text: 'Un tutorial interactivo de seis pasos enseña las reglas en el propio tablero.',
      alt: 'Paso del tutorial sobre el significado de los números',
    },
    stats: {
      title: 'Sigue tu progreso',
      text: 'Victorias, derrotas, tasa de victorias y mejor tiempo de cada nivel, guardados en el dispositivo.',
      wins: 'Victorias',
      losses: 'Derrotas',
      rate: 'Tasa',
      best: 'Mejor',
    },
    themes: {
      title: 'Claro u oscuro',
      text: 'Cambia el tema desde el menú y juega como te resulte más cómodo.',
      altDark: 'Menú del juego en el tema oscuro',
      altLight: 'Menú del juego en el tema claro',
    },
    more: {
      title: 'Y además',
      languages: '6 opciones de idioma',
      haptics: 'Respuesta por vibración',
      screenReader: 'Casillas descritas para lectores de pantalla',
    },
  },
  gallery: {
    title: 'Mira el juego',
    label: 'Capturas de pantalla',
    previous: 'Capturas anteriores',
    next: 'Capturas siguientes',
    captions: {
      menu: 'Elige la dificultad',
      opening: 'Una zona abierta desde el principio',
      flags: 'Banderas sobre las minas',
      gameDark: 'Partida en el tema oscuro',
      tutorial: 'Tutorial interactivo',
      menuLight: 'Menú en el tema claro',
      drawer: 'Tutorial, estadísticas y ajustes en el menú',
      language: 'Elección del idioma',
    },
  },
  faq: {
    title: 'Preguntas frecuentes',
    categoriesLabel: 'Categorías',
    notFound: '¿No encontraste lo que buscabas?',
    contact: 'Contactar con soporte',
    categories: {
      install: 'Instalación',
      play: 'Cómo jugar',
      levels: 'Niveles y estadísticas',
      settings: 'Ajustes',
      ads: 'Anuncios',
      help: 'Soporte',
    },
    items: {
      download: {
        question: '¿Dónde descargo el juego?',
        answer: 'En Google Play, con el botón de este sitio. El juego requiere Android 7.0 o superior.',
      },
      price: {
        question: '¿El juego es gratis?',
        answer: 'Sí. Se mantiene con anuncios y no tiene compras dentro de la app.',
      },
      offline: {
        question: '¿Necesito internet o una cuenta?',
        answer: 'No hay registro y el juego funciona sin conexión. La red se usa para los anuncios y para abrir enlaces.',
      },
      rules: {
        question: '¿Cómo se juega?',
        answer: 'Abre todas las casillas que no tienen mina. Si abres una mina, la partida termina.',
      },
      numbers: {
        question: '¿Qué significan los números?',
        answer: 'Cada número muestra cuántas minas hay en las 8 casillas de alrededor.',
      },
      firstTap: {
        question: '¿Puedo perder en el primer toque?',
        answer: 'No. La primera casilla que abres y sus vecinas nunca tienen minas.',
      },
      flag: {
        question: '¿Cómo pongo una bandera?',
        answer: 'Mantén pulsada la casilla. También puedes activar el modo bandera, con el botón 🚩 de la partida, y tocar las casillas.',
      },
      tutorial: {
        question: '¿Hay un tutorial?',
        answer: 'Sí. Abre el menú y elige Cómo Jugar. Al final puedes jugar una partida en el nivel Principiante.',
      },
      difficulties: {
        question: '¿Cuáles son las dificultades?',
        answer: 'Fácil, Medio y Difícil en el menú. El nivel Principiante se abre desde el tutorial.',
      },
      gridSize: {
        question: '¿Por qué el tablero cambia de un dispositivo a otro?',
        answer: 'La app calcula filas, columnas y minas según el tamaño de la pantalla.',
      },
      stats: {
        question: '¿Qué estadísticas se guardan?',
        answer: 'Victorias, derrotas, tasa de victorias y mejor tiempo de cada nivel. Se quedan en tu dispositivo.',
      },
      resetStats: {
        question: '¿Puedo borrar las estadísticas?',
        answer: 'La app no tiene un botón para eso.',
      },
      resume: {
        question: '¿Puedo continuar una partida más tarde?',
        answer: 'El botón JUGAR del menú siempre empieza una partida nueva.',
      },
      language: {
        question: '¿Cómo cambio el idioma?',
        answer: 'Abre el menú, entra en Ajustes y elige en Idioma. Hay portugués (Brasil y Portugal), inglés, español, francés e italiano.',
      },
      theme: {
        question: '¿Cómo cambio el tema?',
        answer: 'Con el botón de la esquina superior derecha de la pantalla del menú.',
      },
      adsWhen: {
        question: '¿Cuándo aparecen anuncios?',
        answer: 'Puede aparecer un anuncio a pantalla completa al tocar Jugar de Nuevo, entre una partida y otra.',
      },
      adsChoice: {
        question: '¿Cómo cambio mi elección sobre los anuncios?',
        answer: 'En Android, abre el menú, entra en Ajustes y, en Anuncios personalizados, toca Revisar.',
      },
      report: {
        question: '¿Cómo informo de un problema?',
        answer: 'Consulta la página de Soporte, con lo que debes indicar y el contacto.',
      },
    },
  },
  video: {
    title: 'Míralo en acción',
    label: 'Vídeo de presentación de Campo Minado Evolution',
    description: 'Presentación del juego: dificultades, cómo se juega y funciones de la app.',
    spokenLanguage: 'El vídeo está en portugués.',
    fallback: 'Tu navegador no puede reproducir este vídeo.',
  },
  faqTeaser: {
    title: 'Preguntas frecuentes',
    all: 'Ver todas las preguntas',
  },
  cta: {
    title: '¿Listo para el siguiente tablero?',
    text: 'Descarga Campo Minado Evolution en Google Play.',
  },
  support: {
    title: 'Soporte',
    intro: '¿Has encontrado un problema o tienes una duda? Así puedes pedir ayuda.',
    faq: {
      title: 'Consulta primero las preguntas frecuentes',
      link: 'Abrir FAQ',
    },
    report: {
      title: 'Al escribir, indica',
      device: 'Modelo del dispositivo y versión de Android',
      version: 'Versión de la app: menú → Ajustes → Sobre la App → Versión',
      difficulty: 'La dificultad en la que jugabas',
      what: 'Qué ha pasado y qué esperabas',
      screenshot: 'Una captura de pantalla, si es posible',
    },
    contact: {
      title: 'Contacto',
      text: 'Envía un correo al desarrollador:',
      button: 'Enviar correo',
      subject: 'Soporte: Campo Minado Evolution',
    },
  },
  privacy: {
    title: 'Política de privacidad',
    updated: 'Última actualización: {date}',
    toc: 'En esta página',
    draft: 'Borrador para revisión. Esta página todavía no está publicada.',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'La dirección que intentaste abrir no existe.',
    home: 'Volver al inicio',
    faq: 'Ver FAQ',
  },
};

export default es;
