const values = new Map<string, unknown>();

export function setItem<T>(name: string, value: T): void {
  if (value === undefined) throw new Error(`Cannot store undefined value for item "${name}".`);
  values.set(name, value);
}

export function getItem<T>(name: string): T {
  if (!values.has(name)) throw new Error(`Missing item "${name}".`);
  return values.get(name) as T;
}

export function clearItems(): void {
  values.clear();
}
