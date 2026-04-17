import { isAxiosError } from 'axios';
import type { ProblemDetails } from '@/types';

export function parseErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) return 'An unexpected error occurred.';

  const status = error.response?.status;
  const data = error.response?.data as ProblemDetails | undefined;

  if (!status) return 'Could not reach the server. Check your connection.';

  switch (status) {
    case 400: {
      if (data?.errors) {
        const first = Object.values(data.errors).flat()[0];
        return first ?? data.detail ?? 'Invalid request.';
      }
      return data?.detail ?? 'Invalid request.';
    }
    case 401:
      return 'You are not authorized. Please log in again.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return data?.detail ?? 'The requested resource was not found.';
    case 409:
      return data?.detail ?? 'This invoice was already imported.';
    default:
      if (status >= 500) return 'A server error occurred. Please try again later.';
      return data?.detail ?? data?.title ?? 'An unexpected error occurred.';
  }
}
