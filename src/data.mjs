// Única fuente de textos y datos de la web de Julieta Palacio.
// Cada texto tiene versión es / en. Lo que está marcado BORRADOR lo revisa Juli antes de publicar.
export const site = {
  domain: 'https://www.julietapalacio.com',
  name: 'Julieta Palacio',
  // Adobe Fonts: ID del Web Project de Juli (las letras de use.typekit.net/XXXXXXX.css). Vacío = se usa Inter Tight.
  adobeKit: '',
  email: 'julietaapalacio@gmail.com',
  instagram: 'https://www.instagram.com/julietapalacio_/',
  linkedin: 'https://www.linkedin.com/in/julietapalacio/',
  soundcloud: 'https://soundcloud.com/julieta-palacio-565732060/juli-nye-afterhours-112025',
  tagline: { es: 'Fotógrafa y directora de arte en Madrid', en: 'Photographer and art director based in Madrid' },
  nav: { work: { es: 'Trabajo', en: 'Work' }, info: { es: 'Info', en: 'Info' } },
  resting: { bg: '#ffffff', ink: '#000000' },
};

const R = {
  ph: { es: 'Fotografía', en: 'Photography' },
  phad: { es: 'Fotografía y dirección de arte', en: 'Photography and art direction' },
  ad: { es: 'Dirección de arte', en: 'Art direction' },
  motion: { es: 'Motion y dirección de arte', en: 'Motion and art direction' },
};

// Orden y datos tal como están hoy en julietapalacio.com (dic 2026).
export const projects = [
  { slug: 'yuku', cat: 'rest', title: 'Yuku', role: R.phad, client: 'Yuku, Madrid', year: '2026',
    deliver: { es: 'Fotografía', en: 'Photography' },
    bg: '#060302', ink: '#f3ece4', cover: '00', second: '03' },
  { slug: 'ramplax', cat: 'rest', title: 'Ramplax', role: R.ph, client: 'Ramplax, Barcelona', year: '2026',
    deliver: { es: 'Fotografía, community management', en: 'Photography, community management' },
    bg: '#2a1707', ink: '#f6e9d8', cover: '44', second: '46' },
  { slug: 'macarena', cat: 'ev', title: 'Macarena', role: R.ph,
    bg: '#240303', ink: '#ffd9d2', cover: '51', second: '49' },
  { slug: 'andrea', cat: 'port', title: 'Andrea', role: R.phad,
    bg: '#e8e6de', ink: '#0c0c0c', cover: '58', second: '61' },
  { slug: 'pau-coworking', cat: 'ev', title: 'PAU Coworking', role: R.phad,
    bg: '#d8dccd', ink: '#10140c', cover: '12', second: '13' },
  { slug: 'pagina-internacional', cat: 'brand', title: 'Página Internacional', role: R.phad, client: 'Página Internacional', year: '2025',
    deliver: { es: 'Fotografía, posproducción', en: 'Photography, post-production' },
    bg: '#dcc3a8', ink: '#1d1208', cover: '30', second: '31' },
  { slug: 'estraperlo', cat: 'crea', title: 'Estraperlo', role: R.ad, client: 'Elisava, Máster en Diseño y Dirección de Arte', year: '2025',
    clientEn: 'Elisava, Master in Design and Art Direction',
    text: {
      es: 'Concebida desde cero, Estraperlo es una fragancia clandestina que convierte la historia en aroma. Enfrenta el hambre del pasado con el exceso de hoy y transforma la memoria en una experiencia sensorial.',
      en: 'Conceived from scratch, Estraperlo is a clandestine fragrance that weaves history into scent. Confronting the hunger of the past with the excess of today, and transforming memory into a sensory experience.' },
    deliver: { es: 'Desarrollo de concepto, narrativa, naming, creative book, identidad visual, diseño de packaging, estrategia de lanzamiento, presentación',
               en: 'Concept development, narrative, naming, creative book, visual identity, packaging design, launch strategy, presentation' },
    video: 'qiZuVWypgXY', videoTitle: 'Estraperlo. Vestir un perfume',
    bg: '#4c6971', ink: '#fbf6ea', cover: '34', second: '39', rows: [['34','35','36'],['39']] },
  { slug: 'art-of-the-title', cat: 'crea', title: 'Art of the title', role: R.motion, client: 'Elisava, Máster en Diseño y Dirección de Arte', year: '2025',
    clientEn: 'Elisava, Master in Design and Art Direction',
    text: {
      es: 'Diseño y producción de una secuencia de títulos original para la película «Gritos y susurros», como exploración del lenguaje cinematográfico, el motion graphics y la identidad narrativa.',
      en: 'Designing and producing an original title sequence for the movie “Cries and Whispers” as a creative exploration of cinematic language, motion graphics and narrative identity.' },
    deliver: { es: 'Investigación y análisis, desarrollo de concepto, storyboard, exploración con IA, animatic y styleframes',
               en: 'Research and analysis, concept development, storyboard, AI exploration, animatic and styleframes' },
    video: 'SXf3KilbqN0', videoTitle: 'Cries and Whispers', card: { es: 'Gritos y susurros', en: 'Cries and Whispers' },
    bg: '#5e0a0f', ink: '#ffe3da' },
  { slug: 'las-pepas', cat: 'port', title: 'Las pepas', role: R.phad,
    bg: '#1a1805', ink: '#f1e8b8', cover: '42', second: '41' },
];

