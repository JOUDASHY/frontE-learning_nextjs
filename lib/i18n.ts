export type Lang = "fr" | "en" | "es";

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "FR" },
  { code: "en", label: "English", flag: "EN" },
  { code: "es", label: "Español", flag: "ES" },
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
    sub: "Choisissez le moment qui s'intègre le mieux à votre quotidien.",
    periods: [
      { title: "Le matin", text: "Commencez la journée par une conversation." },
      { title: "Le midi", text: "Profitez d'une pause pour pratiquer." },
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
      { icon: "◉", t: "Cours en direct", d: "Des sessions en visio avec des professeurs natifs, en petit groupe ou en individuel." },
      { icon: "◈", t: "Leçons interactives", d: "Exercices, quiz et révisions espacées pour mémoriser durablement." },
      { icon: "◎", t: "Suivi personnalisé", d: "Un tableau de bord clair pour suivre vos progrès et vos objectifs." },
      { icon: "◐", t: "Partout, à tout moment", d: "Apprenez sur ordinateur, tablette ou mobile, à votre rythme." },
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
  gallery: {
    eyebrow: "La plateforme en images",
    title: "Apprenez dans un environnement clair, vivant et motivant",
    sub: "Des visuels qui reflètent notre approche : des échanges réels, des professeurs à l'écoute et des parcours adaptés à votre quotidien.",
    items: [
      { t: "Apprendre ensemble", d: "Des sessions vivantes où chacun participe et progresse à son rythme.", cls: "visual-speaking" },
      { t: "Un accompagnement humain", d: "Un professeur natif qui vous guide, vous corrige et vous encourage.", cls: "visual-teacher" },
      { t: "Utile pour voyager", d: "Préparez vos échanges, votre séjour et vos rencontres en toute confiance.", cls: "visual-travel" },
      { t: "Prêt pour le travail", d: "Développez le vocabulaire et l'aisance dont vous avez besoin dans votre métier.", cls: "visual-office" },
    ],
  },
  advantages: {
    eyebrow: "Pourquoi LinguaHub",
    title: "Un accompagnement pensé pour des progrès visibles",
    sub: "Vous ne vous contentez pas d'accumuler des leçons : vous utilisez la langue dès la première séance, avec un retour clair sur vos progrès.",
    items: [
      { t: "Des professeurs natifs", d: "Apprenez avec des formateurs qualifiés, à l'écoute de votre niveau et de votre objectif." },
      { t: "Des groupes réduits", d: "La parole circule. Chaque apprenant participate, pose ses questions et gagne en assurance." },
      { t: "Un parcours sur mesure", d: "Voyage, travail, études ou loisirs : le contenu est choisi selon votre projet." },
      { t: "Un suivi régulier", d: "Vos points forts et vos axes de progression sont notés après chaque séance." },
      { t: "Une pratique réelle", d: "Dialogues, mises en situation et conversations pour utiliser ce que vous apprenez." },
      { t: "Uneflexibilité totale", d: "En ligne, depuis chez vous, avec des créneaux qui s'adaptent à votre agenda." },
    ],
  },
  program: {
    eyebrow: "Le programme",
    title: "Des modules concrets, du premier mot à la conversation",
    sub: "Chaque parcours suit une progression claire, avec des objectifs précis et des applications immédiates.",
    items: [
      { t: "Fondations", d: "Les structures essentielles, la prononciation et le vocabulaire du quotidien pour vous exprimer simplement." },
      { t: "Conversation", d: "Des échanges guidés sur des situations réelles : se présenter, demander, réserver, expliquer, convaincre." },
      { t: "Objectif spécifique", d: "Préparez un entretien, un voyage, un examen ou des échanges professionnels avec un contenu ciblé." },
    ],
    outcome: "À la fin de chaque module, vous savez ce que vous pouvez faire et ce qu'il reste à travailler.",
  },
  teachers: {
    eyebrow: "Les professeurs",
    title: "Des natifs, mais surtout de vrais pédagogues",
    sub: "Nos formateurs savent expliquer, corriger avec bienveillance et adapter leur rythme à chaque apprenant.",
    card1: { v: "120+", l: "professeurs natifs" },
    card2: { v: "6", l: "langues disponibles" },
    card3: { v: "4,9/5", l: "note des apprenants" },
    text: "Avant de commencer, nous identifions votre niveau, votre objectif et vos contraintes de temps. Vous êtes ensuite accompagné par un professeur qui connaît votre parcours et prépare chaque séance en fonction de vos besoins.",
  },
  faq: {
    eyebrow: "Questions fréquentes",
    title: "Tout ce que vous voulez savoir avant de commencer",
    sub: "Vous hésitez encore ? Voici les réponses aux questions que nous recevons le plus souvent.",
    items: [
      { q: "Faut-il avoir un niveau de départ ?", a: "Non. Un test rapide permet de situer votre niveau, puis le programme est adapté à votre point de départ et à votre objectif." },
      { q: "Comment se déroule une séance ?", a: "Une séance dure 60 minutes. Vous travaillez la compréhension, la prononciation et surtout l'expression orale, avec des exercices et des mises en situation." },
      { q: "Puis-je choisir le créneau ?", a: "Oui. Les horaires sont définis avec votre professeur selon vos disponibilités, en matinée, le midi ou le soir." },
      { q: "Les cours sont-ils individuels ou en groupe ?", a: "Les deux formules existent. Le cours individuel est centré sur vos objectifs ; le petit groupe favorise la conversation et la motivation." },
      { q: "Comment suivre mes progrès ?", a: "Après chaque séance, vous recevez un retour simple sur vos acquis, vos erreurs fréquentes et les points à travailler." },
      { q: "Puis-je essayer avant de payer ?", a: "Oui. La première séance d'essai est offerte et sans engagement. Elle sert à faire connaissance et à définir votre parcours." },
    ],
  },
  pricingMore: {
    eyebrow: "Ce qui est inclus",
    title: "Une séance claire, sans mauvaise surprise",
    sub: "Chaque séance est préparée autour de votre objectif et se termine par un retour concret sur votre progression.",
    items: [
      { t: "Une séance de 60 minutes", d: "Un temps dédié à la compréhension, à la prononciation et à l'expression orale." },
      { t: "Un professeur natif", d: "Un formateur qui connaît votre niveau, votre objectif et vos habitudes de travail." },
      { t: "Un support personnalisé", d: "Des exercices et du vocabulaire choisis selon le thème travaillé pendant la séance." },
      { t: "Un retour après chaque cours", d: "Vos réussites, vos erreurs fréquentes et les points à travailler pour la prochaine fois." },
    ],
    note: "Le tarif affiché est celui d'une séance individuelle. Les formules en petit groupe et les parcours complets sont définis avec le professeur.",
  },
  finalCta: {
    eyebrow: "Commencer",
    title: "Votre prochaine conversation commence ici",
    sub: "Choisissez votre langue, nous vous mettons en relation avec le bon professeur et vous commencez avec une séance d'essai offerte.",
    note: "Sans engagement · Réponse sous 24 heures · Cours en ligne",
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
      { icon: "◉", t: "Live classes", d: "Video sessions with native teachers, in small groups or one-to-one." },
      { icon: "◈", t: "Interactive lessons", d: "Exercises, quizzes and spaced repetition to remember for the long term." },
      { icon: "◎", t: "Personalized tracking", d: "A clear dashboard to follow your progress and goals." },
      { icon: "◐", t: "Anywhere, anytime", d: "Learn on computer, tablet or phone, at your own pace." },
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
    title: "Have a question? Let's talk.", sub: "Write to us to choose a language or arrange your first lesson.", label: "Email us", email: "contact@linguahub.example", note: "Temporary address for this mockup.",
    name: "Name", mail: "Email address", subject: "Subject", message: "Message", placeholders: { name: "Your name", mail: "you@example.com", subject: "Course enquiry", message: "Tell us about your goal..." }, send: "Send message", response: "Reply within 24 hours", languages: "Available courses", next: "Your request will open in your email application.", nextTitle: "Simple and direct"
  },
  gallery: {
    eyebrow: "The platform in pictures",
    title: "Learn in a clear, lively and motivating environment",
    sub: "Images that reflect our approach: real conversations, attentive teachers and paths that fit your daily life.",
    items: [
      { t: "Learning together", d: "Lively sessions where everyone participates and progresses at their own pace.", cls: "visual-speaking" },
      { t: "Human support", d: "A native teacher who guides you, corrects you and encourages you.", cls: "visual-teacher" },
      { t: "Useful for travel", d: "Prepare your conversations, your stay and your meetings with confidence.", cls: "visual-travel" },
      { t: "Ready for work", d: "Build the vocabulary and confidence you need in your profession.", cls: "visual-office" },
    ],
  },
  advantages: {
    eyebrow: "Why LinguaHub",
    title: "Support designed for visible progress",
    sub: "You do not just collect lessons: you use the language from the first session, with clear feedback on your progress.",
    items: [
      { t: "Native teachers", d: "Learn with qualified trainers who listen to your level and your goal." },
      { t: "Small groups", d: "Everyone speaks. Each learner participates, asks questions and gains confidence." },
      { t: "A tailored path", d: "Travel, work, study or leisure: the content is chosen according to your project." },
      { t: "Regular follow-up", d: "Your strengths and areas for improvement are noted after each session." },
      { t: "Real practice", d: "Dialogues, role plays and conversations to use what you learn." },
      { t: "Full flexibility", d: "Online, from home, with time slots that fit your schedule." },
    ],
  },
  program: {
    eyebrow: "The program",
    title: "Concrete modules, from your first word to conversation",
    sub: "Each path follows a clear progression, with precise goals and immediate applications.",
    items: [
      { t: "Foundations", d: "Key structures, pronunciation and everyday vocabulary so you can express yourself simply." },
      { t: "Conversation", d: "Guided exchanges on real situations: introducing yourself, asking, booking, explaining, convincing." },
      { t: "Specific goal", d: "Prepare for an interview, a trip, an exam or professional exchanges with targeted content." },
    ],
    outcome: "At the end of each module, you know what you can do and what still needs work.",
  },
  teachers: {
    eyebrow: "The teachers",
    title: "Native speakers, but above all real educators",
    sub: "Our trainers know how to explain, correct kindly and adapt their pace to each learner.",
    card1: { v: "120+", l: "native teachers" },
    card2: { v: "6", l: "languages available" },
    card3: { v: "4.9/5", l: "learner rating" },
    text: "Before you start, we identify your level, your goal and your time constraints. You are then supported by a teacher who knows your path and prepares each session around your needs.",
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "Everything you want to know before starting",
    sub: "Still unsure? Here are the answers to the questions we hear most often.",
    items: [
      { q: "Do I need a starting level?", a: "No. A quick test identifies your level, then the program is adapted to your starting point and your goal." },
      { q: "How does a session work?", a: "A session lasts 60 minutes. You work on listening, pronunciation and above all speaking, with exercises and real-life situations." },
      { q: "Can I choose the time slot?", a: "Yes. Times are arranged with your teacher based on your availability, in the morning, at midday or in the evening." },
      { q: "Are lessons individual or group?", a: "Both options exist. One-to-one lessons focus on your goals; small groups encourage conversation and motivation." },
      { q: "How do I track my progress?", a: "After each session, you receive clear feedback on what you have mastered, common mistakes and points to work on." },
      { q: "Can I try before paying?", a: "Yes. The first trial session is free with no commitment. It helps you meet your teacher and define your path." },
    ],
  },
  pricingMore: {
    eyebrow: "What is included",
    title: "A clear lesson, with no surprises",
    sub: "Each session is prepared around your goal and ends with concrete feedback on your progress.",
    items: [
      { t: "A 60-minute session", d: "Time dedicated to listening, pronunciation and speaking." },
      { t: "A native teacher", d: "A trainer who knows your level, your goal and your working habits." },
      { t: "Personalized material", d: "Exercises and vocabulary selected according to the topic covered in the session." },
      { t: "Feedback after each lesson", d: "Your successes, common mistakes and points to work on next time." },
    ],
    note: "The price shown is for a one-to-one session. Small-group formulas and complete paths are arranged with the teacher.",
  },
  finalCta: {
    eyebrow: "Get started",
    title: "Your next conversation starts here",
    sub: "Choose your language, we connect you with the right teacher and you start with a free trial session.",
    note: "No commitment · Reply within 24 hours · Online lessons",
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
      { icon: "◉", t: "Clases en directo", d: "Sesiones por videollamada con profesores nativos, en grupo reducido o individuales." },
      { icon: "◈", t: "Lecciones interactivas", d: "Ejercicios, cuestionarios y repaso espaciado para memorizar a largo plazo." },
      { icon: "◎", t: "Seguimiento personalizado", d: "Un panel claro para seguir tus avances y objetivos." },
      { icon: "◐", t: "En cualquier lugar", d: "Aprende en ordenador, tableta o móvil, a tu ritmo." },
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
  gallery: {
    eyebrow: "La plataforma en imágenes",
    title: "Aprende en un entorno claro, vivo y motivador",
    sub: "Imágenes que reflejan nuestro enfoque: conversaciones reales, profesores atentos y recorridos adaptados a tu día a día.",
    items: [
      { t: "Aprender juntos", d: "Sesiones dinámicas donde todos participan y progresan a su ritmo.", cls: "visual-speaking" },
      { t: "Acompañamiento humano", d: "Un profesor nativo que te guía, te corrige y te anima.", cls: "visual-teacher" },
      { t: "Útil para viajar", d: "Prepara tus conversaciones, tu estancia y tus encuentros con confianza.", cls: "visual-travel" },
      { t: "Listo para trabajar", d: "Desarrolla el vocabulario y la soltura que necesitas en tu profesión.", cls: "visual-office" },
    ],
  },
  advantages: {
    eyebrow: "Por qué LinguaHub",
    title: "Un acompañamiento pensado para progresos visibles",
    sub: "No se trata solo de acumular lecciones: usas el idioma desde la primera sesión, con comentarios claros sobre tu progreso.",
    items: [
      { t: "Profesores nativos", d: "Aprende con formadores cualificados que escuchan tu nivel y tu objetivo." },
      { t: "Grupos reducidos", d: "Todos hablan. Cada alumno participa, pregunta y gana confianza." },
      { t: "Un recorrido a medida", d: "Viajes, trabajo, estudios u ocio: el contenido se elige según tu proyecto." },
      { t: "Seguimiento constante", d: "Tus puntos fuertes y áreas de mejora se anotan después de cada sesión." },
      { t: "Práctica real", d: "Diálogos, roles y conversaciones para usar lo que aprendes." },
      { t: "Flexibilidad total", d: "En línea, desde casa, con horarios adaptados a tu agenda." },
    ],
  },
  program: {
    eyebrow: "El programa",
    title: "Módulos concretos, desde tu primera palabra hasta la conversación",
    sub: "Cada recorrido sigue una progresión clara, con objetivos precisos y aplicaciones inmediatas.",
    items: [
      { t: "Fundamentos", d: "Las estructuras esenciales, la pronunciación y el vocabulario cotidiano para expresarte con sencillez." },
      { t: "Conversación", d: "Intercambios guiados sobre situaciones reales: presentarte, pedir, reservar, explicar, convencer." },
      { t: "Objetivo específico", d: "Prepara una entrevista, un viaje, un examen o intercambios profesionales con contenido enfocado." },
    ],
    outcome: "Al final de cada módulo, sabes qué puedes hacer y qué queda por trabajar.",
  },
  teachers: {
    eyebrow: "Los profesores",
    title: "Nativos, pero sobre todo grandes pedagogos",
    sub: "Nuestros formadores saben explicar, corregir con cariño y adaptar su ritmo a cada alumno.",
    card1: { v: "120+", l: "profesores nativos" },
    card2: { v: "6", l: "idiomas disponibles" },
    card3: { v: "4,9/5", l: "valoración de alumnos" },
    text: "Antes de empezar, identificamos tu nivel, tu objetivo y tu disponibilidad. Después te acompaña un profesor que conoce tu recorrido y prepara cada sesión según tus necesidades.",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Todo lo que quieres saber antes de empezar",
    sub: "¿Todavía dudas? Estas son las preguntas que recibimos con más frecuencia.",
    items: [
      { q: "¿Necesito un nivel previo?", a: "No. Una prueba rápida identifica tu nivel y después el programa se adapta a tu punto de partida y a tu objetivo." },
      { q: "¿Cómo es una sesión?", a: "Una sesión dura 60 minutos. Trabajas comprensión, pronunciación y sobre todo expresión oral, con ejercicios y situaciones reales." },
      { q: "¿Puedo elegir el horario?", a: "Sí. Los horarios se acuerdan con tu profesor según tu disponibilidad, por la mañana, al mediodía o por la tarde." },
      { q: "¿Las clases son individuales o en grupo?", a: "Existen las dos opciones. La clase individual se centra en tus objetivos; el grupo reducido favorece la conversación y la motivación." },
      { q: "¿Cómo sigo mi progreso?", a: "Después de cada sesión recibes comentarios claros sobre lo que ya dominas, los errores habituales y los puntos a trabajar." },
      { q: "¿Puedo probar antes de pagar?", a: "Sí. La primera sesión de prueba es gratuita y sin compromiso. Sirve para conoceros y definir tu recorrido." },
    ],
  },
  pricingMore: {
    eyebrow: "Qué incluye",
    title: "Una sesión clara, sin sorpresas",
    sub: "Cada sesión se prepara según tu objetivo y termina con comentarios concretos sobre tu progreso.",
    items: [
      { t: "Una sesión de 60 minutos", d: "Tiempo dedicado a la comprensión, la pronunciación y la expresión oral." },
      { t: "Un profesor nativo", d: "Un formador que conoce tu nivel, tu objetivo y tus hábitos de trabajo." },
      { t: "Material personalizado", d: "Ejercicios y vocabulario elegidos según el tema trabajado en la sesión." },
      { t: "Comentarios tras cada clase", d: "Tus aciertos, errores habituales y puntos a trabajar la próxima vez." },
    ],
    note: "El precio mostrado corresponde a una sesión individual. Las fórmulas en grupo reducido y los recorridos completos se acuerdan con el profesor.",
  },
  finalCta: {
    eyebrow: "Empezar",
    title: "Tu próxima conversación empieza aquí",
    sub: "Elige tu idioma, te ponemos en contacto con el profesor adecuado y comienzas con una sesión de prueba gratuita.",
    note: "Sin compromiso · Respuesta en 24 horas · Clases en línea",
  },
  footer: { desc: "La plataforma para aprender idiomas en línea, de forma sencilla.", rights: "Todos los derechos reservados." },
};

export const dictionaries: Record<Lang, Dict> = { fr, en, es };
export type { Dict };
