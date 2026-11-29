import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const css = readFileSync('src/styles/tokens.css', 'utf8')

it('keeps buttons in settings sections as wide as their labels', () => {
  const layout = readFileSync('src/styles/layout.css', 'utf8')
  expect(layoutRules(layout).some(rule => splitSelectors(rule.selector).includes('.settings-section > .btn')
    && /justify-self:\s*start/.test(rule.body))).toBe(true)
})

it('takes empty app status regions out of layout without hiding them', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const rule = components.match(/\.app \[role="status"\]:empty\s*\{([^}]+)\}/)?.[1] ?? ''
  expect(rule).toMatch(/position:\s*absolute/)
  expect(rule).not.toMatch(/display:\s*none|visibility:\s*hidden/)
})

function tokens(text: string): Record<string, string> {
  return Object.fromEntries([...text.matchAll(/(--[\w-]+):\s*(#[\da-f]{6})\s*;/gi)]
    .map(([, key, value]) => [key, value.toLowerCase()]))
}

function themes(text: string) {
  const dark = text.indexOf('@media (prefers-color-scheme: dark)')
  return { light: tokens(text.slice(0, dark)), dark: tokens(text.slice(dark)) }
}

function rgb(hex: string): number[] {
  return [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
}

function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map(value =>
    value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
  return .2126 * r + .7152 * g + .0722 * b
}

function contrast(a: string, b: string): number {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (lighter + .05) / (darker + .05)
}

function hue(hex: string): number {
  const [r, g, b] = rgb(hex)
  const high = Math.max(r, g, b)
  const low = Math.min(r, g, b)
  const range = high - low
  if (!range) return 0
  const sector = high === r ? ((g - b) / range) % 6
    : high === g ? (b - r) / range + 2 : (r - g) / range + 4
  return (sector * 60 + 360) % 360
}

export function validateTokens(text: string): string[] {
  const failures: string[] = []
  for (const [theme, values] of Object.entries(themes(text))) {
    const pairs: [string, string, number][] = [
      ...['--bg', '--surface'].flatMap(bg =>
        ['--fg', '--muted', '--subtle', '--accent', '--link']
          .map(fg => [fg, bg, 4.5] as [string, string, number])),
      ['--accent-fg', '--accent', 4.5],
      ...['ok', 'warn', 'error'].map(tone =>
        [`--${tone}`, `--${tone}-soft`, 4.5] as [string, string, number]),
      ['--muted', '--neutral-soft', 4.5],
      ['--muted', '--hover', 4.5],
      ['--fg', '--hover', 4.5],
      ['--muted', '--disabled', 3],
    ]
    for (const [fg, bg, minimum] of pairs) {
      if (!values[fg] || !values[bg] || contrast(values[fg], values[bg]) < minimum) {
        failures.push(`${theme}: ${fg} on ${bg} must be at least ${minimum}:1`)
      }
    }
    for (const [a, b] of [['--error', '--warn'], ['--error', '--accent'], ['--warn', '--accent']]) {
      if (!values[a] || !values[b]) {
        failures.push(`${theme}: missing hue ${a} or ${b}`)
      } else {
        const delta = Math.abs(hue(values[a]) - hue(values[b]))
        if (Math.min(delta, 360 - delta) < 20) failures.push(`${theme}: ${a} and ${b} are too similar`)
      }
    }
    if (values['--error-border'] !== values['--error']) failures.push(`${theme}: error border differs`)
  }
  return failures
}

describe('C7 theme tokens', () => {
  it('meets text, control boundary, and hue requirements in both themes', () => {
    expect(validateTokens(css)).toEqual([])
  })

  it('rejects the earlier low-contrast subtle text', () => {
    expect(validateTokens(css.replace('--subtle: #66625a', '--subtle: #77736a')))
      .toContain('light: --subtle on --bg must be at least 4.5:1')
  })
})

it('shows the full feed URL without a line clamp', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const feed = components.match(/\.source-feed\s*\{([^}]+)\}/)?.[1]
  expect(feed).toBeDefined()
  expect(feed).toMatch(/overflow-wrap:\s*anywhere/)
  expect(feed).not.toMatch(/(?:line-clamp|overflow:\s*hidden)/)
})

it('keeps secondary History text readable when a row is hovered', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const hoverRules = [...components.matchAll(/([^{}]*:hover[^{}]*)\{([^{}]+)\}/g)]
  expect(hoverRules.some(([, selector, body]) =>
    selector.includes('.history-link:hover .history-counts') && /color:\s*var\(--muted\)/.test(body))).toBe(true)
  expect(hoverRules.every(([, , body]) => !/color:\s*var\(--subtle\)/.test(body))).toBe(true)
})

it('styles disabled secondary buttons with the disabled and muted tokens', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const disabled = components.match(/\.btn:disabled\s*\{([^}]+)\}/)?.[1]
  expect(disabled).toMatch(/background:\s*var\(--disabled\)/)
  expect(disabled).toMatch(/color:\s*var\(--muted\)/)
})

