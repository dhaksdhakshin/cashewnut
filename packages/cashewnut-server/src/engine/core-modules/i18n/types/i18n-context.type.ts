import { type APP_LOCALES } from 'cashewnut-shared/translations';
export type I18nContext = {
  req: {
    locale: keyof typeof APP_LOCALES;
  };
};
