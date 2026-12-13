export function formatSuccess<T>(data: T, meta?: Record<string, unknown>) {
  return {
    status: "success",
    data,
    ...(meta ? { meta } : {})
  };
}

export function formatError(message: string, details?: unknown) {
  return {
    status: "error",
    message,
    ...(details ? { details } : {})
  };
}