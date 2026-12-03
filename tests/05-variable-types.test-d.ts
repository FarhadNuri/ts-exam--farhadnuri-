import { expectTypeOf, test } from "vitest";
import { inventory, userId } from "../src/05-variable-types";

test("Q5: userId should have type string | number (5 pts)", () => {
  expectTypeOf(userId).toEqualTypeOf<string | number>();
});
test("Q5: inventory should have type Record<string, number> (5 pts)", () => {
  inventory.bananas = 7;
  // @ts-expect-error quantities are numbers
  inventory.cherries = "lots";
  expectTypeOf(inventory).toEqualTypeOf<Record<string, number>>();
});
