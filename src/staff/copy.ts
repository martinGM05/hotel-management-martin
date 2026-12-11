import type { Locale } from './directory';

const spanish = {
  title: 'Directorio del personal', section: 'Equipo', skip: 'Ir al directorio',
  intro: 'Busca por nombre o departamento para consultar turnos y asignaciones.',
  name: 'Nombre o departamento', search: 'Buscar', clear: 'Borrar búsqueda', assignment: 'Asignación',
  none: 'No hay coincidencias', retry: 'Prueba con otro nombre o departamento.',
  preview: 'Vista previa · Personal ficticio', language: 'Idioma', home: 'Recepción',
};
export const directoryCopy = {
  es: spanish,
  en: {
    title: 'Staff directory', section: 'Team members', skip: 'Skip to directory',
    intro: 'Search by name or department to see shifts and assignments.',
    name: 'Name or department', search: 'Search', clear: 'Clear search', assignment: 'Assignment',
    none: 'No matching staff', retry: 'Try a different name or department.',
    preview: 'Design preview · Fictional staff', language: 'Language', home: 'Front desk',
  },
} satisfies Record<Locale, Record<keyof typeof spanish, string>>;
