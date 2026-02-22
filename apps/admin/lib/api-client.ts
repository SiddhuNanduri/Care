import { ApiErrorResponse, ApiSuccessResponse } from '@care/shared';

import { env } from './env';

export async function apiGet<T>(path: string): Promise<ApiSuccessResponse<T> | ApiErrorResponse> {
  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return (await response.json()) as ApiSuccessResponse<T> | ApiErrorResponse;
}
