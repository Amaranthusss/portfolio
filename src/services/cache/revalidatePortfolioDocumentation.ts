import { revalidateCacheTag } from '@/lib/revalidateCaches/_revalidateCacheTag';
import { isPayloadSeed } from '@/lib/revalidateCaches/_isPayloadSeed';

import type { GlobalAfterChangeHook } from 'payload';

import { CacheName } from '@/constants/CacheName';

export const revalidatePortfolioDocumentation: GlobalAfterChangeHook = () => {
  if (isPayloadSeed()) return;
  revalidateCacheTag(CacheName.PortfolioDocumentation);
};
