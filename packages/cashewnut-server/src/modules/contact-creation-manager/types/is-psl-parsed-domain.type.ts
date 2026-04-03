import { type ParsedDomain, type parse } from 'psl';
import { isDefined } from 'cashewnut-shared/utils';

export const isParsedDomain = (
  result: ReturnType<typeof parse>,
): result is ParsedDomain =>
  !isDefined(result.error) &&
  Object.prototype.hasOwnProperty.call(result, 'sld');
