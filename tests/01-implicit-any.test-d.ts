import { expectTypeOf, test } from "vitest";
import { addTwoNumbers } from "../src/01-implicit-any";

test("Q1: addTwoNumbers should take (a: number, b: number) (5 pts)", () => {
  expectTypeOf(addTwoNumbers).parameters.toEqualTypeOf<[number, number]>();
});
test("Q1: addTwoNumbers should reject string arguments (5 pts)", () => {
  // @ts-expect-error strings are not numbers
  addTwoNumbers("1", 2);
});
