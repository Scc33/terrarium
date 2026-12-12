import { expect, test } from '@playwright/test'
import { BRIEFED_KEY } from '../../packages/ui/src/walkthrough'
import { openGame, runOpeningScenario } from './game'

test('component gallery', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')
  await expect(page).toHaveScreenshot('component-gallery.png', { fullPage: true })
})

/**
 * The screenshot is not enough on its own, and it is worth knowing why.
 *
 * `maxDiffPixelRatio: 0.01` over a full-page gallery render tolerates ~28k
 * differing pixels. A board slot is 213×218, and the name/readout bands that
 * shear are ~213×26 each — so the terminal ticker can drop every figure it
 * publishes off the right-hand edge and still compare EQUAL to a clean
 * baseline. Measured, not assumed: the suite passed a fixed render against a
 * sheared one. That is not a tolerance to tighten, either — the suite runs on
 * macOS locally and Linux in CI, and the ratio is what absorbs the font
 * rendering.
 *
 * So the shear gets asserted directly instead, as the invariant it actually
 * is: nothing inside a wall tile may paint past the tile's own edges. This is
 * the `verify-the-wall` overflow probe, run by the machine rather than by
 * hand — and unlike a pixel diff it is platform-independent and names the
 * element that broke.
 */
interface ShearReport {
  tile: string
  element: string
  text: string
  overRight: number
  overBottom: number
}

function instrumentOverflow(): ShearReport[] {
  const bad: ShearReport[] = []
  document.querySelectorAll('figure > div').forEach((slot) => {
    const tile = slot.firstElementChild
    if (!tile) return
    const box = tile.getBoundingClientRect()
    // only the fixed-size instrument slots; the wide chart figures flex
    if (Math.round(box.width) > 400) return
    tile.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.width === 0 && r.height === 0) return
      const overRight = r.right - box.right
      const overBottom = r.bottom - box.bottom
      if (overRight > 0.5 || overBottom > 0.5) {
        bad.push({
          tile: slot.parentElement?.querySelector('figcaption')?.textContent?.trim() ?? '?',
          element: el.tagName,
          text: (el.textContent ?? '').trim().slice(0, 40),
          overRight: Math.round(overRight),
          overBottom: Math.round(overBottom),
        })
      }
    })
  })
  return bad
}

test('no fitted instrument shears inside its board slot', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const overflowing = await page.evaluate(instrumentOverflow)

  // guard against the assertion passing vacuously: the gallery must actually
  // be rendering fitted instruments for the probe to have looked at anything
  const slots = await page.locator('figure > div').count()
  expect(slots).toBeGreaterThan(0)
  expect(overflowing).toEqual([])
})

/**
 * The second thing a screenshot cannot tell you: whether a class did anything.
 *
 * An UNLAYERED css rule beats every `@layer`, including Tailwind's
 * `utilities`. `index.css` shipped `button, input { font: inherit }` outside
 * any layer, so every font utility on a button or input in the app was inert —
 * present in the source, in the DOM, in the stylesheet, and doing nothing.
 * Measured at the time: 21 of the 26 buttons on this page. It survived review
 * because the `font` shorthand does not carry colour or letter-spacing, so the
 * element was the right colour and the wrong size and face; and it survives a
 * pixel diff because a baseline blessed under the bug looks exactly as
 * self-consistent as one blessed without it.
 *
 * jsdom cannot see this at all — it needs a real cascade. So the invariant is
 * asserted where the cascade is real: a font utility on an element must reach
 * that element's computed style. This is deliberately general rather than a
 * regression test for one rule, because the next unlayered `button` rule will
 * break something else the same silent way.
 */
interface DeadUtility {
  text: string
  utility: string
  want: string
  got: string
}

