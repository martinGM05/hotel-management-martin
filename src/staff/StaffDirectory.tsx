import { directoryCopy } from './copy';
import { labels, type Locale, type StaffMember } from './directory';
import styles from './directory.module.css';

export type DirectoryProps = { people: readonly StaffMember[]; query: string; locale: Locale };

function StaffCard({ person, locale }: { person: StaffMember; locale: Locale }) {
  const copy = labels[locale];
  return <li className={styles.record}>
    <span aria-hidden="true" className={styles.initials}>{person.name.split(' ').map(part => part[0]).join('')}</span>
    <div><h3>{person.name}</h3><span>{copy.team[person.team]}</span></div>
    <span>{copy.shift[person.shift]}</span>
    <details><summary aria-label={directoryCopy[locale].assignment + ': ' + person.name}>{directoryCopy[locale].assignment}</summary><p>{copy.duty[person.duty]}</p></details>
  </li>;
}

export function StaffDirectory({ people, query, locale }: DirectoryProps) {
  const copy = directoryCopy[locale];
  const path = locale === 'es' ? '/preview' : '/en/preview';
  const suffix = query ? '?' + new URLSearchParams({ q: query }) : '';
  return <div className={styles.shell}>
    <a className={styles.skip} href="#directory">{copy.skip}</a>
    <header className={styles.bar}>
      <a href={locale === 'es' ? '/' : '/en'}>{copy.home}</a>
      <nav aria-label={copy.language}>
        <a href={'/preview' + suffix} lang="es" hrefLang="es" aria-current={locale === 'es' ? 'page' : undefined}>Español</a>
        <a href={'/en/preview' + suffix} lang="en" hrefLang="en" aria-current={locale === 'en' ? 'page' : undefined}>English</a>
      </nav>
    </header>
    <main id="directory" className={styles.main}>
      <p className={styles.preview}>{copy.preview}</p>
      <h1>{copy.title}</h1><p>{copy.intro}</p>
      <section aria-labelledby="team">
        <h2 id="team">{copy.section} <span className={styles.count}>{people.length}</span></h2>
        <form method="get" action={path} role="search">
          <label htmlFor="staff-search">{copy.name}</label>
          <div className={styles.controls}><input id="staff-search" name="q" type="search" defaultValue={query} maxLength={150} /><button>{copy.search}</button></div>
        </form>
        {query && <p><a href={path}>{copy.clear}</a></p>}
        {people.length ? <ul className={styles.roster}>{people.map(person => <StaffCard key={person.id} person={person} locale={locale} />)}</ul>
          : <div className={styles.empty}><h3>{copy.none}</h3><p>{copy.retry}</p></div>}
      </section>
    </main>
  </div>;
}
