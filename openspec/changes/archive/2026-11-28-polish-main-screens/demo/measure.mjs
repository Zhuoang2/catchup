// Where reading starts: the top of the first topic, item title, and summary, in px from the page top.
// Usage (Node 22 or newer): node measure.mjs <base-url> <css file or -> <js file or -> <width> <mobile: 0 or 1>
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
const [base, cssFile, jsFile, width, mobile] = process.argv.slice(2)
const port = 9341
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless', '--disable-gpu', '--no-first-run',
  `--user-data-dir=${new URL('./chrome-profile-measure', import.meta.url).pathname}`, `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let v; for (let i = 0; i < 50 && !v; i++) { try { v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json() } catch { await sleep(200) } }
const ws = new WebSocket(v.webSocketDebuggerUrl); let n = 0; const pend = new Map()
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id) } }
await new Promise(r => ws.onopen = r)
const send = (method, params = {}, sessionId) => new Promise(r => { const id = ++n; pend.set(id, r); ws.send(JSON.stringify({ id, method, params, sessionId })) })
const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
const s = (m, p) => send(m, p, sessionId)
const w = Number(width), h = mobile === '1' ? 844 : 900
await s('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: mobile === '1' })
await s('Page.navigate', { url: base + '/' }); await sleep(2500)
if (cssFile !== '-') await s('Runtime.evaluate', { expression: `(() => { const el = document.createElement('style'); el.textContent = ${JSON.stringify(readFileSync(cssFile, 'utf8'))}; document.head.append(el) })()` })
if (jsFile !== '-') await s('Runtime.evaluate', { expression: readFileSync(jsFile, 'utf8'), awaitPromise: true })
await sleep(800)
const { result } = await s('Runtime.evaluate', { returnByValue: true, expression: `(() => {
  const top = el => el ? Math.round(el.getBoundingClientRect().top + scrollY) : null
  return { topic: top(document.querySelector('section.topic')), title: top(document.querySelector('section.topic .item-title')),
    summary: top(document.querySelector('section.topic .summary')), height: ${h} } })()` })
console.log(JSON.stringify(result.value))
ws.close(); chrome.kill()
