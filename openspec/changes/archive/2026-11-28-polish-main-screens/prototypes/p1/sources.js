// Proposal 1 prototype for Sources: the last error under a failed row, with a link to the fix,
// and one count for the sources a run checks. Mock content only.
(() => {
  for (const row of document.querySelectorAll('li.source-row')) {
    if (row.querySelector('.chip-error') && row.textContent.includes('@devrel_daily')) {
      row.querySelector('.source-main').insertAdjacentHTML('beforeend',
        '<p class="source-error">Last check: needs your X API token. <a href="/settings">Add it in Settings</a></p>')
    }
  }
  const label = document.querySelector('h2.section-label')
  if (label) label.innerHTML = 'Your sources <span class="count">8</span>'
})()
