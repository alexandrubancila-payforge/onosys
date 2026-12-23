/** Checks on the answers of the site's forms (demo, guide downloads, deal registration), run in the browser before a form sends. */

/** Something before the @, something after it, and a dot in the domain: "jane@yourbrand" is a typo. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Why an answer can't be sent, or '' when it can.
 * `kind` is the field's type (`FormField['type']`). `missing` is what to say when the field is left empty.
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
  // A count of locations: a whole number, with or without a thousands comma.
  if (kind === 'count' && !/^[1-9]\d{0,2}(,?\d{3})*$/.test(answer)) return 'Enter a whole number, like 42.'
  return ''
}

type Answer = HTMLInputElement | HTMLTextAreaElement

/** The fields of a form, or of one of its steps, in order. */
export const fieldsOf = (root: ParentNode) => [...root.querySelectorAll<Answer>('[data-kind]')]

/** Shows the field's problem under it, or clears it. Returns whether the answer can be sent. Optional fields always can. */
export function checkField(field: Answer) {
  const missing = field.dataset.missing
  const problem = missing === undefined ? '' : fieldProblem(field.dataset.kind ?? 'text', field.value, missing)
  const message = document.getElementById(field.getAttribute('aria-describedby') ?? '')
  if (message) message.textContent = problem
  if (problem) field.setAttribute('aria-invalid', 'true')
  else field.removeAttribute('aria-invalid')
  return !problem
}

/**
 * A message goes away as soon as the answer is right, but a new one waits until the person leaves the field, so
 * a half-typed email isn't called wrong.
 */
export function watchFields(fields: Answer[]) {
  for (const field of fields) {
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid') && !fieldProblem(field.dataset.kind ?? 'text', field.value, 'x')) checkField(field)
    })
    field.addEventListener('blur', () => {
      if (field.value.trim() || field.hasAttribute('aria-invalid')) checkField(field)
    })
  }
}

/** Checks every field and moves focus to the first wrong one. Returns whether all can be sent. */
export function checkAll(fields: Answer[]) {
  const wrong = fields.filter((field) => !checkField(field))
  wrong[0]?.focus()
  return wrong.length === 0
}

/**
 * Puts the thank-you of a sent form in `place` of what was there: a status line, and a button when there is
 * something to open (a guide's PDF). The control that had focus is gone, so the focus goes to the message: it is
 * read out, and the link is next.
 */
export function showDone(place: Element, text: string, link?: { label: string; href: string }) {
  const done = document.createElement('div')
  done.className = 'demo-done'
  done.setAttribute('role', 'status')
  const line = document.createElement('p')
  line.textContent = text
  done.append(line)
  if (link) {
    const button = document.createElement('a')
    button.className = 'btn btn--moss'
    button.href = link.href
    button.textContent = link.label
    done.append(button)
  }
  place.replaceChildren(done)
  done.tabIndex = -1
  done.focus()
}