it.each(['.btn', '.btn-primary'])('styles busy %s buttons like disabled buttons with a separate rule', selector => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const rules = layoutRules(components)
  const disabled = rules.find(rule => rule.selector === '.btn:disabled')!.body
  const busy = rules.find(rule => rule.selector === `${selector}[aria-disabled="true"]`)?.body ?? ''
  expect(busy).not.toBe('')
  for (const property of ['background', 'color']) {
    const declaration = new RegExp(`${property}:\\s*([^;]+)`)
    expect(busy.match(declaration)?.[1]).toBe(disabled.match(declaration)?.[1])
  }
})

it('gives danger buttons a transparent background, not the browser default', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const danger = components.match(/\.btn-danger\s*\{([^}]+)\}/)?.[1]
  expect(danger).toMatch(/background:\s*transparent/)
  expect(danger).toMatch(/color:\s*var\(--error\)/)
})

it('does not restyle disabled buttons on hover', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const hoverRules = [...components.matchAll(/([^{}]*\.btn[^{}]*:hover[^{}]*)\{([^{}]+)\}/g)]
  expect(hoverRules.length).toBeGreaterThan(0)
  for (const [, selector] of hoverRules) {
    for (const part of selector.split(',')) {
      expect(part).toMatch(/:not\(:disabled\)/)
      expect(part).toContain(':not([aria-disabled="true"])')
    }
  }
})

it('keeps the Settings save bar visible at the bottom of the window', () => {
  const layout = readFileSync('src/styles/layout.css', 'utf8')
  const rule = layout.match(/\.save-bar\s*\{([^}]+)\}/)?.[1]
  expect(rule).toMatch(/position:\s*sticky/)
  expect(rule).toMatch(/bottom:\s*0/)
  expect(rule).toMatch(/background:\s*var\(--bg\)/)
})

it('keeps focused fields clear of the sticky save bar', () => {
  const layout = readFileSync('src/styles/layout.css', 'utf8')
  const rule = layout.match(/:root:has\(\.save-bar\)\s*\{([^}]+)\}/)?.[1]
  expect(rule).toMatch(/scroll-padding-bottom:\s*\d/)
})

it('spans and separates the Home run bar with one-row ready controls at all widths', () => {
  const layout = readFileSync('src/styles/layout.css', 'utf8')
  const components = readFileSync('src/styles/components.css', 'utf8')
  const wide = layout.match(/\.page-home\s*>\s*\.run-bar\s*\{([^}]+)\}/)?.[1]
  expect(wide).toMatch(/grid-column:\s*1\s*\/\s*-1/)
  const narrow = layout.slice(layout.indexOf('@container (max-width: 900px)'))
  expect(narrow).toMatch(/\.page\s*>\s*\*[^{}]*\{[^}]*grid-column:\s*1\s*\/\s*-1/)
  expect(narrow).not.toMatch(/\.page-home\s*>\s*\.run-bar\s*\{/)
  const bar = components.match(/\.run-bar\s*\{([^}]+)\}/)?.[1]
  expect(bar).toMatch(/border-bottom:\s*1px solid var\(--border-strong\)/)
  expect(components).toMatch(/\.run-bar\s+\.check-row:last-child\s*\{[^}]*border-bottom:\s*0/)
  expect(components).not.toMatch(/\.hero-last\b/)
  const actions = components.match(/\.run-bar-actions\s*\{([^}]+)\}/)?.[1]
  expect(actions).toMatch(/display:\s*flex/)
  expect(actions).toMatch(/align-items:\s*center/)
})

