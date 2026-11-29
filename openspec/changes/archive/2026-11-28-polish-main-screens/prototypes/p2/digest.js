// Proposal 2 prototype for a digest: a sticky side column with the run, the limit, and the index;
// topic titles above their items; icon-only item actions. Injected by demo/shoot.mjs.
(async () => {
  document.querySelector('.app').classList.add('p2')
  const page = document.querySelector('.page-digest')
  const id = location.pathname.match(/^\/digests\/(\d+)$/)?.[1]
  const digest = await (await fetch(id ? `/api/digests/${id}` : '/api/digests/latest')).json()
  const totals = new Map(digest.topics.map(topic => [topic.title, topic.items.length]))
  const side = document.createElement('aside')
  side.className = 'p2-side'
  side.setAttribute('aria-label', 'Digest tools')
  const run = page.querySelector('.run-bar')
  if (run) side.append(run)
  const limit = page.querySelector('.digest-limit')
  if (limit) {
    const shown = page.querySelectorAll('section.topic article.item').length
    const all = [...totals.values()].reduce((a, b) => a + b, 0)
    const box = document.createElement('div')
    box.className = 'p2-limit'
    box.innerHTML = `Showing the ${shown} most important of ${all} · `
    const button = limit.querySelector('button')
    button.textContent = 'Show all'
    box.append(button)
    side.append(box)
    limit.remove()
  }
  const toc = page.querySelector('.toc')
  if (toc) {
    for (const li of toc.querySelectorAll('li')) {
      const title = li.querySelector('a')?.textContent
      const count = li.querySelector('.toc-count')
      const total = totals.get(title)
      if (count && total && Number(count.textContent) < total) count.textContent = `${count.textContent}/${total}`
    }
    side.append(toc)
  }
  page.prepend(side)
  // Span every row the digest uses, so the column stays beside the topics without adding rows.
  const rows = page.querySelectorAll(':scope > *, :scope > .digest-layout > *, :scope > .digest-layout > .digest-body > *').length
  side.style.gridRow = `1 / span ${Math.max(1, rows - 2)}`
  const shapes = {
    Bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
    Like: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    Feedback: '<path d="M4 5h16v11H9l-5 4z"/>',
  }
  for (const button of page.querySelectorAll('.item-actions button')) {
    const label = [...button.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim()
    if (!shapes[label]) continue
    for (const node of [...button.childNodes]) if (node.nodeType === 3) node.remove()
    button.insertAdjacentHTML('afterbegin', `<svg class="icon p2-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${shapes[label]}</svg>`)
    button.title = label
    const sr = button.querySelector('.sr-only')
    if (sr) sr.textContent = `${label}${sr.textContent}`
  }
})()
