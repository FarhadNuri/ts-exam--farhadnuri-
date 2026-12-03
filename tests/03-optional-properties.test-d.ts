import { expectTypeOf, test } from "vitest";
import { describeAccount, formatUser } from "../src/03-optional-properties";

test("Q3: formatUser should take { first: string; nickname?: string } (5 pts)", () => {
  formatUser({ first: "Ada" });
  formatUser({ first: "Ada", nickname: "Countess" });
  // @ts-expect-error first is required
  formatUser({});
  // @ts-expect-error nickname must be a string
  formatUser({ first: "Ada", nickname: 1 });
});
test("Q3: describeAccount should take { username: string; email?: string; age?: number } (5 pts)", () => {
  expectTypeOf(describeAccount).parameters.toEqualTypeOf<[{ username: string; email?: string; age?: number }]>();
  // @ts-expect-error username is required
  describeAccount({ email: "ada@example.com" });
});
