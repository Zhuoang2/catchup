import { fireEvent, render, screen, waitFor, act, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { expectAccessible } from '../test/accessibility'
import Home from './Home'
import DigestView from './DigestView'
import { limitedDigest } from '../test/limitedDigest'

const fetchMock = vi.fn()
const respond = (value: unknown, status = 200) => ({ ok: status < 400, status, json: async () => value })
const runStatus = () => document.getElementById('run-status') as HTMLElement
function watchPollTimer() {
  const pollTimer = vi.spyOn(window, 'setInterval')
  return async function advancePoll(ms = 1000) {
    try {
      await waitFor(() => expect(pollTimer).toHaveBeenCalledWith(expect.any(Function), 1000))
    } finally {
      pollTimer.mockRestore()
    }
    await act(async () => { await vi.advanceTimersByTimeAsync(ms) })
  }
}
const run = {
  id: 1, status: 'collecting', items_total: 0, items_done: 0,
  waiting_count: 0, deferred_count: 0, prompt_tokens: null, completion_tokens: null,
  sources_total: 3, source_checks: [
    { source_id: 1, source_title: 'News', status: 'failed', possible_gap: false, error: 'offline' },
    { source_id: 2, source_title: 'Blog', status: 'new_items', possible_gap: true, error: null },
  ], error_kind: null, error_message: null, digest_id: null,
}
const attentionChecks = [
  { source_id: 1, source_title: 'News', status: 'failed', possible_gap: false,
    error: 'offline', rate_limited: false, http_status: null },
  { source_id: 2, source_title: 'Blog', status: 'new_items', possible_gap: true,
    error: null, rate_limited: false, http_status: null },
  { source_id: 3, source_title: 'Docs', status: 'no_new_items', possible_gap: false,
    error: null, rate_limited: false, http_status: null },
]
const fineChecks = attentionChecks.map(check => check.source_title === 'Docs' ? check : {
  ...check, status: 'new_items', possible_gap: false, error: null,
})
const sources = [{ kind: 'feed' }, { kind: 'podcast' }, { kind: 'youtube' }]
const captures = { kind: 'capture' }
const digest = {
  id: 4, created_at: '2026-10-03T10:00:00Z', model_id: 'test',
  item_count: 2, source_count: 2, topics: [
    { title: 'Technology', overview: 'New topics', items: [{
      title: 'Saved story', link: 'https://example.test/story', source_name: 'News',
      published_at: null, summary: 'Summary', summary_unavailable: false,
    }] },
  ], creator_updates: [{ source_name: 'Show', source_kind: 'podcast', items: [{
    title: 'Episode', link: 'https://example.test/episode', published_at: null,
    reason: 'no_transcript',
  }] }],
}

const check = (source_id: number, source_title: string, status = 'failed', error: string | null = 'offline',
  possible_gap = false, rate_limited = false) =>
  ({ source_id, source_title, status, error, possible_gap, rate_limited, http_status: rate_limited ? 429 : null })

it('names the new digest in the run result without a source count', async () => {
  const { container } = mockPage({ latest: { ...digest, id: 13 }, run: {
    ...run, status: 'succeeded', digest_id: 13, digest_item_count: 16, digest_update_count: 2,
    source_checks: fineChecks, prompt_tokens: 1200, completion_tokens: 300,
  } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('.result-meta')?.textContent)
    .toBe('Digest No. 13 is ready · 16 items (14 summarized, 2 in Creator updates) · Tokens: 1,200 in / 300 out')
  expect(bar.querySelector('.check-list')).toBeNull()
  expect(within(bar).queryByText('Needs attention')).toBeNull()
  expect(runStatus().textContent).toBe('Digest ready: 16 items (14 summarized, 2 in Creator updates)')
  await expectAccessible(container)
})

it('says that none of the sources could be checked when every check failed', async () => {
  const error = 'The source host could not be resolved.'
  const { container } = mockPage({ latest: digest, run: {
    ...run, status: 'no_new_content', prompt_tokens: 0, completion_tokens: 0,
    source_checks: [check(1, 'Alpha', 'failed', error), check(2, 'Beta', 'failed', error), check(3, 'Gamma', 'failed', error)],
  } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('.result-meta')?.textContent)
    .toBe('No new content · None of your 3 sources could be checked · Tokens: 0 in / 0 out')
  expect(bar.querySelectorAll('.check-row')).toHaveLength(1)
  expect(bar.querySelector('.check-title')).toHaveTextContent('Alpha, Beta, Gamma')
  expect(within(bar).getAllByText(error)).toHaveLength(1)
  expect(runStatus().textContent).toBe('No new content. None of your 3 sources could be checked.')
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  await expectAccessible(container)
})

it('says "Your source could not be checked" for a single failed source', async () => {
  mockPage({ latest: digest, run: { ...run, status: 'no_new_content',
    prompt_tokens: 0, completion_tokens: 0, source_checks: [check(1, 'Alpha')] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('.result-meta')?.textContent)
    .toBe('No new content · Your source could not be checked · Tokens: 0 in / 0 out')
})

it('keeps the usual no-new-content line when some checks succeeded', async () => {
  mockPage({ latest: digest, run: { ...run, status: 'no_new_content',
    prompt_tokens: 0, completion_tokens: 0, source_checks: [
      check(1, 'Alpha'), check(2, 'Beta', 'no_new_items', null),
    ] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('.result-meta')?.textContent)
    .toBe('No new content · Nothing new since your last digest · Tokens: 0 in / 0 out')
  expect(runStatus().textContent).toBe('No new content · 1 source needs attention')
})

it.each([false, true])('groups sources that failed with the same error and explains a possible gap (rate limited: %s)', async rateLimited => {
  const checks = [check(1, 'A', 'failed', 'E1'), check(2, 'B', 'failed', 'E1'),
    check(3, 'C', 'failed', 'E2'), check(4, 'D', 'new_items', null, true)]
  if (rateLimited) checks.push(check(5, 'E', 'failed', 'E3', false, true), check(6, 'F', 'failed', 'E3', false, true))
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'succeeded', digest_id: 4,
    digest_item_count: 5, digest_update_count: 0, source_checks: checks } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  const rows = Array.from(bar.querySelectorAll('.check-row'))
  expect(rows.map(row => row.querySelector('.check-title')?.textContent))
    .toEqual(rateLimited ? ['A, B', 'C', 'D', 'E', 'F'] : ['A, B', 'C', 'D'])
  expect(within(rows[0] as HTMLElement).getAllByText('E1')).toHaveLength(1)
  expect(rows[0]).toHaveTextContent('Failed')
  expect(rows[1]).toHaveTextContent('E2')
  expect(rows[2]).toHaveTextContent('Possible gap')
  expect(rows[2]).toHaveTextContent('Older items may have dropped off the feed between checks.')
  expect(within(bar).queryByRole('link', { name: 'Check the X token in Settings' })).toBeNull()
  if (rateLimited) {
    for (const row of rows.slice(3)) {
      expect(row).toHaveTextContent('Rate limited · try later')
      expect(row).not.toHaveTextContent('E3')
    }
  }
  expect(runStatus().textContent).toBe(`Digest ready: 5 items · ${rateLimited ? 6 : 4} sources need attention`)
  await expectAccessible(container)
})

it('links a failed X account to Settings', async () => {
  const { container } = mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }, { id: 6, kind: 'feed' }],
    run: { ...run, status: 'no_new_content', source_checks: [
      check(5, '@devrel', 'failed', 'X token needed'), check(6, 'Blog', 'failed', 'X token needed'),
    ] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelectorAll('.check-row')).toHaveLength(1)
  expect(bar.querySelector('.check-title')).toHaveTextContent('@devrel, Blog')
  const row = bar.querySelector<HTMLElement>('.check-row')!
  expect(row).toHaveTextContent('Failed')
  expect(within(row).getAllByText('X token needed')).toHaveLength(1)
  expect(within(bar).getAllByRole('link', { name: 'Check the X token in Settings' })).toHaveLength(1)
  expect(within(bar).getByRole('link', { name: 'Check the X token in Settings' })).toHaveAttribute('href', '/settings')
  await expectAccessible(container)
})

it('does not send a rate-limited X account to Settings', async () => {
  const { container } = mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }, { id: 6, kind: 'x' }],
    run: { ...run, status: 'no_new_content', prompt_tokens: 0, completion_tokens: 0, source_checks: [
      check(5, '@devrel', 'failed', 'X is rate limiting requests.', false, true),
      check(6, '@writer', 'failed', 'X token needed'),
    ] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  const rows = Array.from(bar.querySelectorAll<HTMLElement>('.check-row'))
  expect(rows.map(row => row.querySelector('.check-title')?.textContent)).toEqual(['@devrel', '@writer'])
  expect(rows[0]).toHaveTextContent('Rate limited · try later')
  expect(rows[0]).not.toHaveTextContent('X is rate limiting requests.')
  expect(within(rows[0]).queryByRole('link', { name: 'Check the X token in Settings' })).toBeNull()
  expect(within(rows[1]).getByRole('link', { name: 'Check the X token in Settings' })).toHaveAttribute('href', '/settings')
  await expectAccessible(container)
})

it("keeps the disclosure's list to each source's outcome", async () => {
  const { container } = mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }, { id: 2, kind: 'feed' }],
    run: { ...run, source_checks: [
      check(5, '@devrel', 'failed', 'X token needed'), check(2, 'Blog', 'new_items', null, true),
    ] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  const attention = within(bar).getByText('Needs attention').nextElementSibling as HTMLElement
  expect(within(attention).getAllByRole('link', { name: 'Check the X token in Settings' })).toHaveLength(1)
  const gap = within(attention).getByText('Older items may have dropped off the feed between checks.')
  expect(gap).toHaveClass('check-note')
  expect(gap).not.toHaveClass('check-error')
  const details = bar.querySelector('details')!
  expect(details).toHaveTextContent('Failed')
  expect(details).toHaveTextContent('X token needed')
  expect(details).toHaveTextContent('New items')
  expect(details).toHaveTextContent('Possible gap')
  expect(within(details).queryByRole('link', { name: 'Check the X token in Settings' })).toBeNull()
  expect(details).not.toHaveTextContent('Older items may have dropped off the feed between checks.')
  await expectAccessible(container)
})

it('counts one source that needs attention after a saved digest', async () => {
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'succeeded',
    digest_id: 4, digest_item_count: 5, digest_update_count: 0, source_checks: [
      check(1, 'A', 'failed', 'E1'), check(2, 'B', 'new_items', null), check(3, 'C', 'no_new_items', null),
    ] } })
  await screen.findByRole('region', { name: 'Digest run' })
  expect(runStatus().textContent).toBe('Digest ready: 5 items · 1 source needs attention')
  await expectAccessible(container)
})

