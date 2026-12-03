// TODO: Add an explicit return type to each function.
//   getLabel returns a word.
//   parseAge returns a result that callers check via `ok`: on success it has a
//   numeric value, on failure an error message. Define a type for it.

 type parseResult = 
  {ok:true, value:number} | {ok:false, error:string}



export const getLabel = (count: number) => (count === 1 ? "item" : "items");



export const parseAge = (input: string) => {
  const n = Number(input);
  if (Number.isNaN(n)) {
    return { ok: false, error: `"${input}" is not a number` };
  }
  return { ok: true, value: n };
};
