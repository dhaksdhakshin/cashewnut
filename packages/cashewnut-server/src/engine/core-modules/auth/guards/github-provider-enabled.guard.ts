import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
} from '@nestjs/common';

import {
  AuthException,
  AuthExceptionCode,
} from 'src/engine/core-modules/auth/auth.exception';
import { GithubStrategy } from 'src/engine/core-modules/auth/strategies/github.auth.strategy';
import { GuardRedirectService } from 'src/engine/core-modules/guard-redirect/services/guard-redirect.service';
import { CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

@Injectable()
export class GithubProviderEnabledGuard implements CanActivate {
  constructor(
    private readonly cashewnutConfigService: CashewnutConfigService,
    private readonly guardRedirectService: GuardRedirectService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    try {
      if (!this.cashewnutConfigService.get('AUTH_GITHUB_ENABLED')) {
        throw new AuthException(
          'GitHub auth is not enabled',
          AuthExceptionCode.GITHUB_API_AUTH_DISABLED,
        );
      }

      new GithubStrategy(this.cashewnutConfigService);

      return true;
    } catch (err) {
      this.guardRedirectService.dispatchErrorFromGuard(
        context,
        err,
        this.guardRedirectService.getSubdomainAndCustomDomainFromContext(
          context,
        ),
      );

      return false;
    }
  }
}