it('shows no source list before the first check', async () => {
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'queued', source_checks: [] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('details')).toBeNull()
  expect(within(bar).queryByText('Needs attention')).toBeNull()
  await expectAccessible(container)
})

it('keeps the usual no-new-content line when a run has no source checks', async () => {
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'no_new_content',
    source_checks: [], prompt_tokens: 0, completion_tokens: 0 } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('.result-meta')?.textContent)
    .toBe('No new content · Nothing new since your last digest · Tokens: 0 in / 0 out')
  expect(runStatus().textContent).toBe('No new content')
  await expectAccessible(container)
})

it('does not group failed sources without an error', async () => {
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'no_new_content', source_checks: [
    check(1, 'A', 'failed', null), check(2, 'B', 'failed', null), check(3, 'C', 'no_new_items', null),
  ] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(Array.from(bar.querySelectorAll('.check-row .check-title')).map(title => title.textContent)).toEqual(['A', 'B'])
  await expectAccessible(container)
})

it('links only a failed X account to Settings', async () => {
  const { container } = mockPage({ latest: digest, sources: [{ id: 5, kind: 'x' }],
    run: { ...run, status: 'succeeded', digest_id: 4, digest_item_count: 2, digest_update_count: 0,
      source_checks: [check(5, '@devrel', 'new_items', null, true)] } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar.querySelector('.check-row .check-title')).toHaveTextContent('@devrel')
  expect(within(bar).queryByRole('link', { name: 'Check the X token in Settings' })).toBeNull()
  await expectAccessible(container)
})

it.each([true, false])('lists only the sources that need attention during a run, with every source behind a disclosure (gap: %s)', async gap => {
  const checks = [check(1, 'A', 'new_items', null), check(2, 'B', 'no_new_items', null)]
  if (gap) checks.push(check(3, 'C', 'no_new_items', null, true))
  const { container } = mockPage({ latest: digest, run: { ...run, source_checks: checks } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  const details = bar.querySelector('details')!
  expect(details).toBeInTheDocument()
  expect(details).not.toHaveAttribute('open')
  expect(details.querySelector('summary')).toHaveTextContent(`Show every source (${gap ? 3 : 2})`)
  expect(Array.from(details.querySelectorAll('.check-title')).map(title => title.textContent))
    .toEqual(gap ? ['A', 'B', 'C'] : ['A', 'B'])
  expect(details).toHaveTextContent('New items')
  expect(details).toHaveTextContent('No new items')
  if (gap) {
    const label = within(bar).getByText('Needs attention')
    expect(Array.from(label.nextElementSibling!.querySelectorAll('.check-title')).map(title => title.textContent)).toEqual(['C'])
  } else expect(within(bar).queryByText('Needs attention')).toBeNull()
  await expectAccessible(container)
})

it('marks Chinese source names in the run\'s checks', async () => {
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'no_new_content',
    source_checks: [check(1, '城市与设计')] } })
  expect(await screen.findByText('城市与设计')).toHaveAttribute('lang', 'zh')
  await expectAccessible(container)
})

it('uses normal-size actions in the run bar', async () => {
  const shown = mockPage({ latest: digest })
  expect(await screen.findByRole('button', { name: 'Generate digest' })).not.toHaveClass('btn-lg')
  shown.unmount()
  mockPage()
  expect(await screen.findByRole('button', { name: 'Generate digest' })).toHaveClass('btn-lg')
})

it('titles the first run "Set up CatchUp" with one guidance block', async () => {
  const { container } = mockPage({ ready: false })
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Set up CatchUp')
  expect(container.querySelector('.lede')).toHaveTextContent('CatchUp checks the sources you follow and summarizes what is new with your own AI model.')
  expect(screen.queryByText('Set up your model first.')).toBeNull()
  const rail = within(container.querySelector('.rail') as HTMLElement)
  expect(rail.getByRole('heading', { name: 'Getting started' })).toBeInTheDocument()
  expect(rail.getByRole('link', { name: 'Set up your model' })).toHaveAttribute('href', '/settings')
  expect(rail.getByRole('link', { name: 'Add a few sources' })).toHaveAttribute('href', '/sources')
  await expectAccessible(container)
})

it('titles the no-sources state and marks the model step done', async () => {
  const { container } = mockPage({ sources: [] })
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Add your first sources')
  expect(container.querySelector('.lede')).toHaveTextContent('Add a blog, podcast, channel, or profile you follow. Each digest then covers what is new since the previous one.')
  const rail = within(container.querySelector('.rail') as HTMLElement)
  expect(rail.getByRole('heading', { name: 'Getting started' })).toBeInTheDocument()
  expect(rail.queryByRole('heading', { name: 'Your sources' })).toBeNull()
  const step = container.querySelector('.rail-steps li')!
  expect(step).toHaveTextContent('Set up your model (done)')
  expect(step.querySelector('a')).toBeNull()
  expect(rail.getByRole('link', { name: 'Add a few sources' })).toHaveAttribute('href', '/sources')
  await expectAccessible(container)
})

it('words the ready lede without a last digest', async () => {
  const ready = mockPage()
  expect(await screen.findByText('Check your 3 sources and summarize what is new.')).toBeInTheDocument()
  ready.unmount()
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') throw Error('Sources unavailable')
    if (path === '/api/digests/latest' || path === '/api/digest-runs/active') return respond(null)
    throw Error(path)
  })
  const unknown = render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByText('Check your sources and summarize what is new.')).toBeInTheDocument()
  await expectAccessible(unknown.container)
})

it('labels a deferred X check without listing it under Needs attention', async () => {
  const xCheck = { source_id: 4, source_title: 'Writer', status: 'deferred', possible_gap: false,
    error: null, rate_limited: false, http_status: null }
  const collecting = mockPage({ run: { ...run, sources_total: 1, source_checks: [xCheck] } })
  expect(await screen.findByText('Waits for the next run')).toBeInTheDocument()
  await expectAccessible(collecting.container)
  collecting.unmount()
  const finished = mockPage({ run: { ...run, status: 'no_new_content', source_checks: [xCheck] } })
  await screen.findByRole('heading', { name: 'No new content' })
  expect(screen.queryByText('Needs attention')).toBeNull()
  await expectAccessible(finished.container)
})

it.each([
  [37, 2, '37 X posts read', '2 X accounts have posts waiting for the next run'],
  [1, 1, '1 X post read', '1 X account has posts waiting for the next run'],
  [0, 2, null, '2 X accounts have posts waiting for the next run'],
  [0, 0, null, null],
] as const)('shows X usage %i and waiting %i', async (reads, waiting, readsText, waitingText) => {
  const { container } = mockPage({ run: { ...run, status: 'no_new_content',
    source_checks: [], x_reads: reads, x_waiting_accounts: waiting } })
  await screen.findByRole('heading', { name: 'No new content' })
  if (readsText) expect(screen.getByText(readsText)).toBeInTheDocument()
  else expect(container).not.toHaveTextContent('X posts read')
  if (waitingText) expect(screen.getByText(waitingText)).toBeInTheDocument()
  else expect(container).not.toHaveTextContent('X accounts have posts waiting')
  await expectAccessible(container)
})
it.each([
  [12, 1, '12 X posts read'],
  [0, 0, null],
] as const)('shows only billed X reads on failed run with %i reads and %i waiting', async (
  reads, waiting, readsText,
) => {
  const { container } = mockPage({ run: { ...run, status: 'failed', error_message: 'Model unavailable.',
    source_checks: [], x_reads: reads, x_waiting_accounts: waiting, waiting_count: 2, deferred_count: 1 } })
  expect(await screen.findByText('Model unavailable.')).toBeInTheDocument()
  const result = screen.getByRole('region', { name: 'Digest run' })
  if (readsText) expect(within(result).getByText(readsText)).toBeInTheDocument()
  else expect(result).not.toHaveTextContent('X posts read')
  expect(result).not.toHaveTextContent('posts waiting')
  expect(result).not.toHaveTextContent('waiting for transcripts')
  expect(result).not.toHaveTextContent('deferred to the next run')
  await expectAccessible(container)
})

