// TODO: sum adds up a list of numbers.
// TODO: getNames pulls the name out of each user in a list.
// TODO: rowLengths receives a grid (rows of numbers).
export const sum = (nums) => {
  return nums.reduce((total, n) => total + n, 0);
};

export const getNames = (users) => {
  return users.map((user) => user.name);
};

export const rowLengths = (matrix) => {
  return matrix.map((row) => row.length);
};
