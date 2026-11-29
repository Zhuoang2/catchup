// Proposal 1 prototype for pasting an X address without a token: an info notice instead of an
// error on a valid address, and one primary button. Run after the real preview answered.
(() => {
  const input = document.querySelector('#url')
  input.removeAttribute('aria-invalid')
  input.style.borderColor = ''
  const error = document.querySelector('#url-error')
  if (error) error.remove()
  const preview = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Preview')
  preview.className = 'btn btn-secondary'
  const form = [...document.querySelectorAll('form')].find(f => f.querySelector('#x-token, input[type=password]'))
  if (form) form.insertAdjacentHTML('afterbegin', '<p class="field-hint" style="margin-bottom:.6rem">Following X accounts needs your own X API token. Reads are billed to your X developer account.</p>')
})()
