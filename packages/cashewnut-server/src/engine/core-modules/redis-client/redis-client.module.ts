import { Global, Module } from '@nestjs/common';

import { RedisClientService } from 'src/engine/core-modules/redis-client/redis-client.service';
import { CashewnutConfigModule } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.module';

@Global()
@Module({
  imports: [CashewnutConfigModule],
  providers: [RedisClientService],
  exports: [RedisClientService],
})
export class RedisClientModule {}
