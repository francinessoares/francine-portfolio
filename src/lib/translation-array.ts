export function translationArray(value: unknown): string[] {
  if (
    !Array.isArray(value) ||
    !value.every((item): item is string => typeof item === "string")
  ) {
    throw new TypeError("Expected a localized list of strings.");
  }

  return value;
}
