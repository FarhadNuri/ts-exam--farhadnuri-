import { expectTypeOf, test } from "vitest";
import { getLabel, parseAge } from "../src/08-return-types";

test("Q8: getLabel should return string (5 pts)", () => {
  expectTypeOf(getLabel).returns.toEqualTypeOf<string>();
});
test("Q8: parseAge should return { ok: true; value: number } | { ok: false; error: string } (5 pts)", () => {
  expectTypeOf(parseAge).returns.toEqualTypeOf<
    { ok: true; value: number } | { ok: false; error: string }
  >();
});
