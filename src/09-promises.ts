// TODO: Define a User type (id: number, name: string) and fix the return types.
//   delay resolves with nothing; fetchUser resolves with one User;
//   loadUsers resolves with a list of Users.
export const delay = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const fetchUser = async (id: number) => {
  const res = await fetch(`https://example.com/users/${id}`);
  return res.json();
};

export const loadUsers = async () => {
  const res = await fetch("https://example.com/users");
  return res.json();
};
