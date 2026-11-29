import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import History from './History'
import { expectAccessible } from '../test/accessibility'

const fetchMock = vi.fn()
const respond = (value: unknown, status = 200) => ({
  ok: status < 400, status, json: async () => value,
})

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
  vi.unstubAllGlobals()
  fetchMock.mockReset()
})

it('shows saved digests with time, item and source counts and detail links', async () => {
  fetchMock.mockResolvedValue(respond([
    { id: 3, created_at: '2026-10-03T10:00:00Z', item_count: 8, source_count: 2,
      language: 'zh-Hans', topics: ['中文主题'], creator_updates_only: false },
    { id: 1, created_at: '2026-10-01T10:00:00Z', item_count: 1, source_count: 1,
      language: 'en', topics: [], creator_updates_only: true },
  ]))
  const { container } = render(<MemoryRouter><History /></MemoryRouter>)
  await screen.findByRole('heading', { name: 'Archive' })
  const links = Array.from(container.querySelectorAll<HTMLAnchorElement>('.history-list a'))
  expect(links.map((link) => link.getAttribute('href'))).toEqual(['/digests/3', '/digests/1'])
  expect(links[0].querySelector('time')).toHaveAttribute('dateTime', '2026-10-03T10:00:00Z')
  expect(links[0].querySelector('.edition')?.textContent).toBe('No. 3 · ')
  expect(links[0].closest('li')).toHaveTextContent('8 items · 2 sources')
  expect(links[1].closest('li')).toHaveTextContent('1 item · 1 source')
  expect(fetchMock.mock.calls.filter(([url]) => url === '/api/digests')).toEqual([['/api/digests', undefined]])
  expect(screen.getByText('中文主题')).toHaveAttribute('lang', 'zh-Hans')
  expect(screen.getByText('Creator updates only')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Archive' })).toBeInTheDocument()
  await expectAccessible(container)
})

const savedDigest = { id: 3, created_at: '2026-10-03T10:00:00Z', item_count: 8, source_count: 2,
  language: 'en', topics: ['News'], creator_updates_only: false }

it.each([4, 1])('counts bookmarks in the side information (%i)', async count => {
  fetchMock.mockImplementation(async (url: string) => respond(
    url === '/api/digests' ? [savedDigest] : Array.from({ length: count }, (_, id) => ({ id }))))
  const { container } = render(<MemoryRouter><History/></MemoryRouter>)
  const box = (await screen.findByRole('heading', { name: 'Bookmarks' })).closest('section')!
  expect(container.querySelector('.rail')).toContainElement(box)
  expect(box.querySelector('.rail-big')).toHaveTextContent(String(count))
  expect(box.querySelector('.rail-meta')?.textContent).toBe(count === 1 ? 'bookmarked item' : 'bookmarked items')
  expect(within(box).getByRole('link', { name: 'Open Bookmarks' })).toHaveAttribute('href', '/bookmarks')
  await expectAccessible(container)
})

it('puts the Bookmarks box after Archive', async () => {
  fetchMock.mockImplementation(async (url: string) => respond(url === '/api/digests' ? [savedDigest] : [{ id: 1 }]))
  const { container } = render(<MemoryRouter><History/></MemoryRouter>)
  await screen.findByRole('heading', { name: 'Archive' })
  await screen.findByRole('heading', { name: 'Bookmarks' })
  expect(Array.from(container.querySelectorAll('.rail .rail-title')).map(title => title.textContent))
    .toEqual(['Archive', 'Bookmarks', 'Kept as saved'])
  await expectAccessible(container)
})

it('invites a first bookmark', async () => {
  fetchMock.mockImplementation(async (url: string) => respond(url === '/api/digests' ? [savedDigest] : []))
  render(<MemoryRouter><History/></MemoryRouter>)
  const box = (await screen.findByRole('heading', { name: 'Bookmarks' })).closest('section')!
  expect(box).toHaveTextContent('Bookmark an item in a digest to keep it here.')
  expect(within(box).getByRole('link', { name: 'Open Bookmarks' })).toHaveAttribute('href', '/bookmarks')
})

it('lists digests when bookmarks cannot be loaded', async () => {
  fetchMock.mockImplementation(async (url: string) => {
    if (url === '/api/bookmarks') throw new Error('Bookmarks offline')
    return respond([savedDigest])
  })
  const { container } = render(<MemoryRouter><History/></MemoryRouter>)
  await screen.findByRole('heading', { name: 'Archive' })
  expect(fetchMock).toHaveBeenCalledWith('/api/bookmarks', undefined)
  expect(container.querySelector('.history-list a')).toHaveAttribute('href', '/digests/3')
  expect(screen.queryByRole('alert')).toBeNull()
  expect(screen.queryByRole('heading', { name: 'Bookmarks' })).toBeNull()
  await expectAccessible(container)
})

it('shows empty history and request errors', async () => {
  fetchMock.mockResolvedValueOnce(respond([]))
  const page = render(<MemoryRouter><History /></MemoryRouter>)
  expect(await screen.findByText('No saved digests yet')).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Archive' })).toBeNull()
  await expectAccessible(page.container)
  page.unmount()
  fetchMock.mockResolvedValueOnce(respond({ error: { code: 'request_failed', message: 'Unavailable' } }, 503))
  render(<MemoryRouter><History /></MemoryRouter>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Unavailable')
})

it.each([true, false])('links to Bookmarks (saved digests: %s)', async saved => {
  fetchMock.mockResolvedValue(respond(saved ? [
    { id: 3, created_at: '2026-10-03T10:00:00Z', item_count: 1, source_count: 1,
      language: 'en', topics: ['News'], creator_updates_only: false },
  ] : []))
  const { container } = render(<MemoryRouter><History/></MemoryRouter>)
  if (saved) await screen.findByRole('heading', { name: 'Archive' })
  else await screen.findByRole('heading', { name: 'No saved digests yet' })
  expect(within(container.querySelector('.page-head') as HTMLElement).getByRole('link', { name: 'Bookmarks' }))
    .toHaveAttribute('href', '/bookmarks')
})
