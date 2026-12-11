import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { catalogs, localeForPath } from '../../src/i18n/catalogs';
import '../globals.css';

type RouteProps = { params: Promise<{ path?: string[] }> };

export async function generateMetadata({ params }: RouteProps) {
  const locale = localeForPath((await params).path);
  return { title: locale ? catalogs[locale].heading : '404' };
}

export default async function RootLayout({ children, params }: RouteProps & { children: ReactNode }) {
  const locale = localeForPath((await params).path);
  if (!locale) notFound();
  return <html lang={locale}><body>{children}</body></html>;
}
