import type { Dictionary } from './pt';

const it: Dictionary = {
  meta: {
    home: {
      title: 'Campo Minado Evolution: gioco di Campo minato per Android',
      description:
        'Campo minato gratis per Android, con tre difficoltà, primo tocco sicuro, tutorial e statistiche. Provalo nel browser.',
    },
    faq: {
      title: 'Domande frequenti · Campo Minado Evolution',
      description:
        'Domande su come giocare, difficoltà, statistiche, impostazioni e annunci di Campo Minado Evolution.',
    },
    support: {
      title: 'Assistenza · Campo Minado Evolution',
      description:
        'Come chiedere aiuto e cosa indicare quando segnali un problema in Campo Minado Evolution.',
    },
    privacy: {
      title: 'Informativa sulla privacy · Campo Minado Evolution',
      description: 'Come Campo Minado Evolution tratta i dati e gli annunci.',
    },
    notFound: {
      title: 'Pagina non trovata · Campo Minado Evolution',
      description: 'L’indirizzo che hai provato ad aprire non esiste.',
    },
    ogImageAlt: 'Il logo di Campo Minado Evolution accanto a una partita sul telefono',
  },
  common: {
    skipToContent: 'Vai al contenuto',
    playStoreAlt: 'Disponibile su Google Play',
    opensInNewTab: 'si apre in una nuova scheda',
  },
  nav: {
    label: 'Navigazione principale',
    home: 'Home',
    demo: 'Gioca',
    features: 'Funzioni',
    faq: 'FAQ',
    support: 'Assistenza',
    getApp: 'Scarica',
    openMenu: 'Apri menu',
    language: 'Lingua',
  },
  footer: {
    tagline: 'Il Campo minato di Leankar.dev per Android.',
    privacy: 'Informativa sulla privacy',
    sitePrivacy: 'Privacy di questo sito (in inglese)',
    googlePlay: 'Google Play',
    copyright: '© {year} Leankar.dev',
    trademark: 'Google Play e il logo di Google Play sono marchi di Google LLC.',
  },
  hero: {
    title: 'Il classico Campo minato, a misura del tuo schermo',
    subtitle: 'Scopri le caselle sicure, segna le mine e scegli tra tre difficoltà. Gratis su Android.',
    tryIt: 'Provalo qui',
    menuScreenAlt: 'Schermata iniziale del gioco, con le difficoltà Facile, Medio e Difficile',
    gameScreenAlt: 'Partita in corso, con numeri sul campo e una bandiera',
  },
  facts: {
    free: 'Gratis, con annunci',
    offline: 'Funziona offline',
    noAccount: 'Senza registrazione',
    tutorial: 'Tutorial interattivo',
  },
  demo: {
    badge: 'Demo',
    title: 'Provalo subito',
    intro: 'Un campo 6×6 con 5 mine, direttamente nel browser.',
    howTo: {
      title: 'Come si gioca',
      reveal: 'Apri una casella. La prima è sempre sicura.',
      read: 'Ogni numero indica quante mine ci sono nelle 8 caselle intorno.',
      flag: 'Metti una bandiera dove pensi ci sia una mina.',
      win: 'Vinci aprendo tutte le caselle sicure.',
    },
    controls: {
      mouse: 'Mouse: clic per aprire, tasto destro per segnare.',
      touch: 'Touch: tocca per aprire, tieni premuto per segnare.',
      keyboard: 'Tastiera: frecce per muoverti, Invio o Spazio per aprire, F per segnare.',
    },
    boardLabel: 'Campo della demo, 6 righe e 6 colonne',
    minesLeft: 'Mine rimaste',
    time: 'Tempo',
    restart: 'Ricomincia',
    flagMode: 'Modalità bandiera',
    flagModeOn: 'Modalità bandiera attivata',
    flagModeOff: 'Modalità bandiera disattivata',
    status: {
      ready: 'Scegli una casella per iniziare.',
      revealedOne: '1 casella aperta.',
      revealedMany: '{count} caselle aperte.',
      flagged: 'Bandiera messa.',
      unflagged: 'Bandiera tolta.',
      won: 'Hai vinto in {time}!',
      lost: 'Hai colpito una mina.',
    },
    playAgain: 'Gioca ancora',
    tryAgain: 'Riprova',
    getApp: 'Ti è piaciuto? Nell’app ci sono tre difficoltà e le statistiche.',
    cell: {
      hidden: 'Casella chiusa, riga {row}, colonna {col}',
      flagged: 'Casella con bandiera, riga {row}, colonna {col}',
      mine: 'Mina, riga {row}, colonna {col}',
      empty: 'Casella vuota, riga {row}, colonna {col}',
      numberOne: '1 mina vicina, riga {row}, colonna {col}',
      numberMany: '{count} mine vicine, riga {row}, colonna {col}',
    },
    noScript: 'Per giocare qui, attiva JavaScript. Sotto, una partita nell’app.',
    noScriptAlt: 'Schermata di una partita di Campo Minado Evolution',
  },
  features: {
    title: 'Cosa trovi nel gioco',
    challenges: {
      title: 'Tre sfide',
      text: 'Facile, Medio e Difficile. Il campo e il numero di mine sono calcolati in base al tuo schermo.',
      alt: 'Menu con i tre livelli di difficoltà',
    },
    safeStart: {
      title: 'Un inizio sempre sicuro',
      text: 'La prima casella e quelle vicine non hanno mine, e le aree vuote si aprono a cascata.',
      alt: 'Inizio di una partita in Difficile, con un’area aperta',
    },
    flags: {
      title: 'Segna le mine',
      text: 'Tieni premuta una casella per mettere una bandiera, oppure attiva la modalità bandiera e segna con un tocco.',
      alt: 'Campo con bandiere sulle mine',
    },
    tutorial: {
      title: 'Impara giocando',
      text: 'Un tutorial interattivo in sei passi insegna le regole direttamente sul campo.',
      alt: 'Passo del tutorial sul significato dei numeri',
    },
    stats: {
      title: 'Segui i tuoi progressi',
      text: 'Vittorie, sconfitte, percentuale di vittorie e miglior tempo di ogni livello, salvati sul dispositivo.',
      wins: 'Vittorie',
      losses: 'Sconfitte',
      rate: 'Tasso',
      best: 'Migliore',
    },
    themes: {
      title: 'Chiaro o scuro',
      text: 'Cambia tema dal menu e gioca come ti è più comodo.',
      altDark: 'Menu del gioco con il tema scuro',
      altLight: 'Menu del gioco con il tema chiaro',
    },
    more: {
      title: 'E inoltre',
      languages: '6 opzioni di lingua',
      haptics: 'Risposta con vibrazione',
      screenReader: 'Caselle descritte per gli screen reader',
    },
  },
  gallery: {
    title: 'Guarda il gioco',
    label: 'Schermate',
    previous: 'Schermate precedenti',
    next: 'Schermate successive',
    captions: {
      menu: 'Scegli la difficoltà',
      opening: 'Un’area aperta fin dall’inizio',
      flags: 'Bandiere sulle mine',
      gameDark: 'Partita con il tema scuro',
      tutorial: 'Tutorial interattivo',
      menuLight: 'Menu con il tema chiaro',
      drawer: 'Tutorial, statistiche e impostazioni nel menu',
      language: 'Scelta della lingua',
    },
  },
  faq: {
    title: 'Domande frequenti',
    categoriesLabel: 'Categorie',
    notFound: 'Non hai trovato quello che cercavi?',
    contact: 'Contatta l’assistenza',
    categories: {
      install: 'Installazione',
      play: 'Come si gioca',
      levels: 'Livelli e statistiche',
      settings: 'Impostazioni',
      ads: 'Annunci',
      help: 'Assistenza',
    },
    items: {
      download: {
        question: 'Dove scarico il gioco?',
        answer: 'Su Google Play, con il pulsante di questo sito. Il gioco richiede Android 7.0 o versioni successive.',
      },
      price: {
        question: 'Il gioco è gratis?',
        answer: 'Sì. Si sostiene con gli annunci e non ha acquisti in-app.',
      },
      offline: {
        question: 'Servono internet o un account?',
        answer: 'Non c’è registrazione e il gioco funziona offline. La connessione serve per gli annunci e per aprire i link.',
      },
      rules: {
        question: 'Come si gioca?',
        answer: 'Apri tutte le caselle senza mina. Se apri una mina, la partita finisce.',
      },
      numbers: {
        question: 'Che cosa indicano i numeri?',
        answer: 'Ogni numero mostra quante mine ci sono nelle 8 caselle intorno.',
      },
      firstTap: {
        question: 'Posso perdere al primo tocco?',
        answer: 'No. La prima casella che apri e quelle vicine non hanno mai mine.',
      },
      flag: {
        question: 'Come metto una bandiera?',
        answer: 'Tieni premuta la casella. Puoi anche attivare la modalità bandiera, con il pulsante 🚩 durante la partita, e toccare le caselle.',
      },
      tutorial: {
        question: 'C’è un tutorial?',
        answer: 'Sì. Apri il menu e scegli Come Giocare. Alla fine puoi giocare una partita al livello Principiante.',
      },
      difficulties: {
        question: 'Quali sono le difficoltà?',
        answer: 'Facile, Medio e Difficile nel menu. Il livello Principiante si apre dal tutorial.',
      },
      gridSize: {
        question: 'Perché il campo cambia da un dispositivo all’altro?',
        answer: 'L’app calcola righe, colonne e mine in base alle dimensioni dello schermo.',
      },
      stats: {
        question: 'Quali statistiche vengono salvate?',
        answer: 'Vittorie, sconfitte, percentuale di vittorie e miglior tempo di ogni livello. Restano sul tuo dispositivo.',
      },
      resetStats: {
        question: 'Posso azzerare le statistiche?',
        answer: 'L’app non ha un pulsante per farlo.',
      },
      resume: {
        question: 'Posso riprendere una partita più tardi?',
        answer: 'Il pulsante GIOCA nel menu inizia sempre una nuova partita.',
      },
      language: {
        question: 'Come cambio lingua?',
        answer: 'Apri il menu, vai in Impostazioni e scegli in Lingua. Ci sono portoghese (Brasile e Portogallo), inglese, spagnolo, francese e italiano.',
      },
      theme: {
        question: 'Come cambio tema?',
        answer: 'Con il pulsante nell’angolo in alto a destra della schermata del menu.',
      },
      adsWhen: {
        question: 'Quando compaiono gli annunci?',
        answer: 'Un annuncio a schermo intero può comparire toccando Gioca Ancora, tra una partita e l’altra.',
      },
      adsChoice: {
        question: 'Come cambio la mia scelta sugli annunci?',
        answer: 'Su Android, apri il menu, vai in Impostazioni e, in Annunci personalizzati, tocca Rivedi.',
      },
      report: {
        question: 'Come segnalo un problema?',
        answer: 'Vedi la pagina Assistenza, con le informazioni da indicare e il contatto.',
      },
    },
  },
  video: {
    title: 'Guardalo in azione',
    label: 'Video di presentazione di Campo Minado Evolution',
    description: 'Presentazione del gioco: difficoltà, come si gioca e funzioni dell’app.',
    spokenLanguage: 'Il video è in portoghese.',
    fallback: 'Il tuo browser non può riprodurre questo video.',
  },
  faqTeaser: {
    title: 'Domande frequenti',
    all: 'Vedi tutte le domande',
  },
  cta: {
    title: 'Pronto per il prossimo campo?',
    text: 'Scarica Campo Minado Evolution da Google Play.',
  },
  support: {
    title: 'Assistenza',
    intro: 'Hai trovato un problema o hai un dubbio? Ecco come chiedere aiuto.',
    faq: {
      title: 'Controlla prima le domande frequenti',
      link: 'Apri FAQ',
    },
    report: {
      title: 'Quando scrivi, indica',
      device: 'Modello del dispositivo e versione di Android',
      version: 'Versione dell’app: menu → Impostazioni → Info sull’App → Versione',
      difficulty: 'La difficoltà a cui stavi giocando',
      what: 'Che cosa è successo e che cosa ti aspettavi',
      screenshot: 'Una schermata, se possibile',
    },
    contact: {
      title: 'Contatti',
      text: 'Invia un’e-mail allo sviluppatore:',
      button: 'Invia e-mail',
      subject: 'Assistenza: Campo Minado Evolution',
    },
  },
  privacy: {
    title: 'Informativa sulla privacy',
    updated: 'Ultimo aggiornamento: {date}',
    toc: 'In questa pagina',
    draft: 'Bozza da rivedere. Questa pagina non è ancora pubblicata.',
  },
  notFound: {
    title: 'Pagina non trovata',
    text: 'L’indirizzo che hai provato ad aprire non esiste.',
    home: 'Torna alla home',
    faq: 'Vedi FAQ',
  },
};

export default it;
