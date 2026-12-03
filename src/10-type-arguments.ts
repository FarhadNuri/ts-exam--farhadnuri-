// TODO: Pass type arguments so these aren't unknown/any.
//   ids holds numbers, lookup maps names to numbers, names holds strings.
export function createList<T>(): T[] {
  return [];
}

export const ids = new Set<number>();
export const lookup = new Map<string, number>();
export const names = createList<string>();
