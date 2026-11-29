// Proposal 1 prototype for Settings: three numbered setup steps and a separate "Optional
// connections" group, a word on what saves when, short notes with the numbers behind a
// disclosure, X buttons only when they can act, a readable browser list, and a precise link.
(() => {
  const sections = [...document.querySelectorAll('.settings-section')]
  const optional = sections.slice(3)
  for (const section of optional) {
    section.querySelector('.step-num')?.remove()
    section.querySelector('.settings-title .sr-only')?.remove()
  }
  optional[0].insertAdjacentHTML('beforebegin', `<div class="proto-optional"><h2>Optional connections</h2>
    <p>Each of these acts as soon as you use it. Save above does not include them.</p></div>`)
  const model = document.querySelector('#model')?.closest('.field')
  model?.insertAdjacentHTML('beforeend', '<p class="proto-saved-note">Saved as soon as you choose a model.</p>')
  const reasoning = document.querySelector('#reasoning-hint')
  if (reasoning) reasoning.textContent += ' Saved as soon as you choose.'
  const save = document.querySelector('.save-bar')
  save?.querySelector('.inline-msg')?.insertAdjacentText('beforebegin', '')
  save?.insertAdjacentHTML('beforeend', '<span class="proto-saved-note">Saves the provider, base URL, key, Digest, and YouTube settings.</span>')
  const shorten = (id, short) => {
    const note = document.getElementById(id)
    if (!note) return
    const long = note.textContent
    note.innerHTML = `${short} <details><summary>Limits</summary>${long}</details>`
  }
  shorten('link-depth-note', 'Reading linked pages makes summaries more complete; runs take longer and use more tokens.')
  shorten('top-items-note', 'Long digests show their most important items first, with a button that shows the rest. Creator updates are always shown.')
  const switches = [...document.querySelectorAll('.switch')]
  const captions = switches.find(s => s.textContent.includes('Fetch captions locally'))?.querySelector('input')
  const shorts = switches.find(s => s.textContent.includes('Skip Shorts'))?.querySelector('input')
  if (captions && shorts && !captions.checked) shorts.disabled = true
  for (const button of document.querySelectorAll('button')) {
    if (['Test X token', 'Remove X token'].includes(button.textContent.trim())) button.style.display = 'none'
  }
  for (const li of document.querySelectorAll('.settings-section ul li')) {
    const name = li.querySelector('strong')?.textContent
    const times = [...li.querySelectorAll('time')].map(t => t.textContent.replace(/ 2026/, ''))
    const button = li.querySelector('button')
    if (!name || times.length < 2 || !button) continue
    li.className = 'proto-browser'
    li.innerHTML = `<strong>${name}</strong><span class="meta">Connected ${times[0]} · last used ${times[1]}</span>`
    li.append(button)
  }
  const link = [...document.querySelectorAll('.note a')].find(a => a.textContent.includes('spending limit'))
  if (link) {
    const span = link.parentElement
    link.textContent = 'how to set a spending limit'
    span.replaceChildren('X API reads are billed to your X developer account. See ', link, '.')
  }
})()
