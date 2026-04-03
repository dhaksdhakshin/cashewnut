import {
  type CaptchaDriverOptions,
  type CaptchaModuleOptions,
} from 'src/engine/core-modules/captcha/interfaces';
import { type CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

export const captchaModuleFactory = (
  cashewnutConfigService: CashewnutConfigService,
): CaptchaModuleOptions | undefined => {
  const driver = cashewnutConfigService.get('CAPTCHA_DRIVER');
  const siteKey = cashewnutConfigService.get('CAPTCHA_SITE_KEY');
  const secretKey = cashewnutConfigService.get('CAPTCHA_SECRET_KEY');

  if (!driver) {
    return;
  }

  if (!siteKey || !secretKey) {
    throw new Error('Captcha driver requires site key and secret key');
  }

  const captchaOptions: CaptchaDriverOptions = {
    siteKey,
    secretKey,
  };

  return {
    type: driver,
    options: captchaOptions,
  };
};