function deadUtilities(): DeadUtility[] {
  const SIZE: Partial<Record<string, number>> = { 'text-xs': 12, 'text-sm': 14, 'text-base': 16, 'text-lg': 18, 'text-xl': 20, 'text-2xl': 24 }
  const WEIGHT: Partial<Record<string, number>> = { 'font-normal': 400, 'font-medium': 500, 'font-semibold': 600, 'font-bold': 700 }
  const FAMILY: Partial<Record<string, string>> = { 'font-mono': 'IBM Plex Mono', 'font-dossier': 'Source Serif 4' }
  const dead: DeadUtility[] = []
  document.querySelectorAll('button, input').forEach((el) => {
    const style = getComputedStyle(el)
    const label = (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40)
    const report = (utility: string, want: string, got: string) => dead.push({ text: label, utility, want, got })
    el.classList.forEach((raw) => {
      // Strip variant prefixes before checking the utility.
      const cls = raw.slice(raw.lastIndexOf(':') + 1)
      const literal = cls.match(/^text-\[(\d+(?:\.\d+)?)px\]$/)
      const px = SIZE[cls] ?? (literal ? Number(literal[1]) : undefined)
      if (px !== undefined && Math.abs(parseFloat(style.fontSize) - px) > 0.5) {
        report(cls, `${px}px`, style.fontSize)
      }
      if (WEIGHT[cls] !== undefined && Number(style.fontWeight) !== WEIGHT[cls]) {
        report(cls, String(WEIGHT[cls]), style.fontWeight)
      }
      if (FAMILY[cls] !== undefined && !style.fontFamily.includes(FAMILY[cls])) {
        report(cls, FAMILY[cls], style.fontFamily)
      }
      if (cls === 'italic' && style.fontStyle !== 'italic') report(cls, 'italic', style.fontStyle)
      if (cls === 'cursor-help' && style.cursor !== 'help') report(cls, 'help', style.cursor)
    })
  })
  return dead
}

test('a font utility on a button or input is not silently inert', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const dead = await page.evaluate(deadUtilities)

  // guard against passing vacuously: the gallery must be rendering controls
  // that actually carry font utilities for the probe to have judged anything
  const carriers = await page.evaluate(() =>
    [...document.querySelectorAll('button, input')].filter((el) =>
      /\b(font-mono|font-dossier|text-\[|font-semibold|font-medium)/.test(el.getAttribute('class') ?? ''),
    ).length,
  )
  expect(carriers).toBeGreaterThan(10)
  expect(dead).toEqual([])
})

test('rolling chart mode remains legible inside a fitted board slot', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const viewButtons = page.getByRole('button', { name: /^Chart view:/ })
  const count = await viewButtons.count()
  expect(count).toBeGreaterThan(0)
  for (let i = 0; i < count; i++) {
    const button = viewButtons.nth(i)
    for (let click = 0; click < 4; click++) await button.click()
    await expect(button).toHaveText('R12M')
  }

  const rollingChart = page.getByRole('img', { name: /Rolling 12-month mean/ }).first()
  await expect(rollingChart).toBeVisible()
  expect(await page.evaluate(instrumentOverflow)).toEqual([])

  const gdpTicker = page
    .locator('figure')
    .filter({ hasText: 'TERMINAL · REAL GDP GROWTH' })
    .locator('> div')
  await expect(gdpTicker).toHaveScreenshot('rolling-chart-12m.png')
})

test('the TERM view plots the term so far inside a fitted board slot', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  // TERM is last in the cycle so the rolling test's four clicks still land on R12M
  const viewButtons = page.getByRole('button', { name: /^Chart view:/ })
  const count = await viewButtons.count()
  expect(count).toBeGreaterThan(0)
  for (let i = 0; i < count; i++) {
    const button = viewButtons.nth(i)
    for (let click = 0; click < 5; click++) await button.click()
    await expect(button).toHaveText('TERM')
  }

  await expect(page.getByRole('img', { name: /Your term so far/ }).first()).toBeVisible()
  // the footer's term figure is the half that truncates; a level's
  // `+2.31%/YR` is the longest thing it has ever had to say
  expect(await page.evaluate(instrumentOverflow)).toEqual([])

  const gdpTicker = page
    .locator('figure')
    .filter({ hasText: 'TERMINAL · REAL GDP GROWTH' })
    .locator('> div')
  await expect(gdpTicker).toContainText(/TERM -?\d+\.\d\d/)
  await expect(gdpTicker).toHaveScreenshot('term-chart.png')
})

