import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ApiError, request } from '../api/client'
import { DigestArticle } from '../components/DigestArticle'
import { plural, tokenTotals } from '../components/format'
import type { Digest } from '../components/DigestArticle'
import { Icon } from '../components/Icon'
import { textLang } from '../components/lang'
import { useDocumentTitle } from '../components/useDocumentTitle'
import { Alert, Button, Chip, PageHead, Progress, Rail, StatusRegion, Stepper, buttonClass } from '../components/ui'

type Check = {
  source_id: number; source_title: string; status: string; possible_gap: boolean
  error: string | null; http_status: number | null; rate_limited: boolean
}
type Run = {
  id: number; status: string; items_total: number; items_done: number; sources_total: number
  context_total?: number; context_done?: number
  digest_item_count: number | null; digest_update_count: number | null
  source_checks: Check[]; error_kind: string | null; error_message: string | null; digest_id: number | null
  waiting_count: number; deferred_count: number; prompt_tokens: number | null; completion_tokens: number | null
  x_reads?: number; x_waiting_accounts?: number
}
type Source = { id: number; kind: string }
// "16 items (14 summarized, 2 in Creator updates)": the saved total, split when Creator updates are part of it.
function savedItems(run: Run) {
  const total = run.digest_item_count ?? run.items_total
  const updates = run.digest_update_count ?? 0
  if (!updates) return plural(total, 'item')
  if (updates >= total) return `${plural(total, 'item')} in Creator updates`
  return `${plural(total, 'item')} (${total - updates} summarized, ${updates} in Creator updates)`
}
const active = (run: Run) => ['queued', 'collecting', 'summarizing', 'grouping'].includes(run.status)
const configErrors = ['auth_failed', 'insufficient_balance', 'model_not_configured', 'connection_failed', 'reasoning_rejected']

const needsAttention = (check: Check) => check.status === 'failed' || check.rate_limited || check.possible_gap

function uncheckedSources(run: Run): string | null {
  const checks = run.source_checks
  return checks.length && checks.every(check => check.status === 'failed')
    ? checks.length === 1 ? 'Your source could not be checked' : `None of your ${checks.length} sources could be checked`
    : null
}

function groupedChecks(checks: Check[]): Check[][] {
  const groups: Check[][] = []
  const errors = new Map<string, Check[]>()
  for (const check of checks) {
    if (check.status === 'failed' && !check.rate_limited && check.error) {
      const group = errors.get(check.error)
      if (group) { group.push(check); continue }
      const entry = [check]
      errors.set(check.error, entry)
      groups.push(entry)
    } else groups.push([check])
  }
  return groups
}

function SourceChecks({ checks, label, compact = false, sources, group = true, notes = true }: {
  checks: Check[]; label?: string; compact?: boolean; sources: Source[] | null; group?: boolean; notes?: boolean
}) {
  if (!checks.length) return null
  const entries = group ? groupedChecks(checks) : checks.map(check => [check])
  return <>{label && (compact ? <p className="section-label">{label}</p> : <h2 className="section-label">{label}</h2>)}
    <ul className="check-list">{entries.map(entry => {
      const check = entry[0]
      const gap = entry.some(check => check.possible_gap)
      const failedX = entry.some(check => check.status === 'failed' && !check.rate_limited
        && sources?.some(source => source.id === check.source_id && source.kind === 'x'))
      return <li className="check-row" key={check.source_id}>
      <span className="check-title">{entry.map((check, index) => <span key={check.source_id}>
        {index > 0 && ', '}<span lang={textLang(check.source_title)}>{check.source_title}</span>
      </span>)}</span><span className="check-status">
        <Chip tone={check.rate_limited ? 'warn' : check.status === 'failed' ? 'error'
          : check.status === 'new_items' ? 'ok' : 'neutral'}>
          {check.rate_limited ? 'Rate limited · try later' : ({
            failed: 'Failed', new_items: 'New items', no_new_items: 'No new items',
            deferred: 'Waits for the next run',
          } as Record<string, string>)[check.status] ?? check.status}
        </Chip>
        {gap && <Chip tone="warn"
          title="Older items may have dropped off the feed between checks.">Possible gap</Chip>}
      </span>
      {!check.rate_limited && check.error && <span className="check-error">{check.error}</span>}
      {notes && failedX && <Link className="check-note" to="/settings">Check the X token in Settings</Link>}
      {notes && gap && <span className="check-note">Older items may have dropped off the feed between checks.</span>}
    </li>})}</ul></>
}

