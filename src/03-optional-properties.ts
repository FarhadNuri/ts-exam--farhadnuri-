// TODO: formatUser receives a user who always has a first name and may have a nickname.
// TODO: describeAccount receives an account that always has a username;
//       the email and age may be missing.
export const formatUser = (user:{first: string; nickname?: string}) => {
  return user.nickname ?? user.first;
};

export const describeAccount = (account:{username: string; email?: string; age?: number}) => {
  const email = account.email ? ` <${account.email}>` : "";
  const age = account.age !== undefined ? ` (${account.age})` : "";
  return `${account.username}${email}${age}`;
};
