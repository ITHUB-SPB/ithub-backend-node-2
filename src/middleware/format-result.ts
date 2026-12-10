export const formatSuccess = (data: unknown) => ({ success: true, data })
export const formatError = (message: string) => ({ success: false, error: message })