import { expectTypeOf, test } from "vitest";
import { move, statusText } from "../src/06-constrained-values";

test("Q6: move should take only 'up' | 'down' | 'left' | 'right' (5 pts)", () => {
  expectTypeOf(move).parameters.toEqualTypeOf<["up" | "down" | "left" | "right"]>();
  // @ts-expect-error not a direction
  move("diagonal");
});
test("Q6: statusText should take only 200 | 404 | 500 (5 pts)", () => {
  expectTypeOf(statusText).parameters.toEqualTypeOf<[200 | 404 | 500]>();
  // @ts-expect-error not an allowed code
  statusText(418);
});
