// TODO: userId starts as text but is later switched to a number. Allow both.
// TODO: inventory maps any item name to a quantity.
//       Hint: Record<KeyType, ValueType> describes an object like this.

export type customType = string | number;

export let userId: customType = "abc123";

export const switchToNumeric = () => {
  userId = 42;
};

export const inventory:Record<string, number> = {};
inventory.apples = 5;
inventory.pears = 3;
