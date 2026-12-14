export type Lang = "fr" | "en" | "es";

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
];

const fr = {
  nav: { home: "Accueil", courses: "Cours", schedule: "Planning", pricing: "Tarifs", enroll: "Inscription", contact: "Contact", method: "Méthode", reviews: "Avis", login: "Connexion", signup: "Commencer" },
  hero: {
    badge: "Cours de langues en ligne",
    title1: "Parlez une nouvelle langue",
    title2: "avec confiance.",
    sub: "Des cours en direct avec des professeurs natifs, des leçons interactives et un suivi personnalisé, où que vous soyez.",
    cta1: "Essai gratuit",
    cta2: "Voir les cours",
  },
  stats: [
    { v: "25 000+", l: "Étudiants actifs" },
    { v: "120+", l: "Professeurs natifs" },
    { v: "6", l: "Langues enseignées" },
    { v: "4,9/5", l: "Note moyenne" },
  ],
  courses: {
    title: "Choisissez votre langue",
    sub: "Du niveau débutant au niveau avancé, avec un parcours adapté à vos objectifs.",
    lessons: "leçons",
    cta: "Découvrir",
    items: {
      en: "Anglais", es: "Espagnol", fr: "Français", de: "Allemand", it: "Italien", ar: "Arabe",
    },
  },
  schedule: {
    title: "Un planning qui suit votre rythme",
    sub: "Choisissez le moment qui s’intègre le mieux à votre quotidien.",
    periods: [
      { title: "Le matin", text: "Commencez la journée par une conversation." },
      { title: "À midi", text: "Profitez d’une pause pour pratiquer." },
      { title: "Le soir", text: "Terminez la journée en faisant un pas de plus." },
    ],
    note: "Les créneaux se définissent avec votre professeur.",
  },
  pricing: {
    title: "Des tarifs simples",
    sub: "Un tarif à la séance, affiché en ariary malgache.",
    course: "Cours de langue",
    price: "20 000 Ar",
    unit: "par séance",
    detail: "Choisissez votre langue et convenez de votre séance.",
    cta: "Réserver une séance",
  },
  method: {
    title: "Une méthode qui fonctionne",
    sub: "Tout ce qu'il faut pour progresser vite et durablement.",
    features: [
      { icon: "🎥", t: "Cours en direct", d: "Des sessions en visio avec des professeurs natifs, en petit groupe ou en individuel." },
      { icon: "🧠", t: "Leçons interactives", d: "Exercices, quiz et révisions espacées pour mémoriser durablement." },
      { icon: "📈", t: "Suivi personnalisé", d: "Un tableau de bord clair pour suivre vos progrès et vos objectifs." },
      { icon: "📱", t: "Partout, à tout moment", d: "Apprenez sur ordinateur, tablette ou mobile, à votre rythme." },
    ],
  },
  steps: {
    title: "Comment ça marche",
    items: [
      { t: "Testez votre niveau", d: "Un test rapide pour définir votre point de départ." },
      { t: "Choisissez votre parcours", d: "Un programme adapté à votre objectif : voyage, travail, études." },
      { t: "Progressez chaque jour", d: "Cours, exercices et conversations pour pratiquer régulièrement." },
    ],
  },
  reviews: {
    title: "Ils ont réussi avec nous",
    items: [
      { name: "Sarah M.", role: "Étudiante en anglais", text: "En trois mois, j'ai gagné une vraie confiance à l'oral. Les profs sont patients et très pédagogues." },
      { name: "Karim B.", role: "Apprend l'espagnol", text: "Les cours en direct changent tout. J'ai enfin osé parler lors de mon voyage à Madrid." },
      { name: "Léa D.", role: "Apprend l'allemand", text: "Plateforme claire, programme bien construit et un suivi vraiment motivant." },
    ],
  },
  cta: { title: "Prêt à vous lancer ?", sub: "Votre premier cours d'essai est offert. Sans engagement.", btn: "Réserver mon essai gratuit" },
  contact: {
    title: "Une question ? Parlons-en.", sub: "Écrivez-nous pour choisir votre langue ou organiser votre première séance.", label: "Nous écrire", email: "contact@linguahub.example", note: "Adresse provisoire pour la maquette.",
    name: "Nom", mail: "Adresse mail", subject: "Objet", message: "Message", placeholders: { name: "Votre nom", mail: "vous@exemple.com", subject: "Demande de cours", message: "Parlez-nous de votre objectif..." }, send: "Envoyer le message", response: "Réponse sous 24 heures", languages: "Cours disponibles", next: "Votre demande sera préparée pour votre application mail.", nextTitle: "Simple et direct"
  },
  footer: { desc: "La plateforme pour apprendre les langues en ligne, simplement.", rights: "Tous droits réservés." },
};

