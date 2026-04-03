import { z } from 'zod';

import { CurrencyCode } from 'cashewnut-shared/constants';

export const currencyCodeSchema = z.enum(CurrencyCode);
