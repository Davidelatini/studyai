export const mockDocuments = [
  {
    id: '1',
    name: 'Diritto Privato - Manuale Completo',
    type: 'pdf',
    pages: 342,
    size: '8.4MB',
    addedDate: '10 Feb',
    status: 'analyzed' as const,
    progress: 100,
  },
  {
    id: '2',
    name: 'Diritto Privato - Slides Lezioni',
    type: 'ppt',
    pages: 156,
    size: '4.2MB',
    addedDate: '12 Feb',
    status: 'analyzed' as const,
    progress: 100,
  },
  {
    id: '3',
    name: 'Appunti Procedura Civile',
    type: 'docx',
    pages: 89,
    size: '1.1MB',
    addedDate: '15 Feb',
    status: 'analyzing' as const,
    progress: 65,
  },
];

export const mockFlashcards = [
  {
    id: '1',
    front: "Cos'è il dolo eventuale?",
    back: "È la forma di dolo in cui l'agente prevede l'evento lesivo come possibile conseguenza della sua condotta e lo accetta come costo della propria azione, pur non volendolo direttamente.",
    nextReview: new Date(Date.now() + 86400000),
    difficulty: 'hard' as const,
    subject: 'Diritto Privato',
  },
  {
    id: '2',
    front: "Definisci il contratto di locazione",
    back: "Il contratto con cui una parte (locatore) si obbliga a far godere all'altra (conduttore) una cosa mobile o immobile per un dato tempo, verso un determinato corrispettivo (art. 1571 c.c.).",
    nextReview: new Date(Date.now() + 259200000),
    difficulty: 'medium' as const,
    subject: 'Diritto Privato',
  },
  {
    id: '3',
    front: "Cosa si intende per capacità giuridica?",
    back: "L'idoneità di un soggetto ad essere titolare di diritti e doveri giuridici. Si acquista al momento della nascita (art. 1 c.c.) e si perde con la morte.",
    nextReview: new Date(Date.now() + 604800000),
    difficulty: 'easy' as const,
    subject: 'Diritto Privato',
  },
  {
    id: '4',
    front: "Differenza tra nullità e annullabilità",
    back: "La nullità è una forma grave di invalidità che opera di diritto, non è sanabile e può essere fatta valere da chiunque. L'annullabilità è meno grave, opera solo su domanda della parte legittimata e può essere sanata.",
    nextReview: new Date(Date.now()),
    difficulty: 'hard' as const,
    subject: 'Diritto Privato',
  },
  {
    id: '5',
    front: "Cos'è il possesso?",
    back: "Il potere sulla cosa che si manifesta in un'attività corrispondente all'esercizio della proprietà o di altro diritto reale (art. 1140 c.c.). Si distingue dalla detenzione per l'elemento intenzionale (animus possidendi).",
    nextReview: new Date(Date.now()),
    difficulty: 'medium' as const,
    subject: 'Diritto Privato',
  },
];

export const mockStudyPlan = {
  subject: 'Diritto Privato',
  examDate: new Date(Date.now() + 23 * 86400000),
  daysLeft: 23,
  progress: 34,
  completedTopics: 12,
  totalTopics: 45,
  hoursStudiedToday: 2,
  streak: 5,
  weeklySchedule: [
    { day: 'Lun', topic: 'Contratti - Formazione', hours: 2, completed: true },
    { day: 'Mar', topic: 'Contratti - Effetti', hours: 2, completed: true },
    { day: 'Mer', topic: 'Responsabilità Civile', hours: 3, completed: false },
    { day: 'Gio', topic: 'Diritti Reali', hours: 2, completed: false },
    { day: 'Ven', topic: 'Possesso e Detenzione', hours: 2, completed: false },
    { day: 'Sab', topic: 'Revisione Settimanale', hours: 3, completed: false },
    { day: 'Dom', topic: 'Riposo', hours: 0, completed: false },
  ],
};

export const mockTodaySession = {
  topic: 'Responsabilità Civile',
  chapter: 'Cap. 8 — Il fatto illecito e il danno risarcibile',
  document: 'Diritto Privato - Manuale Completo',
  estimatedMinutes: 45,
  objectives: [
    'Capire gli elementi costitutivi del fatto illecito',
    'Memorizzare la distinzione tra danno patrimoniale e non patrimoniale',
    'Studiare i casi di responsabilità oggettiva',
  ],
};

export const mockProgressData = {
  weeklyHours: [
    { day: 'Lun', ore: 2.5 },
    { day: 'Mar', ore: 3 },
    { day: 'Mer', ore: 1.5 },
    { day: 'Gio', ore: 4 },
    { day: 'Ven', ore: 2 },
    { day: 'Sab', ore: 3.5 },
    { day: 'Dom', ore: 1 },
  ],
  quizResults: [
    { date: '10 Feb', score: 60 },
    { date: '12 Feb', score: 70 },
    { date: '14 Feb', score: 65 },
    { date: '16 Feb', score: 75 },
    { date: '18 Feb', score: 80 },
    { date: '20 Feb', score: 78 },
    { date: '22 Feb', score: 85 },
  ],
  topicStrength: [
    { topic: 'Diritto Contratti', strength: 80 },
    { topic: 'Persone e Famiglia', strength: 65 },
    { topic: 'Diritti Reali', strength: 50 },
    { topic: 'Responsabilità Civile', strength: 40 },
    { topic: 'Procedura Civile', strength: 30 },
  ],
  globalStats: {
    documentsUploaded: 3,
    totalHoursStudied: 34,
    flashcardsCreated: 47,
    quizCompleted: 12,
    topicsCompleted: 12,
    totalTopics: 45,
    streakRecord: 8,
    currentStreak: 5,
  },
};

export const mockCalendarDays = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - 15 + i);
  const isPast = i < 15;
  const isToday = i === 15;
  // const isFuture = i > 15;
  const skipped = isPast && Math.random() > 0.8;

  return {
    date,
    status: isToday
      ? 'today'
      : isPast
      ? skipped
        ? 'skipped'
        : 'completed'
      : 'future',
    topic: [
      'Introduzione al Diritto',
      'Soggetti del Diritto',
      'Persone Giuridiche',
      'Diritti Soggettivi',
      'Contratti - Parte Generale',
      'Contratti - Formazione',
      'Contratti - Effetti',
      'Responsabilità Civile',
      'Diritti Reali',
      'Possesso',
    ][i % 10],
    hours: 2 + (i % 3),
  };
});
