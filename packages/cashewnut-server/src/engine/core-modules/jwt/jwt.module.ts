import { Module } from '@nestjs/common';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';

import { JwtWrapperService } from 'src/engine/core-modules/jwt/services/jwt-wrapper.service';
import { CashewnutConfigModule } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.module';
import { CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

const InternalJwtModule = NestJwtModule.registerAsync({
  useFactory: async (cashewnutConfigService: CashewnutConfigService) => {
    return {
      secret: cashewnutConfigService.get('APP_SECRET'),
      signOptions: {
        algorithm: 'HS256',
        expiresIn: cashewnutConfigService.get('ACCESS_TOKEN_EXPIRES_IN'),
      },
      verifyOptions: {
        algorithms: ['HS256'],
      },
    };
  },
  inject: [CashewnutConfigService],
});

@Module({
  imports: [InternalJwtModule, CashewnutConfigModule],
  controllers: [],
  providers: [JwtWrapperService],
  exports: [JwtWrapperService],
})
export class JwtModule {}
