/**
 * Logique partagée pour le statut "Ouvert / Fermé" en temps réel.
 * Calculée côté client (le site est 100% statique) dans le fuseau horaire
 * du magasin, indépendamment du fuseau horaire du visiteur.
 */

export type DayHours = { open: string; close: string } | null;

export interface OpeningHoursMap {
  lundi: DayHours;
  mardi: DayHours;
  mercredi: DayHours;
  jeudi: DayHours;
  vendredi: DayHours;
  samedi: DayHours;
  dimanche: DayHours;
}

export const DAY_KEYS: (keyof OpeningHoursMap)[] = [
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
  'dimanche',
];

export interface NowInTz {
  dayIndex: number; // 0 = lundi ... 6 = dimanche
  minutes: number; // minutes depuis minuit
}

/** Retourne le jour de la semaine et l'heure actuelle dans le fuseau horaire donné. */
export function getNowInTimezone(timezone: string): NowInTz {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('fr-FR', {
    timeZone: timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map: Record<string, string> = {};
  for (const part of parts) map[part.type] = part.value;

  const weekdayToIndex: Record<string, number> = {
    lun: 0,
    mar: 1,
    mer: 2,
    jeu: 3,
    ven: 4,
    sam: 5,
    dim: 6,
  };

  const weekdayKey = (map.weekday || '').toLowerCase().replace('.', '').slice(0, 3);
  const dayIndex = weekdayToIndex[weekdayKey] ?? 0;
  const hour = parseInt(map.hour ?? '0', 10);
  const minute = parseInt(map.minute ?? '0', 10);

  return { dayIndex, minutes: hour * 60 + minute };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export interface StatusResult {
  isOpen: boolean;
  label: string; // "Ouvert" | "Fermé"
  detail: string; // ex: "Ferme à 19h00" | "Ouvre demain à 8h00"
  todayIndex: number;
}

/** Calcule le statut Ouvert/Fermé + un message d'aide ("Ferme à…", "Ouvre…"). */
export function computeStatus(hours: OpeningHoursMap, timezone: string): StatusResult {
  const { dayIndex, minutes } = getNowInTimezone(timezone);
  const todayKey = DAY_KEYS[dayIndex];
  const today = hours[todayKey];

  const fmt = (hhmm: string) => hhmm.replace(':', 'h').replace(/h00$/, 'h');

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return {
      isOpen: true,
      label: 'Ouvert',
      detail: `Ferme à ${fmt(today.close)}`,
      todayIndex: dayIndex,
    };
  }

  // Cherche la prochaine ouverture (aujourd'hui plus tard, ou un jour suivant)
  if (today && minutes < toMinutes(today.open)) {
    return {
      isOpen: false,
      label: 'Fermé',
      detail: `Ouvre aujourd'hui à ${fmt(today.open)}`,
      todayIndex: dayIndex,
    };
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIndex = (dayIndex + offset) % 7;
    const nextDay = hours[DAY_KEYS[nextIndex]];
    if (nextDay) {
      const when = offset === 1 ? 'demain' : `${capitalize(DAY_KEYS[nextIndex])}`;
      return {
        isOpen: false,
        label: 'Fermé',
        detail: `Ouvre ${when} à ${fmt(nextDay.open)}`,
        todayIndex: dayIndex,
      };
    }
  }

  return { isOpen: false, label: 'Fermé', detail: 'Horaires non disponibles', todayIndex: dayIndex };
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
