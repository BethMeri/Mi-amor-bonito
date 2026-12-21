/* =========================================================================
   CONFIGURACIÓN PERSONAL — EDITA AQUÍ TUS DATOS EN VS CODE ✨
   ========================================================================= */

export const CONFIG = {
  boyfriendName: 'mi Jandicito',
  girlfriendName: 'Betzabeth',
  specialDay: '23',
  dateLabel: '23 de Diciembre · Guayaquil',
  cityYearLabel: 'Guayaquil · 2026',
  letterDateHeader: 'Guayaquil · 23 de Diciembre de 2026',

  // Opciones para firmar deseos 2027 (la primera se marca por defecto)
  wishAuthors: ['Betzabeth', 'Jandicito'],
  wishColors: ['#f6c96e', '#e8a8be', '#e09ff0', '#fff7df'],

  // Rutas reales dentro de public/audio/ (opcional)
  audio: {
    musicTitle: 'Snowman',
    musicSubtitle: 'Sia · Nuestra canción',
    musicSrc: '',     // Ej: '/audio/snowman.mp3'
    voiceNoteSrc: '', // Ej: '/audio/mensaje-cascabel.mp3'
  },

  // Cupón dorado escondido DENTRO del raspa y descubre
  coupon: {
    eyebrow: 'Cupón Especial · 23 de Diciembre',
    title: 'Vale por nuestro plan perfecto',
    year: '2026',
    items: [
      { icon: '🍖', text: 'Cena deliciosa en Eddy’s BBQ' },
      { icon: '🕹️', text: 'Tarde de arcades y peluches' },
      { icon: '🎬', text: 'Maratón de nuestras series' },
      { icon: '🤗', text: 'Abrazos y besitos ilimitados' },
    ],
    footer: 'Válido cuando tú quieras canjearlo · Con todo mi amor, Betzabeth ❤️',
  },

  // Mensaje secreto de la estrella dorada
  starMessage: {
    title: 'Mi estrella favorita',
    text: 'Brillas más que la estrella del árbol, mi Jandicito. Gracias por ser mi hogar y mi alegría este 2026.',
  },

  // Mensajes de Luna y Zoe
  cats: {
    luna: {
      collarColor: '#e8a8be',
      badge: 'Luna · La michi de Betzabeth',
      badgeClass: 'bg-[#e8a8be] text-[#2b1020]',
      icons: ['❤️', '🐾', '💗', '✨'],
      message:
        '¡Miau! Soy Luna 🐾 Feliz 23, Jandicito. Gracias por hacer tan feliz a mi humana, por cuidarnos y por regalarnos un año tan bonito.',
    },
    zoe: {
      collarColor: '#ce98c9',
      badge: 'Zoe · La michi de Jandy',
      badgeClass: 'bg-[#ce98c9] text-[#2b1020]',
      icons: ['❤️', '🐾', '✨', '💫'],
      message:
        '¡Miau! Soy Zoe 🐾 Feliz 23 y Feliz Navidad. Me encanta verlos reír juntos, que el 2027 les traiga mil abrazos, cafecitos y mucho amor.',
    },
  },  
};

/* =========================================================================
   12 MESES — 4 FOTOS POR MES (pon tus rutas en src: '/fotos/ene-1.jpg')
   ========================================================================= */