function HeldNotes({ run }: { run: Run }) {
  return run.waiting_count || run.deferred_count || run.x_reads || run.x_waiting_accounts
    ? <ul className="held-notes">
    {!!run.waiting_count && <li>{plural(run.waiting_count, 'item')} waiting for transcripts or captions</li>}
    {!!run.deferred_count && <li>{plural(run.deferred_count, 'video')} deferred to the next run</li>}
    {!!run.x_reads && <li>{plural(run.x_reads, 'X post')} read</li>}
    {!!run.x_waiting_accounts && <li>{plural(run.x_waiting_accounts, 'X account')}{' '}
      {run.x_waiting_accounts === 1 ? 'has' : 'have'} posts waiting for the next run</li>}
  </ul> : null
}

function RunStateContent({ run, compact, firstRun, loadingNewDigest, configurationError, sources }: {
  run: Run; compact: boolean; firstRun: boolean; loadingNewDigest?: boolean; configurationError?: boolean
  sources: Source[] | null
}) {
  if (active(run)) {
    const checking = run.status === 'collecting' || run.status === 'queued'
    const reading = run.status === 'collecting'
      && (run.context_total ?? 0) > 0
    const progress = reading ? run.context_done ?? 0 : checking ? run.source_checks.length : run.items_done
    const total = reading ? run.context_total ?? 0 : checking ? run.sources_total : run.items_total
    const content = <>
      <Stepper current={run.status === 'queued' ? 'collecting'
        : run.status === 'grouping' ? 'grouping' : run.status as 'collecting' | 'summarizing'}/>
      <Progress label={reading ? `Linked pages read: ${progress} of ${total}`
        : checking ? `Sources checked: ${progress} of ${total}`
        : `Items summarized: ${progress} of ${total}`}
        value={progress} max={total}/>
      <SourceChecks checks={run.source_checks.filter(needsAttention)} label="Needs attention" compact={compact} sources={sources}/>
      {run.source_checks.length > 0 && <details className="source-checks-all">
        <summary>Show every source ({run.source_checks.length})</summary>
        <SourceChecks checks={run.source_checks} sources={sources} group={false} notes={false}/>
      </details>}
    </>
    return compact ? content : <section className="card run-card" aria-label="Digest run">{content}</section>
  }

  if (firstRun) return null

  const attentionChecks = run.source_checks.filter(needsAttention)
  if (run.status === 'succeeded' || run.status === 'no_new_content') {
    const succeeded = run.status === 'succeeded'
    const title = succeeded ? run.digest_id ? `Digest No. ${run.digest_id} is ready` : 'Your digest is ready' : 'No new content'
    const details = succeeded
      ? <>{savedItems(run)}
        {' · '}{tokenTotals(run.prompt_tokens, run.completion_tokens)}</>
      : <>{uncheckedSources(run) ?? 'Nothing new since your last digest'} · {tokenTotals(run.prompt_tokens, run.completion_tokens)}</>
    const content = <>
      {compact ? <p className="result-meta">{title} · {details}</p>
        : <div className="result-head">
          <Icon name={succeeded ? 'check' : 'info'} className="icon icon-result"/>
          <div><h2 className="result-title">{title}</h2><p className="result-meta">{details}</p></div>
        </div>}
      {!compact && succeeded && loadingNewDigest && <p>Loading the new digest…</p>}
      <HeldNotes run={run}/><SourceChecks checks={attentionChecks} label="Needs attention" compact={compact} sources={sources}/>
    </>
    return compact ? content : <section className={`card result-card ${succeeded ? 'result-ok' : 'result-none'}`}
      aria-label="Digest run">{content}</section>
  }

  if (run.status === 'failed') {
    const details = run.items_total > 0
      ? <>{run.items_done} of {run.items_total} items were summarized before the error.
        {' '}No digest was saved; all {run.items_total} items stay pending and those summaries are reused next time.</>
      : 'No digest was saved.'
    const result = <>
      <p className="result-meta">{details}{' · '}{tokenTotals(run.prompt_tokens, run.completion_tokens)}</p>
      {!!run.x_reads && <ul className="held-notes"><li>{plural(run.x_reads, 'X post')} read</li></ul>}
      <SourceChecks checks={attentionChecks} label="Needs attention" compact={compact} sources={sources}/>
    </>
    return <>
      <Alert tone="error" announce={false} title="Digest generation failed"
        actions={!compact && configurationError &&
          <Link className={buttonClass('primary')} to="/settings">Check settings</Link>}>
        {run.error_message || 'Digest generation failed. Try again.'}
      </Alert>
      {compact ? result : <section className="card result-card" aria-label="Digest run">{result}</section>}
    </>
  }
  return null
}

