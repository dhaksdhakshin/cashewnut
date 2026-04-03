import {
  type CanActivate,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

import { NodeEnvironment } from 'src/engine/core-modules/cashewnut-config/interfaces/node-environment.interface';

import { CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

@Injectable()
export class DevelopmentGuard implements CanActivate {
  constructor(private readonly cashewnutConfigService: CashewnutConfigService) {}

  canActivate(): boolean {
    const nodeEnv = this.cashewnutConfigService.get('NODE_ENV');

    if (
      nodeEnv !== NodeEnvironment.DEVELOPMENT &&
      nodeEnv !== NodeEnvironment.TEST
    ) {
      throw new ForbiddenException(
        'This endpoint is only available in development or test environments',
      );
    }

    return true;
  }
}
