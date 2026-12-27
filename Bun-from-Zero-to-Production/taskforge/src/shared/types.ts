export interface Project {
  id: number;
  name: string;
}

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

export function cleanText(
  value: unknown,
  max: number,
): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length >= 1 && text.length <= max
    ? text
    : null;
}

export const LIMITS = {
  title: 120,
  projectName: 60,
  passwordMin: 15,
  passwordMax: 200,
} as const;