export const MONTHS_DATA = [
  {
    id: 0, short: 'Ene', full: 'Enero 2026', title: 'Empezar el año de tu mano', color: '#d44556',
    cx: 260, cy: 158, r: 17,
    story: 'Arrancamos este 2026 con el corazón lleno de ilusión. Entre cafés en el Malecón, risas suaves y nuestro primer 23 del año, supe que cualquier mes contigo sería mi lugar favorito.',
    photos: [
      { id: 'ene-1', src: '', caption: 'Primer 23 del año', grad: ['#1e3a5f', '#8e2c3e'] },
      { id: 'ene-2', src: '', caption: 'Cafecito en el Malecón', grad: ['#132d52', '#345e82'] },
      { id: 'ene-3', src: '', caption: 'Nuestra primera foto', grad: ['#3b2038', '#a04258'] },
      { id: 'ene-4', src: '', caption: 'Risas para empezar', grad: ['#1b3b36', '#427566'] },
    ],
  },
  {
    id: 1, short: 'Feb', full: 'Febrero 2026', title: 'Risas, cariño y tardes dulces', color: '#e8a8be',
    cx: 222, cy: 218, r: 17,
    story: 'Un mes chiquito pero lleno de amor. Tarde de pelis, nuestro pedido favorito y esos abrazos infinitos que hacen que todo lo demás desaparezca por un ratito.',
    photos: [
      { id: 'feb-1', src: '', caption: 'San Valentín contigo', grad: ['#47213c', '#c86a7d'] },
      { id: 'feb-2', src: '', caption: 'Nuestro pedido favorito', grad: ['#5c1e2e', '#b84b59'] },
      { id: 'feb-3', src: '', caption: 'Abrazos infinitos', grad: ['#291d42', '#7a528c'] },
      { id: 'feb-4', src: '', caption: 'Tarde de pelis', grad: ['#1b2b4a', '#526fa3'] },
    ],
  },
  {
    id: 2, short: 'Mar', full: 'Marzo 2026', title: 'Arcades y peluches', color: '#f6c96e',
    cx: 298, cy: 224, r: 17,
    story: 'Entre luces de colores, competencia sana en los arcades y heladito al salir, me encanta cómo convertimos cualquier tarde normal en una aventura inolvidable.',
    photos: [
      { id: 'mar-1', src: '', caption: 'Tarde de arcades', grad: ['#16284f', '#2f5f73'] },
      { id: 'mar-2', src: '', caption: 'Ganando peluchitos', grad: ['#3d2b18', '#b88430'] },
      { id: 'mar-3', src: '', caption: 'Mi jugador favorito', grad: ['#1f2d52', '#5c4b8a'] },
      { id: 'mar-4', src: '', caption: 'Helado al salir', grad: ['#203b45', '#4c828f'] },
    ],
  },
  {
    id: 3, short: 'Abr', full: 'Abril 2026', title: 'Noches de series y mantita', color: '#9fd0f0',
    cx: 184, cy: 286, r: 18,
    story: 'Maratón de Friends, canguil recién hecho y nuestras michis Luna y Zoe acurrucadas. No hay plan más perfecto que descansar en paz contigo un 23 tranquilo.',
    photos: [
      { id: 'abr-1', src: '', caption: 'Maratón de Friends', grad: ['#0f2544', '#376f92'] },
      { id: 'abr-2', src: '', caption: 'Comiendo canguil', grad: ['#2e253d', '#6e588c'] },
      { id: 'abr-3', src: '', caption: 'Luna y Zoe durmiendo', grad: ['#183440', '#457685'] },
      { id: 'abr-4', src: '', caption: 'Un 23 tranquilo', grad: ['#1e2e4a', '#4d6f9e'] },
    ],
  },
  {
    id: 4, short: 'May', full: 'Mayo 2026', title: 'Días de estudio y apoyo', color: '#2d8a68',
    cx: 262, cy: 284, r: 18,
    story: 'Incluso en los días pesados y de café de supervivencia, saber que somos equipo y celebrarnos cada logro chiquito hace todo mucho más ligero y bonito.',
    photos: [
      { id: 'may-1', src: '', caption: 'Mi equipo favorito', grad: ['#0c2f26', '#2a7558'] },
      { id: 'may-2', src: '', caption: 'Café de supervivencia', grad: ['#2e2118', '#735338'] },
      { id: 'may-3', src: '', caption: 'Celebrando logros', grad: ['#15383e', '#3a7a78'] },
      { id: 'may-4', src: '', caption: 'Siempre a mi lado', grad: ['#1f3a2e', '#4c8266'] },
    ],
  },
  {
    id: 5, short: 'Jun', full: 'Junio 2026', title: 'Atardeceres en Guayaquil', color: '#e6b86a',
    cx: 338, cy: 292, r: 18,
    story: 'Llegamos a mitad de año caminando bajo cielos dorados en nuestra Guayaquil. Entre fotos espontáneas y charlas eternas, cada atardecer brilló más a tu lado.',
    photos: [
      { id: 'jun-1', src: '', caption: 'Caminata en el parque', grad: ['#153844', '#3e6e60'] },
      { id: 'jun-2', src: '', caption: 'Cielo dorado', grad: ['#4a2d1b', '#c28540'] },
      { id: 'jun-3', src: '', caption: 'Mitad de año juntos', grad: ['#1d2f4d', '#547399'] },
      { id: 'jun-4', src: '', caption: 'Foto espontánea', grad: ['#332438', '#805773'] },
    ],
  },
  {
    id: 6, short: 'Jul', full: 'Julio 2026', title: 'Tardes ricas en Eddy’s BBQ', color: '#c43b4d',
    cx: 148, cy: 362, r: 18,
    story: 'Nuestro antojo favorito, risas que no paran, brisa juliana y postrecito compartido. Me encanta consentirnos y coleccionar sabores y momentos contigo.',
    photos: [
      { id: 'jul-1', src: '', caption: 'Cena en Eddy’s BBQ', grad: ['#3c1623', '#96303d'] },
      { id: 'jul-2', src: '', caption: 'Compartiendo risas', grad: ['#2e1d2f', '#734465'] },
      { id: 'jul-3', src: '', caption: 'Brisa juliana', grad: ['#152c4a', '#35668f'] },
      { id: 'jul-4', src: '', caption: 'Postrecito juntos', grad: ['#42261e', '#9c5c43'] },
    ],
  },
  {
    id: 7, short: 'Ago', full: 'Agosto 2026', title: 'Brisa de agosto y abrazos', color: '#b794d4',
    cx: 222, cy: 372, r: 18,
    story: 'Salidas espontáneas, chistes internos que solo nosotros entendemos y la certeza de que mi sonrisa favorita siempre empieza cuando estás cerca.',
    photos: [
      { id: 'ago-1', src: '', caption: 'Un 23 más juntos', grad: ['#261b47', '#5f4685'] },
      { id: 'ago-2', src: '', caption: 'Salida espontánea', grad: ['#1c2c47', '#4a6894'] },
      { id: 'ago-3', src: '', caption: 'Chistes internos', grad: ['#3b1f3b', '#874c78'] },
      { id: 'ago-4', src: '', caption: 'Foto de los dos', grad: ['#1e3836', '#467d75'] },
    ],
  },
  {
    id: 8, short: 'Sep', full: 'Septiembre 2026', title: 'Pequeñas escapadas', color: '#f6c96e',
    cx: 300, cy: 366, r: 18,
    story: 'Cuando estamos juntos se siente como un mundo aparte. Gracias por escucharme siempre, por tu ternura y por esa sonrisa bonita que me enamora cada día más.',
    photos: [
      { id: 'sep-1', src: '', caption: 'Nuestro mundo aparte', grad: ['#3b2c1a', '#8c6937'] },
      { id: 'sep-2', src: '', caption: 'Paseo de tarde', grad: ['#173245', '#3d718f'] },
      { id: 'sep-3', src: '', caption: 'Charla eterna', grad: ['#2e243d', '#6e5285'] },
      { id: 'sep-4', src: '', caption: 'Tu sonrisa bonita', grad: ['#42232c', '#9c5162'] },
    ],
  },
  {
    id: 9, short: 'Oct', full: 'Octubre 2026', title: 'Noches largas y risas', color: '#4ea39e',
    cx: 372, cy: 362, r: 18,
    story: 'Guayaquil de noche iluminándose, miradas cómplices y noches de juegos donde el tiempo pasa volando. Cada mes me alegro más de ir de tu mano.',
    photos: [
      { id: 'oct-1', src: '', caption: 'Guayaquil de noche', grad: ['#103138', '#2b706d'] },
      { id: 'oct-2', src: '', caption: 'Recuerdo favorito', grad: ['#1e2647', '#4c5e99'] },
      { id: 'oct-3', src: '', caption: 'Miradas cómplices', grad: ['#381f33', '#854672'] },
      { id: 'oct-4', src: '', caption: 'Noche de juegos', grad: ['#26331e', '#597a42'] },
    ],
  },
  {
    id: 10, short: 'Nov', full: 'Noviembre 2026', title: 'Aires navideños acercándose', color: '#df806c',
    cx: 178, cy: 440, r: 18,
    story: 'Empezaron a encenderse las primeras luces y con ellas nuestra cuenta regresiva para diciembre. Nada más bonito que imaginar mil planes navideños contigo.',
    photos: [
      { id: 'nov-1', src: '', caption: 'Primeras luces', grad: ['#3c1f24', '#8e453b'] },
      { id: 'nov-2', src: '', caption: 'Cuenta regresiva', grad: ['#1a2947', '#476591'] },
      { id: 'nov-3', src: '', caption: 'Planes de diciembre', grad: ['#332818', '#876832'] },
      { id: 'nov-4', src: '', caption: 'Foto con luces', grad: ['#241e3d', '#614a87'] },
    ],
  },
  {
    id: 11, short: 'Dic', full: 'Diciembre 2026', title: 'Feliz 23 y Feliz Navidad', color: '#e64759',
    cx: 322, cy: 442, r: 18,
    story: 'Y llegamos a nuestro mes más mágico. Entre nuestro arbolito, la víspera de Nochebuena y un 23 más juntos, solo quiero recordarte que mi mejor regalo eres tú.',
    photos: [
      { id: 'dic-1', src: '', caption: 'Nuestro árbol juntos', grad: ['#143d2c', '#8c2231'] },
      { id: 'dic-2', src: '', caption: 'Feliz 23, mi amor', grad: ['#3b1625', '#a62e46'] },
      { id: 'dic-3', src: '', caption: 'Víspera de Nochebuena', grad: ['#142847', '#3f6391'] },
      { id: 'dic-4', src: '', caption: 'Mi mejor regalo eres tú', grad: ['#3d2b15', '#b08030'] },
    ],
  },
];

