/* Catàleg del portal. Per afegir una eina, copia un objecte i canvia'n les dades.
   Les categories i els comptadors es generen automàticament.
   Icones: grid, bolt, pin, watermark, dice, lock, markdown (o tool per defecte).
   Colors: orange, amber, green, blue, purple, rose, teal.
   Fes servir un id únic i URL https:// per a l'eina i el repositori. */
window.UTILITIES = [
  {
    id: 'sensefons',
    name: 'Sensefons',
    description: 'Web per eliminar automàticament el fons d’una imatge. HTML, CSS i JavaScript modern (mòduls ES), sense frameworks, backend, claus d’API ni eines de compilació.',
    category: 'Imatges', icon: 'grid', color: 'rose',
    tags: ['Eliminació de fons', 'Imatge'],
    keywords: ['imatge', 'fons', 'eliminar', 'retallar'],
    url: 'https://qmrcat.github.io/sensefons/',
    repository: 'https://github.com/qmrcat/sensefons'
  },
  {
    id: 'pissarra',
    name: 'Pissarra',
    description: 'Pissarra digital per escriure i dibuixar.',
    category: 'Escriptura', icon: 'grid', color: 'blue',
    tags: ['Pissarra digital', 'Dibuix'],
    keywords: ['pissarra', 'dibuixar', 'escriure', 'notes'],
    url: 'https://qmrcat.github.io/Pissarra/',
    repository: 'https://github.com/qmrcat/Pissarra'
  },
  {
    id: 'pageplus-web',
    name: 'PagePlus Web',
    description: 'Aplicació d\'autoedició (DTP) per al navegador inspirada en **Serif PagePlus X9**. Està escrita en HTML, CSS i JavaScript sense cap framework, funciona sense connexió i té **tema fosc (per defecte) i clar**. La interfície s\'adapta a **PC, tauleta i mòbil** (ratolí, llapis i pantalla tàctil).',
    category: 'Escriptura', icon: 'grid', color: 'teal',
    tags: ['PDF', 'Impressió', 'Estudi'],
    keywords: ['autoedició', 'estudi', 'apunts', 'imprimir', 'pdf', 'imatges', 'plantilles'],
    url: 'https://qmrcat.github.io/pageplus-web/',
    repository: 'https://github.com/qmrcat/pageplus-web'
  },
  {
    id: 'plec-estudi-de-maquetacio',
    name: 'Plec · Estudi de maquetació',
    description: 'Editor de publicacions en català, inspirat en el flux de treball dels programes d’autoedició com PagePlus X9.',
    category: 'Escriptura', icon: 'grid', color: 'blue',
    tags: ['PDF', 'Impressió', 'Estudi'],
    keywords: ['plec', 'estudi', 'apunts', 'imprimir', 'pdf', 'imatges'],
    url: 'https://qmrcat.github.io/plec-estudi/',
    repository: 'https://github.com/qmrcat/plec-estudi'
  },
  {
    id: 'pocketmod',
    name: 'PocketMod',
    description: 'Converteix un PDF en un llibret PocketMod imprimible de vuit pàgines. Organitza les pàgines en un full per imprimir, plegar i retallar.',
    category: 'Escriptura', icon: 'grid', color: 'blue',
    tags: ['PDF', 'Impressió', 'Llibret'],
    keywords: ['pocketmod', 'llibret', 'plegar', 'imprimir', 'pdf', 'butxaca'],
    url: 'https://qmrcat.github.io/pocketmod/',
    repository: 'https://github.com/qmrcat/pocketmod'
  },
  {
    id: 'Consulta-DISC',
    name: 'Consulta DISC',
    description: 'Cercador per saber si una paraula és vàlida segons el Diccionari Informatitzat de l\'Scrabble en Català (DISC). Accepta entrades i formes flexionades (plurals, femenins i conjugacions verbals), sense tenir en compte accents ni majúscules. Mostra la categoria gramatical, de quina entrada prové cada forma i un enllaç al diccionari de l\'IEC (DIEC2). També ofereix una API en JSON per fer consultes des d\'altres webs.',
    category: 'Llenguatge', icon: 'tool', color: 'green',
    tags: ['Diccionari', 'Scrabble', 'El xerrameca'],
    keywords: ['paraula', 'validació', 'DISC', 'Scrabble', 'català'],
    url: 'https://qmrcat.github.io/diccionari/',
    repository: 'https://github.com/qmrcat/diccionari/'
  },
  {
    id: 'divisor-imatges',
    name: 'Divisor d’imatges',
    description: 'Divideix una imatge en quadrícules de 2 × 2 a 6 × 6. Descarrega els trossos per separat o tots junts en un ZIP.',
    category: 'Imatges', icon: 'grid', color: 'orange',
    tags: ['Quadrícules', 'Exportació ZIP'],
    keywords: ['retallar', 'tallar', 'foto', 'fotografia', 'mosaic'],
    url: 'https://qmrcat.github.io/divisor-imatges/',
    repository: 'https://github.com/qmrcat/divisor-imatges'
  },
  {
    id: 'consum-electric',
    name: 'Consum elèctric',
    description: 'Calcula el consum i estima el cost dels teus aparells. Consulta els preus horaris del PVPC o introdueix els del teu contracte.',
    category: 'Dia a dia', icon: 'bolt', color: 'amber',
    tags: ['Energia', 'Calculadora'],
    keywords: ['watts', 'watt', 'kwh', 'llum', 'electricitat', 'estalvi', 'calculadora'],
    url: 'https://qmrcat.github.io/calculadora-consum-electric/',
    repository: 'https://github.com/qmrcat/calculadora-consum-electric'
  },
  {
    id: 'deixalleria',
    name: 'On és la deixalleria?',
    description: 'Troba la deixalleria mòbil de Reus. Consulta el calendari, els horaris i les ubicacions, i cerca el punt del teu barri.',
    category: 'Dia a dia', icon: 'pin', color: 'green',
    tags: ['Reus', 'Calendari'],
    keywords: ['reciclatge', 'residus', 'carrer', 'mapa', 'medi ambient'],
    url: 'https://qmrcat.github.io/on-es-la-deixalleria/',
    repository: 'https://github.com/qmrcat/on-es-la-deixalleria'
  },
  {
    id: 'marca-aigua',
    name: 'Marca d’aigua',
    description: 'Afegeix marques d’aigua a les imatges i tapa informació sensible amb màscares o pixelat. Processa els fitxers al navegador.',
    category: 'Imatges', icon: 'watermark', color: 'blue',
    tags: ['Personalització', 'Privacitat'],
    keywords: ['foto', 'text', 'confidencial', 'document', 'ocultar', 'difuminar'],
    url: 'https://qmrcat.github.io/Zona-MarcaAigues/',
    repository: 'https://github.com/qmrcat/Zona-MarcaAigues'
  },
  {
    id: 'partides',
    name: 'Marcador de partides',
    description: 'Porta els punts dels jocs de taula, afegeix jugadors i rondes i consulta la classificació. Les partides es desen al dispositiu.',
    category: 'Jocs', icon: 'dice', color: 'purple',
    tags: ['Puntuacions', 'Jocs de taula'],
    keywords: ['jugar', 'catan', 'carcassonne', 'rànquing', 'comptador'],
    url: 'https://qmrcat.github.io/Zona-Partides/',
    repository: 'https://github.com/qmrcat/Zona-Partides'
  },
  {
    id: 'xifratge',
    name: 'CiberGanxets',
    description: 'Xifra i desxifra fitxers amb una contrasenya i AES-256. El processament es fa al teu navegador, sense enviar els fitxers al servidor.',
    category: 'Seguretat', icon: 'lock', color: 'rose',
    tags: ['Xifratge', 'Fitxers locals'],
    keywords: ['xifrar', 'desxifrar', 'encriptar', 'protegir', 'contrasenya', 'clau', 'xifreu'],
    url: 'https://qmrcat.github.io/Xifreu_en_local/',
    repository: 'https://github.com/qmrcat/Xifreu_en_local'
  },
  {
    id: 'editor-markdown',
    name: 'Editor Markdown',
    description: 'Escriu notes i documents en Markdown amb vista prèvia en temps real. Dona format al text, afegeix taules i desa els teus fitxers.',
    category: 'Escriptura', icon: 'markdown', color: 'teal',
    tags: ['Vista prèvia', 'Documents'],
    keywords: ['editar', 'escriure', 'readme', 'md', 'apunts', 'text'],
    url: 'https://qmrcat.github.io/editor-markdown/',
    repository: 'https://github.com/qmrcat/editor-markdown'
  }
];