type LayoutRule = { selector: string; body: string; container: string | null }

it('lets the phone rules for source status and time win', () => {
  const rules = layoutRules(readFileSync('src/styles/layout.css', 'utf8'))
    .filter(rule => rule.container === '@container (max-width: 640px)')
  expect(rules.find(rule => rule.selector === '.source-row .source-status')?.body).toMatch(/justify-content:\s*flex-start/)
  expect(rules.find(rule => rule.selector === '.source-row .source-time')?.body).toMatch(/text-align:\s*left/)
})

it('keeps status chips out of small caps', () => {
  const rules = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
  for (const rule of rules.filter(rule => /font-variant-caps:\s*all-small-caps/.test(rule.body))) {
    expect(splitSelectors(rule.selector)).not.toContain('.chip')
  }
})

it('keeps a source row\'s Delete neutral until hovered or focused', () => {
  const rules = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
  const body = (selector: string) => rules.find(rule => rule.selector === selector)?.body
  expect(body('.source-row .btn-danger')).toMatch(/color:\s*var\(--muted\)\s*!important/)
  expect(body('.source-row .btn-danger:not(:disabled):not([aria-disabled="true"]):hover')).toMatch(/color:\s*var\(--error\)\s*!important/)
  expect(body('.source-row .btn-danger:focus-visible')).toMatch(/color:\s*var\(--error\)\s*!important/)
})

it('shows a row\'s kind as quiet text', () => {
  const rules = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
  const badge = rules.find(rule => rule.selector === '.source-title .badge-kind')?.body
  expect(badge).toMatch(/font-variant-caps:\s*normal/)
  expect(badge).toMatch(/background:\s*none/)
  expect(rules.find(rule => rule.selector === '.source-title .badge-kind .icon')?.body).toMatch(/display:\s*none/)
})

it('gives Latest the compact masthead when it shows a digest', () => {
  const rules = layoutRules(readFileSync('src/styles/layout.css', 'utf8'))
  for (const [part, declaration] of [['.app-header', /flex-direction:\s*row/], ['.masthead-line', /display:\s*none/]] as const) {
    const rule = rules.find(rule => splitSelectors(rule.selector).includes(`.app[data-screen="latest"]:has(.page-digest) ${part}`))
    expect(rule?.body).toMatch(declaration)
    expect(splitSelectors(rule!.selector)).toContain(`.app[data-screen="digest"] ${part}`)
  }
})

it('tightens the space around the run bar on Latest', () => {
  const layout = layoutRules(readFileSync('src/styles/layout.css', 'utf8'))
  const main = layout.find(rule => rule.container === null
    && splitSelectors(rule.selector).includes('.app[data-screen="latest"]:has(.page-digest) .app-main'))
  expect(main?.body).toMatch(/padding-top:\s*1\.1rem/)
  expect(layout.filter(rule => rule.container === null
    && splitSelectors(rule.selector).some(selector => selector.endsWith('.app-main'))).map(rule => rule.selector))
    .toEqual(['.app-main', '.app[data-screen="latest"]:has(.page-digest) .app-main'])
  const components = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
  expect(components.find(rule => rule.selector === '.run-bar')?.body).toMatch(/padding-bottom:\s*\.8rem/)
})

it('keeps the optional connections on the settings grid', () => {
  const rules = layoutRules(readFileSync('src/styles/layout.css', 'utf8')).filter(rule => rule.container === null)
  const wrapper = rules.find(rule => rule.selector === '.page-settings > .settings-optional')?.body
  expect(wrapper).toMatch(/grid-column:\s*1\s*\/\s*-1/)
  expect(wrapper).toMatch(/display:\s*grid/)
  expect(wrapper).toMatch(/grid-template-columns:\s*subgrid/)
  const heading = rules.find(rule => {
    const selectors = splitSelectors(rule.selector)
    return selectors.includes('.settings-optional > h2') && selectors.includes('.settings-optional > p')
  })
  expect(heading?.body).toMatch(/grid-column:\s*1\s*\/\s*-1/)
})

