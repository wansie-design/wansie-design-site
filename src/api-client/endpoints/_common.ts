export function handleError(error: unknown) {
  if (error instanceof Error) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.log(error.message);
    }
  }
}
