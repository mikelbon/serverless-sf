export const parseStepFunctionError = (event: any) => {
  try {
    const cause = JSON.parse(event.error?.Cause ?? '{}');
    return JSON.parse(cause.errorMessage ?? '{}');
  } catch {
    return null;
  }
};