it('counts X accounts in the source rail', async () => {
  const { container } = mockPage({ sources: [...sources, { kind: 'x' }] })
  await screen.findByRole('heading', { name: 'Your sources' })
  expect(container.querySelector('.rail-meta')).toHaveTextContent('1 X account')
})

it('counts Bilibili uploaders only when there are some', async () => {
  const withUploader = mockPage({ sources: [...sources, { kind: 'x' }, { kind: 'bilibili' }] })
  await screen.findByRole('heading', { name: 'Your sources' })
  expect(withUploader.container.querySelector('.rail-meta')?.textContent)
    .toBe('1 podcast · 1 YouTube · 1 website · 1 X account · 1 Bilibili uploader')
  withUploader.unmount()
  const withoutUploader = mockPage({ sources: [...sources, { kind: 'x' }] })
  await screen.findByRole('heading', { name: 'Your sources' })
  expect(withoutUploader.container.querySelector('.rail')).not.toHaveTextContent('Bilibili')
})

it('keeps saved pages out of visible source counts but allows capture-only runs', async () => {
  const { container } = mockPage({ sources: [sources[0], captures] })
  expect(await screen.findByText('Check your 1 source and summarize what is new.'))
    .toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Your sources' }).closest('section')).toHaveTextContent('1')
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled()
  await expectAccessible(container)
})

it('enables Generate with only saved pages and no existing run', async () => {
  const { container } = mockPage({ sources: [captures] })
  await screen.findByRole('heading', { name: 'Generate digest' })
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled()
  expect(screen.queryByRole('link', { name: 'Add sources' })).toBeNull()
  await expectAccessible(container)
})

it('excludes saved pages from the digest hero source count', async () => {
  const { container } = mockPage({ sources: [sources[0], captures], latest: digest })
  await screen.findByRole('heading', { name: 'Technology' })
  expect(container.querySelector('.run-bar .hero-meta')?.textContent).toBe('1 source · Manage sources')
})

it('excludes saved pages from the no-digest rail source count', async () => {
  const { container } = mockPage({ sources: [sources[0], captures] })
  await screen.findByRole('heading', { name: 'Generate digest' })
  expect(container.querySelector('.rail .rail-big')?.textContent).toBe('1')
})

it('enables Generate with saved pages alone and omits zero-source run result', async () => {
  const { container } = mockPage({ sources: [captures], run: {
    ...run, status: 'succeeded', sources_total: 0, source_checks: [],
    items_total: 1, items_done: 1, digest_item_count: 1, digest_update_count: 0,
  } })
  expect(await screen.findByRole('heading', { name: 'Your digest is ready' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled()
  expect(screen.getByRole('region', { name: 'Digest run' }).querySelector('.result-meta'))
    .not.toHaveTextContent('0 sources')
  await expectAccessible(container)
})

it.each([['off', false], ['read fails', true]] as const)(
  'respects image preference on Latest when %s', async (variant, shown) => {
    const withImage = { ...digest, topics: [{ ...digest.topics[0], items: [{
      ...digest.topics[0].items[0],
      images: [{ url: 'https://cdn.example/chart.png', alt: 'Growth chart' }],
    }] }] }
    fetchMock.mockImplementation(async (path: string) => {
      if (path === '/api/settings/model') return respond({ key_set: true })
      if (path === '/api/settings/preferences') return variant === 'off'
        ? respond({ show_images: false })
        : respond({ error: { code: 'request_failed', message: 'Offline' } }, 503)
      if (path === '/api/sources') return respond(sources)
      if (path === '/api/digests/latest') return respond(withImage)
      if (path === '/api/digest-runs/active') return respond(null)
      throw Error(path)
    })
    const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
    await screen.findByRole('heading', { name: 'Technology' })
    if (shown) expect(screen.getByText('Growth chart', { selector: 'figcaption' })).toBeInTheDocument()
    else expect(container.querySelector('img')).toBeNull()
    expect(fetchMock).toHaveBeenCalledWith('/api/settings/preferences', undefined)
    await expectAccessible(container)
  },
)

it('waits for the stored image preference after the latest digest arrives', async () => {
  let release!: (value: ReturnType<typeof respond>) => void
  const pending = new Promise<ReturnType<typeof respond>>(resolve => { release = resolve })
  const latestRead = vi.fn()
  const withImage = { ...digest, topics: [{ ...digest.topics[0], items: [{
    ...digest.topics[0].items[0],
    images: [{ url: 'https://cdn.example/chart.png', alt: 'Growth chart' }],
  }] }] }
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return {
      ok: true, status: 200, json: async () => { latestRead(); return withImage },
    }
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/settings/preferences') return pending
    throw Error(path)
  })
  const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
  await waitFor(() => expect(latestRead).toHaveBeenCalledTimes(1))
  await act(async () => { await Promise.resolve() })
  expect(screen.getByRole('heading', { name: 'Loading…' })).toBeInTheDocument()
  expect(container.querySelector('img')).toBeNull()
  await expectAccessible(container)
  await act(async () => { release(respond({ show_images: false })); await pending })
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(container.querySelector('img')).toBeNull()
  await expectAccessible(container)
})

it('shows the same digest reading markup on Home and the saved digest page', async () => {
  const edition = { ...digest, id: 7 }
  const home = mockPage({ latest: edition })
  await within(home.container).findByRole('heading', { name: 'Technology' })
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/digests/7') return respond(edition)
    throw Error(path)
  })
  const saved = render(<MemoryRouter initialEntries={['/digests/7']}>
    <Routes><Route path="/digests/:id" element={<DigestView/>}/></Routes>
  </MemoryRouter>)
  await within(saved.container).findByRole('heading', { name: 'Technology' })
  const homeArticle = home.container.querySelector('section.page-digest')!.cloneNode(true) as HTMLElement
  const savedArticle = saved.container.querySelector('section.page-digest')!.cloneNode(true) as HTMLElement
  homeArticle.classList.remove('page-home')
  homeArticle.querySelector('.run-bar')!.remove()
  savedArticle.querySelector('.back-link')!.remove()
  expect(homeArticle.outerHTML).toBe(savedArticle.outerHTML)
})
it('shows the latest article and one compact action above its headline without a rail', async () => {
  const { container } = mockPage({ latest: digest })
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(screen.getByRole('navigation', { name: 'In this digest' })).toHaveTextContent('Creator updates')
  expect(screen.getByRole('link', { name: 'Saved story (opens the original)' })).toBeInTheDocument()
  const bar = screen.getByRole('region', { name: 'Digest run' })
  expect(bar).toHaveTextContent('3 sources ·')
  expect(screen.getByRole('link', { name: 'Manage sources' })).toHaveAttribute('href', '/sources')
  expect(bar.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveClass('btn-primary')
  expect(bar.querySelector('h1,h2,h3')).toBeNull()
  expect(container.querySelector('h1')).toBe(container.querySelector('.digest-head h1'))
  expect(container.querySelector('.rail')).toBeNull()
  await waitFor(() => expect(document.title).toBe('Latest · No. 4 · CatchUp'))
  await expectAccessible(container)
})

it.each([
  [false, sources, 'Set up your model', 'Available once a model is set up and a source is added.'],
  [true, [], 'Add sources', 'Available once a source is added.'],
] as const)('offers %s / %s guidance while keeping a saved digest', async (ready, list, primary, reason) => {
  const { container } = mockPage({ ready, sources: [...list], latest: digest })
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: primary })).toHaveClass('btn-primary')
  expect(screen.getByRole('link', { name: primary })).not.toHaveClass('btn-lg')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveAccessibleDescription(reason)
  await expectAccessible(container)
})

it('titles an empty home without an edition', async () => {
  const { container } = mockPage()
  await screen.findByRole('button', { name: 'Generate digest' })
  await waitFor(() => expect(document.title).toBe('Latest · CatchUp'))
  await expectAccessible(container)
})
it('keeps the article beneath named run progress and source checks', async () => {
  const { container } = mockPage({ latest: digest, run })
  expect(await screen.findByRole('progressbar', { name: 'Sources checked: 2 of 3' })).toBeInTheDocument()
  const bar = screen.getByRole('region', { name: 'Digest run' })
  expect(bar).toHaveTextContent('Checking sources')
  expect(bar).toHaveTextContent('News')
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(bar.querySelector('h1,h2,h3')).toBeNull()
  expect(runStatus()).toHaveTextContent('Checking sources, 2 of 3')
  await expectAccessible(container)
})

