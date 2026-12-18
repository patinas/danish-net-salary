// The published 2026 worked examples. Only these fixed IDs may populate the form.
const main = Object.freeze({gross:30000,rate:38,deduction:5000,pension:0,atp:0,yearOfBirth:1990,card:'main'});
export const workedExamples = Object.freeze({
  main,
  secondary:Object.freeze({...main,card:'secondary',deduction:0}),
  pension:Object.freeze({...main,pension:5,atp:100}),
});

export function workedExampleFromHash(hash) {
  const prefix='#example-';
  if (!hash.startsWith(prefix)) return null;
  const key=hash.slice(prefix.length);
  return Object.hasOwn(workedExamples,key) ? workedExamples[key] : null;
}
