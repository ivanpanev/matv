import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

// Only Bulgarian is supported
export const locales = ['bg'] as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async () => {
  const locale = 'bg';

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
