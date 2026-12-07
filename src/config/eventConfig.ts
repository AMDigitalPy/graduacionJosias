export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface EventConfig {
  graduate: {
    fullName: string;
    firstName: string;
    monogram: string;
    career: string;
    degreeTitle: string;
    institution: string;
    graduationYear: string;
    heroPhoto: string;
    heroPhotoAlt: string;
  };
  event: {
    /** Fecha y hora exacta en formato ISO 8601 (con zona horaria) para la cuenta regresiva */
    dateISO: string;
    dateDisplay: string;
    dayOfWeek: string;
    timeDisplay: string;
    venueName: string;
    venueAddress: string;
    venueNeighborhood: string;
    dressCode: string;
    dressCodeDetails: string;
  };
  location: {
    latitude: number;
    longitude: number;
    /** URL directa de Google Maps para el botón "Cómo llegar" */
    googleMapsDirectionsUrl: string;
    /** URL de Google Maps para abrir el lugar */
    googleMapsPlaceUrl: string;
    /** URL para el mapa embebido (iframe) */
    googleMapsEmbedUrl: string;
  };
  texts: {
    openingSubtitle: string;
    openingMessage: string;
    openingButtonLabel: string;
    heroEyebrow: string;
    welcomeTitle: string;
    welcomeMessage: string;
    welcomeSignature: string;
    countdownTitle: string;
    countdownSubtitle: string;
    countdownFinishedTitle: string;
    countdownFinishedMessage: string;
    rsvpTitle: string;
    rsvpDescription: string;
    rsvpButtonLabel: string;
    rsvpDeadlineNote: string;
    closingMessage: string;
  };
  rsvp: {
    /** URL de implementación de Google Apps Script Web App (/exec) */
    googleSheetsWebAppUrl: string;
    /** Mensaje sugerido en el formulario de confirmación y WhatsApp */
    confirmationMessage: string;
    /** Número de WhatsApp internacional sin '+' ni espacios (opcional) */
    whatsappNumber: string;
    /** Cantidad por defecto cuando el enlace no especifica ?pases=N */
    defaultAllowedGuests: number;
    /** Tope absoluto de invitados por enlace personalizado (?pases=N) */
    maxGuestsPerSubmission: number;
  };
  galleryPhotos: GalleryPhoto[];
  music: {
    /** Archivo principal de audio (coloca aquí tu MP3 de "Piano Man" en inglés) */
    src: string;
    /** Pista instrumental de respaldo automático si aún no copiaste el MP3 */
    fallbackSrc: string;
    title: string;
    artist: string;
    defaultVolume: number;
  };
}

/**
 * CONFIGURACIÓN CENTRALIZADA DE LA INVITACIÓN
 * ---------------------------------------------------------------------------
 * Edita únicamente este archivo para personalizar todos los datos del evento,
 * textos, mapa, foto de portada, música e integración con Google Sheets.
 */
export const EVENT_CONFIG: EventConfig = {
  graduate: {
    fullName: 'Josias Chaparro',
    firstName: 'Josias',
    monogram: 'JC',
    career: 'Promoción 2026',
    degreeTitle: 'Colegio Nacional Piribebuy',
    institution: 'Fiesta de Graduación',
    graduationYear: '2026',
    heroPhoto: './images/hero-graduate.jpg',
    heroPhotoAlt: 'Retrato de graduación de Josias Chaparro',
  },

  event: {
    dateISO: '2026-12-19T21:00:00-03:00',
    dateDisplay: '19 de Diciembre de 2026',
    dayOfWeek: 'Sábado',
    timeDisplay: '21:00 hs',
    venueName: 'Club 12 de Agosto',
    venueAddress: 'Pedro Juan Caballero, Piribebuy 3040',
    venueNeighborhood: 'Piribebuy, Paraguay',
    dressCode: 'Elegante / Gala',
    dressCodeDetails: 'Traje oscuro, vestido de noche o etiqueta formal. Detalles dorados bienvenidos.',
  },

  location: {
    latitude: -25.4631587,
    longitude: -57.0467251,
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-25.4631587,-57.0467251',
    googleMapsPlaceUrl: 'https://maps.app.goo.gl/k9cKqbfWxriPd3nd9',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=-25.4631587,-57.0467251&z=16&output=embed',
  },

  texts: {
    openingSubtitle: 'Invitación de Graduación',
    openingMessage: 'Una noche para celebrar un gran logro',
    openingButtonLabel: 'Abrir invitación',
    heroEyebrow: '¡Estás invitado a celebrar conmigo!',
    welcomeTitle: 'Un sueño cumplido',
    welcomeMessage:
      'Después de tantos desafíos, aprendizajes y sueños, llegó el momento de celebrar uno de los logros más importantes de mi vida. Me encantaría compartir esta noche tan especial con las personas que formaron parte de este camino.',
    welcomeSignature: 'Con todo mi cariño,',
    countdownTitle: 'Cuenta Regresiva',
    countdownSubtitle: 'Cada instante nos acerca a una velada inolvidable',
    countdownFinishedTitle: '¡Llegó la gran noche!',
    countdownFinishedMessage:
      'El momento que tanto esperamos ya comenzó. ¡Te espero para brindar y celebrar juntos!',
    rsvpTitle: 'Confirmación de Asistencia',
    rsvpDescription:
      'Para organizar cada detalle de esta noche con especial cuidado, te pido que confirmes tu presencia ingresando nombre y apellido.',
    rsvpButtonLabel: 'CONFIRMAR ASISTENCIA',
    rsvpDeadlineNote: 'Por favor, confirmar asistencia antes del 12 de diciembre.',
    closingMessage:
      'Tu presencia hará que esta noche sea aún más especial. ¡Te espero para celebrar juntos!',
  },

  rsvp: {
    // Planilla destino configurada en google-apps-script/Code.gs:
    // https://docs.google.com/spreadsheets/d/1oEqtaxlBh1P8Z247T65b9dWiw9lgVa4iDWjko3ykpI4/edit
    googleSheetsWebAppUrl:
      'https://script.google.com/macros/s/AKfycbzZ2I0dO-f6C5wAirXDn8Q0SU8EMhupJLvUrTOvGIswYpMazN-sAnN_mMtdJIwrch4s/exec',
    confirmationMessage:
      '¡Hola! Quiero confirmar mi asistencia a tu fiesta de graduación. ¡Muchas felicidades por este gran logro!',
    whatsappNumber: '',
    defaultAllowedGuests: 2,
    maxGuestsPerSubmission: 10,
  },

  // Sin galería de fotos: solo se muestra la fotografía destacada de la portada.
  galleryPhotos: [],

  music: {
    // Audio AAC (solo sonido) de "Piano Man" cargado en public/audio/piano-man.m4a
    src: './audio/piano-man.m4a',
    fallbackSrc: './audio/ambient-gala.wav',
    title: 'Piano Man',
    artist: 'Billy Joel',
    defaultVolume: 0.45,
  },
};