type Dict = typeof fr;

const en: Dict = {
  nav: { home: "Home", courses: "Courses", schedule: "Schedule", pricing: "Pricing", enroll: "Enroll", contact: "Contact", method: "Method", reviews: "Reviews", login: "Log in", signup: "Get started" },
  hero: {
    badge: "Online language courses",
    title1: "Speak a new language",
    title2: "with confidence.",
    sub: "Live classes with native teachers, interactive lessons and personalized tracking, wherever you are.",
    cta1: "Free trial",
    cta2: "Browse courses",
  },
  stats: [
    { v: "25,000+", l: "Active students" },
    { v: "120+", l: "Native teachers" },
    { v: "6", l: "Languages taught" },
    { v: "4.9/5", l: "Average rating" },
  ],
  courses: {
    title: "Choose your language",
    sub: "From beginner to advanced, with a path tailored to your goals.",
    lessons: "lessons",
    cta: "Explore",
    items: {
      en: "English", es: "Spanish", fr: "French", de: "German", it: "Italian", ar: "Arabic",
    },
  },
  schedule: {
    title: "A schedule that fits your life",
    sub: "Choose a time that works naturally with your day.",
    periods: [
      { title: "Morning", text: "Start the day with a conversation." },
      { title: "Midday", text: "Use a break to get some practice in." },
      { title: "Evening", text: "End the day one step further along." },
    ],
    note: "Arrange your lesson times with your teacher.",
  },
  pricing: {
    title: "Simple pricing",
    sub: "Pay per lesson, in Malagasy ariary.",
    course: "Language lesson",
    price: "20,000 Ar",
    unit: "per lesson",
    detail: "Choose a language and arrange your lesson.",
    cta: "Book a lesson",
  },
  method: {
    title: "A method that works",
    sub: "Everything you need to progress fast and for good.",
    features: [
      { icon: "🎥", t: "Live classes", d: "Video sessions with native teachers, in small groups or one-to-one." },
      { icon: "🧠", t: "Interactive lessons", d: "Exercises, quizzes and spaced repetition to remember for the long term." },
      { icon: "📈", t: "Personalized tracking", d: "A clear dashboard to follow your progress and goals." },
      { icon: "📱", t: "Anywhere, anytime", d: "Learn on computer, tablet or phone, at your own pace." },
    ],
  },
  steps: {
    title: "How it works",
    items: [
      { t: "Test your level", d: "A quick test to find your starting point." },
      { t: "Pick your path", d: "A program tailored to your goal: travel, work or study." },
      { t: "Improve every day", d: "Classes, exercises and conversations to practice regularly." },
    ],
  },
  reviews: {
    title: "They succeeded with us",
    items: [
      { name: "Sarah M.", role: "English student", text: "In three months I gained real confidence speaking. The teachers are patient and great at explaining." },
      { name: "Karim B.", role: "Learning Spanish", text: "Live classes change everything. I finally dared to speak during my trip to Madrid." },
      { name: "Léa D.", role: "Learning German", text: "Clear platform, well-built program and truly motivating tracking." },
    ],
  },
  cta: { title: "Ready to start?", sub: "Your first trial class is free. No commitment.", btn: "Book my free trial" },
  contact: {
    title: "Have a question? Let’s talk.", sub: "Write to us to choose a language or arrange your first lesson.", label: "Email us", email: "contact@linguahub.example", note: "Temporary address for this mockup.",
    name: "Name", mail: "Email address", subject: "Subject", message: "Message", placeholders: { name: "Your name", mail: "you@example.com", subject: "Course enquiry", message: "Tell us about your goal..." }, send: "Send message", response: "Reply within 24 hours", languages: "Available courses", next: "Your request will open in your email application.", nextTitle: "Simple and direct"
  },
  footer: { desc: "The platform to learn languages online, simply.", rights: "All rights reserved." },
};

