import { expectTypeOf, test } from "vitest";
import { greetPerson, power } from "../src/04-optional-parameters";

test("Q4: power should be callable as power(base: number, exponent?: number) (5 pts)", () => {
  expectTypeOf(power(2)).toEqualTypeOf<number>();
  power(2, 3);
  // @ts-expect-error exponent must be a number
  power(2, "3");
});
test("Q4: greetPerson should be callable as greetPerson(name: string, greeting?: string) (5 pts)", () => {
  greetPerson("Ada");
  greetPerson("Ada", "Hi");
  // @ts-expect-error name is required
  greetPerson();
  // @ts-expect-error greeting must be a string
  greetPerson("Ada", 1);
});
