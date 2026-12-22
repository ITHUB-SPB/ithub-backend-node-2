export interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ErrorResponse {
  success: false;
  error: {
    message: string;
    details?: unknown;
  };
}

export function formatSuccess<T>(data: T, meta?: Record<string, unknown>): SuccessResponse<T> {
  return meta ? { success: true, data, meta } : { success: true, data };
}

export function formatError(message: string, details?: unknown): ErrorResponse {
  return details !== undefined
    ? { success: false, error: { message, details } }
    : { success: false, error: { message } };
}