it('shows linked-page progress after every source is checked without changing status text', async () => {
  const { container } = mockPage({ latest: digest, run: {
    ...run, source_checks: attentionChecks, context_total: 20, context_done: 7,
  } })
  const progress = await screen.findByRole('progressbar', { name: 'Linked pages read: 7 of 20' })
  expect(progress).toHaveAttribute('value', '7')
  expect(progress).toHaveAttribute('max', '20')
  expect(runStatus()).toHaveTextContent('Checking sources, 3 of 3')
  await expectAccessible(container)
})

it('shows linked-page progress after a source is deleted during the checks', async () => {
  const { container } = mockPage({ run: { ...run, context_total: 20, context_done: 7 } })
  expect(await screen.findByRole('progressbar', { name: 'Linked pages read: 7 of 20' }))
    .toBeInTheDocument()
  expect(runStatus()).toHaveTextContent('Checking sources, 2 of 3')
  await expectAccessible(container)
})

it.each([
  ['succeeded', 'compact', 'needs attention'],
  ['succeeded', 'compact', 'all fine'],
  ['succeeded', 'card', 'needs attention'],
  ['succeeded', 'card', 'all fine'],
  ['no_new_content', 'compact', 'needs attention'],
  ['no_new_content', 'compact', 'all fine'],
  ['no_new_content', 'card', 'needs attention'],
  ['no_new_content', 'card', 'all fine'],
  ['failed', 'compact', 'needs attention'],
  ['failed', 'compact', 'all fine'],
  ['failed', 'card', 'needs attention'],
  ['failed', 'card', 'all fine'],
] as const)('shows %s in the %s layout with %s', async (status, layout, variant) => {
  const latest = layout === 'compact' ? digest : null
  const { container } = mockPage({ latest, run: {
    ...run, status, error_kind: status === 'failed' ? 'run_failed' : null,
    error_message: status === 'failed' ? 'Run failed.' : null,
    digest_id: status === 'succeeded' && latest ? digest.id : null,
    source_checks: variant === 'all fine' ? fineChecks : attentionChecks,
  } })
  const region = await screen.findByRole('region', { name: 'Digest run' })
  if (latest) expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  if (status === 'succeeded') {
    expect(region).toHaveTextContent(latest ? 'Digest No. 4 is ready' : 'Your digest is ready')
    expect(region.querySelector('.result-meta')).not.toHaveTextContent('3 sources')
  }
  if (status === 'no_new_content') expect(region).toHaveTextContent('No new content')
  if (status === 'failed') {
    expect(screen.getByText('Digest generation failed')).toBeInTheDocument()
    if (layout === 'compact') {
      expect(within(region).getByText('Digest generation failed')).toBeInTheDocument()
    }
  }
  if (variant === 'all fine') {
    expect(region.querySelector('.check-list')).toBeNull()
    expect(within(region).queryByText('Needs attention', { exact: true })).toBeNull()
    expect(within(region).queryByText('Sources', { exact: true })).toBeNull()
  } else {
    if (layout === 'compact') {
      expect(within(region).getByText('Needs attention').tagName).toBe('P')
      expect(within(region).getByText('Needs attention')).toHaveClass('section-label')
    } else {
      expect(within(region).getByRole('heading', { name: 'Needs attention', level: 2 }))
        .toHaveClass('section-label')
    }
    expect(region.querySelectorAll('.check-list li')).toHaveLength(2)
    expect(within(region).getByText('News').closest('li')).toHaveTextContent('Failed')
    expect(within(region).getByText('News').closest('li')).toHaveTextContent('offline')
    expect(within(region).getByText('Blog').closest('li')).toHaveTextContent('Possible gap')
    expect(region).not.toHaveTextContent('Docs')
  }
  await expectAccessible(container)
})

it.each([
  ['needs attention', attentionChecks],
  ['all fine', fineChecks],
])('keeps all three checks under Sources during a %s collecting run', async (variant, checks) => {
  const { container } = mockPage({ run: { ...run, status: 'collecting', source_checks: checks } })
  await screen.findByRole('progressbar', { name: 'Sources checked: 3 of 3' })
  const card = screen.getByRole('region', { name: 'Digest run' })
  const details = card.querySelector('details')!
  expect(details.querySelector('summary')).toHaveTextContent('Show every source (3)')
  expect(details.querySelectorAll('.check-list li')).toHaveLength(3)
  expect(within(details).getByText('News')).toBeInTheDocument()
  expect(within(details).getByText('Blog')).toBeInTheDocument()
  expect(within(details).getByText('Docs')).toBeInTheDocument()
  if (variant === 'needs attention') expect(within(card).getByRole('heading', { name: 'Needs attention', level: 2 })).toBeInTheDocument()
  else expect(within(card).queryByText('Needs attention', { exact: true })).toBeNull()
  await expectAccessible(container)
})

it('keeps every checked source under a compact Sources label while collecting', async () => {
  const { container } = mockPage({ latest: digest, run: {
    ...run, status: 'collecting', source_checks: attentionChecks,
  } })
  await screen.findByRole('progressbar', { name: 'Sources checked: 3 of 3' })
  const bar = screen.getByRole('region', { name: 'Digest run' })
  const label = within(bar).getByText('Needs attention', { exact: true })
  expect(label.tagName).toBe('P')
  expect(label).toHaveClass('section-label')
  const details = bar.querySelector('details')!
  expect(details.querySelector('summary')).toHaveTextContent('Show every source (3)')
  expect(details.querySelectorAll('.check-list li')).toHaveLength(3)
  expect(within(details).getByText('News')).toBeInTheDocument()
  expect(within(details).getByText('Blog')).toBeInTheDocument()
  expect(within(details).getByText('Docs')).toBeInTheDocument()
  await expectAccessible(container)
})

it('shows a rate-limited check without repeating its error in the compact run bar', async () => {
  const rateLimitError = 'The source is rate limiting requests. Try again in about 120 seconds.'
  const { container } = mockPage({ latest: digest, run: {
    ...run, status: 'no_new_content', source_checks: attentionChecks.map(check =>
      check.source_title === 'News'
        ? { ...check, rate_limited: true, http_status: 429, error: rateLimitError } : check),
  } })
  await screen.findByRole('heading', { name: 'Technology' })
  const bar = screen.getByRole('region', { name: 'Digest run' })
  expect(bar).toHaveTextContent('No new content')
  const row = within(bar).getByText('News').closest('li')
  expect(row).toHaveTextContent('Rate limited · try later')
  expect(row).not.toHaveTextContent(rateLimitError)
  expect(bar).not.toHaveTextContent(rateLimitError)
  await expectAccessible(container)
})

it.each([['digest', digest], ['no digest', null]])(
  'omits the source-check label and list while queued with %s', async (_layout, latest) => {
    const { container } = mockPage({ latest, run: { ...run, status: 'queued', source_checks: [] } })
    expect(await screen.findByRole('progressbar', { name: 'Sources checked: 0 of 3' })).toBeInTheDocument()
    const runRegion = screen.getByRole('region', { name: 'Digest run' })
    expect(within(runRegion).queryByText('Sources', { exact: true })).toBeNull()
    expect(runRegion.querySelector('.check-list')).toBeNull()
    expect(container.querySelector('.check-list')).toBeNull()
  },
)

