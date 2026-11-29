// Proposal 1 prototype for Bookmarks: names that match the navigation and the real order.
(() => {
  const lede = document.querySelector('.page-head .lede')
  if (lede) lede.textContent = 'Items you bookmarked, most recently bookmarked first. They stay when their source is deleted.'
  for (const a of document.querySelectorAll('a')) if (a.textContent.trim() === '← All digests') a.textContent = '← History'
})()