it('shows item action buttons with a border at rest, and Feedback pressed while open', () => {
  const rules = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
  expect(rules.find(rule => rule.selector === '.item-actions .btn-ghost')?.body)
    .toMatch(/border:\s*1px solid var\(--border\)/)
  expect(rules.find(rule => rule.selector === '.item-actions .btn[aria-expanded="true"]')?.body)
    .toMatch(/border-color:\s*var\(--border-strong\)/)
  expect(rules.find(rule => rule.selector === '.item-actions .btn[aria-expanded="true"]')?.body)
    .toMatch(/background:\s*var\(--hover\)/)
})

it('shows index counts', () => {
  const rules = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
    .filter(rule => splitSelectors(rule.selector).includes('.toc-count'))
  expect(rules.some(rule => /display:\s*none/.test(rule.body))).toBe(false)
})

it('places the hidden-items line under the items', () => {
  const rule = layoutRules(readFileSync('src/styles/layout.css', 'utf8'))
    .find(rule => rule.selector === '.topic > .topic-more' && rule.container === null)
  expect(rule?.body).toMatch(/grid-column:\s*4\s*\/\s*-1/)
})

it('gives Creator updates the topic-title face', () => {
  const rule = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
    .find(rule => rule.selector === '.creator > .creator-title')
  expect(rule?.body).toMatch(/font:\s*600 1.45rem\/1.3 var\(--font-heading\)/)
})

it('lets native controls follow the theme', () => {
  const rules = layoutRules(readFileSync('src/styles/base.css', 'utf8'))
  expect(rules.find(rule => rule.selector === 'html')?.body).toMatch(/color-scheme:\s*light dark/)
  expect(rules.find(rule => rule.selector === '.app')?.body).toMatch(/accent-color:\s*var\(--accent\)/)
})

it('does not let the pressed style override a busy control', () => {
  const rules = layoutRules(readFileSync('src/styles/components.css', 'utf8'))
  const pressed = rules.find(rule => rule.selector === '.item-actions .btn[aria-pressed="true"]')?.body ?? ''
  const active = rules.find(rule =>
    rule.selector === '.item-actions .btn[aria-pressed="true"]:not([aria-disabled="true"])')?.body ?? ''
  expect(active).toMatch(/(?:^|;)\s*color:\s*var\(--fg\)\s*!important\s*;/)
  expect(pressed).toMatch(/border-color:\s*var\(--border-strong\)/)
  expect(properties(pressed)).not.toContain('color')
})

function layoutRules(text: string, container: string | null = null): LayoutRule[] {
  const css = text.replace(/\/\*[\s\S]*?\*\//g, '')
  const rules: LayoutRule[] = []
  let start = 0
  while (start < css.length) {
    const open = css.indexOf('{', start)
    if (open < 0) break
    const selector = css.slice(start, open).trim()
    let close = open + 1
    let depth = 1
    while (depth && close < css.length) {
      if (css[close] === '{') depth++
      if (css[close] === '}') depth--
      close++
    }
    const body = css.slice(open + 1, close - 1)
    if (selector.startsWith('@')) rules.push(...layoutRules(body,
      selector.startsWith('@container') ? selector : container))
    else rules.push({ selector, body, container })
    start = close
  }
  return rules
}

function ownedLayoutRules(): (LayoutRule & { file: string })[] {
  return ['base', 'layout', 'components'].flatMap(name => {
    const file = `src/styles/${name}.css`
    return layoutRules(readFileSync(file, 'utf8')).map(rule => ({ ...rule, file }))
  })
}

function splitSelectors(selector: string): string[] {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < selector.length; i++) {
    if (selector[i] === '(' || selector[i] === '[') depth++
    else if (selector[i] === ')' || selector[i] === ']') depth--
    else if (selector[i] === ',' && depth === 0) {
      parts.push(selector.slice(start, i).trim())
      start = i + 1
    }
  }
  parts.push(selector.slice(start).trim())
  return parts
}

function rightmostCompound(selector: string): string {
  let compound = ''
  let depth = 0
  for (const char of selector.trim()) {
    if (char === '(' || char === '[') depth++
    else if (char === ')' || char === ']') depth--
    if (depth === 0 && /[\s>+~]/.test(char)) compound = ''
    else compound += char
  }
  return compound
}

