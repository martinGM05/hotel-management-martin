import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { catalogs, localeForPath } from '../../src/i18n/catalogs';
import { previewLocale } from '../../src/staff/directory';
import { directoryCopy } from '../../src/staff/copy';
import '../globals.css';

type RouteProps = { params: Promise<{ path?: string[] }> };

export async function generateMetadata({ params }: RouteProps) {
  const { path } = await params;
  const preview = previewLocale(path);
  const locale = preview ?? localeForPath(path);
  if (preview) return { title: directoryCopy[preview].title, robots: { index: false, follow: false } };
  return { title: locale ? catalogs[locale].heading : '404' };
}

export default async function RootLayout({ children, params }: RouteProps & { children: ReactNode }) {
  const { path } = await params;
  const locale = previewLocale(path) ?? localeForPath(path);
  if (!locale) notFound();
  return <html lang={locale}><body>{children}</body></html>;
}
