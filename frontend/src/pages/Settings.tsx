import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react'
import { ApiError, request } from '../api/client'
import { plural, shortDateTime } from '../components/format'
import { Icon } from '../components/Icon'
import { useDocumentTitle } from '../components/useDocumentTitle'
import { Alert, Button, PageHead, Switch } from '../components/ui'

type Provider = 'openai_compatible' | 'anthropic'
type Reasoning = 'default' | 'low' | 'off'
type ModelSettings = { provider?: Provider; reasoning?: Reasoning; base_url: string; model_id: string; key_set: boolean; api_key_last4: string | null }
type ModelSave = { provider: Provider; reasoning: Reasoning; base_url: string; model_id: string; api_key: string }
type Preferences = { digest_language: string; youtube_captions: boolean; youtube_skip_shorts: boolean;
  show_images: boolean; top_items: number; link_depth: 'off' | 'shallow' | 'normal' | 'deep';
  link_depth_pages: { off: number; shallow: number; normal: number; deep: number };
  context_fetches_per_run: number; deep_context_fetches_per_run: number }
type TestResult = { ok: true; models: string[] }
type Browser = { id: number; name: string; created_at: string; last_used_at: string | null }
type ConnectedBrowser = Omit<Browser, 'last_used_at'> & { token: string }
type XSettings = { token_set: boolean; token_last4: string | null }
const languageOptions = ['en', 'zh-Hans', 'original']
const reasoningLabels = { default: 'Provider default', low: 'Low', off: 'Off' }
const providerUrls = {
  openai_compatible: 'https://api.deepseek.com',
  anthropic: 'https://api.anthropic.com',
}

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const messages: Record<string, string> = {
      auth_failed: 'The provider rejected the API key.',
      connection_failed: 'Could not reach the model provider. Check the base URL.',
      insufficient_balance: 'The provider account has insufficient balance.',
      rate_limited: 'The provider is rate limiting requests. Try again later.',
      provider_error: 'The model provider returned an error.',
      secret_not_configured: 'Set CATCHUP_SECRET_KEY on the server before saving an API key.',
    }
    return messages[error.code] ?? error.message
  }
  return 'Could not connect to CatchUp.'
}

function SettingsSection({ number, level = 2, title, children, headingRef }: {
  number?: number; level?: 2 | 3; title: string; children: ReactNode; headingRef?: Ref<HTMLHeadingElement>
}) {
  const Heading = level === 3 ? 'h3' : 'h2'
  return <section className="settings-section">
    <Heading className="settings-title" ref={headingRef} tabIndex={headingRef ? -1 : undefined}>
      {number !== undefined && <><span className="step-num" aria-hidden="true">{number}</span>
        <span className="sr-only">Step {number}: </span></>}{title}</Heading>{children}
  </section>
}