test('the verdict sets the long run the office printed beside what happened', async ({ page }) => {
  await openGame(page)
  await page.keyboard.press('Backquote')
  await page.getByRole('spinbutton', { name: 'YEAR — 1946 to 2050', exact: true }).fill('2050')
  await page.getByRole('spinbutton', { name: 'STATISTICAL', exact: true }).fill('1')
  await page.getByRole('button', { name: 'RUN SCENARIO', exact: true }).click()
  await page.getByRole('button', { name: 'Close developer console', exact: true }).click()

  const verdict = page.getByRole('dialog', { name: "THE HISTORIANS' VERDICT" })
  await expect(verdict).toBeVisible()
  const record = verdict.locator('section').filter({ hasText: 'THE LONG RUN' })
  await record.scrollIntoViewIfNeeded()
  await expect(record.getByRole('columnheader', { name: 'THE OFFICE PRINTED' })).toBeVisible()
  await expect(record.getByRole('columnheader', { name: 'WHAT HAPPENED' })).toBeVisible()
  for (const row of ['Real GDP growth', 'Inflation', 'Capital stock growth', 'Unemployment']) {
    await expect(record.getByRole('rowheader', { name: `Explain ${row}` })).toBeVisible()
  }
  const fits = await page.evaluate<boolean>(`(() => {
    const dialog = document.querySelector('[role="dialog"]')
    return [...dialog.querySelectorAll('table')].every((t) => t.scrollWidth <= t.clientWidth)
  })()`)
  expect(fits).toBe(true)
  await expect(record).toHaveScreenshot('verdict-long-run.png')
})

test('time-series charts compare a dragged or keyboard-selected range', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const chart = page.getByRole('img', { name: /REAL GDP GROWTH.*most recent 40 quarters/ }).first()
  await chart.scrollIntoViewIfNeeded()
  // Map exact viewBox endpoints through the browser's screen CTM. The square
  // terminal viewBox is letterboxed in its fitted board slot; a component
  // that divides by the CSS bounding-box width snaps to the wrong releases.
  const box = await chart.boundingBox()
  expect(box).not.toBeNull()
  const scale = Math.min(box!.width / 300, box!.height / 300)
  const meetX = box!.x + (box!.width - 300 * scale) / 2
  const meetY = box!.y + (box!.height - 300 * scale) / 2
  const endpoints = {
    start: { x: meetX + 34 * scale, y: meetY + 150 * scale },
    end: { x: meetX + 292 * scale, y: meetY + 150 * scale },
  }

  await page.mouse.move(endpoints.start.x, endpoints.start.y)
  await page.mouse.down()
  await page.mouse.move(endpoints.end.x, endpoints.end.y, { steps: 8 })
  await page.mouse.up()

  const chartBox = chart.locator('..')
  const readout = chartBox.locator('[data-chart-range-readout]')
  await expect(readout).toBeVisible()
  await expect(readout).toContainText('2040 Q1 → 2049 Q4')
  await expect(readout).toContainText('Δ')
  await expect(readout).toContainText('RANGE')
  await expect(chart.locator('[data-chart-range]')).toHaveCount(1)
  await expect(chart).toHaveClass(/touch-pan-y/)

  await chart.press('Escape')
  await expect(readout).toHaveCount(0)
  await chart.press('Shift+ArrowLeft')
  await expect(chartBox.locator('[data-chart-range-readout]')).toBeVisible()

  const gdpTicker = page
    .locator('figure')
    .filter({ hasText: 'TERMINAL · REAL GDP GROWTH' })
    .locator('> div')
  await expect(gdpTicker).toHaveScreenshot('chart-range-selection.png')
  expect(await page.evaluate(instrumentOverflow)).toEqual([])
})

