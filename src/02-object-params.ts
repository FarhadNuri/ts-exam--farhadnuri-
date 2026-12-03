// TODO: getFullName receives a user object with a first and last name.
// TODO: distance receives two points on a 2D grid.
export const getFullName = (user) => {
  return `${user.first} ${user.last}`;
};

export const distance = (a, b) => {
  return Math.hypot(a.x - b.x, a.y - b.y);
};
