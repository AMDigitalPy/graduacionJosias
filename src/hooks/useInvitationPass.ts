import { useMemo } from 'react';
import { EVENT_CONFIG } from '../config/eventConfig';

export interface InvitationPassInfo {
  /** Cantidad máxima de personas permitidas para esta invitación */
  allowedGuests: number;
  /** True si el enlace especificó explícitamente un cupo (?pases=, ?invitados=, ?cupos=, ?cantidad=) */
  hasExplicitLimit: boolean;
  /** Nombre opcional del invitado o familia (?para=Familia+Gomez) */
  guestLabel: string | null;
  /** True si se abrió el enlace con ?organizador=1 para generar enlaces por invitado */
  isHostToolOpen: boolean;
}

export function useInvitationPass(): InvitationPassInfo {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const maxCap = EVENT_CONFIG.rsvp.maxGuestsPerSubmission;

    const rawPass =
      params.get('pases') ??
      params.get('invitados') ??
      params.get('cupos') ??
      params.get('cantidad');

    let hasExplicitLimit = false;
    let allowedGuests = EVENT_CONFIG.rsvp.defaultAllowedGuests;

    if (rawPass !== null && rawPass.trim() !== '') {
      const parsed = Number.parseInt(rawPass, 10);
      if (Number.isFinite(parsed) && parsed >= 1) {
        hasExplicitLimit = true;
        allowedGuests = Math.min(maxCap, Math.max(1, parsed));
      }
    }

    const rawGuestLabel = params.get('para') ?? params.get('invitado');
    const guestLabel = rawGuestLabel?.trim() ? rawGuestLabel.trim().slice(0, 80) : null;

    const isHostToolOpen = params.get('organizador') === '1';

    return {
      allowedGuests,
      hasExplicitLimit,
      guestLabel,
      isHostToolOpen,
    };
  }, []);
}
