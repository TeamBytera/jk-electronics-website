// Checks a mobile number while it is typed. The same rule as src/domain/phone.ts
// in jk-electronics-api, which checks again on saving: change both.

const FORMAT = '07XXXXXXXX or +947XXXXXXXX'

/**
 * What is wrong with a Sri Lankan mobile number, or null. An empty box is not a problem here.
 * `finished` is false while the number may still be on its way, so a number that is
 * only too short is left alone until the person moves on.
 */
export function phoneProblem(input: string, finished: boolean): string | null {
  const compact = input.replace(/[\s-]/g, '')
  if (input.trim() === '' || /^(0|\+94)7\d{8}$/.test(compact)) return null
  if (/^(0|\+94)7\d{9,}$/.test(compact)) return `Too many digits. Use ${FORMAT}.`
  // The start of a right number, such as "+9" or "0771".
  if (/^(0|\+|\+9|\+94|(0|\+94)7\d{0,7})$/.test(compact)) return finished ? `Too few digits. Use ${FORMAT}.` : null
  return `Use a Sri Lankan mobile number: ${FORMAT}.`
}
