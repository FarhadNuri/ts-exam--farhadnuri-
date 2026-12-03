// TODO: power raises a number to an exponent; the exponent can be left out.
// TODO: greetPerson needs a name; the greeting can be left out.
export const power = (base, exponent) => {
  return base ** (exponent ?? 2);
};

export const greetPerson = (name, greeting) => {
  return `${greeting ?? "Hello"}, ${name}!`;
};