function hasTargetClass(compound: string, classes: string[]): boolean {
  const direct = compound.replace(/\[[^\]]*\]|:[\w-]+\([^()]*\)/g, '')
  if ([...direct.matchAll(/\.([\w-]+)/g)].some(([, name]) => classes.includes(name))) return true
  return [...compound.matchAll(/:(?:is|where)\(([^()]*)\)/g)].some(([, options]) =>
    splitSelectors(options).some(option => hasTargetClass(rightmostCompound(option), classes)))
}

function targetsItemChild(selector: string): boolean {
  return splitSelectors(selector).some(part => {
    const compound = rightmostCompound(part)
    return hasTargetClass(compound, ['item-meta', 'item-title', 'item-body', 'summary', 'summary-unavailable', 'item-actions'])
      || (compound === '*' && /\.items\s*>\s*\.item\s*>\s*\*$/.test(part))
  })
}

function targetsItem(selector: string): boolean {
  return splitSelectors(selector).some(part => hasTargetClass(rightmostCompound(part), ['item']))
}

function properties(body: string): string[] {
  return [...body.matchAll(/(?:^|;)\s*([\w-]+)\s*:/g)].map(([, name]) => name.toLowerCase())
}

it('places digest headings beside summaries only above 1100px', () => {
  const rules = ownedLayoutRules()
  const wide = rules.filter(rule =>
    rule.file === 'src/styles/layout.css' && rule.container === '@container (width > 1100px)')
  const outside = rules.filter(rule =>
    rule.file === 'src/styles/layout.css' && rule.container !== '@container (width > 1100px)')
  const wideRule = (selector: string) => wide.find(rule => rule.selector.split(',').map(part => part.trim()).includes(selector))?.body

  const misplaced = rules.filter(rule => rule.container !== '@container (width > 1100px)' &&
    properties(rule.body).some(property =>
      (targetsItemChild(rule.selector) && /^grid-(?:area|column(?:-(?:start|end))?|row(?:-(?:start|end))?)$/.test(property))
      || (targetsItem(rule.selector) && /^grid(?:-template(?:-(?:columns|rows|areas))?)?$/.test(property))))
  expect(misplaced.map(rule => `${rule.file}: ${rule.selector}`)).toEqual([])

  const item = wideRule('.items > .item')
  expect(item).toMatch(/grid-template-columns:\s*subgrid/)
  expect(item).toMatch(/column-gap:\s*var\(--gutter\)/)
  expect(item).toMatch(/grid-template-rows:\s*auto\s+auto\s+1fr/)
  for (const [selector, row] of [
    ['.items > .item > .item-meta', '1'],
    ['.items > .item > .item-title', '2'],
  ]) {
    expect(wideRule(selector)).toMatch(/grid-column:\s*1\s*\/\s*span\s+3/)
    expect(wideRule(selector)).toMatch(new RegExp(`grid-row:\\s*${row}\\s*;`))
  }
  for (const selector of ['.items > .item > .item-body', '.items > .item > .summary-unavailable']) {
    expect(wideRule(selector)).toMatch(/grid-column:\s*4\s*\/\s*-1/)
    expect(wideRule(selector)).toMatch(/grid-row:\s*1\s*\/\s*-1/)
  }
  expect(wideRule('.items > .item > .item-actions')).toMatch(/grid-column:\s*1\s*\/\s*span\s+3/)
  expect(wideRule('.items > .item > .item-actions')).toMatch(/grid-row:\s*3\s*;/)

  const outsideItems = outside.filter(rule => rule.selector.startsWith('.items > .item'))
  expect(outsideItems.map(rule => rule.selector)).toEqual([
    '.items > .item', '.items > .item + .item',
  ])
  expect(outsideItems.every(rule => rule.container === null)).toBe(true)
  expect(outsideItems[0].body).toMatch(/grid-column:\s*1\s*\/\s*-1/)
  expect(outsideItems[0].body).not.toMatch(/grid-template-columns|grid-template-rows|column-gap/)
  expect(outsideItems[1].body).toMatch(/border-top:\s*1px solid var\(--border\)/)
  expect(outside.map(rule => rule.body).join(' ')).not.toMatch(/grid-template-rows:\s*auto\s+auto\s+1fr/)
})

