export const formatSuccess = <T>(data: T) => ({ success: true, data })
export const formatError = (error: string) => ({ success: false, error })
