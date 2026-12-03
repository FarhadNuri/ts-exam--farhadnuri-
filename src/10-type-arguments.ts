// TODO: Pass type arguments so these aren't unknown/any.
//   ids holds numbers, lookup maps names to numbers, names holds strings.
export function createList<T>(): T[] {
  return [];
}

export const ids = new Set();
export const lookup = new Map();
export const names = createList();
