// Proposal 1 prototype for a digest (Latest or a saved digest): the limit in the meta row,
// index counts that say when a topic was trimmed, a note at the end of a trimmed topic,
// and "Rated: Good". Injected by demo/shoot.mjs; the page's data is not changed.
(async () => {
  const id = location.pathname.match(/^\/digests\/(\d+)$/)?.[1]
  const digest = await (await fetch(id ? `/api/digests/${id}` : '/api/digests/latest')).json()
  const totals = new Map(digest.topics.map(topic => [topic.title, topic.items.length]))
  const head = document.querySelector('.digest-head')
  const limit = head?.querySelector('.digest-limit')
  if (limit) {
    const button = limit.querySelector('button')
    const shown = [...document.querySelectorAll('section.topic article.item')].length
    const all = [...totals.values()].reduce((a, b) => a + b, 0)
    const meta = head.querySelector('.digest-meta')
    const note = document.createElement('span')
    note.className = 'proto-limit'
    note.textContent = `· Showing the ${shown} most important of ${all}`
    meta.append(note)
    button.textContent = 'Show all'
    meta.append(button)
    limit.remove()
    for (const topic of document.querySelectorAll('section.topic')) {
      const title = topic.querySelector('.topic-title').textContent
      const count = topic.querySelectorAll('article.item').length
      const total = totals.get(title) ?? count
      const entry = [...document.querySelectorAll('.toc li')].find(li => li.querySelector('a').textContent === title)
      if (entry) entry.querySelector('.toc-count').textContent = count < total ? `${count} of ${total}` : `${count}`
      if (count < total) {
        const more = document.createElement('p')
        more.className = 'topic-more'
        more.innerHTML = `${total - count} more in this topic · <button class="btn btn-ghost btn-sm" type="button">Show all</button>`
        topic.append(more)
      }
    }
    const hidden = [...totals.entries()].filter(([title]) =>
      ![...document.querySelectorAll('section.topic .topic-title')].some(h => h.textContent === title))
    if (hidden.length) {
      const toc = document.querySelector('.toc ol')
      const li = document.createElement('li')
      li.innerHTML = `<span class="toc-count">${hidden.map(([t, n]) => `${t} (${n})`).join(', ')} hidden</span>`
      toc.insertBefore(li, toc.querySelector('.toc-creator'))
    }
  }
  // At phone width the index becomes a disclosure: one line until it is opened.
  const toc = document.querySelector('.toc')
  if (toc && document.querySelector('.app').getBoundingClientRect().width <= 640) {
    const list = toc.querySelector('ol')
    const details = document.createElement('details')
    details.innerHTML = `<summary class="toc-title">In this digest · ${list.children.length} sections</summary>`
    toc.querySelector('.toc-title')?.remove()
    details.append(list)
    toc.append(details)
  }
  for (const state of document.querySelectorAll('.feedback-state')) {
    state.textContent = state.textContent.replace(/^Rated (good|poor)$/, (_, r) => `Rated: ${r[0].toUpperCase()}${r.slice(1)}`)
  }
})()
