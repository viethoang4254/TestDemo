import type { ApiErrorResponse } from '@/shared/types';

export const getApiErrorMessage = (error: unknown, fallback: string) => {
  const data = (error as { response?: { data?: ApiErrorResponse } })?.response?.data;
  return data?.message || data?.error || fallback;
};
