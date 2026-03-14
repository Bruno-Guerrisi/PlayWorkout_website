// ─── TRANSLATIONS ──────────────────────────────────────────────────
const TRANSLATIONS = {
  it: {
    'nav.features':   'Funzioni',
    'nav.workout':    'Allenamento',
    'nav.coach':      'Coach Mode',
    'nav.free':       'Gratuita',
    'nav.cta':        'Scarica Gratis',

    'hero.badge':  '100% Gratuita · iOS & Android',
    'hero.title':  'Il tuo personal<br /><span class="gradient-text">trainer digitale</span>',
    'hero.sub':    'Crea schede personalizzate, allenati con il playback guidato, traccia le tue misure e condividi i programmi in modalità Coach. Tutto offline. Tutto gratis.',
    'hero.scroll': 'Scopri',

    'features.eyebrow':      "Tutto in un'app",
    'features.title':        'Ogni strumento che ti serve,<br /><span class="gradient-text">senza pagare nulla</span>',
    'features.card1.title':  'Schede personalizzate',
    'features.card1.desc':   'Crea giorni di allenamento con esercizi, serie, ripetizioni e tempi di recupero. Organizza tutto con drag & drop.',
    'features.card2.title':  'Playback guidato',
    'features.card2.desc':   'Allenati con una guida passo-passo. Timer di recupero automatico, HIIT e timer per esercizi a tempo.',
    'features.card3.title':  'Piano alimentare',
    'features.card3.desc':   'Pianifica i pasti con macro-nutrienti dettagliati. Tieni traccia di proteine, carboidrati e grassi.',
    'features.card4.title':  'Misure corporee',
    'features.card4.desc':   'Registra peso e misure in cm per ogni zona del corpo. Visualizza i progressi nel tempo.',
    'features.card5.title':  'Coach Mode',
    'features.card5.desc':   'Sei un personal trainer? Crea schede per i tuoi atleti e condividile con un codice univoco sicuro.',
    'features.card6.title':  'Backup cloud',
    'features.card6.desc':   'I tuoi dati sono sempre al sicuro. Backup automatico cifrato ogni giorno su cloud privato.',

    'workout.eyebrow': 'Schede di allenamento',
    'workout.title':   'Organizza il tuo<br /><span class="gradient-text">programma completo</span>',
    'workout.desc':    'Costruisci schede multi-giornaliere con tutti i dettagli che ti servono. Ogni esercizio ha serie, ripetizioni, peso e tempo di recupero configurabili.',
    'workout.li1':     'Drag & drop per riordinare gli esercizi',
    'workout.li2':     'Autocomplete con oltre 100 esercizi predefiniti',
    'workout.li3':     'Supporto per esercizi a tempo (HIIT, plank, cardio)',
    'workout.li4':     'Archivio schede consultabili in qualsiasi momento',

    'playback.eyebrow':     'Modalità allenamento',
    'playback.title':       'Allenati con la guida<br /><span class="gradient-text">passo dopo passo</span>',
    'playback.desc':        'Premi Play e lascia che PlayWorkout ti guidi attraverso ogni serie. Nessuna distrazione — pensa solo ad allenarti.',
    'playback.step1.title': 'Premi Play',
    'playback.step1.desc':  'Seleziona il giorno e avvia il playback guidato',
    'playback.step2.title': 'Esegui la serie',
    'playback.step2.desc':  'Vedi peso e reps, segna la serie completata',
    'playback.step3.title': 'Timer recupero',
    'playback.step3.desc':  "Conto alla rovescia automatico tra una serie e l'altra",
    'playback.step4.title': 'Avanza automatico',
    'playback.step4.desc':  "All'allo del timer passa all'esercizio successivo",
    'playback.tag1': '⚡ Notifiche di fine recupero',
    'playback.tag2': '🎵 Vibrazione al completamento',
    'playback.tag3': '📱 Funziona in background',
    'playback.tag4': '🔄 HIIT timer integrato',
    'playback.tag5': '⏭️ Skip e riavvio rapido',
    'playback.tag6': '📋 Coda esercizi visibile',

    'measures.eyebrow':     'Misure corporee',
    'measures.title':       'Traccia i tuoi<br /><span class="gradient-text">progressi reali</span>',
    'measures.desc':        'Registra il peso e le misure di ogni parte del corpo dopo ogni sessione. Guarda i cambiamenti nel tempo e rimani motivato.',
    'measures.chest':       'Petto',
    'measures.waist':       'Vita',
    'measures.thigh':       'Coscia',
    'measures.arm':         'Braccio',
    'measures.weightlabel': 'Peso attuale · −3.2 kg dal primo accesso',

    'coach.eyebrow':       'Coach Mode',
    'coach.title':         'Per i personal trainer.<br /><span class="gradient-text">Professionale e sicuro.</span>',
    'coach.desc':          'Attiva la Coach Mode nelle impostazioni e gestisci i tuoi atleti direttamente dal telefono. Crea schede personalizzate e condividile con un codice univoco cifrato.',
    'coach.step1.title':   'Attiva la Coach Mode',
    'coach.step1.desc':    'Un semplice toggle nelle Impostazioni. Gratuita, nessun account extra.',
    'coach.step2.title':   "Crea la scheda per l'atleta",
    'coach.step2.desc':    'Stessa interfaccia intuitiva. Aggiungi giorni, esercizi e dettagli.',
    'coach.step3.title':   'Esporta con codice univoco',
    'coach.step3.desc':    'La scheda viene cifrata con AES-256 e caricata su cloud con un codice di 8 caratteri.',
    'coach.step4.title':   "L'atleta inserisce il codice",
    'coach.step4.desc':    "Digita il codice nell'app, la scheda viene scaricata e verificata. Sicura e pronta all'uso.",
    'coach.export.header':    'Export scheda',
    'coach.export.plan':      'Scheda Ipertrofia 3gg',
    'coach.export.detail':    'Marco Rossi · Scade 30 gg',
    'coach.export.codelabel': 'Codice di importazione',
    'coach.export.share':     'Condividi codice →',
    'coach.import.header':      'Importa scheda',
    'coach.import.placeholder': 'Inserisci il codice...',
    'coach.feat1': 'Gestione multi-atleta',
    'coach.feat2': 'Cifratura AES-256',
    'coach.feat3': 'Codice con scadenza',
    'coach.feat4': 'Max 5 export al giorno',
    'coach.feat5': 'Verifica integrità SHA-256',
    'coach.feat6': 'Funziona offline',

    'free.badge':  '🎁 Completamente gratuita',
    'free.title':  'Nessun abbonamento.<br /><span class="gradient-text">Nessuna pubblicità.</span>',
    'free.desc':   "PlayWorkout è gratuita al 100% — tutte le funzionalità, nessun paywall. La Coach Mode è inclusa gratuitamente, con possibile piano premium in futuro — verrai avvisato in anticipo.",
    'free.item1':  'Schede illimitate',
    'free.item2':  'Backup cloud incluso',
    'free.item3':  'Coach Mode gratuita',
    'free.item4':  'Dati sempre tuoi',
    'free.item5':  'Nessuna pubblicità',
    'free.item6':  'Privacy totale',

    'download.title':       'Inizia oggi.<br /><span class="gradient-text">È gratis.</span>',
    'download.sub':         'Disponibile su iOS e Android. I tuoi dati rimangono sul tuo dispositivo.',
    'download.apple.small': 'Scarica su',
    'download.gplay.small': 'Disponibile su',

    'footer.tagline':   'Il tuo personal trainer digitale. Offline-first, privacy-first.',
    'footer.privacy':   'Privacy Policy',
    'footer.terms':     'Termini di servizio',
    'footer.contact':   'Contatti',
    'footer.copyright': '© 2026 PlayWorkout. Tutti i diritti riservati.',

    'page.title': 'PlayWorkout — Il tuo personal trainer digitale',
  },

  en: {
    'nav.features':   'Features',
    'nav.workout':    'Workout',
    'nav.coach':      'Coach Mode',
    'nav.free':       'Free',
    'nav.cta':        'Download Free',

    'hero.badge':  '100% Free · iOS & Android',
    'hero.title':  'Your digital<br /><span class="gradient-text">personal trainer</span>',
    'hero.sub':    'Create custom workout plans, train with guided playback, track your measurements and share programs in Coach Mode. Fully offline. Completely free.',
    'hero.scroll': 'Discover',

    'features.eyebrow':      'All in one app',
    'features.title':        'Every tool you need,<br /><span class="gradient-text">completely free</span>',
    'features.card1.title':  'Custom workout plans',
    'features.card1.desc':   'Create training days with exercises, sets, reps and rest times. Organize everything with drag & drop.',
    'features.card2.title':  'Guided playback',
    'features.card2.desc':   'Train with step-by-step guidance. Automatic rest timer, HIIT and timer for timed exercises.',
    'features.card3.title':  'Nutrition plan',
    'features.card3.desc':   'Plan meals with detailed macros. Track proteins, carbohydrates and fats.',
    'features.card4.title':  'Body measurements',
    'features.card4.desc':   'Record weight and measurements in cm for every body part. View progress over time.',
    'features.card5.title':  'Coach Mode',
    'features.card5.desc':   'Are you a personal trainer? Create plans for your athletes and share them with a unique secure code.',
    'features.card6.title':  'Cloud backup',
    'features.card6.desc':   'Your data is always safe. Automatic encrypted backup every day on a private cloud.',

    'workout.eyebrow': 'Workout plans',
    'workout.title':   'Organize your<br /><span class="gradient-text">complete program</span>',
    'workout.desc':    'Build multi-day plans with all the details you need. Each exercise has configurable sets, reps, weight and rest time.',
    'workout.li1':     'Drag & drop to reorder exercises',
    'workout.li2':     'Autocomplete with over 100 preset exercises',
    'workout.li3':     'Support for timed exercises (HIIT, plank, cardio)',
    'workout.li4':     'Plan archive accessible at any time',

    'playback.eyebrow':     'Training mode',
    'playback.title':       'Train with guidance<br /><span class="gradient-text">step by step</span>',
    'playback.desc':        'Press Play and let PlayWorkout guide you through every set. No distractions — just focus on training.',
    'playback.step1.title': 'Press Play',
    'playback.step1.desc':  'Select the day and start guided playback',
    'playback.step2.title': 'Complete the set',
    'playback.step2.desc':  'See weight and reps, mark the set as done',
    'playback.step3.title': 'Rest timer',
    'playback.step3.desc':  'Automatic countdown between sets',
    'playback.step4.title': 'Auto advance',
    'playback.step4.desc':  'Timer alarm moves to the next exercise automatically',
    'playback.tag1': '⚡ Rest-end notifications',
    'playback.tag2': '🎵 Vibration on completion',
    'playback.tag3': '📱 Works in background',
    'playback.tag4': '🔄 Built-in HIIT timer',
    'playback.tag5': '⏭️ Quick skip & restart',
    'playback.tag6': '📋 Visible exercise queue',

    'measures.eyebrow':     'Body measurements',
    'measures.title':       'Track your<br /><span class="gradient-text">real progress</span>',
    'measures.desc':        'Record weight and measurements for every body part after each session. Watch the changes over time and stay motivated.',
    'measures.chest':       'Chest',
    'measures.waist':       'Waist',
    'measures.thigh':       'Thigh',
    'measures.arm':         'Arm',
    'measures.weightlabel': 'Current weight · −3.2 kg since first login',

    'coach.eyebrow':       'Coach Mode',
    'coach.title':         'For personal trainers.<br /><span class="gradient-text">Professional & secure.</span>',
    'coach.desc':          'Enable Coach Mode in settings and manage your athletes directly from your phone. Create custom plans and share them with a unique encrypted code.',
    'coach.step1.title':   'Enable Coach Mode',
    'coach.step1.desc':    'A simple toggle in Settings. Free, no extra account needed.',
    'coach.step2.title':   "Create the athlete's plan",
    'coach.step2.desc':    'Same intuitive interface. Add days, exercises and details.',
    'coach.step3.title':   'Export with unique code',
    'coach.step3.desc':    'The plan is encrypted with AES-256 and uploaded to cloud with an 8-character code.',
    'coach.step4.title':   'Athlete enters the code',
    'coach.step4.desc':    'Type the code in the app, the plan is downloaded and verified. Safe and ready to use.',
    'coach.export.header':    'Export plan',
    'coach.export.plan':      'Hypertrophy Plan 3d',
    'coach.export.detail':    'Marco Rossi · Expires in 30 days',
    'coach.export.codelabel': 'Import code',
    'coach.export.share':     'Share code →',
    'coach.import.header':      'Import plan',
    'coach.import.placeholder': 'Enter the code...',
    'coach.feat1': 'Multi-athlete management',
    'coach.feat2': 'AES-256 encryption',
    'coach.feat3': 'Code with expiration',
    'coach.feat4': 'Max 5 exports per day',
    'coach.feat5': 'SHA-256 integrity check',
    'coach.feat6': 'Works offline',

    'free.badge':  '🎁 Completely free',
    'free.title':  'No subscription.<br /><span class="gradient-text">No ads.</span>',
    'free.desc':   "PlayWorkout is 100% free — all features, no paywall. Coach Mode is included for free, with a possible premium plan in the future — you'll be notified in advance.",
    'free.item1':  'Unlimited plans',
    'free.item2':  'Cloud backup included',
    'free.item3':  'Free Coach Mode',
    'free.item4':  'Your data, always',
    'free.item5':  'No ads',
    'free.item6':  'Total privacy',

    'download.title':       'Start today.<br /><span class="gradient-text">It\'s free.</span>',
    'download.sub':         'Available on iOS and Android. Your data stays on your device.',
    'download.apple.small': 'Download on the',
    'download.gplay.small': 'Get it on',

    'footer.tagline':   'Your digital personal trainer. Offline-first, privacy-first.',
    'footer.privacy':   'Privacy Policy',
    'footer.terms':     'Terms of Service',
    'footer.contact':   'Contact',
    'footer.copyright': '© 2026 PlayWorkout. All rights reserved.',

    'page.title': 'PlayWorkout — Your digital personal trainer',
  },

  es: {
    'nav.features':   'Funciones',
    'nav.workout':    'Entrenamiento',
    'nav.coach':      'Coach Mode',
    'nav.free':       'Gratuita',
    'nav.cta':        'Descargar Gratis',

    'hero.badge':  '100% Gratuita · iOS & Android',
    'hero.title':  'Tu entrenador<br /><span class="gradient-text">personal digital</span>',
    'hero.sub':    'Crea rutinas personalizadas, entrena con reproducción guiada, registra tus medidas y comparte programas en modo Coach. Todo offline. Todo gratis.',
    'hero.scroll': 'Descubre',

    'features.eyebrow':      'Todo en una app',
    'features.title':        'Cada herramienta que necesitas,<br /><span class="gradient-text">sin pagar nada</span>',
    'features.card1.title':  'Rutinas personalizadas',
    'features.card1.desc':   'Crea días de entrenamiento con ejercicios, series, repeticiones y tiempos de descanso. Organiza todo con drag & drop.',
    'features.card2.title':  'Reproducción guiada',
    'features.card2.desc':   'Entrena con una guía paso a paso. Temporizador de descanso automático, HIIT y temporizador para ejercicios cronometrados.',
    'features.card3.title':  'Plan nutricional',
    'features.card3.desc':   'Planifica las comidas con macros detallados. Controla proteínas, carbohidratos y grasas.',
    'features.card4.title':  'Medidas corporales',
    'features.card4.desc':   'Registra peso y medidas en cm para cada zona del cuerpo. Visualiza el progreso a lo largo del tiempo.',
    'features.card5.title':  'Coach Mode',
    'features.card5.desc':   '¿Eres entrenador personal? Crea rutinas para tus atletas y compártelas con un código único seguro.',
    'features.card6.title':  'Copia de seguridad',
    'features.card6.desc':   'Tus datos siempre están seguros. Copia de seguridad automática cifrada cada día en la nube privada.',

    'workout.eyebrow': 'Rutinas de entrenamiento',
    'workout.title':   'Organiza tu<br /><span class="gradient-text">programa completo</span>',
    'workout.desc':    'Crea rutinas de varios días con todos los detalles que necesitas. Cada ejercicio tiene series, repeticiones, peso y tiempo de descanso configurables.',
    'workout.li1':     'Drag & drop para reordenar ejercicios',
    'workout.li2':     'Autocompletado con más de 100 ejercicios predefinidos',
    'workout.li3':     'Soporte para ejercicios cronometrados (HIIT, plancha, cardio)',
    'workout.li4':     'Archivo de rutinas consultable en cualquier momento',

    'playback.eyebrow':     'Modo entrenamiento',
    'playback.title':       'Entrena con guía<br /><span class="gradient-text">paso a paso</span>',
    'playback.desc':        'Pulsa Play y deja que PlayWorkout te guíe a través de cada serie. Sin distracciones — solo piensa en entrenar.',
    'playback.step1.title': 'Pulsa Play',
    'playback.step1.desc':  'Selecciona el día e inicia la reproducción guiada',
    'playback.step2.title': 'Completa la serie',
    'playback.step2.desc':  'Ve el peso y las reps, marca la serie como completada',
    'playback.step3.title': 'Temporizador de descanso',
    'playback.step3.desc':  'Cuenta regresiva automática entre series',
    'playback.step4.title': 'Avance automático',
    'playback.step4.desc':  'Al sonar el temporizador pasa al siguiente ejercicio',
    'playback.tag1': '⚡ Notificaciones de fin de descanso',
    'playback.tag2': '🎵 Vibración al completar',
    'playback.tag3': '📱 Funciona en segundo plano',
    'playback.tag4': '🔄 Temporizador HIIT integrado',
    'playback.tag5': '⏭️ Saltar y reiniciar rápido',
    'playback.tag6': '📋 Cola de ejercicios visible',

    'measures.eyebrow':     'Medidas corporales',
    'measures.title':       'Registra tu<br /><span class="gradient-text">progreso real</span>',
    'measures.desc':        'Registra el peso y las medidas de cada parte del cuerpo después de cada sesión. Observa los cambios en el tiempo y mantente motivado.',
    'measures.chest':       'Pecho',
    'measures.waist':       'Cintura',
    'measures.thigh':       'Muslo',
    'measures.arm':         'Brazo',
    'measures.weightlabel': 'Peso actual · −3.2 kg desde el primer acceso',

    'coach.eyebrow':       'Coach Mode',
    'coach.title':         'Para entrenadores personales.<br /><span class="gradient-text">Profesional y seguro.</span>',
    'coach.desc':          'Activa el modo Coach en los ajustes y gestiona a tus atletas directamente desde el teléfono. Crea rutinas personalizadas y compártelas con un código único cifrado.',
    'coach.step1.title':   'Activa el Coach Mode',
    'coach.step1.desc':    'Un simple interruptor en los Ajustes. Gratuito, sin cuenta adicional.',
    'coach.step2.title':   'Crea la rutina del atleta',
    'coach.step2.desc':    'Misma interfaz intuitiva. Añade días, ejercicios y detalles.',
    'coach.step3.title':   'Exporta con código único',
    'coach.step3.desc':    'La rutina se cifra con AES-256 y se sube a la nube con un código de 8 caracteres.',
    'coach.step4.title':   'El atleta introduce el código',
    'coach.step4.desc':    'Escribe el código en la app, la rutina se descarga y verifica. Segura y lista para usar.',
    'coach.export.header':    'Exportar rutina',
    'coach.export.plan':      'Rutina Hipertrofia 3d',
    'coach.export.detail':    'Marco Rossi · Expira en 30 días',
    'coach.export.codelabel': 'Código de importación',
    'coach.export.share':     'Compartir código →',
    'coach.import.header':      'Importar rutina',
    'coach.import.placeholder': 'Introduce el código...',
    'coach.feat1': 'Gestión multiatleta',
    'coach.feat2': 'Cifrado AES-256',
    'coach.feat3': 'Código con expiración',
    'coach.feat4': 'Máx. 5 exportaciones al día',
    'coach.feat5': 'Verificación SHA-256',
    'coach.feat6': 'Funciona offline',

    'free.badge':  '🎁 Completamente gratuita',
    'free.title':  'Sin suscripción.<br /><span class="gradient-text">Sin publicidad.</span>',
    'free.desc':   'PlayWorkout es 100% gratuita — todas las funciones, sin paywall. Coach Mode incluido gratis, con posible plan premium en el futuro — serás avisado con antelación.',
    'free.item1':  'Rutinas ilimitadas',
    'free.item2':  'Copia de seguridad incluida',
    'free.item3':  'Coach Mode gratuito',
    'free.item4':  'Tus datos, siempre tuyos',
    'free.item5':  'Sin publicidad',
    'free.item6':  'Privacidad total',

    'download.title':       'Empieza hoy.<br /><span class="gradient-text">Es gratis.</span>',
    'download.sub':         'Disponible en iOS y Android. Tus datos permanecen en tu dispositivo.',
    'download.apple.small': 'Descargar en',
    'download.gplay.small': 'Disponible en',

    'footer.tagline':   'Tu entrenador personal digital. Offline-first, privacy-first.',
    'footer.privacy':   'Política de privacidad',
    'footer.terms':     'Términos de servicio',
    'footer.contact':   'Contacto',
    'footer.copyright': '© 2026 PlayWorkout. Todos los derechos reservados.',

    'page.title': 'PlayWorkout — Tu entrenador personal digital',
  }
};

// ─── LANGUAGE ENGINE ──────────────────────────────────────────────
const LANG_HTML_ATTR = { it: 'it', en: 'en', es: 'es' };

function applyLang(lang) {
  const t = TRANSLATIONS[lang];
  if (!t) return;

  // Update <html lang> and <title>
  document.documentElement.lang = LANG_HTML_ATTR[lang];
  if (t['page.title']) document.title = t['page.title'];

  // data-i18n → textContent
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // data-i18n-html → innerHTML (headings with gradient-text spans)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Persist choice
  localStorage.setItem('pw_lang', lang);

  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

// ─── INIT ──────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Wire buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  // Restore saved language (default: it)
  const saved = localStorage.getItem('pw_lang') || 'it';
  applyLang(saved);
});
