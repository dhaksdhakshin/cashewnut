import {
  LoggerDriverType,
  type LoggerModuleOptions,
} from 'src/engine/core-modules/logger/interfaces';
import { type CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';

/**
 * Logger Module factory
 * @returns LoggerModuleOptions
 * @param cashewnutConfigService
 */
export const loggerModuleFactory = async (
  cashewnutConfigService: CashewnutConfigService,
): Promise<LoggerModuleOptions> => {
  const driverType = cashewnutConfigService.get('LOGGER_DRIVER');
  const logLevels = cashewnutConfigService.get('LOG_LEVELS');

  switch (driverType) {
    case LoggerDriverType.CONSOLE: {
      return {
        type: LoggerDriverType.CONSOLE,
        logLevels: logLevels,
      };
    }
    default:
      throw new Error(
        `Invalid logger driver type (${driverType}), check your .env file`,
      );
  }
};
