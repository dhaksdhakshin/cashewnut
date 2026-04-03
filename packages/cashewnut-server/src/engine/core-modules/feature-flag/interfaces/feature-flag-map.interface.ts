import { type FeatureFlagKey } from 'cashewnut-shared/types';

export type FeatureFlagMap = Record<`${FeatureFlagKey}`, boolean>;
