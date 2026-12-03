import { expectTypeOf, test } from "vitest";
import { getNames, rowLengths, sum } from "../src/07-arrays";

test("Q7: sum should take number[] (3 pts)", () => {
  expectTypeOf(sum).parameters.toEqualTypeOf<[number[]]>();
});
test("Q7: getNames should take { name: string }[] and return string[] (4 pts)", () => {
  expectTypeOf(getNames).parameters.toEqualTypeOf<[{ name: string }[]]>();
  expectTypeOf(getNames([{ name: "Ada" }])).toEqualTypeOf<string[]>();
});
test("Q7: rowLengths should take number[][] (3 pts)", () => {
  expectTypeOf(rowLengths).parameters.toEqualTypeOf<[number[][]]>();
});