export default function Settings() {
  useDocumentTitle('Settings')
  const [provider, setProvider] = useState<Provider>('openai_compatible')
  const selectedProvider = useRef(provider)
  const [baseUrl, setBaseUrl] = useState(providerUrls.openai_compatible)
  const [key, setKey] = useState('')
  const [last4, setLast4] = useState<string | null>(null)
  const [model, setModel] = useState('')
  const [reasoning, setReasoning] = useState<Reasoning>('default')
  const selectedReasoning = useRef<Reasoning>('default')
  const [savedReasoning, setSavedReasoning] = useState<Reasoning>('default')
  const [models, setModels] = useState<string[]>([])
  const [language, setLanguage] = useState('en')
  const [otherLanguage, setOtherLanguage] = useState('')
  const [youtubeCaptions, setYoutubeCaptions] = useState(false)
  const [skipShorts, setSkipShorts] = useState(true)
  const [showImages, setShowImages] = useState(true)
  const [topItems, setTopItems] = useState(0)
  const [linkDepth, setLinkDepth] = useState<Preferences['link_depth']>('normal')
  const [linkDepthPages, setLinkDepthPages] = useState<Preferences['link_depth_pages']>({ off: 0, shallow: 0, normal: 0, deep: 0 })
  const [contextFetchesPerRun, setContextFetchesPerRun] = useState(0)
  const [deepContextFetchesPerRun, setDeepContextFetchesPerRun] = useState(0)
  const [error, setError] = useState('')
  const [errorField, setErrorField] = useState<'key' | 'base' | 'model' | 'other' | null>(null)
  const [saveError, setSaveError] = useState('')
  const [loadError, setLoadError] = useState('')
  const [message, setMessage] = useState('')
  const [modelStatus, setModelStatus] = useState('')
  const [modelError, setModelError] = useState('')
  const [savedBaseUrl, setSavedBaseUrl] = useState<string | null>(null)
  const [savedProvider, setSavedProvider] = useState<Provider>('openai_compatible')
  const [savedModel, setSavedModel] = useState('')
  const [savedModels, setSavedModels] = useState<string[]>([])
  const modelSaveQueue = useRef(Promise.resolve())
  const [loading, setLoading] = useState(true)
  const [browserName, setBrowserName] = useState('Chrome')
  const [browsers, setBrowsers] = useState<Browser[]>([])
  const [connectedBrowser, setConnectedBrowser] = useState<ConnectedBrowser | null>(null)
  const [browserError, setBrowserError] = useState('')
  const [browserMessage, setBrowserMessage] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const [xToken, setXToken] = useState('')
  const [xLast4, setXLast4] = useState<string | null>(null)
  const [xError, setXError] = useState('')
  const [xErrorOnToken, setXErrorOnToken] = useState(false)
  const [xMessage, setXMessage] = useState('')
  const [xDeleteConfirm, setXDeleteConfirm] = useState(false)
  const [xRemoveConfirm, setXRemoveConfirm] = useState(false)
  const [disconnectConfirm, setDisconnectConfirm] = useState<number | null>(null)
  const tokenRef = useRef<HTMLInputElement>(null)
  const xTokenRef = useRef<HTMLInputElement>(null)
  const xRemoveRef = useRef<HTMLButtonElement>(null)
  const xRemoveCancelRef = useRef<HTMLButtonElement>(null)
  const disconnectRef = useRef<HTMLButtonElement>(null)
  const disconnectCancelRef = useRef<HTMLButtonElement>(null)
  const disconnectReturn = useRef<number | null>(null)
  const xHeadingRef = useRef<HTMLHeadingElement>(null)
  const browserHeadingRef = useRef<HTMLHeadingElement>(null)
  const xDeleteRef = useRef<HTMLButtonElement>(null)
  const xCancelRef = useRef<HTMLButtonElement>(null)
  const focusNext = useRef<'x' | 'browser' | 'delete' | 'cancel' | 'token' | 'remove' | 'removeCancel' | 'disconnect' | 'disconnectCancel' | null>(null)

  useLayoutEffect(() => {
    const targets = { x: xHeadingRef, browser: browserHeadingRef, delete: xDeleteRef, cancel: xCancelRef,
      token: xTokenRef, remove: xRemoveRef, removeCancel: xRemoveCancelRef,
      disconnect: disconnectRef, disconnectCancel: disconnectCancelRef }
    if (focusNext.current) {
      targets[focusNext.current].current?.focus()
      focusNext.current = null
    }
  })

  useEffect(() => {
    let mounted = true
    Promise.all([
      request<ModelSettings>('/settings/model'),
      request<Preferences>('/settings/preferences'),
    ]).then(([settings, preferences]) => {
      if (!mounted) return
      setProvider(settings.provider ?? 'openai_compatible')
      selectedProvider.current = settings.provider ?? 'openai_compatible'
      setSavedProvider(settings.provider ?? 'openai_compatible')
      setBaseUrl(settings.base_url)
      setModel(settings.model_id)
      setReasoning(settings.reasoning ?? 'default')
      selectedReasoning.current = settings.reasoning ?? 'default'
      setSavedReasoning(settings.reasoning ?? 'default')
      setModels(settings.model_id ? [settings.model_id] : [])
      setSavedModel(settings.model_id)
      setSavedModels(settings.model_id ? [settings.model_id] : [])
      setLast4(settings.key_set ? settings.api_key_last4 : null)
      setSavedBaseUrl(settings.key_set ? settings.base_url : null)
      const selected = preferences.digest_language
      setLanguage(languageOptions.includes(selected) ? selected : 'other')
      if (!languageOptions.includes(selected)) setOtherLanguage(selected)
      setYoutubeCaptions(preferences.youtube_captions)
      setSkipShorts(preferences.youtube_skip_shorts)
      setShowImages(preferences.show_images !== false)
      setTopItems(preferences.top_items ?? 0)
      setLinkDepth(preferences.link_depth)
      setLinkDepthPages(preferences.link_depth_pages)
      setContextFetchesPerRun(preferences.context_fetches_per_run)
      setDeepContextFetchesPerRun(preferences.deep_context_fetches_per_run)
    }).catch((err: unknown) => { if (mounted) setLoadError(errorMessage(err)) })
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let mounted = true
    request<Browser[]>('/settings/extension-tokens')
      .then(rows => { if (mounted && Array.isArray(rows)) setBrowsers(rows) })
      .catch((err: unknown) => { if (mounted) setBrowserError(errorMessage(err)) })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let mounted = true
    request<XSettings>('/settings/x')
      .then(saved => { if (mounted) setXLast4(saved.token_set ? saved.token_last4 : null) })
      .catch((err: unknown) => { if (mounted) setXError(errorMessage(err)) })
    return () => { mounted = false }
  }, [])

  async function saveX(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setXError(''); setXErrorOnToken(false); setXMessage('')
    try {
      const saved = await request<XSettings>('/settings/x', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: xToken }),
      })
      setXLast4(saved.token_last4)
      setXToken('')
      setXMessage('X token saved.')
    } catch (err) { setXError(errorMessage(err)); setXErrorOnToken(true) }
  }

  async function testX() {
    setXError(''); setXErrorOnToken(false); setXMessage('')
    try {
      await request<{ ok: true }>('/settings/x/test', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: xToken || undefined }),
      })
      setXMessage('X token works.')
    } catch (err) { setXError(errorMessage(err)); setXErrorOnToken(true) }
  }

  async function removeX() {
    setXError(''); setXErrorOnToken(false); setXMessage('')
    try {
      await request<void>('/settings/x', { method: 'DELETE' })
      setXLast4(null)
      setXToken('')
      setXMessage('X token removed.')
      focusNext.current = 'token'
      setXRemoveConfirm(false)
    } catch (err) { setXError(errorMessage(err)) }
  }

  async function deleteAllX() {
    setXError(''); setXErrorOnToken(false); setXMessage('')
    try {
      const removed = await request<{ digest_items: number; digests: number; accounts: number }>(
        '/settings/x/delete-all', { method: 'POST' })
      setXLast4(null)
      setXToken('')
      focusNext.current = 'x'
      setXDeleteConfirm(false)
      setXRemoveConfirm(false)
      setXMessage(`Deleted ${removed.digest_items} X digest ${removed.digest_items === 1 ? 'item' : 'items'}, ` +
        `${removed.digests} ${removed.digests === 1 ? 'digest' : 'digests'}, and ` +
        `${removed.accounts} X ${removed.accounts === 1 ? 'account' : 'accounts'}.`)
    } catch (err) { setXError(errorMessage(err)) }
  }

  async function connectBrowser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBrowserError(''); setBrowserMessage(''); setConnectedBrowser(null); setCopyMessage('')
    try {
      const created = await request<ConnectedBrowser>('/settings/extension-tokens', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: browserName }),
      })
      setConnectedBrowser(created)
      setBrowsers(previous => [{ id: created.id, name: created.name,
        created_at: created.created_at, last_used_at: null },
      ...previous.filter(row => row.id !== created.id)])
      setBrowserMessage(`${created.name} connected.`)
    } catch (err) { setBrowserError(errorMessage(err)) }
  }

  async function copyToken() {
    if (!connectedBrowser) return
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(connectedBrowser.token)
      setCopyMessage('Copied.')
    } catch {
      tokenRef.current?.focus()
      tokenRef.current?.select()
      setCopyMessage('Copy failed. Select the token and copy it.')
    }
  }

  async function disconnectBrowser(browser: Browser) {
    setBrowserError(''); setBrowserMessage('')
    try {
      await request<void>(`/settings/extension-tokens/${browser.id}`, { method: 'DELETE' })
      focusNext.current = 'browser'
      setDisconnectConfirm(null)
      setBrowsers(previous => previous.filter(row => row.id !== browser.id))
      if (connectedBrowser?.id === browser.id) setConnectedBrowser(null)
      setBrowserMessage(`${browser.name} disconnected.`)
    } catch (err) { setBrowserError(errorMessage(err)) }
  }

  function showError(err: unknown, inModelGroup = false) {
    const field = err instanceof ApiError
      ? err.code === 'connection_failed' ? 'base'
        : ['auth_failed', 'insufficient_balance', 'api_key_required', 'missing_api_key'].includes(err.code)
          ? 'key' : !inModelGroup && err.code === 'invalid_model_config' ? (model ? 'base' : 'model')
            : !inModelGroup && err.code === 'invalid_language' && language === 'other' ? 'other' : null
      : null
    const text = !inModelGroup && err instanceof ApiError && err.code === 'invalid_model_config'
      ? model ? `Enter a valid provider URL, such as ${providerUrls[provider]}.`
        : 'Test the connection, then choose a model.'
      : errorMessage(err)
    if (inModelGroup && !field) setModelError(errorMessage(err))
    else {
      setError(text)
      setErrorField(field)
    }
    return field
  }

  function queueModelSave(
    values: ModelSave, success: (saved: ModelSettings) => string, failure: string, listedModels = models,
  ) {
    const saveModel = async () => {
      setModelStatus(''); setModelError('')
      try {
        const saved = await request<ModelSettings>('/settings/model', {
          method: 'PUT', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        })
        setLast4(saved.api_key_last4)
        setSavedBaseUrl(saved.base_url)
        setSavedProvider(saved.provider ?? values.provider)
        setSavedReasoning(saved.reasoning ?? values.reasoning)
        setSavedModel(saved.model_id)
        setSavedModels(listedModels)
        setKey(current => current === values.api_key ? '' : current)
        setModelStatus(success(saved))
      } catch (err) { setModelError(failure + errorMessage(err)) }
    }
    modelSaveQueue.current = modelSaveQueue.current.then(saveModel, saveModel)
    return modelSaveQueue.current
  }

  async function testConnection() {
    setError(''); setErrorField(null); setMessage('')
    setSaveError('')
    setModelStatus(''); setModelError('')
    const testedBaseUrl = baseUrl
    const testedKey = key
    const testedProvider = provider
    const testedReasoning = reasoning
    try {
      const result = await request<TestResult>('/settings/model/test', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base_url: testedBaseUrl, api_key: testedKey || undefined, provider: testedProvider }),
      })
      const replaced = !result.models.includes(model)
      const chosen = replaced ? result.models[0] : model
      if (selectedProvider.current === testedProvider) {
        setModels(result.models)
        setModel(chosen ?? '')
      }
      if (!chosen) {
        setModelStatus('Connection succeeded, but the provider listed no models. Nothing was saved.')
        return
      }
      await queueModelSave({ base_url: testedBaseUrl, model_id: chosen, api_key: testedKey,
        provider: testedProvider,
        reasoning: selectedProvider.current === testedProvider ? selectedReasoning.current : testedReasoning },
        saved => (testedKey
          ? `Connection succeeded. Saved key ending in ${saved.api_key_last4} with model ${chosen}.`
          : `Connection succeeded. Saved model ${chosen}.`) +
          (replaced && result.models.length > 1 ? ' Choose another model to change it.' : ''),
        'Connection succeeded, but nothing was saved. ', result.models)
    } catch (err) { showError(err, true) }
  }

  function chooseModel(choice: string) {
    setMessage(''); setSaveError('')
    setModel(choice)
    if (!key && baseUrl.trim() === savedBaseUrl && provider === savedProvider) {
      void queueModelSave({ base_url: savedBaseUrl, model_id: choice, api_key: '', provider, reasoning },
        () => `Saved model ${choice}.`, 'The model was not saved. ')
    }
  }

  function chooseReasoning(choice: Reasoning) {
    setMessage(''); setSaveError('')
    setReasoning(choice)
    selectedReasoning.current = choice
    if (!key && baseUrl.trim() === savedBaseUrl && provider === savedProvider && savedModel) {
      void queueModelSave({ base_url: savedBaseUrl, model_id: model, api_key: '', provider, reasoning: choice },
        () => `Saved reasoning: ${reasoningLabels[choice]}.`, 'The reasoning setting was not saved. ')
    }
  }

  function chooseProvider(choice: Provider) {
    setProvider(choice)
    selectedProvider.current = choice
    setBaseUrl(choice === savedProvider ? savedBaseUrl ?? providerUrls[choice] : providerUrls[choice])
    setModel(choice === savedProvider ? savedModel : '')
    setReasoning(choice === savedProvider ? savedReasoning : 'default')
    selectedReasoning.current = choice === savedProvider ? savedReasoning : 'default'
    setModels(choice === savedProvider ? savedModels : [])
    setKey('')
    setError(''); setErrorField(null); setMessage(''); setSaveError('')
    setModelStatus(''); setModelError('')
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(''); setErrorField(null); setMessage('')
    setSaveError('')
    setModelStatus(''); setModelError('')
    let modelSaved = false
    try {
      const saved = await request<ModelSettings>('/settings/model', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base_url: baseUrl, model_id: model, api_key: key, provider, reasoning }),
      })
      setSavedBaseUrl(saved.base_url)
      setSavedProvider(saved.provider ?? provider)
      setSavedReasoning(saved.reasoning ?? reasoning)
      setSavedModel(saved.model_id)
      setSavedModels(models)
      setLast4(saved.api_key_last4)
      setKey('')
      modelSaved = true
      await request<Preferences>('/settings/preferences', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          digest_language: language === 'other' ? otherLanguage : language,
          youtube_captions: youtubeCaptions, youtube_skip_shorts: skipShorts,
          show_images: showImages,
          top_items: topItems,
          link_depth: linkDepth,
        }),
      })
      setMessage('Settings saved.')
    } catch (err) {
      const field = showError(err)
      const prefix = modelSaved
        ? 'The model settings were saved, but the Digest and YouTube settings were not.'
        : 'Settings were not saved.'
      if (field) {
        const labels = { model: 'Model', base: 'Base URL', key: 'API key', other: 'Other language' }
        setMessage(`${prefix} Check the ${labels[field]} field.`)
      } else setSaveError((modelSaved ? prefix + ' ' : '') + errorMessage(err))
    }
  }

  const visibleLast4 = provider === savedProvider ? last4 : null
  const keyDescription = [visibleLast4 ? 'key-saved' : null, 'key-hint',
    error && errorField === 'key' ? 'key-error' : null].filter(Boolean).join(' ')

  const savesChoice = !key && baseUrl.trim() === savedBaseUrl && provider === savedProvider
  const saveTiming = (immediate: boolean) => immediate
    ? 'Saved as soon as you choose.' : 'Saved by the next successful test or by Save.'

  return <section className="page page-settings">
    <PageHead title="Settings" lede={last4
      ? 'Your model, digest language, YouTube options, browser extension, and X accounts.'
      : 'Three quick steps, plus optional X accounts and a browser extension. Your key stays on this computer, encrypted.'}/>
    {loadError && <Alert tone="error" title="Could not load settings">{loadError}</Alert>}
    {loading ? <p>Loading settings…</p> : <form className="settings-form" onSubmit={event => void save(event)}>
      <SettingsSection number={1} title="Model provider">
        <p className="note"><Icon name="info"/>Content will be sent to your configured model provider.</p>
        <div className="field"><label className="field-label" htmlFor="provider">Provider</label>
          <select className="input select" id="provider" value={provider}
            onChange={event => chooseProvider(event.target.value as Provider)}>
            <option value="openai_compatible">OpenAI-compatible</option>
            <option value="anthropic">Anthropic</option>
          </select></div>
        <div className="field"><label className="field-label" htmlFor="base">Base URL</label>
          <input className="input" id="base" value={baseUrl} onChange={event => setBaseUrl(event.target.value)}
            aria-invalid={errorField === 'base' || undefined}
            aria-describedby={errorField === 'base' ? 'base-error' : undefined} required/></div>
        <div className="field"><label className="field-label" htmlFor="key">API key</label>
          {visibleLast4 && <p className="key-saved" id="key-saved"><Icon name="check"/>
            Saved key ending in <code>{visibleLast4}</code></p>}
          <input className="input" id="key" type="password" value={key}
            placeholder={visibleLast4 ? 'Paste a new key to replace it' : 'Paste your API key'}
            onChange={event => setKey(event.target.value)} autoComplete="new-password"
            aria-invalid={errorField === 'key' || undefined} aria-describedby={keyDescription}/>
          <p className="field-hint" id="key-hint">{provider !== savedProvider
            ? 'Enter an API key for this provider.'
            : visibleLast4
            ? 'Leave empty to keep the saved key. Testing a new key saves it.'
            : 'Stored encrypted on this computer. It is never shown again.'}</p>
        </div>
        <div className="field-row"><Button type="button" onClick={() => void testConnection()}>
          Test connection</Button>
          <p className="inline-msg msg-ok" role="status">
            {modelStatus && <Icon name="check"/>}{modelStatus}</p>
        </div>
        {error && (errorField === 'base' || errorField === 'key') && <p className="field-error" id={errorField === 'base' ? 'base-error' : 'key-error'}
          role="alert"><Icon name="alert"/>{error}</p>}
        {modelError && <p className="field-error" role="alert" id="model-error">
          <Icon name="alert"/>{modelError}</p>}
        <div className="field"><label className="field-label" htmlFor="model">Model</label>
          <select className="input select" id="model" value={model}
            aria-invalid={errorField === 'model' || undefined}
            aria-describedby={`model-hint${errorField === 'model' ? ' model-select-error' : ''}`}
            onChange={event => chooseModel(event.target.value)} disabled={!models.length} required>
            {!model && <option value="">Test the connection to list models</option>}
            {models.map(id => <option key={id} value={id}>{id}</option>)}
          </select>
          <p className="field-hint" id="model-hint">{saveTiming(savesChoice)}</p>
          {error && errorField === 'model' && <p className="field-error" id="model-select-error" role="alert">
            <Icon name="alert"/>{error}</p>}</div>
        <div className="field"><label className="field-label" htmlFor="reasoning">Reasoning</label>
          <select className="input select" id="reasoning" value={reasoning} aria-describedby="reasoning-hint"
            onChange={event => chooseReasoning(event.target.value as Reasoning)}>
            <option value="default">Provider default</option>
            <option value="low">Low</option>
            {provider === 'openai_compatible' && <option value="off">Off</option>}
          </select>
          <p className="field-hint" id="reasoning-hint">Less reasoning makes digests faster and cheaper. Summaries and topics may be less careful.{' '}
            {saveTiming(savesChoice && !!savedModel)}</p>
        </div>
      </SettingsSection>
      <SettingsSection number={2} title="Digest">
        <div className="field"><label className="field-label" htmlFor="lang">Digest language</label>
          <select className="input select" id="lang" value={language} onChange={event => setLanguage(event.target.value)}
            aria-describedby="lang-hint">
            <option value="en">English</option><option value="zh-Hans" lang="zh-Hans">简体中文</option>
            <option value="original">Same as original</option><option value="other">Other</option>
          </select>
          <p className="field-hint" id="lang-hint">Topic titles and summaries are written in this language. Item titles stay as published.</p>
        </div>
        {language === 'other' && <div className="field"><label className="field-label" htmlFor="other">Other language</label>
          <input className="input" id="other" value={otherLanguage} maxLength={40}
            aria-invalid={errorField === 'other' || undefined}
            aria-describedby={errorField === 'other' ? 'other-error' : undefined}
            onChange={event => setOtherLanguage(event.target.value)} required/>
          {error && errorField === 'other' && <p className="field-error" id="other-error" role="alert">
            <Icon name="alert"/>{error}</p>}</div>}
        <div className="field"><label className="field-label" htmlFor="link-depth">Linked pages</label>
          <select className="input select" id="link-depth" aria-describedby="link-depth-note" value={linkDepth}
            onChange={event => setLinkDepth(event.target.value as Preferences['link_depth'])}>
            <option value="off">Off — no linked pages or author replies</option>
            <option value="shallow">Shallow — up to {plural(linkDepthPages.shallow, 'page')} per item</option>
            <option value="normal">Normal — up to {plural(linkDepthPages.normal, 'page')} per item</option>
            <option value="deep">Deep — up to {plural(linkDepthPages.deep, 'page')} per item</option>
          </select>
          <p className="field-hint" id="link-depth-note">
            Each page read adds time to a run, and up to 3,000 characters to that item's summary request (6,000 at Deep, and up to 4,000 for author replies), which uses more tokens.
            {' '}A run makes at most {plural(contextFetchesPerRun, 'page request')} ({deepContextFetchesPerRun} at Deep), robots.txt files included.
          </p>
        </div>
        <div className="field"><label className="field-label" htmlFor="top-items">Items to show</label>
          <select className="input select" id="top-items" aria-describedby="top-items-note" value={String(topItems)}
            onChange={event => setTopItems(Number(event.target.value))}>
            <option value="0">All items</option>
            <option value="5">The 5 most important</option>
            <option value="10">The 10 most important</option>
            <option value="20">The 20 most important</option>
            <option value="30">The 30 most important</option>
          </select>
          <p className="field-hint" id="top-items-note">
            Each summary also rates how important its item is, from 1 to 5. A digest with more items in its topics than this shows only the most important ones, with a button that shows the rest. Creator updates are always shown, and digests saved before ratings show every item.
          </p>
        </div>
        <Switch label="Show images from source sites" checked={showImages}
          onChange={event => setShowImages(event.target.checked)} describedBy="images-note"/>
        <p className="field-hint" id="images-note">
          Opening a digest loads its images from the sites that published them.
        </p>
      </SettingsSection>
      <SettingsSection number={3} title="YouTube">
        <Switch label="Fetch captions locally" checked={youtubeCaptions}
          onChange={event => setYoutubeCaptions(event.target.checked)} describedBy="captions-risk"/>
        <p className="risk" id="captions-risk"><Icon name="alert"/>
          <span>Fetches captions from YouTube from this computer. YouTube's Terms of Service do not allow automated access,
            so turn this on only if you accept that risk. When off, new videos are listed under Creator updates without a summary.</span>
        </p>
        <Switch label="Skip Shorts" checked={skipShorts} onChange={event => setSkipShorts(event.target.checked)}/>
      </SettingsSection>
      <div className="save-bar"><Button variant="primary" type="submit">Save</Button>
        <p className="field-hint">Saves the Model provider, Digest, and YouTube settings.</p>
        <p className={`inline-msg ${message === 'Settings saved.' ? 'msg-ok' : 'msg-error'}`} role="status">
          {message && <Icon name={message === 'Settings saved.' ? 'check' : 'alert'}/>}{message}</p>
        {saveError && <p className="field-error" role="alert"><Icon name="alert"/>{saveError}</p>}</div>
    </form>}
    {!loading && <section className="settings-optional">
      <h2>Optional connections</h2>
      <p>These act as soon as you use them. Save does not include them.</p>
    <SettingsSection level={3} title="Browser extension">
      <form onSubmit={event => void connectBrowser(event)}>
        <div className="field"><label className="field-label" htmlFor="browser-name">Browser name</label>
          <input className="input" id="browser-name" value={browserName} maxLength={60} required
            onChange={event => setBrowserName(event.target.value)}/></div>
        <Button type="submit">Connect a browser</Button>
      </form>
      {connectedBrowser && <div className="field">
        <label className="field-label" htmlFor="browser-token">Connection token</label>
        <div className="input-row"><input ref={tokenRef} className="input" id="browser-token"
          value={connectedBrowser.token} readOnly aria-describedby="browser-token-note"/>
          <Button type="button" onClick={() => void copyToken()}>Copy</Button></div>
        <p className="field-hint" id="browser-token-note">
          Paste this into the CatchUp extension's options. It is shown only once.
        </p>
      </div>}
      <p role="status" aria-label="Copy result">{copyMessage}</p>
      {browserError && <p role="alert" className="field-error">{browserError}</p>}
      <p role="status">{browserMessage}</p>
      <h4 className="section-label" ref={browserHeadingRef} tabIndex={-1}>Connected browsers</h4>
      {browsers.length ? <ul className="browser-list">{browsers.map(browser => <li key={browser.id}>
        {disconnectConfirm === browser.id ? <div role="group" aria-label="Confirm disconnection">
          <p>Disconnect {browser.name}? The extension stops working until you connect it again.</p>
          <div className="actions">
            <Button type="button" variant="danger-solid" onClick={() => void disconnectBrowser(browser)}>Disconnect</Button>
            <Button type="button" variant="ghost" ref={disconnectCancelRef}
              onClick={() => { focusNext.current = 'disconnect'; setDisconnectConfirm(null) }}>Cancel</Button>
          </div>
        </div> : <>
          <strong>{browser.name}</strong>
          <p className="field-hint">Connected <time dateTime={browser.created_at}>{shortDateTime(browser.created_at)}</time>
            {' · '}{browser.last_used_at ? <>last used <time dateTime={browser.last_used_at}>
              {shortDateTime(browser.last_used_at)}</time></> : 'never used'}</p>
          <Button type="button" variant="ghost" aria-label={`Disconnect ${browser.name}`}
            ref={disconnectReturn.current === browser.id ? disconnectRef : undefined}
            onClick={() => { disconnectReturn.current = browser.id; focusNext.current = 'disconnectCancel'; setDisconnectConfirm(browser.id) }}>Disconnect</Button>
        </>}
      </li>)}</ul> : <p>No browser connected yet.</p>}
    </SettingsSection>
    <SettingsSection level={3} title="X accounts" headingRef={xHeadingRef}>
      <form onSubmit={event => void saveX(event)}>
        <div className="field"><label className="field-label" htmlFor="x-token">X API token</label>
          {xLast4 && <p className="key-saved" id="x-token-saved"><Icon name="check"/>
            Saved token ending in <code>{xLast4}</code></p>}
          <input className="input" id="x-token" ref={xTokenRef} type="password" value={xToken}
            autoComplete="new-password" aria-invalid={xError && xErrorOnToken ? true : undefined}
            aria-describedby={[xLast4 ? 'x-token-saved' : null, 'x-token-note',
              xError && xErrorOnToken ? 'x-token-error' : null].filter(Boolean).join(' ')}
            onChange={event => setXToken(event.target.value)}/>
          <p className="field-hint" id="x-token-note">
            Your own X developer App's Bearer token is stored encrypted on this computer.
          </p>
        </div>
        <div className="field-row">
          <Button type="submit">Save X token</Button>
          {(xToken || xLast4) && <Button type="button" onClick={() => void testX()}>Test X token</Button>}
          {xLast4 && !xRemoveConfirm && <Button type="button" variant="ghost" ref={xRemoveRef}
            onClick={() => { focusNext.current = 'removeCancel'; setXRemoveConfirm(true) }}>Remove X token</Button>}
        </div>
      </form>
      {xRemoveConfirm && <div role="group" aria-label="Confirm X token removal">
        <p>Remove the X token? X accounts are not checked until you save a token again.</p>
        <div className="actions">
          <Button type="button" variant="danger-solid" onClick={() => void removeX()}>Remove X token</Button>
          <Button type="button" variant="ghost" ref={xRemoveCancelRef}
            onClick={() => { focusNext.current = 'remove'; setXRemoveConfirm(false) }}>Cancel</Button>
        </div>
      </div>}
      <p className="note"><Icon name="info"/><span>X API reads are billed to your X developer account, and you can set a spending limit in the X console. See{' '}
        <a href="https://github.com/Zhuoang2/catchup#x-accounts">how to set a spending limit</a>.</span></p>
      {xDeleteConfirm ? <div role="group" aria-label="Confirm X data deletion">
        <p>Delete all X data? This removes your X token, followed X accounts, and their items in saved digests.
          {' '}Pages saved from X with the extension stay.</p>
        <div className="actions">
          <Button type="button" variant="danger-solid" onClick={() => void deleteAllX()}>Delete X data</Button>
          <Button type="button" variant="ghost" ref={xCancelRef}
            onClick={() => { focusNext.current = 'delete'; setXDeleteConfirm(false) }}>Cancel</Button>
        </div>
      </div> : <Button type="button" variant="danger" ref={xDeleteRef}
        onClick={() => { setXError(''); setXErrorOnToken(false); setXMessage(''); focusNext.current = 'cancel'; setXDeleteConfirm(true) }}>Delete all X data</Button>}
      {xError && <p className="field-error" id="x-token-error" role="alert"><Icon name="alert"/>{xError}</p>}
      <p className="inline-msg msg-ok" role="status">{xMessage && <Icon name="check"/>}{xMessage}</p>
    </SettingsSection></section>}
  </section>
}