// BORRADOR: categorías que muestra la tira de la portada. Juli decide nombres y reparto.
export const cats = {
  rest: { es: 'Restaurantes', en: 'Restaurants' },
  ev: { es: 'Eventos', en: 'Events' },
  port: { es: 'Retrato', en: 'Portrait' },
  brand: { es: 'Marcas', en: 'Brands' },
  crea: { es: 'Creativo', en: 'Creative' },
};

export const info = {
  // Texto de su web actual (inglés) y su traducción.
  about: {
    es: ['Soy Julieta, una profesional creativa enfocada en expresar emociones y sensaciones a través de mi trabajo.',
         'Mi objetivo es reflejar la identidad de las personas y las marcas respetando el entorno y el contexto en el que están.'],
    en: ['I am Julieta, a creative professional focused on expressing emotions and sensations through my work.',
         'My goal is to reflect the identity of people or brands while respecting the environment and context in which they are.'] },
  scope: { es: 'Eventos, lifestyle y marcas. Disponible para viajar.', en: 'Events, lifestyle and brands. Available for travel.' },
  // BORRADOR: Juli confirma qué ofrece y cómo lo nombra.
  servicesTitle: { es: 'Encargos', en: 'Commissions' },
  services: [
    { n: { es: 'Jornada de marca', en: 'Brand day' }, d: { es: 'Equipo, espacios y producto en una sesión, con moodboard previo.', en: 'Team, spaces and product in one session, with a moodboard beforehand.' } },
    { n: { es: 'Contenido mensual', en: 'Monthly content' }, d: { es: 'Media jornada al mes de fotos y clips para web y redes.', en: 'Half a day a month of photos and clips for web and social.' } },
    { n: { es: 'Campañas', en: 'Campaigns' }, d: { es: 'Dirección de arte, producción y fotografía.', en: 'Art direction, production and photography.' } },
    { n: { es: 'Eventos y stands', en: 'Events and stands' }, d: { es: 'Cobertura con una selección entregada el mismo día.', en: 'Coverage with a selection delivered the same day.' } },
    { n: { es: 'Retratos de equipo', en: 'Team portraits' }, d: { es: 'En la oficina, con luz y fondo propios.', en: 'At the office, with my own light and backdrop.' } },
    { n: { es: 'Interiores', en: 'Interiors' }, d: { es: 'Pisos, locales y espacios de trabajo.', en: 'Homes, venues and workspaces.' } },
  ],
  servicesNote: { es: 'Cada encargo empieza con una conversación. Escribime y lo vemos.', en: 'Every commission starts with a conversation. Write to me and we will work it out.' },
  clientsTitle: { es: 'Clientes', en: 'Clients' },
  clients: ['Yuku', 'Ramplax', 'PAU Coworking', 'Página Internacional'],
  studyTitle: { es: 'Formación', en: 'Education' },
  study: { es: 'Máster en Diseño y Dirección de Arte, Elisava, 2025', en: 'Master in Design and Art Direction, Elisava, 2025' },
  contactTitle: { es: 'Contacto', en: 'Contact' },
};

export const ui = {
  next: { es: 'Siguiente proyecto', en: 'Next project' },
  client: { es: 'Cliente', en: 'Client' }, year: { es: 'Año', en: 'Year' }, deliver: { es: 'Entregables', en: 'Deliverables' },
  watch: { es: 'Ver el video en YouTube', en: 'Watch the video on YouTube' },
  close: { es: 'Cerrar', en: 'Close' }, prev: { es: 'Anterior', en: 'Previous' }, nextImg: { es: 'Siguiente', en: 'Next' },
  photoOf: { es: 'Fotografía del proyecto', en: 'Photograph from the project' },
  allWork: { es: 'Todos los proyectos', en: 'All projects' },
  photos: { es: 'fotos', en: 'photos' }, modeStrip: { es: 'Tira', en: 'Strip' }, modeIndex: { es: 'Índice', en: 'Index' },
  stripLabel: { es: 'Fotos por categoría', en: 'Photos by category' },
  titleSeq: { es: 'Secuencia de títulos', en: 'Title sequence' },
};
