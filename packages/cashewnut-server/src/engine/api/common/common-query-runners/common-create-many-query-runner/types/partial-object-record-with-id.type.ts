import { type ObjectRecord } from 'cashewnut-shared/types';

export type PartialObjectRecordWithId = Partial<ObjectRecord> & { id: string };