export default function Home() {
  const [run, setRun] = useState<Run | null>(null)
  const [modelReady, setModelReady] = useState<boolean | null>(null)
  const [sources, setSources] = useState<Source[] | null>(null)
  const [digest, setDigest] = useState<Digest | null>(null)
  const [showImages, setShowImages] = useState(true)
  const [topItems, setTopItems] = useState(0)
  const [loading, setLoading] = useState(true)
  const [latestLoadError, setLatestLoadError] = useState<string | null>(null)
  const [pageDetailsError, setPageDetailsError] = useState<string | null>(null)
  const [error, setError] = useState<{ title: string; message: string; source?: 'poll' } | null>(null)
  const [newDigestError, setNewDigestError] = useState<{ id: number; message: string } | null>(null)
  const pageMounted = useRef(false)
  const generateScreenRef = useRef<HTMLButtonElement>(null)
  const runBarRef = useRef<HTMLButtonElement>(null)
  const setupRef = useRef<HTMLAnchorElement>(null)
  const focusNext = useRef<'generate' | 'setup' | null>(null)
  const [pendingDigests] = useState(() => new Set<number>())
  useDocumentTitle(digest ? `Latest · No. ${digest.id}` : 'Latest')

  useLayoutEffect(() => {
    if (focusNext.current === 'generate') runBarRef.current?.focus()
    if (focusNext.current === 'setup') setupRef.current?.focus()
    focusNext.current = null
  }, [digest?.id, modelReady])

  useEffect(() => {
    pageMounted.current = true
    return () => { pageMounted.current = false }
  }, [])

  useEffect(() => {
    let mounted = true
    Promise.allSettled([
      request<{ key_set: boolean }>('/settings/model'),
      request<Source[]>('/sources'),
      request<Digest | null>('/digests/latest'),
      request<Run | null>('/digest-runs/active'),
      request<{ show_images: boolean; top_items?: number }>('/settings/preferences'),
    ] as const).then(([settings, savedSources, history, current, preferences]) => {
      if (!mounted) return
      setModelReady(settings.status === 'fulfilled' ? settings.value.key_set : true)
      if (savedSources.status === 'fulfilled') setSources(savedSources.value)
      if (history.status === 'fulfilled') setDigest(history.value)
      if (current.status === 'fulfilled') setRun(current.value)
      setShowImages(preferences.status === 'fulfilled' ? preferences.value.show_images !== false : true)
      setTopItems(preferences.status === 'fulfilled' ? preferences.value.top_items ?? 0 : 0)
      if (history.status === 'rejected') setLatestLoadError((history.reason as Error).message)
      const detailsFailure = [settings, savedSources, current].find(result => result.status === 'rejected')
      if (detailsFailure?.status === 'rejected') setPageDetailsError((detailsFailure.reason as Error).message)
      setLoading(false)
    })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    if (!run || !active(run)) return
    let mounted = true
    const timer = window.setInterval(() => {
      request<Run>(`/digest-runs/${run.id}`)
        .then(result => { if (mounted) {
          setRun(result)
          setError(previous => previous?.source === 'poll' ? null : previous)
        } })
        .catch((reason: Error) => { if (mounted) setError({
          title: 'Could not check digest progress', message: reason.message, source: 'poll',
        }) })
    }, 1000)
    return () => { mounted = false; window.clearInterval(timer) }
  }, [run?.id, run?.status])

  useEffect(() => {
    const id = run?.status === 'succeeded' ? run.digest_id : null
    if (!id || (digest && digest.id >= id) || pendingDigests.has(id)) return
    pendingDigests.add(id)
    request<Digest>(`/digests/${id}`)
      .then(result => { if (pageMounted.current) {
        if (!digest && generateScreenRef.current === document.activeElement) focusNext.current = 'generate'
        if (digest && document.activeElement?.closest('.item-actions, .digest-limit')) focusNext.current = 'generate'
        setDigest(previous => !previous || result.id > previous.id ? result : previous)
        setNewDigestError(previous => previous?.id === id ? null : previous)
      } })
      .catch((reason: Error) => { if (pageMounted.current) setNewDigestError(previous =>
        !previous || id >= previous.id ? { id, message: reason.message } : previous) })
      .finally(() => { pendingDigests.delete(id) })
  }, [run?.status, run?.digest_id, digest?.id])

  async function generate() {
    if (running || modelReady === null) return
    setError(null)
    setNewDigestError(null)
    try {
      setRun(await request<Run>('/digest-runs', { method: 'POST' }))
    } catch (reason) {
      if (reason instanceof ApiError && reason.code === 'run_active') {
        try { setRun(await request<Run | null>('/digest-runs/active')) }
        catch (refreshError) { setError({
          title: 'Could not resume digest run', message: (refreshError as Error).message,
        }) }
      } else if (reason instanceof ApiError && reason.code === 'model_not_configured') {
        if (document.activeElement === (digest ? runBarRef.current : generateScreenRef.current)) {
          focusNext.current = 'setup'
        }
        setModelReady(false)
      } else setError({ title: 'Could not start digest', message: (reason as Error).message })
    }
  }

  const firstRun = modelReady === false
  const running = !!run && active(run)
  const noSources = modelReady === true && sources?.length === 0 && !run
  const checkedSources = sources?.filter(source => source.kind !== 'capture')
  const state = firstRun ? 'first-run' : run?.status ?? 'idle'
  const configurationError = state === 'failed' && configErrors.includes(run?.error_kind ?? '')
  const visibleNewDigestError = newDigestError && (!digest || newDigestError.id > digest.id) ? newDigestError : null
  const attentionCount = run?.source_checks.filter(needsAttention).length ?? 0
  const attentionSuffix = attentionCount ? ` · ${plural(attentionCount, 'source')} ${attentionCount === 1 ? 'needs' : 'need'} attention` : ''
  const status = run?.status === 'collecting' || run?.status === 'queued'
    ? `Checking sources, ${run.source_checks.length} of ${run.sources_total}`
    : run?.status === 'summarizing' || run?.status === 'grouping'
      ? `Summarizing, ${run.items_done} of ${run.items_total}`
      : run?.status === 'succeeded' ? `Digest ready: ${savedItems(run)}${attentionSuffix}`
        : run?.status === 'no_new_content' ? uncheckedSources(run)
          ? `No new content. ${uncheckedSources(run)}.` : `No new content${attentionSuffix}`
          : run?.status === 'failed' ? `Digest generation failed: ${run.error_message || 'Digest generation failed. Try again.'}` : ''

  return <>
  {loading ? <section className="page page-generate"><PageHead title="Loading…"/></section>
    : digest ? <DigestArticle digest={digest} showImages={showImages} topItems={topItems} className="page-home" before={
      <section className="run-bar" aria-label="Digest run">
        <div className="run-bar-actions">
          {firstRun ? <>
            <Link className={buttonClass('primary')} to="/settings" ref={setupRef}>Set up your model</Link>
            <Button disabled aria-describedby="home-model-why">Generate digest</Button>
            <p className="hero-meta" id="home-model-why">Available once a model is set up and a source is added.</p>
          </> : noSources ? <>
            <Link className={buttonClass('primary')} to="/sources">Add sources</Link>
            <Button disabled aria-describedby="home-sources-why">Generate digest</Button>
            <p className="hero-meta" id="home-sources-why">Available once a source is added.</p>
          </> : <>
            {configurationError && <Link className={buttonClass('primary')} to="/settings">Check settings</Link>}
            <Button variant={running || state === 'idle' || state === 'failed' && !configurationError ? 'primary' : 'secondary'}
              type="button" ref={runBarRef} onClick={() => void generate()} aria-disabled={running || modelReady === null}>
              {running ? 'Generating…' : state === 'failed' ? 'Try again' : 'Generate digest'}
            </Button>
          </>}
          {checkedSources && <p className="hero-meta">{plural(checkedSources.length, 'source')} ·{' '}
            <Link to="/sources">Manage sources</Link></p>}
        </div>
        {pageDetailsError && <Alert tone="error" title="Could not load some page details">
          {pageDetailsError}</Alert>}
        {error && <Alert tone="error" title={error.title}>{error.message}</Alert>}
        {visibleNewDigestError && <Alert tone="error" title="Could not load the new digest"
          actions={<Link to={`/digests/${visibleNewDigestError.id}`}>View digest</Link>}>
          {visibleNewDigestError.message}
        </Alert>}
        {run && <RunStateContent run={run} compact firstRun={firstRun} sources={sources}/>}
      </section>
    }/>
    : <section className="page page-generate">
    <PageHead title={firstRun ? 'Set up CatchUp' : noSources ? 'Add your first sources' : 'Generate digest'} lede={firstRun
      ? 'CatchUp checks the sources you follow and summarizes what is new with your own AI model.'
      : noSources ? 'Add a blog, podcast, channel, or profile you follow. Each digest then covers what is new since the previous one.'
        : sources === null ? 'Check your sources and summarize what is new.'
          : `Check your ${plural(checkedSources?.length ?? 0, 'source')} and summarize what is new.`}
      className="hero">
      <div className="hero-actions">
        {firstRun ? <>
          <Link className={buttonClass('primary', 'lg')} to="/settings" ref={setupRef}>Set up your model</Link>
          <Button disabled aria-describedby="generate-why">Generate digest</Button>
          <p className="hero-meta" id="generate-why">Available once a model is set up and a source is added.</p>
        </> : noSources ? <>
          <Link className={buttonClass('primary', 'lg')} to="/sources">Add sources</Link>
          <Button disabled aria-describedby="generate-sources-why">Generate digest</Button>
          <p className="hero-meta" id="generate-sources-why">Available once a source is added.</p>
        </> : <>
          <Button variant={running || state === 'idle' || state === 'failed' && !configurationError ? 'primary' : 'secondary'}
            size="lg" type="button" ref={generateScreenRef} onClick={() => void generate()} aria-disabled={running || modelReady === null}>
            {running ? 'Generating…' : state === 'failed' ? 'Try again' : 'Generate digest'}
          </Button>
        </>}
      </div>
    </PageHead>
    {latestLoadError && <Alert tone="error" title="Could not load the latest digest"
      actions={<Link to="/digests">View History</Link>}>{latestLoadError}</Alert>}
    {pageDetailsError && <Alert tone="error" title="Could not load some page details">
      {pageDetailsError}</Alert>}
    {error && <Alert tone="error" title={error.title}>{error.message}</Alert>}
    {visibleNewDigestError && <Alert tone="error" title="Could not load the new digest"
      actions={<Link to={`/digests/${visibleNewDigestError.id}`}>View digest</Link>}>
      {visibleNewDigestError.message}</Alert>}
    {run && <RunStateContent run={run} compact={false} firstRun={firstRun}
      loadingNewDigest={!!run.digest_id && !visibleNewDigestError} configurationError={configurationError} sources={sources}/>}
    <Rail>{firstRun || noSources ? <>
      <section className="rail-box"><h2 className="rail-title">Getting started</h2>
        <ol className="rail-steps"><li>{firstRun ? <Link to="/settings">Set up your model</Link>
          : <><Icon name="check"/>Set up your model<span className="sr-only"> (done)</span></>}</li>
          <li><Link to="/sources">Add a few sources</Link></li><li>Generate your first digest</li></ol>
      </section>
    </> : <>
      {sources !== null && <section className="rail-box"><h2 className="rail-title">Your sources</h2>
        <p className="rail-big">{checkedSources?.length}</p>
        <p className="rail-meta">{plural(sources.filter(s => s.kind === 'podcast').length, 'podcast')} ·{' '}
          {sources.filter(s => s.kind === 'youtube').length} YouTube ·{' '}
          {plural(sources.filter(s => s.kind === 'feed').length, 'website')} ·{' '}
          {plural(sources.filter(s => s.kind === 'x').length, 'X account')}
          {sources.some(s => s.kind === 'bilibili') && <>{' · '}
            {plural(sources.filter(s => s.kind === 'bilibili').length, 'Bilibili uploader')}</>}</p>
        <p><Link to="/sources">Manage sources</Link></p>
      </section>}
    </>}
      <section className="rail-box"><h2 className="rail-title">How it works</h2>
        <p className="rail-meta">Each digest covers everything new since the previous one. Podcasts and videos are summarized only from transcripts or captions.</p>
      </section>
    </Rail>
  </section>}
  <StatusRegion>{status}</StatusRegion>
  </>
}
