import { notFound } from 'next/navigation';
import { catalogs, localeForPath } from '../../src/i18n/catalogs';
import { StaffDirectory } from '../../src/staff/StaffDirectory';
import { findStaff, previewLocale } from '../../src/staff/directory';
import { directoryCopy } from '../../src/staff/copy';
import styles from './workspace.module.css';

export const dynamic = 'force-dynamic';

export default async function Workspace({ params, searchParams }: { params: Promise<{ path?: string[] }>; searchParams: Promise<{ q?: string | string[] }> }) {
  const { path } = await params;
  const preview = previewLocale(path);
  if (preview) {
    const { q } = await searchParams;
    const query = typeof q === 'string' ? q.trim() : '';
    return <StaffDirectory people={findStaff(query, preview)} query={query} locale={preview} />;
  }
  const locale = localeForPath(path);
  if (!locale) notFound();
  const copy = catalogs[locale];

  return (
    <div className={styles.shell}>
      <header className={styles.bar}>
        <strong>{copy.name}</strong>
        <nav aria-label={copy.navigation}>
          <a href="/" lang="es" hrefLang="es" aria-current={locale === 'es' ? 'page' : undefined}>Español</a>
          <a href="/en" lang="en" hrefLang="en" aria-current={locale === 'en' ? 'page' : undefined}>English</a>
        </nav>
      </header>
      <main className={styles.content}>
        <h1>{copy.heading}</h1>
        <p>{copy.description}</p>
        <a href={locale === 'es' ? '/preview' : '/en/preview'}>{directoryCopy[locale].title}</a>
      </main>
    </div>
  );
}
