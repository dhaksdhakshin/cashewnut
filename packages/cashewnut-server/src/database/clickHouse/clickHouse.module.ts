import { Module } from '@nestjs/common';

import { CashewnutConfigModule } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.module';

import { ClickHouseService } from './clickHouse.service';

@Module({
  imports: [CashewnutConfigModule],
  providers: [ClickHouseService],
  exports: [ClickHouseService],
})
export class ClickHouseModule {}