it('shows a saved result, held notes and checks without a new primary action', async () => {
  const { container } = mockPage({ latest: digest, run: {
    ...run, status: 'succeeded', digest_id: 4, digest_item_count: 2, digest_update_count: 1,
    waiting_count: 2, deferred_count: 3, prompt_tokens: 10, completion_tokens: 5,
  } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar).toHaveTextContent('Digest No. 4 is ready · 2 items (1 summarized, 1 in Creator updates) · Tokens: 10 in / 5 out')
  expect(bar).toHaveTextContent('2 items waiting for transcripts or captions')
  expect(bar).toHaveTextContent('3 videos deferred to the next run')
  expect(bar).toHaveTextContent('News')
  expect(bar.querySelectorAll('.btn-primary')).toHaveLength(0)
  expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveClass('btn-secondary')
  expect(runStatus()).toHaveTextContent('Digest ready: 2 items (1 summarized, 1 in Creator updates)')
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  await expectAccessible(container)
})

it('keeps the digest after a run finds nothing new', async () => {
  const { container } = mockPage({ latest: digest, run: { ...run, status: 'no_new_content' } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar).toHaveTextContent('Nothing new since your last digest')
  expect(bar).toHaveTextContent('News')
  expect(bar.querySelectorAll('.btn-primary')).toHaveLength(0)
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(runStatus()).toHaveTextContent('No new content')
  await expectAccessible(container)
})

it.each([
  ['auth_failed', 'Check settings'],
  ['provider_error', 'Try again'],
])('keeps the article and a single %s failure action', async (error_kind, primary) => {
  const { container } = mockPage({ latest: digest, run: {
    ...run, status: 'failed', error_kind, items_total: 5, items_done: 2, error_message: 'Run failed.',
  } })
  const bar = await screen.findByRole('region', { name: 'Digest run' })
  expect(bar).toHaveTextContent('2 of 5 items were summarized before the error.')
  expect(bar).toHaveTextContent('News')
  expect(bar.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(bar.querySelector('.btn-primary')).toHaveTextContent(primary)
  if (error_kind === 'auth_failed') expect(screen.getByRole('button', { name: 'Try again' })).toHaveClass('btn-secondary')
  expect(screen.queryByRole('alert')).toBeNull()
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(runStatus()).toHaveTextContent('Digest generation failed: Run failed.')
  await expectAccessible(container)
})

it.each([
  ['existing', digest],
  ['first', null],
])('swaps the %s article after a run, retaining status and focus', async (_case, latest) => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  const next = { ...digest, id: 9, topics: [{ ...digest.topics[0], title: 'New edition' }] }
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(latest)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({
      ...run, status: 'succeeded', digest_id: 9, digest_item_count: 2, digest_update_count: 1,
    })
    if (path === '/api/digests/9') return respond(next)
    throw Error(`Unexpected request ${path}`)
  })
  const focus = vi.spyOn(HTMLElement.prototype, 'focus')
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  const status = runStatus()
  if (latest) {
    const link = screen.getByRole('link', { name: 'Manage sources' })
    link.focus()
    focus.mockClear()
  }
  await advancePoll()
  expect(await screen.findByRole('heading', { name: 'New edition' })).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Technology' })).toBeNull()
  await waitFor(() => expect(document.title).toBe('Latest · No. 9 · CatchUp'))
  expect(fetchMock).toHaveBeenCalledWith('/api/digests/9', undefined)
  expect(fetchMock.mock.calls.some(([path]) => path === '/api/digests')).toBe(false)
  expect(runStatus()).toBe(status)
  expect(status.textContent).toBe('Digest ready: 2 items (1 summarized, 1 in Creator updates) · 2 sources need attention')
  if (latest) expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Manage sources' }))
  expect(focus).not.toHaveBeenCalled()
  focus.mockRestore()
})

it('keeps the previous article and links to the new edition when detail loading fails', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 9 })
    if (path === '/api/digests/9') return respond({
      error: { code: 'not_found', message: 'Not ready' },
    }, 404)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  await advancePoll()
  expect(await screen.findByText('Could not load the new digest')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View digest' })).toHaveAttribute('href', '/digests/9')
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(document.title).toBe('Latest · No. 4 · CatchUp')
})

it('keeps Generate available when the latest digest fails to load', async () => {
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond({
      error: { code: 'request_failed', message: 'Offline' },
    }, 503)
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByText('Could not load the latest digest')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View History' })).toHaveAttribute('href', '/digests')
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect(await screen.findByRole('progressbar')).toBeInTheDocument()
})

it('drops the startup latest-digest error when a run delivers a digest', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond({
      error: { code: 'request_failed', message: 'Latest unavailable' },
    }, 503)
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return respond({ ...digest, id: 8 })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the latest digest')
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  await screen.findByRole('progressbar')
  await advancePoll()
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(screen.queryByText('Could not load the latest digest')).toBeNull()
  expect(screen.queryByRole('alert')).toBeNull()
})

it('clears a failed new-digest fetch when another run is started', async () => {
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return respond({
      error: { code: 'not_found', message: 'Missing edition' },
    }, 404)
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond({ ...run, id: 2 })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByText('Could not load the new digest')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect(await screen.findByRole('progressbar')).toBeInTheDocument()
  expect(screen.queryByText('Could not load the new digest')).toBeNull()
})

it.each([
  ['failure', respond({ error: { code: 'not_found', message: 'Missing edition' } }, 404)],
  ['success', respond({ ...digest, id: 8 })],
])('shows a pending first digest without an action, then handles %s', async (outcome, response) => {
  let release!: (value: ReturnType<typeof respond>) => void
  const pending = new Promise<ReturnType<typeof respond>>(resolve => { release = resolve })
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond({
      ...run, status: 'succeeded', digest_id: 8, digest_item_count: 16, digest_update_count: 2,
      waiting_count: 2, deferred_count: 1, prompt_tokens: 15, completion_tokens: 4,
    })
    if (path === '/api/digests/8') return pending
    throw Error(path)
  })
  const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByText('Loading the new digest…')).toBeInTheDocument()
  const card = screen.getByRole('region', { name: 'Digest run' })
  expect(within(card).getByRole('heading', { name: 'Digest No. 8 is ready' })).toBeInTheDocument()
  expect(card).toHaveTextContent('16 items (14 summarized, 2 in Creator updates) · Tokens')
  expect(card).toHaveTextContent('Tokens: 15 in / 4 out')
  expect(card).toHaveTextContent('2 items waiting for transcripts or captions')
  expect(card).toHaveTextContent('1 video deferred to the next run')
  expect(card).toHaveTextContent('News')
  expect(card).toHaveTextContent('Blog')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(0)
  expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
  await expectAccessible(container)
  await act(async () => { release(response); await pending })
  if (outcome === 'failure') {
    expect(await screen.findByText('Could not load the new digest')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'View digest' })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'View digest' })).toHaveAttribute('href', '/digests/8')
    expect(container.querySelectorAll('.btn-primary')).toHaveLength(0)
  } else {
    expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
  }
  await expectAccessible(container)
})

it('keeps other startup request errors in the bar when an article is shown', async () => {
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond({
      error: { code: 'request_failed', message: 'Sources unavailable' },
    }, 503)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond(null)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('Could not load some page details')
  expect(screen.getByRole('alert')).toHaveTextContent('Sources unavailable')
})

it('pairs the latest-digest error title with its own failure message', async () => {
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({
      error: { code: 'request_failed', message: 'Model settings unavailable' },
    }, 503)
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond({
      error: { code: 'request_failed', message: 'Digest history unavailable' },
    }, 503)
    if (path === '/api/digest-runs/active') return respond(null)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  const alerts = await screen.findAllByRole('alert')
  const alert = alerts[0]
  expect(alert).toHaveTextContent('Could not load the latest digest')
  expect(alert).toHaveTextContent('Digest history unavailable')
  expect(alert).not.toHaveTextContent('Model settings unavailable')
  expect(alerts[1]).toHaveTextContent('Could not load some page details')
  expect(alerts[1]).toHaveTextContent('Model settings unavailable')
})

it('retains page-details failure separately when a failed latest load is replaced', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond({
      error: { code: 'request_failed', message: 'Sources unavailable' },
    }, 503)
    if (path === '/api/digests/latest') return respond({
      error: { code: 'request_failed', message: 'Digest history unavailable' },
    }, 503)
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return respond({ ...digest, id: 8 })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  const alerts = await screen.findAllByRole('alert')
  expect(alerts).toHaveLength(2)
  expect(alerts[0]).toHaveTextContent('Could not load the latest digest')
  expect(alerts[0]).toHaveTextContent('Digest history unavailable')
  expect(within(alerts[0]).getByRole('link', { name: 'View History' })).toHaveAttribute('href', '/digests')
  expect(alerts[1]).toHaveTextContent('Could not load some page details')
  expect(alerts[1]).toHaveTextContent('Sources unavailable')
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  await screen.findByRole('progressbar')
  await advancePoll()
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  const bar = screen.getByRole('region', { name: 'Digest run' })
  expect(within(bar).getByRole('alert')).toHaveTextContent('Could not load some page details')
  expect(within(bar).getByRole('alert')).toHaveTextContent('Sources unavailable')
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  expect(screen.queryByText('Could not load the latest digest')).toBeNull()
})

it.each([
  ['no_new_content', 8],
  ['succeeded', 9],
])('keeps a fetched edition when the next run ends %s', async (secondStatus, shownId) => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  let release!: (value: ReturnType<typeof respond>) => void
  const pending = new Promise<ReturnType<typeof respond>>(resolve => { release = resolve })
  let ninthFetches = 0
  // Hold an unexpected second fetch so a transient older edition cannot be hidden by its response.
  const repeatedNinth = new Promise<ReturnType<typeof respond>>(() => {})
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return pending
    if (path === '/api/digest-runs' && options?.method === 'POST') {
      return respond({ ...run, id: 2, status: 'collecting' })
    }
    if (path === '/api/digest-runs/2') return respond({
      ...run, id: 2, status: secondStatus, digest_id: secondStatus === 'succeeded' ? 9 : null,
    })
    if (path === '/api/digests/9') return ++ninthFetches === 1 ? respond({ ...digest, id: 9,
      topics: [{ ...digest.topics[0], title: 'Newer edition' }] }) : repeatedNinth
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  await advancePoll()
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/digests/8', undefined))
  const advanceSecondPoll = watchPollTimer()
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  await screen.findByRole('progressbar')
  await advanceSecondPoll()
  if (secondStatus === 'succeeded') {
    expect(await screen.findByRole('heading', { name: 'Newer edition' })).toBeInTheDocument()
  } else expect(runStatus()).toHaveTextContent('No new content')
  await act(async () => { release(respond({ ...digest, id: 8,
    topics: [{ ...digest.topics[0], title: 'Fetched edition' }] })); await pending })
  if (shownId === 9) {
    expect(screen.queryByRole('heading', { name: 'Fetched edition' })).toBeNull()
    expect(fetchMock.mock.calls.filter(([path]) => path === '/api/digests/9')).toHaveLength(1)
  }
  expect(await screen.findByRole('heading', { name: shownId === 8 ? 'Fetched edition' : 'Newer edition' }))
    .toBeInTheDocument()
  await waitFor(() => expect(document.title).toBe(`Latest · No. ${shownId} · CatchUp`))
})

