// Proposal 1 prototype for the run bar on Latest. Mock content only: it shows what the run bar
// would say in three states, using the app's own classes. The state comes from
// 'done', 'failed', or 'progress', from the address ("/#run=done").
(() => {
  const icon = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
  const check = icon('<path d="M5 12l4 4 10-10"/>')
  const alert = icon('<path d="M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>')
  const bar = document.querySelector('.run-bar')
  const actions = bar.querySelector('.run-bar-actions')
  const generate = actions.querySelector('button')
  const meta = actions.querySelector('.hero-meta')
  const xRow = `<li class="check-row"><span class="check-title">@devrel_daily</span><span class="check-status"><span class="chip chip-error">Failed</span></span>
    <span class="check-error">Needs your X API token. <a href="/settings">Add it in Settings</a></span></li>`
  const state = window.PROTO_RUN ?? new URLSearchParams(location.hash.slice(1)).get('run')
  if (state === 'done') {
    generate.className = 'btn btn-secondary btn-lg'
    meta.innerHTML = `<span class="proto-result">${check}<strong>No. 3 is ready below</strong> · 15 summarized, 2 in Creator updates · 1 item waits for a transcript</span>`
    bar.insertAdjacentHTML('beforeend', `<p class="section-label">Needs attention</p><ul class="check-list">${xRow}</ul>`)
  } else if (state === 'failed') {
    generate.className = 'btn btn-primary btn-lg'
    generate.textContent = 'Try again'
    meta.innerHTML = `<span class="proto-result is-problem">${alert}<strong>Couldn't reach any of your 8 sources</strong> · Check your internet connection, then try again. Nothing was saved.</span>`
    bar.insertAdjacentHTML('beforeend', `<p class="section-label">Needs attention</p><ul class="check-list">
      <li class="check-row"><span class="check-title">7 sources: Field Notes, The Long Context, Open Source Weekly, 城市与设计, Build Small, Compiler Hour, Ada Byte</span><span class="check-status"><span class="chip chip-error">Failed</span></span>
      <span class="check-error">Couldn't reach the site (the address did not resolve).</span></li>${xRow}</ul>`)
  } else if (state === 'progress') {
    generate.className = 'btn btn-primary btn-lg'
    generate.setAttribute('aria-disabled', 'true')
    generate.textContent = 'Generating…'
    meta.innerHTML = '<span>8 sources · <a href="/sources">Manage sources</a></span>'
    bar.insertAdjacentHTML('beforeend', `<ol class="stepper" aria-label="Run progress">
      <li class="step is-done"><span class="step-dot" aria-hidden="true">${check}</span>Checking sources</li>
      <li class="step is-current" aria-current="step"><span class="step-dot" aria-hidden="true">2</span>Summarizing</li>
      <li class="step"><span class="step-dot" aria-hidden="true">3</span>Grouping topics</li></ol>
      <div class="progress-row"><progress class="progress" value="4" max="6"></progress><span class="progress-label">Items summarized: 4 of 6 · 8 sources checked, 6 with new items, 1 failed</span></div>
      <ul class="check-list">${xRow}</ul>
      <details class="proto-details"><summary>Show every source (8)</summary></details>`)
  }
})()
