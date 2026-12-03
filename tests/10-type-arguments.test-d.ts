import { expectTypeOf, test } from "vitest";
import { ids, lookup, names } from "../src/10-type-arguments";

test("Q10: ids should be a Set<number> (3 pts)", () => {
  expectTypeOf(ids).toEqualTypeOf<Set<number>>();
});
test("Q10: lookup should be a Map<string, number> (4 pts)", () => {
  expectTypeOf(lookup).toEqualTypeOf<Map<string, number>>();
});
test("Q10: names should be a string[] (3 pts)", () => {
  expectTypeOf(names).toEqualTypeOf<string[]>();
});