it('hides an older digest fetch error after an overlapping run shows a newer edition', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  let release8!: (response: ReturnType<typeof respond>) => void
  const pending8 = new Promise<ReturnType<typeof respond>>(resolve => { release8 = resolve })
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return pending8
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond({ ...run, id: 2 })
    if (path === '/api/digest-runs/2') return respond({ ...run, id: 2, status: 'succeeded', digest_id: 9 })
    if (path === '/api/digests/9') return respond({ ...digest, id: 9,
      topics: [{ ...digest.topics[0], title: 'Newer edition' }] })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  await advancePoll()
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/digests/8', undefined))
  const advanceSecondPoll = watchPollTimer()
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  await screen.findByRole('progressbar')
  await act(async () => { release8(respond({ error: { code: 'not_found', message: 'Missing 8' } }, 404)); await pending8 })
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the new digest')
  await advanceSecondPoll()
  expect(await screen.findByRole('heading', { name: 'Newer edition' })).toBeInTheDocument()
  expect(screen.queryByRole('alert')).toBeNull()
  expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
})

it('hides an older fetch error when the newer digest resolves in the same tick', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  let release8!: (response: ReturnType<typeof respond>) => void
  let release9!: (response: ReturnType<typeof respond>) => void
  const pending8 = new Promise<ReturnType<typeof respond>>(resolve => { release8 = resolve })
  const pending9 = new Promise<ReturnType<typeof respond>>(resolve => { release9 = resolve })
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return pending8
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond({ ...run, id: 2 })
    if (path === '/api/digest-runs/2') return respond({ ...run, id: 2, status: 'succeeded', digest_id: 9 })
    if (path === '/api/digests/9') return pending9
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  await advancePoll()
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/digests/8', undefined))
  const advanceSecondPoll = watchPollTimer()
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  await screen.findByRole('progressbar')
  await advanceSecondPoll()
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/digests/9', undefined))
  await act(async () => {
    release9(respond({ ...digest, id: 9, topics: [{ ...digest.topics[0], title: 'Newer edition' }] }))
    release8(respond({ error: { code: 'not_found', message: 'Missing 8' } }, 404))
    await Promise.all([pending9, pending8])
  })
  expect(screen.getByRole('heading', { name: 'Newer edition' })).toBeInTheDocument()
  expect(screen.queryByRole('alert')).toBeNull()
  expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
})

it('keeps the higher digest error when an older pending fetch also fails', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  let release8!: (response: ReturnType<typeof respond>) => void
  const pending8 = new Promise<ReturnType<typeof respond>>(resolve => { release8 = resolve })
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return pending8
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond({ ...run, id: 2 })
    if (path === '/api/digest-runs/2') return respond({ ...run, id: 2, status: 'succeeded', digest_id: 9 })
    if (path === '/api/digests/9') return respond({
      error: { code: 'not_found', message: 'Missing 9' },
    }, 404)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  await advancePoll()
  await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/digests/8', undefined))
  const advanceSecondPoll = watchPollTimer()
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  await screen.findByRole('progressbar')
  await advanceSecondPoll()
  expect(await screen.findByRole('alert')).toHaveTextContent('Missing 9')
  expect(screen.getByRole('link', { name: 'View digest' })).toHaveAttribute('href', '/digests/9')
  await act(async () => {
    release8(respond({ error: { code: 'not_found', message: 'Missing 8' } }, 404))
    await pending8
  })
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  expect(screen.getByRole('alert')).toHaveTextContent('Could not load the new digest')
  expect(screen.getByRole('alert')).toHaveTextContent('Missing 9')
  expect(screen.getByRole('link', { name: 'View digest' })).toHaveAttribute('href', '/digests/9')
})

it('requests only the latest digest, never the full history list', async () => {
  mockPage()
  await screen.findByRole('heading', { name: 'Generate digest' })
  expect(fetchMock).toHaveBeenCalledWith('/api/digests/latest', undefined)
  expect(fetchMock.mock.calls.some(([path]) => path === '/api/digests')).toBe(false)
})

it('waits for all four startup requests before showing the no-digest page', async () => {
  let release!: () => void
  const pending = new Promise<void>(resolve => { release = resolve })
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') { await pending; return respond(null) }
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(screen.getByRole('heading', { name: 'Loading…' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Generate digest' })).toBeNull()
  release()
  expect(await screen.findByRole('button', { name: 'Generate digest' })).toBeInTheDocument()
})
function mockPage(options: { ready?: boolean; run?: unknown; sources?: unknown[]; latest?: unknown; detail?: unknown; preferences?: unknown } = {}) {
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: options.ready ?? true })
    if (path === '/api/sources') return respond(options.sources ?? sources)
    if (path === '/api/digests/latest') return respond(options.latest ?? null)
    if (path === '/api/digests/8' && options.detail) return respond(options.detail)
    if (path === '/api/digest-runs/active') return respond(options.run ?? null)
    if (path === '/api/settings/preferences' && options.preferences !== undefined) return respond(options.preferences)
    throw Error(`Unexpected request ${path}`)
  })
  return render(<MemoryRouter><Home/></MemoryRouter>)
}

beforeEach(() => { vi.stubGlobal('fetch', fetchMock) })
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); fetchMock.mockReset() })

it('limits the latest digest to the saved number of items', async () => {
  const { container } = mockPage({ latest: limitedDigest, preferences: { show_images: true, top_items: 5 } })
  await screen.findByRole('button', { name: 'Show all 8' })
  expect(container.querySelectorAll('article.item')).toHaveLength(5)
})

it('shows the latest digest in full when the preferences cannot be read', async () => {
  const { container } = mockPage({ latest: limitedDigest })
  await screen.findByRole('heading', { name: 'Alpha' })
  expect(container.querySelectorAll('article.item')).toHaveLength(8)
  expect(screen.queryByRole('button', { name: 'Show all 8' })).toBeNull()
})

it('moves focus to run-bar Generate when a new digest replaces the shown one while Show all has focus', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  const { container } = mockPage({
    latest: limitedDigest, detail: { ...limitedDigest, id: 8 },
    preferences: { show_images: true, top_items: 5 },
  })
  const showAll = await screen.findByRole('button', { name: 'Show all 8' })
  const generate = screen.getByRole('button', { name: 'Generate digest' })
  const original = fetchMock.getMockImplementation()!
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    return original(path, options)
  })
  showAll.focus()
  fireEvent.click(generate)
  await advancePoll()
  await waitFor(() => expect(container.querySelector('.digest-head')).toHaveTextContent('No. 8'))
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveFocus()
})

it.each(['Generate screen', 'run bar'])('keeps busy Generate focusable in the %s and ignores a second activation', async layout => {
  const { container } = mockPage({ latest: layout === 'run bar' ? digest : null })
  const generate = await screen.findByRole('button', { name: 'Generate digest' })
  const original = fetchMock.getMockImplementation()!
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) =>
    path === '/api/digest-runs' && options?.method === 'POST' ? respond(run) : original(path, options))
  generate.focus()
  fireEvent.click(generate)
  await screen.findByRole('button', { name: 'Generating…' })
  expect(generate).toHaveAttribute('aria-disabled', 'true')
  expect(generate).not.toBeDisabled()
  expect(generate).toHaveFocus()
  fireEvent.click(generate)
  expect(fetchMock.mock.calls.filter(([path, options]) =>
    path === '/api/digest-runs' && options?.method === 'POST')).toHaveLength(1)
  await expectAccessible(container)
})

it('moves focus to run-bar Generate when the first digest replaces the Generate screen', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  mockPage()
  const generate = await screen.findByRole('button', { name: 'Generate digest' })
  const original = fetchMock.getMockImplementation()!
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    if (path === '/api/digests/8') return respond({ ...digest, id: 8 })
    return original(path, options)
  })
  generate.focus()
  fireEvent.click(generate)
  await advancePoll()
  await screen.findByRole('heading', { name: 'Technology' })
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveFocus()
})

it('moves focus to run-bar Generate when a new digest replaces the shown one while an item control has focus', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  const latest = { ...digest, id: 7, topics: [{ ...digest.topics[0], items: [{
    ...digest.topics[0].items[0], id: 71, bookmarked: false, liked: false, rating: null, note: null,
  }] }] }
  const detail = { ...latest, id: 8, topics: [{ ...latest.topics[0], items: [{
    ...latest.topics[0].items[0], id: 81,
  }] }] }
  const { container } = mockPage({ latest, detail })
  const like = await screen.findByRole('button', { name: 'Like Saved story' })
  const generate = screen.getByRole('button', { name: 'Generate digest' })
  const original = fetchMock.getMockImplementation()!
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    return original(path, options)
  })
  like.focus()
  fireEvent.click(generate)
  await advancePoll()
  await waitFor(() => expect(container.querySelector('.digest-head')).toHaveTextContent('No. 8'))
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveFocus()
})

