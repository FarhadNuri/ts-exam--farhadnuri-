// TODO: move should only accept the four directions it handles.
// TODO: statusText should only accept the status codes it handles.
export const move = (direction: "up" | "down" | "left" | "right") => {
  switch (direction) {
    case "up":
      return { x: 0, y: -1 };
    case "down":
      return { x: 0, y: 1 };
    case "left":
      return { x: -1, y: 0 };
    case "right":
      return { x: 1, y: 0 };
  }
};

export const statusText = (code: 200 | 404 | 500) => {
  if (code === 200) return "OK";
  if (code === 404) return "Not Found";
  return "Server Error";
};
