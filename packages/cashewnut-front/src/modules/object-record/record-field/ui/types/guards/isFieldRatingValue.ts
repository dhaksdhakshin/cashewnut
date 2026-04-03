import { RATING_VALUES } from 'cashewnut-shared/constants';
import { type FieldRatingValue } from 'cashewnut-shared/types';

export const isFieldRatingValue = (
  fieldValue: unknown,
): fieldValue is FieldRatingValue =>
  RATING_VALUES.includes(fieldValue as NonNullable<FieldRatingValue>);