it("keeps focus on an item's title link when a new digest replaces the shown one", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  const latest = { ...digest, id: 7, topics: [{ ...digest.topics[0], items: [{
    ...digest.topics[0].items[0], id: 71, bookmarked: false, liked: false, rating: null, note: null,
  }] }] }
  const detail = { ...latest, id: 8, topics: [{ ...latest.topics[0], items: [{
    ...latest.topics[0].items[0], id: 81,
  }] }] }
  const { container } = mockPage({ latest, detail })
  const link = await screen.findByRole('link', { name: 'Saved story (opens the original)' })
  const generate = screen.getByRole('button', { name: 'Generate digest' })
  const original = fetchMock.getMockImplementation()!
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded', digest_id: 8 })
    return original(path, options)
  })
  link.focus()
  fireEvent.click(generate)
  await advancePoll()
  await waitFor(() => expect(container.querySelector('.digest-head')).toHaveTextContent('No. 8'))
  expect(screen.getByRole('button', { name: 'Generate digest' })).not.toHaveFocus()
  expect(link).toHaveFocus()
})

it.each([['Generate screen', true], ['run bar', true], ['run bar', false]])(
  'moves focus to model setup in the %s only when Generate was focused (%s)', async (layout, focused) => {
  mockPage({ latest: layout === 'run bar' ? digest : null })
  const generate = await screen.findByRole('button', { name: 'Generate digest' })
  const original = fetchMock.getMockImplementation()!
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) =>
    path === '/api/digest-runs' && options?.method === 'POST'
      ? respond({ error: { code: 'model_not_configured', message: 'Set up your model.' } }, 400)
      : original(path, options))
  if (focused) generate.focus()
  fireEvent.click(generate)
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeDisabled())
  const setup = screen.getAllByRole('link', { name: 'Set up your model' })[0]
  expect(setup).toHaveClass('btn-primary')
  expect(focused ? setup : document.body).toHaveFocus()
})

it.each([['existing sources', sources], ['no sources (fresh install)', []]])(
  'puts model setup first with a visible disabled Generate and a state-aware rail: %s', async (_case, list) => {
  const { container } = mockPage({ ready: false, sources: list })
  expect((await screen.findAllByRole('link', { name: 'Set up your model' }))[0]).toHaveClass('btn-primary')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeDisabled()
  expect(screen.getByText('Available once a model is set up and a source is added.')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Getting started' })).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Last digest' })).toBeNull()
  expect(screen.queryByRole('heading', { name: 'Your sources' })).toBeNull()
  expect(container.querySelector('.hero-last')).toBeNull()
  expect(screen.queryByRole('link', { name: 'Add sources' })).toBeNull()
  await expectAccessible(container)
})

it('offers Generate as the only primary action while idle', async () => {
  const { container } = mockPage({ sources: [{ kind: 'feed' }] })
  await screen.findByText(/Check your 1 source and summarize/)
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveClass('btn-primary')
  expect(screen.getByText(/Check your 1 source and summarize/)).toBeInTheDocument()
  await expectAccessible(container)
})

it('offers Add sources as the only primary action when the configured model has no sources', async () => {
  const { container } = mockPage({ ready: true, sources: [] })
  expect(await screen.findByRole('link', { name: 'Add sources' })).toHaveAttribute('href', '/sources')
  expect(screen.getByRole('link', { name: 'Add sources' })).toHaveClass('btn-primary')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  const generate = screen.getByRole('button', { name: 'Generate digest' })
  expect(generate).toBeDisabled()
  expect(generate).toHaveClass('btn-secondary')
  expect(generate).toHaveAccessibleDescription('Available once a source is added.')
})

it('does not show last-digest links in the no-digest guidance', async () => {
  const { container } = mockPage({ ready: true, sources: [] })
  await screen.findByRole('link', { name: 'Add sources' })
  expect(container.querySelector('.hero-last')).toBeNull()
  expect(screen.queryByRole('heading', { name: 'Last digest' })).toBeNull()
})

it('shows a running run, not the no-sources state, when sources are empty', async () => {
  const { container } = mockPage({ ready: true, sources: [], run: { ...run, status: 'collecting' } })
  expect(await screen.findByRole('button', { name: 'Generating…' })).toHaveAttribute('aria-disabled', 'true')
  expect(screen.getByRole('button', { name: 'Generating…' })).toHaveClass('btn-primary')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.queryByRole('link', { name: 'Add sources' })).toBeNull()
})

it.each(['collecting', 'summarizing'])('shows %s progress and named source outcomes', async status => {
  const { container } = mockPage({ run: { ...run, status, items_total: 12, items_done: 5 } })
  expect(await screen.findByRole('progressbar', {
    name: status === 'collecting' ? 'Sources checked: 2 of 3' : 'Items summarized: 5 of 12',
  })).toBeInTheDocument()
  const attention = within(screen.getByRole('heading', { name: 'Needs attention' }).nextElementSibling as HTMLElement)
  expect(attention.getByText('News').closest('li')).toHaveTextContent('Failed')
  expect(attention.getByText('Blog').closest('li')).toHaveTextContent('Possible gap')
  expect(attention.getByText('Failed')).toHaveClass('chip-error')
  expect(attention.getByText('Possible gap')).toHaveClass('chip-warn')
  expect(screen.getByRole('heading', { name: 'Your sources' }).closest('section'))
    .toHaveTextContent('1 podcast · 1 YouTube · 1 website')
  if (status === 'collecting') expect(runStatus()).toHaveTextContent('Checking sources, 2 of 3')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Generating…' })).toHaveAttribute('aria-disabled', 'true')
  expect(screen.getByRole('button', { name: 'Generating…' })).toHaveClass('btn-primary')
  await expectAccessible(container)
})

it('shows the saved digest with no primary action after success', async () => {
  const { container } = mockPage({ run: {
    ...run, status: 'succeeded', items_total: 12, items_done: 12, digest_id: 8,
    waiting_count: 2, deferred_count: 5, prompt_tokens: 12, completion_tokens: 4,
  }, detail: { ...digest, id: 8 } })
  const statusRegion = runStatus()
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(runStatus()).toBe(statusRegion)
  expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(0)
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveClass('btn-secondary')
  expect(screen.getByText('2 items waiting for transcripts or captions')).toBeInTheDocument()
  expect(screen.getByText('5 videos deferred to the next run')).toBeInTheDocument()
  expect(runStatus()).toHaveTextContent('Digest ready: 12 items')
  expect(screen.getByRole('region', { name: 'Digest run' })).toHaveTextContent('Tokens: 12 in / 4 out')
  await expectAccessible(container)
})

it('shows no primary action after a no-new-content run, with rate limit and held counts', async () => {
  const { container } = mockPage({ run: {
    ...run, status: 'no_new_content', waiting_count: 2, deferred_count: 5,
    source_checks: [{ ...run.source_checks[0], rate_limited: true, http_status: 429 }],
  } })
  expect(await screen.findByRole('heading', { name: 'No new content' })).toBeInTheDocument()
  expect(container.querySelector('.result-none .result-head .icon-result')).toBeInTheDocument()
  expect(container.querySelector('.result-none .result-meta')).toHaveTextContent('Your source could not be checked')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(0)
  expect(screen.getByText('Rate limited · try later')).toBeInTheDocument()
  expect(runStatus()).toHaveTextContent('No new content')
  await expectAccessible(container)
})

it.each([
  ['auth_failed', 'Check settings'], ['run_failed', 'Try again'],
  ['reasoning_rejected', 'Check settings'],
])('offers the right primary action for %s with reused summary copy', async (error_kind, primary) => {
  const { container } = mockPage({ run: {
    ...run, status: 'failed', error_kind, items_total: 12, items_done: 3,
    error_message: 'The provider rejected the API key. Check the model settings.',
  } })
  expect(await screen.findByText('The provider rejected the API key. Check the model settings.')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).toBeNull()
  expect(runStatus()).toHaveTextContent('Digest generation failed: The provider rejected the API key.')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(container.querySelector('.btn-primary')).toHaveTextContent(primary)
  expect(screen.getByText(/No digest was saved/)).toHaveTextContent('summaries are reused next time')
  await expectAccessible(container)
})

it('does not claim to have summarized zero items before an interrupted run', async () => {
  const { container } = mockPage({ run: { ...run, status: 'failed', error_kind: 'interrupted',
    items_total: 0, items_done: 0, error_message: 'Interrupted.' } })
  expect(await screen.findByText('Interrupted.')).toBeInTheDocument()
  expect(container.querySelector('.result-card .result-meta')).toHaveTextContent('No digest was saved.')
  expect(container.querySelector('.result-card .result-meta')).not.toHaveTextContent('0 of 0')
})

