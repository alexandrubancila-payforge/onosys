/**
 * A modal dialog that closes softly: `data-closing` plays its way out (the dialog's stylesheet), and it closes for
 * real `closeMs` later. Esc, the `closeButton` and a click on the dimmed page around it all close it that way.
 * `open` shows it, and keeps it open when it was still closing. Used by the review dialog and the demo dialog.
 */
export function softDialog(dialog: HTMLDialogElement, { closeMs, closeButton }: { closeMs: number; closeButton?: EventTarget | null }) {
  let closing = 0

  const open = () => {
    clearTimeout(closing)
    closing = 0
    dialog.removeAttribute('data-closing')
    if (!dialog.open) dialog.showModal()
  }

  const closeSoftly = () => {
    if (!dialog.open || closing) return
    dialog.setAttribute('data-closing', '')
    closing = window.setTimeout(() => {
      closing = 0
      dialog.removeAttribute('data-closing')
      dialog.close()
    }, closeMs)
  }

  closeButton?.addEventListener('click', closeSoftly)
  // Esc too. The browser closes it at once on a second Esc in a row, which is fine.
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault()
    closeSoftly()
  })
  // A click on the dialog's own scrollbar also lands on the dialog, so only a click outside its box counts.
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return
    const box = dialog.getBoundingClientRect()
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom
    if (!inside) closeSoftly()
  })

  return { open, closeSoftly }
}