it('keeps digest items and their headings and summaries free of vertical rules', () => {
  const rulesWithVerticalBorders = ownedLayoutRules().filter(rule =>
    (targetsItemChild(rule.selector) || targetsItem(rule.selector))
    && properties(rule.body).some(property =>
      property.startsWith('border') && !/^border-(?:top|bottom)(?:-|$)/.test(property)
      && property !== 'border-radius'))
  expect(rulesWithVerticalBorders.map(rule => `${rule.file}: ${rule.selector}`)).toEqual([])
})

it('does not size items by length or separate them with a vertical rule', () => {
  const rules = layoutRules(readFileSync('src/styles/layout.css', 'utf8'))
  expect(rules.some(rule => /\.item-(?:long|short)\b|\.item:only-child\b/.test(rule.selector))).toBe(false)
  const separators = rules.filter(rule => rule.selector.split(',').some(selector =>
    selector.trim() === '.items > .item + .item'))
  expect(separators).toHaveLength(1)
  expect(separators[0].body).not.toMatch(/border-left\s*:/)
})

it('keeps image figures inside the summary cell, bounded and wrapping without grid rules', () => {
  const components = readFileSync('src/styles/components.css', 'utf8')
  const block = components.match(/\.item-images\s*\{([^}]+)\}/)?.[1]
  const figure = components.match(/\.item-images figure\s*\{([^}]+)\}/)?.[1]
  const image = components.match(/\.item-images img\s*\{([^}]+)\}/)?.[1]
  expect(block).toMatch(/display:\s*flex/)
  expect(block).toMatch(/flex-wrap:\s*wrap/)
  expect(block).not.toMatch(/grid-column|grid-row/)
  expect(figure).toMatch(/(?:^|;)\s*margin:\s*0\s*(?:;|$)/)
  expect(image).toMatch(/max-height:\s*320px/)
  expect(image).toMatch(/max-width:\s*100%/)
  expect(image).toMatch(/object-fit:\s*contain/)
  expect(image).toMatch(/border:\s*1px solid var\(--border\)/)
})

function declarations(body: string, names: string[]): [string, string][] {
  return [...body.matchAll(/(?:^|;)\s*([\w-]+)\s*:\s*([^;]*)/g)]
    .map(([, name, value]): [string, string] => [name.toLowerCase(), value.trim().toLowerCase()])
    .filter(([name]) => names.includes(name))
}

it('lets unbroken text wrap from the app root', () => {
  const root = layoutRules(readFileSync('src/styles/base.css', 'utf8'))
    .filter(rule => rule.selector === '.app')
  expect(root.length).toBeGreaterThan(0)
  expect(root.some(rule => /(?:^|;)\s*overflow-wrap:\s*anywhere\s*(?:;|$)/.test(rule.body))).toBe(true)
})

it('does not turn wrapping back off for titles', () => {
  const rules = ownedLayoutRules()
  const wrapping = rules.flatMap(rule => declarations(rule.body, ['overflow-wrap', 'word-wrap'])
    .filter(([, value]) => value !== 'anywhere')
    .map(([name, value]) => `${rule.file}: ${rule.selector} { ${name}: ${value} }`))
  expect(wrapping).toEqual([])
  const titles = ['.item-title', '.creator-item', '.check-title', '.source-title', '.entry-list']
  const unwrapping = rules
    .filter(rule => splitSelectors(rule.selector).some(part => titles.some(title => part.includes(title))))
    .flatMap(rule => declarations(rule.body, ['white-space', 'word-break'])
      .filter(([name, value]) => name === 'white-space' ? value !== 'normal' : value === 'keep-all')
      .map(([name, value]) => `${rule.file}: ${rule.selector} { ${name}: ${value} }`))
  expect(unwrapping).toEqual([])
})

it('keeps the date beside a long preview entry title on one line', () => {
  const date = ownedLayoutRules()
    .filter(rule => splitSelectors(rule.selector).includes('.entry-list time'))
  expect(date.length).toBeGreaterThan(0)
  expect(date.some(rule => /(?:^|;)\s*flex:\s*none\s*(?:;|$)/.test(rule.body))).toBe(true)
})