it('polls from summarizing to success with a persistent status region using fake timers', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond({ ...run, status: 'summarizing', items_total: 12, items_done: 5 })
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded',
      items_total: 12, items_done: 12, digest_id: 8 })
    if (path === '/api/digests/8') return respond({ ...digest, id: 8 })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByRole('status')).toHaveTextContent('Summarizing, 5 of 12')
  const statusRegion = runStatus()
  await advancePoll()
  expect(statusRegion).toBe(runStatus())
  expect(statusRegion).toHaveTextContent('Digest ready: 12 items')
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(runStatus()).toBe(statusRegion)
  await waitFor(() => expect(document.title).toBe('Latest · No. 8 · CatchUp'))
})

it('announces a polled run failure only through the persistent status region', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'failed',
      error_kind: 'provider_error', error_message: 'Provider is unavailable.' })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  await advancePoll()
  expect(screen.getByText('Provider is unavailable.')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).toBeNull()
  expect(runStatus()).toHaveTextContent('Digest generation failed: Provider is unavailable.')
})

it.each([
  [16, 14, 2, '16 items (14 summarized, 2 in Creator updates)'],
  [3, 3, 0, '3 items'],
  [2, 0, 2, '2 items in Creator updates'],
])('announces %i saved items (%i summarized, %i in Creator updates)', async (saved, summarized, updates, text) => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond({ ...run, status: 'summarizing',
      items_total: summarized, items_done: summarized })
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded',
      items_total: summarized, items_done: summarized, digest_id: 8, digest_item_count: saved,
      digest_update_count: updates })
    if (path === '/api/digests/8') return respond({ ...digest, id: 8 })
    throw Error(path)
  })
  const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
  await screen.findByRole('progressbar')
  const statusRegion = runStatus()
  await advancePoll()
  expect(runStatus().textContent).toBe(`Digest ready: ${text} · 2 sources need attention`)
  expect(await screen.findByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  expect(runStatus()).toBe(statusRegion)
  expect(container.querySelector('.run-bar .result-meta')?.textContent)
    .toContain(`Digest No. 8 is ready · ${text} · Tokens`)
})

it('keeps an active run visible when the latest digest fails to load', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond({ error: { code: 'request_failed', message: 'Latest unavailable' } }, 503)
    if (path === '/api/digest-runs/active') return respond({ ...run, status: 'summarizing',
      items_total: 12, items_done: 5 })
    if (path === '/api/digest-runs/1') return respond(run)
    throw Error(path)
  })
  const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByRole('progressbar', { name: 'Items summarized: 5 of 12' })).toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('Latest unavailable')
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Generating…' })).toHaveAttribute('aria-disabled', 'true')
})

it('keeps a startup latest-digest error visible through successful progress polls', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond({
      error: { code: 'request_failed', message: 'Latest unavailable' },
    }, 503)
    if (path === '/api/digest-runs/active' || path === '/api/digest-runs/1') {
      return respond({ ...run, status: 'summarizing', items_total: 12, items_done: 5 })
    }
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the latest digest')
  await advancePoll(2000)
  expect(fetchMock.mock.calls.filter(([path]) => path === '/api/digest-runs/1')).toHaveLength(2)
  expect(screen.getByRole('alert')).toHaveTextContent('Could not load the latest digest')
})

it('does not invent source counts when the source list cannot be read', async () => {
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond({
      error: { code: 'request_failed', message: 'Sources unavailable' },
    }, 503)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond(null)
    throw Error(path)
  })
  const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Sources unavailable')
  expect(screen.getByText('Check your sources and summarize what is new.'))
    .toBeInTheDocument()
  expect(screen.queryByText(/Check your 0 sources/)).toBeNull()
  expect(screen.queryByText(/Add sources before generating a digest/)).toBeNull()
  expect(screen.queryByRole('heading', { name: 'Your sources' })).toBeNull()
  expect(screen.queryByRole('link', { name: 'Add sources' })).toBeNull()
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled()
  expect(screen.getByRole('button', { name: 'Generate digest' })).toHaveClass('btn-primary')
  await expectAccessible(container)
})

it('starts one run and shows its saved article without requesting the list', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond(run)
    if (path === '/api/digest-runs/1') return respond({ ...run, status: 'succeeded',
      items_total: 12, items_done: 12, digest_id: 9 })
    if (path === '/api/digests/9') return respond({ ...digest, id: 9 })
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled())
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect(await screen.findByRole('progressbar', { name: 'Sources checked: 2 of 3' })).toBeInTheDocument()
  expect(fetchMock.mock.calls.filter(([path, options]) => path === '/api/digest-runs'
    && options?.method === 'POST')).toHaveLength(1)
  await advancePoll()
  await screen.findByText('New from sources you follow, listed without a summary because no transcript or captions were available.')
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
  await waitFor(() => expect(document.title).toBe('Latest · No. 9 · CatchUp'))
  expect(screen.queryByRole('link', { name: 'View digest' })).toBeNull()
  expect(fetchMock.mock.calls.some(([path]) => path === '/api/digests')).toBe(false)
})

it('switches to first-run after a model-not-configured POST', async () => {
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/digest-runs' && options?.method === 'POST') {
      return respond({ error: { code: 'model_not_configured', message: 'Set up your model' } }, 400)
    }
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled())
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect((await screen.findAllByRole('link', { name: 'Set up your model' }))[0]).toHaveClass('btn-primary')
  expect(screen.getByRole('button', { name: 'Generate digest' })).toBeDisabled()
})

it('hides a failed run card when a retry reveals the model is not configured', async () => {
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond({
      ...run, status: 'failed', error_kind: 'provider_error', error_message: 'Provider unavailable.',
    })
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond({
      error: { code: 'model_not_configured', message: 'Set up your model' },
    }, 400)
    throw Error(path)
  })
  const { container } = render(<MemoryRouter><Home/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Try again' }))
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeDisabled())
  expect(screen.queryByText('Digest generation failed')).toBeNull()
  expect(container.querySelector('.result-card')).toBeNull()
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
  expect(screen.getAllByRole('link', { name: 'Set up your model' })[0]).toHaveClass('btn-primary')
})

it('hides a completed run line in the bar when the model becomes unconfigured', async () => {
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(digest)
    if (path === '/api/digest-runs/active') return respond({ ...run, status: 'succeeded', digest_id: 4 })
    if (path === '/api/digest-runs' && options?.method === 'POST') return respond({
      error: { code: 'model_not_configured', message: 'Set up your model' },
    }, 400)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button', { name: 'Generate digest' }))
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeDisabled())
  expect(screen.getByRole('region', { name: 'Digest run' }).querySelector('.result-meta')).toBeNull()
  expect(screen.getByRole('heading', { name: 'Technology' })).toBeInTheDocument()
})

it.each([null, digest])('keeps running progress in first run with digest %s', async latest => {
  const { container } = mockPage({ ready: false, latest, run })
  expect(await screen.findByRole('progressbar', { name: 'Sources checked: 2 of 3' })).toBeInTheDocument()
  expect(container.querySelectorAll('.btn-primary')).toHaveLength(1)
})

it('uses action-specific alerts when starting or checking a run fails', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  const advancePoll = watchPollTimer()
  let started = false
  fetchMock.mockImplementation(async (path: string, options?: RequestInit) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond(null)
    if (path === '/api/digest-runs' && options?.method === 'POST') {
      if (!started) {
        started = true
        return respond({ error: { code: 'provider_error', message: 'Try later' } }, 503)
      }
      return respond(run)
    }
    if (path === '/api/digest-runs/1') return respond({
      error: { code: 'request_failed', message: 'Progress unavailable' },
    }, 503)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled())
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not start digest')
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect(await screen.findByRole('progressbar')).toBeInTheDocument()
  await advancePoll()
  expect(screen.getByRole('alert')).toHaveTextContent('Could not check digest progress')
})

it('recovers a run-active conflict without a duplicate run', async () => {
  let activeReads = 0
  fetchMock.mockImplementation(async (path: string) => {
    if (path === '/api/settings/model') return respond({ key_set: true })
    if (path === '/api/sources') return respond(sources)
    if (path === '/api/digests/latest') return respond(null)
    if (path === '/api/digest-runs/active') return respond(++activeReads === 1 ? null : run)
    if (path === '/api/digest-runs') return respond({ error: { code: 'run_active', message: 'Already active' } }, 409)
    if (path === '/api/digest-runs/1') return respond(run)
    throw Error(path)
  })
  render(<MemoryRouter><Home/></MemoryRouter>)
  await waitFor(() => expect(screen.getByRole('button', { name: 'Generate digest' })).toBeEnabled())
  fireEvent.click(screen.getByRole('button', { name: 'Generate digest' }))
  expect(await screen.findByRole('progressbar', { name: 'Sources checked: 2 of 3' })).toBeInTheDocument()
  expect(fetchMock.mock.calls.filter(([path, options]) => path === '/api/digest-runs'
    && options?.method === 'POST')).toHaveLength(1)
})
