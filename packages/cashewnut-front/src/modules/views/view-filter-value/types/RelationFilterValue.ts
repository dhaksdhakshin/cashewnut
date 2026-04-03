import { type jsonRelationFilterValueSchema } from 'cashewnut-shared/utils';
import { type z } from 'zod';

export type RelationFilterValue = z.infer<typeof jsonRelationFilterValueSchema>;