const es: Dict = {
  nav: { home: "Inicio", courses: "Cursos", schedule: "Horario", pricing: "Precios", enroll: "Inscribirse", contact: "Contacto", method: "Método", reviews: "Opiniones", login: "Iniciar sesión", signup: "Empezar" },
  hero: {
    badge: "Cursos de idiomas en línea",
    title1: "Habla un nuevo idioma",
    title2: "con confianza.",
    sub: "Clases en directo con profesores nativos, lecciones interactivas y seguimiento personalizado, estés donde estés.",
    cta1: "Prueba gratuita",
    cta2: "Ver cursos",
  },
  stats: [
    { v: "25.000+", l: "Estudiantes activos" },
    { v: "120+", l: "Profesores nativos" },
    { v: "6", l: "Idiomas disponibles" },
    { v: "4,9/5", l: "Valoración media" },
  ],
  courses: {
    title: "Elige tu idioma",
    sub: "De principiante a avanzado, con un recorrido adaptado a tus objetivos.",
    lessons: "lecciones",
    cta: "Descubrir",
    items: {
      en: "Inglés", es: "Español", fr: "Francés", de: "Alemán", it: "Italiano", ar: "Árabe",
    },
  },
  schedule: {
    title: "Un horario que se adapta a ti",
    sub: "Elige el momento que mejor encaje en tu día a día.",
    periods: [
      { title: "Por la mañana", text: "Empieza el día con una conversación." },
      { title: "Al mediodía", text: "Aprovecha una pausa para practicar." },
      { title: "Por la tarde", text: "Termina el día dando un paso más." },
    ],
    note: "Acuerda los horarios de las clases con tu profesor.",
  },
  pricing: {
    title: "Precios sencillos",
    sub: "Paga por clase, en ariary malgache.",
    course: "Clase de idiomas",
    price: "20.000 Ar",
    unit: "por clase",
    detail: "Elige un idioma y acuerda tu clase.",
    cta: "Reservar una clase",
  },
  method: {
    title: "Un método que funciona",
    sub: "Todo lo que necesitas para progresar rápido y de forma duradera.",
    features: [
      { icon: "🎥", t: "Clases en directo", d: "Sesiones por videollamada con profesores nativos, en grupo reducido o individuales." },
      { icon: "🧠", t: "Lecciones interactivas", d: "Ejercicios, cuestionarios y repaso espaciado para memorizar a largo plazo." },
      { icon: "📈", t: "Seguimiento personalizado", d: "Un panel claro para seguir tus avances y objetivos." },
      { icon: "📱", t: "En cualquier lugar", d: "Aprende en ordenador, tableta o móvil, a tu ritmo." },
    ],
  },
  steps: {
    title: "Cómo funciona",
    items: [
      { t: "Prueba tu nivel", d: "Un test rápido para definir tu punto de partida." },
      { t: "Elige tu ruta", d: "Un programa adaptado a tu objetivo: viajes, trabajo o estudios." },
      { t: "Mejora cada día", d: "Clases, ejercicios y conversaciones para practicar con regularidad." },
    ],
  },
  reviews: {
    title: "Ellos lo lograron con nosotros",
    items: [
      { name: "Sarah M.", role: "Estudiante de inglés", text: "En tres meses gané una confianza real al hablar. Los profesores son pacientes y muy didácticos." },
      { name: "Karim B.", role: "Aprende español", text: "Las clases en directo lo cambian todo. Por fin me atreví a hablar en mi viaje a Madrid." },
      { name: "Léa D.", role: "Aprende alemán", text: "Plataforma clara, programa bien estructurado y un seguimiento realmente motivador." },
    ],
  },
  cta: { title: "¿Listo para empezar?", sub: "Tu primera clase de prueba es gratuita. Sin compromiso.", btn: "Reservar mi prueba gratuita" },
  contact: {
    title: "¿Tienes alguna pregunta? Hablemos.", sub: "Escríbenos para elegir un idioma u organizar tu primera clase.", label: "Escríbenos", email: "contact@linguahub.example", note: "Dirección provisional para esta maqueta.",
    name: "Nombre", mail: "Correo electrónico", subject: "Asunto", message: "Mensaje", placeholders: { name: "Tu nombre", mail: "tu@ejemplo.com", subject: "Consulta sobre clases", message: "Cuéntanos tu objetivo..." }, send: "Enviar mensaje", response: "Respuesta en 24 horas", languages: "Cursos disponibles", next: "Tu solicitud se abrirá en tu aplicación de correo.", nextTitle: "Simple y directo"
  },
  footer: { desc: "La plataforma para aprender idiomas en línea, de forma sencilla.", rights: "Todos los derechos reservados." },
};

export const dictionaries: Record<Lang, Dict> = { fr, en, es };
export type { Dict };
