// TODO: getFullName receives a user object with a first and last name.
// TODO: distance receives two points on a 2D grid.
export const getFullName = (user: {first: string; last:string}) => {
  return `${user.first} ${user.last}`;
};

export const distance = (a:{x:number; y:number}, b:{x:number; y:number}) => {
  return Math.hypot(a.x - b.x, a.y - b.y);
};
