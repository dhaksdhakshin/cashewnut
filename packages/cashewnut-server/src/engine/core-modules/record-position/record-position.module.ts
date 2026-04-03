import { Module } from '@nestjs/common';

import { CashewnutORMModule } from 'src/engine/cashewnut-orm/cashewnut-orm.module';

import { RecordPositionService } from './services/record-position.service';

@Module({
  imports: [CashewnutORMModule],
  providers: [RecordPositionService],
  exports: [RecordPositionService],
})
export class RecordPositionModule {}