export const LETTER_PARAGRAPHS = [
  'Hoy celebramos un 23 más, justo cuando el aire ya huele a Nochebuena y las luces se encienden por toda la ciudad. Antes de que llegue Navidad, quise regalarte este rinconcito hecho con todo mi cariño para recordarte lo muchísimo que significas para mí.',
  'Mirar atrás y recorrer cada mes de este 2026 en nuestro arbolito me llena el corazón. Desde las caminatas por el Malecón y los cafés en Guayaquil, las tardes deliciosas en Eddy’s BBQ, las risas en los arcades y los días de estudio apoyándonos, hasta nuestras noches favoritas viendo series juntos.',
  'Incluso nuestras michis atigradas, Luna y Zoe, tienen su lugar aquí debajo del árbol porque son parte de esta historia tan bonita que construimos día a día. Contigo cada momento simple se transforma en mi recuerdo favorito.',
  'Gracias por tu paciencia, por tus bromas, por tus abrazos que lo curan todo y por elegirme cada 23. Que esta Nochebuena te abrace con mucha paz y alegría, y que nuestro 2027 venga lleno de viajes, metas cumplidas y risas interminables.',
  'Feliz 23 y Feliz Navidad, mi Jandicito.\nCon todo mi amor,\nBetzabeth',
];

export const WISHES_STORAGE_KEY = 'jandicito_deseos_2027_v2';

export const SEED_WISHES = [
  {
    id: 'seed-1',
    text: 'Seguir celebrando cada 23 juntos en el 2027 y llenar nuestro álbum de nuevas salidas en Guayaquil ✨',
    color: '#f6c96e',
    x: 11,
    y: 26,
    author: 'Betzabeth',
    date: '23 Dic 2026',
  },
  {
    id: 'seed-2',
    text: 'Muchos mimos, siestas y fotitos lindas para Luna y Zoe durante todo el nuevo año 🐾❤️',
    color: '#e8a8be',
    x: 88,
    y: 22,
    author: 'Betzabeth',
    date: '23 Dic 2026',
  },
];
