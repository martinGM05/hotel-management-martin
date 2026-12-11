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
    description: 'El directorio del personal todavía no está disponible.',
    navigation: 'Idioma',
  },
  en: {
    name: 'Front desk',
    heading: 'Hotel workspace',
    description: 'The staff directory is not available yet.',
    navigation: 'Language',
  },
} satisfies Record<'es' | 'en', WorkspaceCopy>;

export function localeForPath(path?: string[]): keyof typeof catalogs | null {
  if (!path?.length) return 'es';
  return path.length === 1 && path[0] === 'en' ? 'en' : null;
}
