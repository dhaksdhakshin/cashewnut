import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';

import { type Request } from 'express';
import { Strategy, type Profile as GithubProfile } from 'passport-github2';
import { type APP_LOCALES } from 'cashewnut-shared/translations';
import { parseJson } from 'cashewnut-shared/utils';

import {
  AuthException,
  AuthExceptionCode,
} from 'src/engine/core-modules/auth/auth.exception';
import { type SocialSSOSignInUpActionType } from 'src/engine/core-modules/auth/types/signInUp.type';
import { type SocialSSOState } from 'src/engine/core-modules/auth/types/social-sso-state.type';
import { CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

export type GithubRequest = Omit<
  Request,
  'user' | 'workspace' | 'workspaceMetadataVersion'
> & {
  user: {
    firstName?: string | null;
    lastName?: string | null;
    email: string;
    picture: string | null;
    locale?: keyof typeof APP_LOCALES | null;
    workspaceInviteHash?: string;
    workspacePersonalInviteToken?: string;
    action: SocialSSOSignInUpActionType;
    workspaceId?: string;
    billingCheckoutSessionState?: string;
  };
};

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(cashewnutConfigService: CashewnutConfigService) {
    super({
      clientID: cashewnutConfigService.get('AUTH_GITHUB_CLIENT_ID'),
      clientSecret: cashewnutConfigService.get('AUTH_GITHUB_CLIENT_SECRET'),
      callbackURL: cashewnutConfigService.get('AUTH_GITHUB_CALLBACK_URL'),
      scope: ['user:email'],
      passReqToCallback: true,
    });
  }

  // oxlint-disable-next-line @typescripttypescript/no-explicit-any
  authenticate(req: Request, options: any) {
    options = {
      ...options,
      state: JSON.stringify({
        workspaceInviteHash: req.query.workspaceInviteHash,
        workspaceId: req.params.workspaceId,
        billingCheckoutSessionState: req.query.billingCheckoutSessionState,
        workspacePersonalInviteToken: req.query.workspacePersonalInviteToken,
        action: req.query.action,
        locale: req.query.locale,
      }),
    };

    return super.authenticate(req, options);
  }

  async validate(
    request: GithubRequest,
    _accessToken: string,
    _refreshToken: string,
    profile: GithubProfile,
    done: (err: Error | null, user?: GithubRequest['user']) => void,
  ): Promise<void> {
    const { displayName, emails, photos } = profile;
    const state = parseJson<SocialSSOState>(request.query.state as string);

    const primaryEmail = emails?.find(
      (email: { value: string; verified?: boolean }) => email.value,
    )?.value;

    if (!primaryEmail) {
      throw new AuthException(
        'No email found from GitHub profile',
        AuthExceptionCode.INVALID_INPUT,
      );
    }

    // GitHub displayName can be a full name or username
    const nameParts = displayName?.split(' ') ?? [];
    const firstName = nameParts[0] ?? null;
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : null;

    const user: GithubRequest['user'] = {
      email: primaryEmail,
      firstName,
      lastName,
      picture: photos?.[0]?.value ?? null,
      workspaceInviteHash: state?.workspaceInviteHash,
      workspacePersonalInviteToken: state?.workspacePersonalInviteToken,
      workspaceId: state?.workspaceId,
      billingCheckoutSessionState: state?.billingCheckoutSessionState,
      action: state?.action ?? 'list-available-workspaces',
      locale: state?.locale,
    };

    done(null, user);
  }
}
