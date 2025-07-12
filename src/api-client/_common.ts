export function handleError(error: unknown) {
  if (error instanceof Error) {
    if (process.env.NODE_ENV !== "production") {
      console.log(error.message);
    }
  }
}
