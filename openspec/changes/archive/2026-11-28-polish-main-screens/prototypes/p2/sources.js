// Proposal 2 prototype for Sources: a table with columns and a status filter. The feed address
// is no longer shown in the row. Mock filter only.
(() => {
  document.querySelector('.app').classList.add('p2')
  const list = document.querySelector('.source-list') ?? document.querySelector('li.source-row')?.parentElement
  const rows = [...document.querySelectorAll('li.source-row')]
  const failed = rows.filter(row => row.querySelector('.chip-error, .chip-warn')).length
  list.insertAdjacentHTML('beforebegin', `<div class="p2-filter" role="group" aria-label="Show">
    <button aria-pressed="true">All ${rows.length - 1}</button><button aria-pressed="false">Needs attention ${failed}</button>
    <button aria-pressed="false">Websites</button><button aria-pressed="false">Podcasts and video</button><button aria-pressed="false">Social</button></div>
    <div class="p2-table-head"><span>Source</span><span>Last check</span><span>Checked</span><span></span></div>`)
  for (const row of rows) {
    if (row.textContent.includes('@devrel_daily')) {
      row.querySelector('.source-title').insertAdjacentHTML('afterend', '<span class="p2-error">Needs your X API token · <a href="/settings#tab=connections">Settings</a></span>')
    }
  }
})()
