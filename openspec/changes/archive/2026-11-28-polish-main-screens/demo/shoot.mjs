// Full-page screenshots through the Chrome DevTools Protocol, with real device emulation.
// Usage (Node 22 or newer, Google Chrome installed): node shoot.mjs <base-url> <out-dir> <specs.json>
// SHOOT_PORT sets the DevTools port (default 9339), so two runs can work at once.
// specs: [{"name", "path", "width", "mobile"?, "dark"?, "height"?, "full"?, "wait"?, "css"?, "js"?, "script"?, "jsAfter"?}]
// "css" and "js" are files (relative to the specs file) injected after the page loads, before "script":
// a prototype applied to the real app without changing its code.
import { spawn } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const [base, outDir, specFile] = process.argv.slice(2)
const specs = JSON.parse(readFileSync(specFile, 'utf8'))
const specPath = (await import('node:path')).resolve(specFile)
mkdirSync(outDir, { recursive: true })
const port = Number(process.env.SHOOT_PORT ?? 9339)
const profile = new URL(`./chrome-profile-cdp-${port}`, import.meta.url).pathname
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`,
  `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))

async function version() {
  for (let i = 0; i < 50; i++) {
    try { return await (await fetch(`http://127.0.0.1:${port}/json/version`)).json() } catch { await sleep(200) }
  }
  throw new Error('Chrome did not start')
}

function connect(url) {
  const ws = new WebSocket(url)
  let id = 0
  const pending = new Map()
  ws.onmessage = event => {
    const msg = JSON.parse(event.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)
    }
  }
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const n = ++id
    pending.set(n, { resolve, reject })
    ws.send(JSON.stringify({ id: n, method, params, sessionId }))
  })
  return new Promise(resolve => { ws.onopen = () => resolve({ send, close: () => ws.close() }) })
}

try {
  const { webSocketDebuggerUrl } = await version()
  const cdp = await connect(webSocketDebuggerUrl)
  for (const spec of specs) {
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' })
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true })
    const s = (method, params) => cdp.send(method, params, sessionId)
    const height = spec.height ?? (spec.mobile ? 844 : 900)
    const metrics = { width: spec.width, height, deviceScaleFactor: 1, mobile: !!spec.mobile }
    await s('Emulation.setDeviceMetricsOverride', metrics)
    if (spec.mobile) await s('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 })
    await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: spec.dark ? 'dark' : 'light' }] })
    await s('Page.enable')
    await s('Runtime.enable')
    await s('Page.navigate', { url: base + spec.path })
    await sleep(spec.wait ?? 2500)
    for (const file of [].concat(spec.css ?? [])) {
      const css = readFileSync(new URL(file, 'file://' + specPath), 'utf8')
      await s('Runtime.evaluate', { expression: `(() => { const el = document.createElement('style'); el.dataset.prototype = ''; el.textContent = ${JSON.stringify(css)}; document.head.append(el) })()` })
    }
    for (const file of [].concat(spec.js ?? [])) {
      const js = readFileSync(new URL(file, 'file://' + specPath), 'utf8')
      const { exceptionDetails } = await s('Runtime.evaluate', { expression: js, awaitPromise: true })
      if (exceptionDetails) console.log(spec.name, 'JS ERROR', exceptionDetails.exception?.description ?? exceptionDetails.text)
    }
    if (spec.css || spec.js) await sleep(500)
    if (spec.script) {
      await s('Runtime.evaluate', { expression: spec.script, awaitPromise: true })
      await sleep(spec.afterScript ?? 1200)
    }
    for (const file of [].concat(spec.jsAfter ?? [])) {
      const js = readFileSync(new URL(file, 'file://' + specPath), 'utf8')
      const { exceptionDetails } = await s('Runtime.evaluate', { expression: js, awaitPromise: true })
      if (exceptionDetails) console.log(spec.name, 'JS ERROR', exceptionDetails.exception?.description ?? exceptionDetails.text)
      await sleep(400)
    }
    let shotHeight = height
    if (spec.full !== false) {
      const { result } = await s('Runtime.evaluate', { expression: 'Math.ceil(document.documentElement.scrollHeight)' })
      shotHeight = Math.max(height, result.value)
      await s('Emulation.setDeviceMetricsOverride', { ...metrics, height: shotHeight })
      await sleep(400)
    }
    const { result: overflow } = await s('Runtime.evaluate', {
      expression: 'document.documentElement.scrollWidth - document.documentElement.clientWidth' })
    const { data } = await s('Page.captureScreenshot', { format: 'png' })
    writeFileSync(`${outDir}/${spec.name}.png`, Buffer.from(data, 'base64'))
    console.log(spec.name, spec.width, shotHeight, overflow.value > 0 ? `HORIZONTAL OVERFLOW ${overflow.value}px` : '')
    await cdp.send('Target.closeTarget', { targetId })
  }
  cdp.close()
} finally {
  chrome.kill()
}
