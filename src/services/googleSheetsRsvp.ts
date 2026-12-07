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

export interface RsvpSubmissionResult {
  ok: boolean;
  mode: 'google-sheets' | 'demo';
  submittedCount: number;
  errorMessage?: string;
}

/**
 * Envía los participantes confirmados directamente a Google Sheets a través
 * de un Google Apps Script Web App sin requerir backend ni base de datos.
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
      mode: endpoint ? 'google-sheets' : 'demo',
      submittedCount: 0,
      errorMessage: 'Por favor, ingresa al menos un nombre y apellido.',
    };
  }

  if (!endpoint) {
    await new Promise((resolve) => window.setTimeout(resolve, 750));
    return {
      ok: true,
      mode: 'demo',
      submittedCount: cleanedAttendees.length,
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

    return {
      ok: true,
      mode: 'google-sheets',
      submittedCount: cleanedAttendees.length,
    };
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
        mode: 'google-sheets',
        submittedCount: cleanedAttendees.length,
      };
    } catch {
      return {
        ok: false,
        mode: 'google-sheets',
        submittedCount: 0,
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
