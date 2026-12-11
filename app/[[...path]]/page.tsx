import { notFound } from 'next/navigation';
import { catalogs, localeForPath } from '../../src/i18n/catalogs';
import styles from './workspace.module.css';

export const dynamic = 'force-dynamic';

export default async function Workspace({ params }: { params: Promise<{ path?: string[] }> }) {
  const locale = localeForPath((await params).path);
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
      </main>
    </div>
  );
}
