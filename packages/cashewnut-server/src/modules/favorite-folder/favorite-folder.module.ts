import { Module } from '@nestjs/common';

import { CashewnutORMModule } from 'src/engine/cashewnut-orm/cashewnut-orm.module';
import { FavoriteFolderDeletionListener } from 'src/modules/favorite-folder/listeners/favorite-folder.listener';

@Module({
  imports: [CashewnutORMModule],
  providers: [FavoriteFolderDeletionListener],
})
export class FavoriteFolderModule {}
