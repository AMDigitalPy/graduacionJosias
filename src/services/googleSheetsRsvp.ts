import { EVENT_CONFIG } from '../config/eventConfig';

export interface RsvpAttendee {
  firstName: string;
  lastName: string;
}

export interface RsvpSubmissionPayload {
  attendees: RsvpAttendee[];
  message: string;
  allowedGuests?: number;
  guestLabel?: string | null;
}

export interface SavedRsvpRecord {
  attendeeNames: string[];
  confirmedAt: string;
  message: string;
}

export interface RsvpSubmissionResult {
  ok: boolean;
  status: 'ok' | 'duplicate' | 'partial' | 'error';
  mode: 'google-sheets' | 'demo';
  submittedCount: number;
  addedNames: string[];
  duplicateNames: string[];
  errorMessage?: string;
}

const STORAGE_KEY = `rsvp_confirmed_${EVENT_CONFIG.graduate.monogram}_${EVENT_CONFIG.event.dateISO}`;

/** Normaliza nombres (minúsculas, sin tildes ni espacios extra) para detectar duplicados */
export function normalizePersonName(firstName: string, lastName = ''): string {
  return `${firstName} ${lastName}`
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function getSavedConfirmation(): SavedRsvpRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedRsvpRecord;
    if (!Array.isArray(parsed.attendeeNames) || parsed.attendeeNames.length === 0) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveConfirmation(record: SavedRsvpRecord): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
  } catch {
    // localStorage no disponible (ej. navegación privada estricta)
  }
}

/**
 * Envía los participantes confirmados directamente a Google Sheets a través
 * de un Google Apps Script Web App, validando duplicados en frontend y en la planilla.
 */
export async function submitRsvpToGoogleSheet(
  payload: RsvpSubmissionPayload
): Promise<RsvpSubmissionResult> {
  const endpoint = EVENT_CONFIG.rsvp.googleSheetsWebAppUrl.trim();

  const cleanedAttendees = payload.attendees
    .map((person) => ({
      firstName: person.firstName.trim(),
      lastName: person.lastName.trim(),
    }))
    .filter((person) => person.firstName.length > 0 && person.lastName.length > 0);

  if (cleanedAttendees.length === 0) {
    return {
      ok: false,
      status: 'error',
      mode: endpoint ? 'google-sheets' : 'demo',
      submittedCount: 0,
      addedNames: [],
      duplicateNames: [],
      errorMessage: 'Por favor, ingresa al menos un nombre y apellido.',
    };
  }

  const formattedNames = cleanedAttendees.map((p) => `${p.firstName} ${p.lastName}`);

  if (!endpoint) {
    await new Promise((resolve) => window.setTimeout(resolve, 750));
    return {
      ok: true,
      status: 'ok',
      mode: 'demo',
      submittedCount: cleanedAttendees.length,
      addedNames: formattedNames,
      duplicateNames: [],
    };
  }

  const body = JSON.stringify({
    submittedAt: new Date().toISOString(),
    graduateName: EVENT_CONFIG.graduate.fullName,
    message: payload.message.trim(),
    allowedGuests: payload.allowedGuests ?? cleanedAttendees.length,
    guestLabel: payload.guestLabel ?? '',
    attendees: cleanedAttendees,
  });

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body,
    });

    if (!response.ok && response.type !== 'opaque') {
      throw new Error(`HTTP ${response.status}`);
    }

    // Intenta leer el JSON que devuelve Apps Script para saber si hubo duplicados
    try {
      const json = (await response.json()) as {
        status?: 'ok' | 'duplicate' | 'partial' | 'error';
        added?: number;
        addedNames?: string[];
        duplicates?: string[];
        message?: string;
      };

      if (json.status === 'duplicate') {
        const dupList = Array.isArray(json.duplicates) ? json.duplicates : formattedNames;
        return {
          ok: false,
          status: 'duplicate',
          mode: 'google-sheets',
          submittedCount: 0,
          addedNames: [],
          duplicateNames: dupList,
          errorMessage:
            dupList.length === 1
              ? `${dupList[0]} ya confirmó su asistencia anteriormente.`
              : `Estas personas ya confirmaron su asistencia anteriormente: ${dupList.join(', ')}.`,
        };
      }

      if (json.status === 'partial') {
        const added = Array.isArray(json.addedNames) ? json.addedNames : [];
        const dupList = Array.isArray(json.duplicates) ? json.duplicates : [];
        return {
          ok: true,
          status: 'partial',
          mode: 'google-sheets',
          submittedCount: json.added ?? added.length,
          addedNames: added,
          duplicateNames: dupList,
        };
      }

      if (json.status === 'error') {
        return {
          ok: false,
          status: 'error',
          mode: 'google-sheets',
          submittedCount: 0,
          addedNames: [],
          duplicateNames: [],
          errorMessage:
            'No pudimos registrar la confirmación en la planilla. Intenta nuevamente.',
        };
      }

      const added = Array.isArray(json.addedNames) ? json.addedNames : formattedNames;
      return {
        ok: true,
        status: 'ok',
        mode: 'google-sheets',
        submittedCount: json.added ?? added.length,
        addedNames: added,
        duplicateNames: [],
      };
    } catch {
      // Si la respuesta fue opaca o sin JSON legible, asumimos envío completado
      return {
        ok: true,
        status: 'ok',
        mode: 'google-sheets',
        submittedCount: cleanedAttendees.length,
        addedNames: formattedNames,
        duplicateNames: [],
      };
    }
  } catch {
    try {
      await fetch(endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body,
      });

      return {
        ok: true,
        status: 'ok',
        mode: 'google-sheets',
        submittedCount: cleanedAttendees.length,
        addedNames: formattedNames,
        duplicateNames: [],
      };
    } catch {
      return {
        ok: false,
        status: 'error',
        mode: 'google-sheets',
        submittedCount: 0,
        addedNames: [],
        duplicateNames: [],
        errorMessage:
          'No pudimos conectar con la planilla en este momento. Intenta nuevamente en unos segundos.',
      };
    }
  }
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanPhone = EVENT_CONFIG.rsvp.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    customMessage?.trim() || EVENT_CONFIG.rsvp.confirmationMessage
  );
  return `https://wa.me/${cleanPhone}?text=${text}`;
}
