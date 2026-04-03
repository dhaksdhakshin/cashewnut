import { PassportStrategy } from '@nestjs/passport';

import { Strategy, type VerifyCallback } from 'passport-google-oauth20';

import { getGoogleApisOauthScopes } from 'src/engine/core-modules/auth/utils/get-google-apis-oauth-scopes';
import { type CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

export type GoogleAPIScopeConfig = {
  isCalendarEnabled?: boolean;
  isMessagingAliasFetchingEnabled?: boolean;
};

export abstract class GoogleAPIsOauthCommonStrategy extends PassportStrategy(
  Strategy,
  'google-apis',
) {
  constructor(
    cashewnutConfigService: CashewnutConfigService,
    isDraftEmailEnabled = false,
  ) {
    const scopes = getGoogleApisOauthScopes(isDraftEmailEnabled);

    super({
      clientID: cashewnutConfigService.get('AUTH_GOOGLE_CLIENT_ID'),
      clientSecret: cashewnutConfigService.get('AUTH_GOOGLE_CLIENT_SECRET'),
      callbackURL: cashewnutConfigService.get('AUTH_GOOGLE_APIS_CALLBACK_URL'),
      scope: scopes,
      passReqToCallback: true,
    });
  }

  abstract validate(
    request: Express.Request,
    accessToken: string,
    refreshToken: string,
    profile: unknown,
    done: VerifyCallback,
  ): Promise<void>;
}
