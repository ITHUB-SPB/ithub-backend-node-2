export function formatSuccess(data: any) {
  return {
    status: "success",
    data: data
  };
}

export function formatError(message: string) {
  return {
    status: "error",
    message: message
  };
}