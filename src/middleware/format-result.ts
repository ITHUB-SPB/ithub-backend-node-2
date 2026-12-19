export function formatSuccess(data: unknown) {
  return { data, error: null }
}

export function formatError(message: string, details: unknown = []) {
  return { data: null, error: { message, details } }
}
