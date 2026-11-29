// Proposal 2 prototype for Settings: tabs (Model, Digest, YouTube, Connections), one group at a
// time, each with its own Save. The tab comes from the address ("/settings#tab=connections").
(() => {
  document.querySelector('.app').classList.add('p2')
  const sections = [...document.querySelectorAll('.settings-section')]
  const tabs = [['model', 'Model', [0]], ['digest', 'Digest', [1]], ['youtube', 'YouTube', [2]], ['connections', 'Connections', [3, 4]]]
  const current = new URLSearchParams(location.hash.slice(1)).get('tab') ?? 'model'
  for (const section of sections) {
    section.querySelector('.step-num')?.remove()
    section.querySelector('.settings-title .sr-only')?.remove()
  }
  const bar = document.createElement('div')
  bar.className = 'p2-tabs'
  bar.setAttribute('role', 'tablist')
  bar.innerHTML = tabs.map(([key, label]) => `<button role="tab" aria-selected="${key === current}">${label}</button>`).join('')
  const form = document.querySelector('.settings-form')
  form.parentElement.insertBefore(bar, form)
  const keep = new Set(tabs.find(([key]) => key === current)[2])
  sections.forEach((section, index) => section.classList.toggle('p2-hidden', !keep.has(index)))
  const save = document.querySelector('.save-bar')
  if (current === 'connections') save.classList.add('p2-hidden')
  else save.querySelector('button').textContent = `Save ${tabs.find(([key]) => key === current)[1]} settings`
  for (const button of document.querySelectorAll('button')) {
    if (['Test X token', 'Remove X token'].includes(button.textContent.trim())) button.style.display = 'none'
  }
})()
