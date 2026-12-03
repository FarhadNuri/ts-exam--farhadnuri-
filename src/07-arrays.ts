// TODO: sum adds up a list of numbers.
// TODO: getNames pulls the name out of each user in a list.
// TODO: rowLengths receives a grid (rows of numbers).
export const sum = (nums: number[]) => {
  return nums.reduce((total, n) => total + n, 0);
};

export const getNames = (users: {name: string}[]) => {
  return users.map((user) => user.name);
};

export const rowLengths = (matrix: number[][]) => {
  return matrix.map((row) => row.length);
};