test('compact charts keep the range readout clear of most of the trace', async ({ page }) => {
  await page.goto('/?gallery=1')
  await expect(page.getByRole('heading', { name: 'Terrarium component gallery' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const chart = page.getByRole('img', { name: /Series from 1946 Q1 to 1950 Q1/ }).first()
  await chart.scrollIntoViewIfNeeded()
  const box = await chart.boundingBox()
  expect(box).not.toBeNull()

  await page.mouse.move(box!.x + box!.width * 0.2, box!.y + box!.height * 0.6)
  await page.mouse.down()
  await page.mouse.move(box!.x + box!.width * 0.8, box!.y + box!.height * 0.6, { steps: 6 })
  await page.mouse.up()

  const chartBox = chart.locator('..')
  const readout = chartBox.locator('[data-chart-range-readout-layout="compact"]')
  await expect(readout).toBeVisible()
  await expect(readout).toContainText('Δ')
  await expect(readout).toContainText('R ')

  const readoutBox = await readout.boundingBox()
  expect(readoutBox).not.toBeNull()
  expect(readoutBox!.height).toBeLessThan(box!.height * 0.55)
  await expect(chartBox).toHaveScreenshot('compact-chart-range.png')
})

test('ledger chart inspection does not activate the ledger tile', async ({ page }) => {
  await openGame(page)
  const advance = page.getByRole('button', { name: 'ADVANCE QUARTER' })
  for (const quarter of ['1946 Q2', '1946 Q3']) {
    await advance.click()
    await expect(page.getByText(quarter, { exact: true })).toBeVisible()
  }

  const openLedger = page.getByRole('button', { name: 'Open the full treasury ledger' })
  const tile = openLedger.locator('..')
  const chart = tile.locator('[data-chart-interactive]')
  await expect(chart).toBeVisible()
  await expect(openLedger.locator('[data-chart-interactive]')).toHaveCount(0)

  const box = await chart.boundingBox()
  expect(box).not.toBeNull()
  await page.mouse.move(box!.x + box!.width * 0.25, box!.y + box!.height * 0.55)
  await page.mouse.down()
  await page.mouse.move(box!.x + box!.width * 0.75, box!.y + box!.height * 0.55, { steps: 6 })
  await page.mouse.up()

  await expect(tile.locator('[data-chart-range-readout]')).toBeVisible()
  await expect(page.getByRole('dialog', { name: 'THE TREASURY LEDGER — FULL HISTORY, EXACT' })).toHaveCount(0)

  await openLedger.click()
  await expect(page.getByRole('dialog', { name: 'THE TREASURY LEDGER — FULL HISTORY, EXACT' })).toBeVisible()
})

test('ledger explains revenue per tax-rate point beside the column', async ({ page }) => {
  await openGame(page)
  await page.getByRole('button', { name: 'Open the full treasury ledger' }).click()

  const ledger = page.getByRole('dialog', { name: 'THE TREASURY LEDGER — FULL HISTORY, EXACT' })
  const help = ledger.getByRole('button', { name: 'Explain Revenue per 1% tax rate' })
  await expect(help).toHaveText('PER 1% ⓘ')
  await help.hover()
  await expect(page.getByRole('tooltip')).toContainText('Quarterly revenue for each percentage point')
})

test('dashboard with empty instruments', async ({ page }) => {
  await openGame(page)
  await expect(page).toHaveScreenshot('dashboard-empty.png')
})

test('header keeps every reading visible with all standing orders', async ({ page }) => {
  await page.setViewportSize({ width: 1493, height: 720 })
  await page.addInitScript({ content: `localStorage.setItem(${JSON.stringify(BRIEFED_KEY)}, '1')` })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Choose your posting' })).toBeVisible()
  await page.getByRole('radio', { name: /Costona/ }).click()
  await page.getByRole('group', { name: 'Year of appointment' }).getByRole('button', { name: '2005' }).click()
  await page.getByRole('group', { name: 'The world abroad' }).getByRole('button', { name: 'TURBULENT' }).click()
  await page.getByText('STANDING ORDERS', { exact: true }).click()
  await page.getByRole('group', { name: 'TENURE' }).getByRole('button', { name: 'GOD MODE' }).click()
  await page.getByRole('group', { name: 'INSTRUMENTS' }).getByRole('button', { name: 'ALL FITTED' }).click()
  await page.getByRole('group', { name: 'CABINET' }).getByRole('button', { name: 'UNLIMITED' }).click()
  await page.getByPlaceholder('blank draws a new code').fill('header-regression')
  await page.getByRole('button', { name: /^ACCEPT POSTING/ }).click()
  await expect(page.getByRole('complementary', { name: 'Cabinet controls' })).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const fitAt = async (width: number) => {
    await page.setViewportSize({ width, height: 720 })
    return page.evaluate(() => {
      const header = document.querySelector('header');
      const metrics = document.querySelector('[data-header-metrics]');
      const edge = metrics?.getBoundingClientRect().right ?? 0;
      return {
        headerScrolls: (header?.scrollWidth ?? 0) > (header?.clientWidth ?? 0) + 1,
        metricsScroll: (metrics?.scrollWidth ?? 0) > (metrics?.clientWidth ?? 0) + 1,
        clippedGroups: [...(metrics?.querySelectorAll('section') ?? [])]
          .filter((group) => group.getBoundingClientRect().right > edge + 1)
          .map((group) => group.getAttribute('aria-label')),
      };
    })
  }

  expect(await fitAt(768)).toEqual({ headerScrolls: false, metricsScroll: false, clippedGroups: [] })
  expect(await fitAt(1280)).toEqual({ headerScrolls: false, metricsScroll: false, clippedGroups: [] })
  expect(await fitAt(1493)).toEqual({ headerScrolls: false, metricsScroll: false, clippedGroups: [] })
  expect(await fitAt(2048)).toEqual({ headerScrolls: false, metricsScroll: false, clippedGroups: [] })
  await page.setViewportSize({ width: 1493, height: 720 })
  await expect(page.locator('summary').filter({ hasText: 'OFFICES' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Explain 3 standing orders in force' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Explain turbulent world' })).toBeVisible()
  await expect(page.locator('header')).toHaveScreenshot('header-all-rules-1493.png')
})

test('the posting room offers the world abroad beside the year, unsheared (#122)', async ({ page }) => {
  await page.addInitScript({ content: `localStorage.setItem(${JSON.stringify(BRIEFED_KEY)}, '1')` })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Choose your posting' })).toBeVisible()
  const world = page.getByRole('group', { name: 'The world abroad' })
  await world.getByRole('button', { name: 'CALM' }).click()
  await expect(page.getByText(/come half as often/)).toBeVisible()
  await page.evaluate('document.fonts.ready')
  // the aside is 330px and clips: a segment pushed past its right edge would
  // be invisible to every vertical probe
  const sheared = await page.locator('aside').evaluate((panel) => {
    const aside = panel.getBoundingClientRect()
    return [...document.querySelectorAll('aside [role=group] button')]
      .filter((b) => b.getBoundingClientRect().right > aside.right + 1)
      .map((b) => b.textContent);
  })
  expect(sheared).toEqual([])
  // The click may already have revealed the caption at a different scroll
  // offset. Centre it consistently before comparing the whole aside.
  await page.getByText(/come half as often/).evaluate((caption) => caption.scrollIntoView({ block: 'center' }))
  await expect(page.locator('aside')).toHaveScreenshot('posting-terms-1280.png')
})

test('dense desktop rack fits every instrument name on one screen', async ({ page }) => {
  const browserErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') browserErrors.push(message.text())
  })
  page.on('pageerror', (error) => browserErrors.push(error.message))
  await openGame(page)
  // The pending-state rack is the easy case: every strip ends in the short
  // word PENDING. Fill the office and let real values, deltas and release ages
  // arrive — those are the tracks that can squeeze a ten-character name out
  // of the seven-column desktop roster.
  await runOpeningScenario(page)
  await expect(page.getByText('1949 Q1', { exact: true })).toBeVisible()
  const fit = await page.evaluate(() => {
    const doc = document.scrollingElement;
    const labels = [...document.querySelectorAll('.instrument-rack > button > span:nth-child(2)')];
    return {
      horizontalScroll: (doc?.scrollWidth ?? 0) > (doc?.clientWidth ?? 0),
      pageScroll: (doc?.scrollHeight ?? 0) > (doc?.clientHeight ?? 0),
      clippedLabels: labels
        .filter((label) => label.scrollWidth > label.clientWidth)
        .map((label) => ({
          text: label.textContent,
          scrollWidth: label.scrollWidth,
          clientWidth: label.clientWidth,
        })),
      rackBelowFold:
        (document.querySelector('.instrument-rack')?.getBoundingClientRect().bottom ?? 0) >
        window.innerHeight,
    };
  })
  expect(fit).toEqual({
    horizontalScroll: false,
    pageScroll: false,
    clippedLabels: [],
    rackBelowFold: false,
  })
  expect(browserErrors).toEqual([])
})

test('human development shows its three published components on the wall', async ({ page }) => {
  await openGame(page)
  await runOpeningScenario(page)
  await expect(page.getByText('1949 Q1', { exact: true })).toBeVisible()

  await page.locator('.instrument-rack').getByText('HDI', { exact: true }).click()
  const instrument = page.locator('.instrument-board > div').filter({
    has: page.getByRole('button', { name: 'Explain HUMAN DEVELOPMENT', exact: true }),
  })
  await expect(instrument).toBeVisible()
  const components = instrument.getByText(/^H\/S\/I /)
  await expect(components).toBeVisible()
  await components.hover()
  await expect(page.getByRole('tooltip')).toContainText(
    /health \d\.\d{2}, skills \d\.\d{2}, income \d\.\d{2}/,
  )
  await page.keyboard.press('Escape')
  await expect(page.getByRole('tooltip')).toBeHidden()
  expect(await page.evaluate(instrumentOverflow)).toEqual([])
  await expect(instrument).toHaveScreenshot('human-development-terminal.png')
})
