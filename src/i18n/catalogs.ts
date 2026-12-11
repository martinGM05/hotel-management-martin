type WorkspaceCopy = {
  name: string;
  heading: string;
  description: string;
  navigation: string;
};

export const catalogs = {
  es: {
    name: 'Recepción',
    heading: 'Espacio de trabajo del hotel',
    description: 'Consulta una muestra del directorio con personal ficticio.',
    navigation: 'Idioma',
  },
  en: {
    name: 'Front desk',
    heading: 'Hotel workspace',
    description: 'Explore a sample directory with fictional staff.',
    navigation: 'Language',
  },
} satisfies Record<'es' | 'en', WorkspaceCopy>;

export function localeForPath(path?: string[]): keyof typeof catalogs | null {
  if (!path?.length) return 'es';
  return path.length === 1 && path[0] === 'en' ? 'en' : null;
}
