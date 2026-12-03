import { expectTypeOf, test } from "vitest";
import { distance, getFullName } from "../src/02-object-params";

test("Q2: getFullName should take { first: string; last: string } (5 pts)", () => {
  expectTypeOf(getFullName).parameters.toEqualTypeOf<[{ first: string; last: string }]>();
  // @ts-expect-error missing last
  getFullName({ first: "Ada" });
});
test("Q2: distance should take two { x: number; y: number } points and return number (5 pts)", () => {
  expectTypeOf(distance).toBeCallableWith({ x: 0, y: 0 }, { x: 3, y: 4 });
  expectTypeOf(distance({ x: 0, y: 0 }, { x: 3, y: 4 })).toEqualTypeOf<number>();
  // @ts-expect-error x must be a number
  distance({ x: "0", y: 0 }, { x: 3, y: 4 });
});
