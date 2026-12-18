/** Checks on the demo form's answers, run in the browser before the form sends. */

/** Something before the @, something after it, and a dot in the domain: "jane@yourbrand" is a typo. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Why an answer can't be sent, or '' when it can.
 * `kind` is the input's type. `missing` is what to say when the field is left empty.
 */
export function fieldProblem(kind: string, value: string, missing: string) {
  const answer = value.trim()
  if (!answer) return missing
  if (kind === 'email' && !EMAIL.test(answer)) return 'Enter an email address like jane@yourbrand.com.'
  if (kind === 'tel') {
    // 10 digits is a US or Canadian number with its area code; 15 is the longest number anywhere.
    const digits = answer.replace(/\D/g, '').length
    if (digits < 10 || digits > 15) return 'Enter a phone number with its area code, like (555) 123-4567.'
  }
  return ''
}
