import { expectTypeOf, test } from "vitest";
import { delay, fetchUser, loadUsers } from "../src/09-promises";

type User = { id: number; name: string };

test("Q9: delay should return Promise<void> (3 pts)", () => {
  expectTypeOf(delay).returns.toEqualTypeOf<Promise<void>>();
});
test("Q9: fetchUser should return Promise<User> (4 pts)", () => {
  expectTypeOf(fetchUser).returns.toEqualTypeOf<Promise<User>>();
});
test("Q9: loadUsers should return Promise<User[]> (3 pts)", () => {
  expectTypeOf(loadUsers).returns.toEqualTypeOf<Promise<User[]>>();
});
