export const CONFIG = {
  boyfriendName: 'mi Jandicito',
  girlfriendName: 'Beth',
  specialDay: '23',
  dateLabel: '23 de Diciembre del 2026',
  cityYearLabel: 'Guayaquil · 2026',
  letterDateHeader: 'Guayaquil · 23 de Diciembre de 2026',

  // Opciones para firmar deseos 2027 (la primera se marca por defecto)
  wishAuthors: ['Beth', 'Jan'],
  wishColors: ['#f6c96e', '#e8a8be', '#e09ff0', '#fff7df'],

  // Rutas reales dentro de public/audio/ (opcional)
  audio: {
    musicTitle: 'Snowman',
    musicSubtitle: 'Sia · Snowman',
    musicSrc: '/audio/snowman.mp3',
    voiceNoteSrc: '', // Ej: '/audio/mensaje-cascabel.mp3'
  },

  // Cupón dorado escondido DENTRO del raspa y descubre
  coupon: {
    eyebrow: 'Cupones Especiales para este 2027 :3',
    title: 'Vale por nuevas aventuras juntitos uwu',
    year: '2027',
    items: [
      { icon: '🍖', text: 'A por muchas más comiditas deliciosas :p' },
      { icon: '🕹️', text: 'Jugar más jueguitos juntitos y viciarnos en el billar jeje' },
      { icon: '🎬', text: 'Ver más pelis, series y demás juntitos :3' },
      { icon: '🤗', text: 'Más salidas, betitos y memetos ilimitados 💕' },
    ],
    footer: 'Válido cuando tú quieras canjearlos · Sin fecha de expiración · Con todo mi amor, Beth ugu ❤️',
  },

  // Mensaje secreto de la estrella dorada
  starMessage: {
    title: 'Estrellita :3',
    text: 'Brillas más que la estrellita del árbol ugu, iluminas mi vida y me haces feli 💗',
  },

  // Mensajes de Luna y Zoe
  cats: {
    luna: {
      collarColor: '#e8a8be',
      badge: 'Luna · La michi de Beth',
      badgeClass: 'bg-[#e8a8be] text-[#2b1020]',
      icons: ['❤️', '🐾', '💗', '✨'],
      message:
        '¡Miau! Soy Lunita 🐾 les deseo un feliz día, meow. Gracias por hacer tan feliz a mi humana, por siempre tomarme capturas viendo hacia arriba 😹 y defenderme cuando Beth me quiere retar, me encantaría conocerte algún dia, miau 😺',
    },
    zoe: {
      collarColor: '#ce98c9',
      badge: 'Zoe · La michi de Jan',
      badgeClass: 'bg-[#ce98c9] text-[#2b1020]',
      icons: ['❤️', '🐾', '✨', '💫'],
      message:
        '¡Miau! Soy Zoe 🐾, gracias Jan por cuidarme, meow, ojalá algún día poder conocer a Beth 😸, al principio tenía miedo de entrar al cuarto, y ahora duermo encima tuyo, miau 😼, dame más comida, de esa que comes, es más llamativa que esa que viene en esas fundas raras meow😺',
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
    story: 'Primeras fotitos del año, wiii ugu, ',
    photos: [
      { id: 'ene-1', src: '/fotos/Fotito1.jpeg', caption: '10/01/2026 • Primera salidita', grad: ['#1e3a5f', '#8e2c3e'] },
      { id: 'ene-2', src: '/fotos/Fotito2.jpeg', caption: 'Cafecito en el Malecón', grad: ['#132d52', '#345e82'] },
      { id: 'ene-3', src: '/fotos/Fotito3.jpeg', caption: '29/01/2026 • Mi cumple 🎊', grad: ['#3b2038', '#a04258'] },
      { id: 'ene-4', src: '/fotos/Fotito4.jpeg', caption: '29/01/2026 • Alitaas en mi cumple ugu', grad: ['#1b3b36', '#427566'] },
    ],
  },
  {
    id: 1, short: 'Feb', full: 'Febrero 2026', title: 'Risas, cariño y tardes dulces', color: '#e8a8be',
    cx: 222, cy: 218, r: 17,
    story: 'Un mes chiquito pero lleno de amor. Tarde de pelis, nuestro pedido favorito y esos abrazos infinitos que hacen que todo lo demás desaparezca por un ratito.',
    photos: [
      { id: 'feb-1', src: '/fotos/Fotito5.jpeg', caption: 'San Valentín contigo', grad: ['#47213c', '#c86a7d'] },
      { id: 'feb-2', src: '/fotos/Fotito6.jpeg', caption: 'Nuestro pedido favorito', grad: ['#5c1e2e', '#b84b59'] },
      { id: 'feb-3', src: '/fotos/Fotito7.jpeg', caption: 'Abrazos infinitos', grad: ['#291d42', '#7a528c'] },
      { id: 'feb-4', src: '/fotos/Fotito8.jpeg', caption: 'Tarde de pelis', grad: ['#1b2b4a', '#526fa3'] },
    ],
  },
  {
    id: 2, short: 'Mar', full: 'Marzo 2026', title: 'Arcades y peluches', color: '#f6c96e',
    cx: 298, cy: 224, r: 17,
    story: 'Entre luces de colores, competencia sana en los arcades y heladito al salir, me encanta cómo convertimos cualquier tarde normal en una aventura inolvidable.',
    photos: [
      { id: 'mar-1', src: '/fotos/Fotito9.jpeg', caption: 'Tarde de arcades', grad: ['#16284f', '#2f5f73'] },
      { id: 'mar-2', src: '/fotos/Fotito10.jpeg', caption: 'Ganando peluchitos', grad: ['#3d2b18', '#b88430'] },
      { id: 'mar-3', src: '/fotos/Fotito11.jpeg', caption: 'Mi jugador favorito', grad: ['#1f2d52', '#5c4b8a'] },
      { id: 'mar-4', src: '/fotos/Fotito12.jpeg', caption: 'Helado al salir', grad: ['#203b45', '#4c828f'] },
    ],
  },
  {
    id: 3, short: 'Abr', full: 'Abril 2026', title: 'Noches de series y mantita', color: '#9fd0f0',
    cx: 184, cy: 286, r: 18,
    story: 'Maratón de Friends, canguil recién hecho y nuestras michis Luna y Zoe acurrucadas. No hay plan más perfecto que descansar en paz contigo un 23 tranquilo.',
    photos: [
      { id: 'abr-1', src: '/fotos/Fotito13.jpeg', caption: 'Maratón de Friends', grad: ['#0f2544', '#376f92'] },
      { id: 'abr-2', src: '/fotos/Fotito14.jpeg', caption: 'Comiendo canguil', grad: ['#2e253d', '#6e588c'] },
      { id: 'abr-3', src: '/fotos/Fotito15.jpeg', caption: 'Luna y Zoe durmiendo', grad: ['#183440', '#457685'] },
      { id: 'abr-4', src: '/fotos/Fotito16.jpeg', caption: 'Un 23 tranquilo', grad: ['#1e2e4a', '#4d6f9e'] },
    ],
  },
  {
    id: 4, short: 'May', full: 'Mayo 2026', title: 'Días de estudio y apoyo', color: '#2d8a68',
    cx: 262, cy: 284, r: 18,
    story: 'Incluso en los días pesados y de café de supervivencia, saber que somos equipo y celebrarnos cada logro chiquito hace todo mucho más ligero y bonito.',
    photos: [
      { id: 'may-1', src: '/fotos/Fotito17.jpeg', caption: 'Mi equipo favorito', grad: ['#0c2f26', '#2a7558'] },
      { id: 'may-2', src: '/fotos/Fotito18.jpeg', caption: 'Café de supervivencia', grad: ['#2e2118', '#735338'] },
      { id: 'may-3', src: '/fotos/Fotito19.jpeg', caption: 'Celebrando logros', grad: ['#15383e', '#3a7a78'] },
      { id: 'may-4', src: '/fotos/Fotito20.jpeg', caption: 'Siempre a mi lado', grad: ['#1f3a2e', '#4c8266'] },
    ],
  },
  {
    id: 5, short: 'Jun', full: 'Junio 2026', title: 'Atardeceres en Guayaquil', color: '#e6b86a',
    cx: 338, cy: 292, r: 18,
    story: 'Llegamos a mitad de año caminando bajo cielos dorados en nuestra Guayaquil. Entre fotos espontáneas y charlas eternas, cada atardecer brilló más a tu lado.',
    photos: [
      { id: 'jun-1', src: '/fotos/Fotito21.jpeg', caption: 'Caminata en el parque', grad: ['#153844', '#3e6e60'] },
      { id: 'jun-2', src: '/fotos/Fotito22.jpeg', caption: 'Cielo dorado', grad: ['#4a2d1b', '#c28540'] },
      { id: 'jun-3', src: '/fotos/Fotito23.jpeg', caption: 'Mitad de año juntos', grad: ['#1d2f4d', '#547399'] },
      { id: 'jun-4', src: '/fotos/Fotito24.jpeg', caption: 'Foto espontánea', grad: ['#332438', '#805773'] },
    ],
  },
  {
    id: 6, short: 'Jul', full: 'Julio 2026', title: 'Tardes ricas en Eddy’s BBQ', color: '#c43b4d',
    cx: 148, cy: 362, r: 18,
    story: 'Nuestro antojo favorito, risas que no paran, brisa juliana y postrecito compartido. Me encanta consentirnos y coleccionar sabores y momentos contigo.',
    photos: [
      { id: 'jul-1', src: '/fotos/Fotito25.jpeg', caption: 'Cena en Eddy’s BBQ', grad: ['#3c1623', '#96303d'] },
      { id: 'jul-2', src: '/fotos/Fotito26.jpeg', caption: 'Compartiendo risas', grad: ['#2e1d2f', '#734465'] },
      { id: 'jul-3', src: '/fotos/Fotito27.jpeg', caption: 'Brisa juliana', grad: ['#152c4a', '#35668f'] },
      { id: 'jul-4', src: '/fotos/Fotito28.jpeg', caption: 'Postrecito juntos', grad: ['#42261e', '#9c5c43'] },
    ],
  },
  {
    id: 7, short: 'Ago', full: 'Agosto 2026', title: 'Brisa de agosto y abrazos', color: '#b794d4',
    cx: 222, cy: 372, r: 18,
    story: 'Salidas espontáneas, chistes internos que solo nosotros entendemos y la certeza de que mi sonrisa favorita siempre empieza cuando estás cerca.',
    photos: [
      { id: 'ago-1', src: '/fotos/Fotito29.jpeg', caption: 'Un 23 más juntos', grad: ['#261b47', '#5f4685'] },
      { id: 'ago-2', src: '/fotos/Fotito30.jpeg', caption: 'Salida espontánea', grad: ['#1c2c47', '#4a6894'] },
      { id: 'ago-3', src: '/fotos/Fotito31.jpeg', caption: 'Chistes internos', grad: ['#3b1f3b', '#874c78'] },
      { id: 'ago-4', src: '/fotos/Fotito32.jpeg', caption: 'Foto de los dos', grad: ['#1e3836', '#467d75'] },
    ],
  },
  {
    id: 8, short: 'Sep', full: 'Septiembre 2026', title: 'Pequeñas escapadas', color: '#f6c96e',
    cx: 300, cy: 366, r: 18,
    story: 'Cuando estamos juntos se siente como un mundo aparte. Gracias por escucharme siempre, por tu ternura y por esa sonrisa bonita que me enamora cada día más.',
    photos: [
      { id: 'sep-1', src: '/fotos/Fotito33.jpeg', caption: 'Nuestro mundo aparte', grad: ['#3b2c1a', '#8c6937'] },
      { id: 'sep-2', src: '/fotos/Fotito34.jpeg', caption: 'Paseo de tarde', grad: ['#173245', '#3d718f'] },
      { id: 'sep-3', src: '/fotos/Fotito35.jpeg', caption: 'Charla eterna', grad: ['#2e243d', '#6e5285'] },
      { id: 'sep-4', src: '/fotos/Fotito36.jpeg', caption: 'Tu sonrisa bonita', grad: ['#42232c', '#9c5162'] },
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
  'Hoy celebramos un 23 más juntitos, el último del año, y ya casi es Nochebuena, día donde se reciben los regalitos, y puedo decir que tú eres mi regalito en la vida, soy feliz de poder tenerte todos los días 💗, y quiero que así siga siendo este año que viene ugu. ',
  'Todas las fotitos y videos que tenemos son parte de este 2026, y estarán ahí para recordar cada momento que hemos pasado 💕, hemos tenido muchas saliditas, comido en distintos lugares, que obvio no puede faltar Eddy’s jeje, los jueguitos que hemos jugado, ya sea pasarnos el Peak con ese mapa secreto D:, los mapaches y pasarnos por fin el de los bakrums, a su vez jugar billar (que siempre te gano jeje) o uno!, que cada que pierdes no me quieres dar betitos ugu, ver muchas pelis, series y la novela :D, hemos estado el uno para el otro dando lo mejor de nosotros para que lo nuestro perdure y tengamos una vida para poder pasarla juntitos 💗',
  'Créeme que no me aburro de ti 💕, y no me canso de decírtelo, amo muchísimo pasar a tu lado y todo lo que hacemos, quiero que seas tú y solo tú, quiero tener siempre tus buenos días y tus buenas noches en llamada, que algún día serán en persona :3, nunca quiero perder los mit, hacer el wordle (maldito wordle JSJA) y muchas más cositas que hacemos, y quiero que sigan siendo más, como en algún momento hacer nuestro primer viaje juntitos ugu, eres mi niño engreído que quiero cuidar muto 💗',
  'Gracias por soportarme, por hacerme reír, por tus abrazos, betitos y memetos ugu, ojalá haberte podido ver este último 23 ugu, pero que sepas que aquí estaré 💗, gracias por permitirme estar en tu vida, por estar aquí y no aburrirte de todo lo que tenemos ugu, quiero un 2027 a tu lado y muchos más añitos ✨ felices 2 añitos 2 meses ugu, vamos a por máaaas!!! 🥰😙',
  'Feliz último 23 del año y Feliz Navidad adelantada mi Jandicito ugu\nCon amor,\nBeth 💗',
];

export const WISHES_STORAGE_KEY = 'jandicito_deseos_2027_v2'; 

export const SEED_WISHES = [
  {
    id: 'seed-1',
    text: 'Seguir celebrando cada 23 juntos en el 2027 y llenar nuestro álbum de nuevas salidas en Guayaquil ✨',
    color: '#f6c96e',
    x: 11,
    y: 26,
    author: 'Beth',
    date: '23 Dic 2026',
  },
  {
    id: 'seed-2',
    text: 'Muchos mimos, siestas y fotitos lindas para Luna y Zoe durante todo el nuevo año 🐾❤️',
    color: '#e8a8be',
    x: 88,
    y: 22,
    author: 'Beth',
    date: '23 Dic 2026',
  },
];