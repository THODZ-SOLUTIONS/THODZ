import { LOCALES } from '@/lib/i18n/config';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function Page() {
  return <main>THODZ</main>;
}
