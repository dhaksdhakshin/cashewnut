import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import {
  ConfigVariables,
  validate,
} from 'src/engine/core-modules/cashewnut-config/config-variables';
import { CONFIG_VARIABLES_INSTANCE_TOKEN } from 'src/engine/core-modules/cashewnut-config/constants/config-variables-instance-tokens.constants';
import { EnvironmentConfigDriver } from 'src/engine/core-modules/cashewnut-config/drivers/environment-config.driver';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      validate,
      envFilePath: process.env.NODE_ENV === 'test' ? '.env.test' : '.env',
    }),
  ],
  providers: [
    EnvironmentConfigDriver,
    {
      provide: CONFIG_VARIABLES_INSTANCE_TOKEN,
      useValue: new ConfigVariables(),
    },
  ],
  exports: [EnvironmentConfigDriver],
})
export class EnvironmentModule {}
