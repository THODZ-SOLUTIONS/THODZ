// Replaces {name} placeholders in a dictionary string.
export const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
