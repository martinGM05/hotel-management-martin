export type Locale = 'es' | 'en';

type Team = 'reception' | 'housekeeping' | 'maintenance';
type Shift = 'morning' | 'afternoon' | 'night';
type Duty = 'arrivals' | 'rooms' | 'building' | 'nightDesk' | 'turnover';
export type StaffMember = Readonly<{ id: string; name: string; team: Team; shift: Shift; duty: Duty }>;

type Labels = { team: Record<Team, string>; shift: Record<Shift, string>; duty: Record<Duty, string> };
export const labels = {
  es: {
    team: { reception: 'Recepción', housekeeping: 'Limpieza', maintenance: 'Mantenimiento' },
    shift: { morning: 'Turno de mañana', afternoon: 'Turno de tarde', night: 'Turno de noche' },
    duty: { arrivals: 'Recepción de llegadas', rooms: 'Inspección de habitaciones', building: 'Revisión del edificio', nightDesk: 'Recepción nocturna', turnover: 'Preparación de habitaciones' },
  },
  en: {
    team: { reception: 'Reception', housekeeping: 'Housekeeping', maintenance: 'Maintenance' },
    shift: { morning: 'Morning shift', afternoon: 'Afternoon shift', night: 'Night shift' },
    duty: { arrivals: 'Arrivals desk', rooms: 'Room inspections', building: 'Building checks', nightDesk: 'Night desk', turnover: 'Turnover coordination' },
  },
} satisfies Record<Locale, Labels>;

// Synthetic design fixtures, never an account store or a permissions model.
const staff: readonly StaffMember[] = [
  { id: 'st-01', name: 'Inés Torres', team: 'reception', shift: 'morning', duty: 'arrivals' },
  { id: 'st-02', name: 'Elliot Reed', team: 'housekeeping', shift: 'morning', duty: 'rooms' },
  { id: 'st-03', name: 'Maya Chen', team: 'maintenance', shift: 'afternoon', duty: 'building' },
  { id: 'st-04', name: 'Noah Brooks', team: 'reception', shift: 'night', duty: 'nightDesk' },
  { id: 'st-05', name: 'Amara Bell', team: 'housekeeping', shift: 'afternoon', duty: 'turnover' },
];

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function findStaff(query: unknown, locale: Locale = 'es'): readonly StaffMember[] {
  const term = typeof query === 'string' ? normalize(query) : '';
  return staff.filter(person => [person.name, labels[locale].team[person.team], person.team]
    .some(value => normalize(value).includes(term)));
}

export function previewLocale(path?: string[]): Locale | null {
  if (path?.length === 1 && path[0] === 'preview') return 'es';
  if (path?.length === 2 && path[0] === 'en' && path[1] === 'preview') return 'en';
  return null;
}
