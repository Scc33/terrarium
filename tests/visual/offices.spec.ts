import { expect, test } from '@playwright/test'
import { officeButton, openGame, runOpeningScenario } from './game'

interface BandSample {
  sidebar: boolean
  tracks: number
}

/** Pages back through editions and reports, for one WITH a sidebar and one
 * without, how many grid tracks the band actually resolved to. */
async function bandTracks(): Promise<BandSample[]> {
  const dialog = document.querySelector('[role="dialog"]')
  if (!dialog) return []
  // Re-queried every pass: React replaces the button node on re-render, so a
  // reference captured once goes stale after the first click and every later
  // click silently does nothing — which showed up as the probe only ever
  // sampling one of the two layouts.
  const earlier = () =>
    [...dialog.querySelectorAll('button')].find((b) => b.textContent.includes('EARLIER'))
  const grid = () =>
    [...dialog.querySelectorAll('div')].find(
      (el) => getComputedStyle(el).display === 'grid' && el.querySelector('article'),
    )
  const sample: BandSample[] = []
  for (let i = 0; i < 40 && sample.length < 2; i++) {
    const g = grid()
    if (g) {
      const sidebar = dialog.querySelector('aside') !== null
      const tracks = getComputedStyle(g).gridTemplateColumns.split(' ').length
      if (!sample.some((entry) => entry.sidebar === sidebar)) sample.push({ sidebar, tracks })
    }
    const back = earlier()
    if (!back || back.disabled) break
    back.click()
    // Yield a macrotask so React can flush the click before the next pass
    // reads the DOM. A tight synchronous loop never re-renders, so every
    // iteration re-sampled the same edition and only one layout was ever seen.
    await new Promise<void>((resolve) => { setTimeout(resolve, 20) })
  }
  return sample
}

test('financial overlay empty state', async ({ page }) => {
  await openGame(page)
  await (await officeButton(page, 'FINANCE')).click()
  await expect(page.getByRole('dialog', { name: 'THE FINANCIAL SYSTEM' })).toBeVisible()
  await expect(page).toHaveScreenshot('finance-overlay-empty.png')
})

test('yield curve quotes and a maturity order are reachable without overflowing', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await openGame(page)
  await page.getByRole('tab', { name: 'CENTRAL BANK 5 CONTROLS' }).click()
  const maturity = page.getByRole('slider', { name: 'Borrowing maturity', exact: true })
  await maturity.press('End')
  await expect(maturity).toHaveValue('1')
  await expect(page.getByRole('button', { name: 'ENACT & ADVANCE' })).toBeEnabled()
  await page.getByRole('button', { name: 'ENACT & ADVANCE' }).click()
  await (await officeButton(page, 'FINANCE')).click()
  const dialog = page.getByRole('dialog', { name: 'THE FINANCIAL SYSTEM' })
  await dialog.getByRole('button', { name: 'YIELD CURVE', exact: true }).click()
  for (const label of ['3 MONTHS', '1 YEAR', '5 YEARS', '10 YEARS', 'SOVEREIGN PREMIUM']) {
    await expect(dialog.getByText(label, { exact: true }).first()).toBeVisible()
  }
  expect(await page.evaluate(`(() => {
    const d = document.querySelector('[role="dialog"]'), r = d.getBoundingClientRect();
    return { pageScroll: document.documentElement.scrollHeight > innerHeight + 1,
      horizontal: d.scrollWidth > d.clientWidth + 1,
      offscreen: r.bottom > innerHeight + 1 || r.right > innerWidth + 1 };
  })()`)).toEqual({ pageScroll: false, horizontal: false, offscreen: false })
  await expect(page).toHaveScreenshot('yield-curve.png')
  await page.keyboard.press('Escape')
  expect(await page.evaluate(`(() => {
    const w = document.querySelector('main > div'), b = w.getBoundingClientRect();
    let n = 0; w.querySelectorAll('*').forEach(e => {
      const r = e.getBoundingClientRect(); if (r.bottom > b.bottom + 1 && r.height > 0) n++;
    }); return { scrolls: w.scrollHeight > b.height + 1, belowFold: n };
  })()`)).toEqual({ scrolls: false, belowFold: 0 })
  expect(errors).toEqual([])
})

test('public asset books show opening balances, transactions and history without overflowing', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await openGame(page)
  await (await officeButton(page, 'FINANCE')).click()
  let dialog = page.getByRole('dialog', { name: 'THE FINANCIAL SYSTEM' })
  await dialog.getByRole('button', { name: 'CENTRAL BANK', exact: true }).click()
  await expect(dialog.getByText('PURCHASED ASSETS', { exact: true })).toBeVisible()
  await expect(dialog.getByText('OPENING BOOK', { exact: true })).toHaveCount(2)
  await page.keyboard.press('Escape')
  await runOpeningScenario(page)
  // Post actual orders and let them settle. The labels are the cabinet's
  // public controls, so this also proves that the book is reachable in play.
  await page.getByRole('tab', { name: 'CENTRAL BANK 5 CONTROLS' }).click()
  const purchases = page.getByRole('slider', { name: 'Asset purchases', exact: true })
  await purchases.press('Home')
  await purchases.press('ArrowRight')
  await page.getByRole('slider', { name: 'FX intervention', exact: true }).press('ArrowLeft')
  await page.getByRole('button', { name: 'ENACT & ADVANCE' }).click()
  await (await officeButton(page, 'FINANCE')).click()
  dialog = page.getByRole('dialog', { name: 'THE FINANCIAL SYSTEM' })
  await dialog.getByRole('button', { name: 'CENTRAL BANK', exact: true }).click()
  await expect(dialog.getByText('OPENING BOOK', { exact: true })).toHaveCount(0)
  await expect(dialog.getByText('ASSETS BOUGHT', { exact: true })).toBeVisible()
  await expect(page).toHaveScreenshot('central-bank-assets.png')
  const fits = async () => page.evaluate(`(() => {
    const d = document.querySelector('[role="dialog"]');
    const r = d.getBoundingClientRect();
    return { pageScroll: document.documentElement.scrollHeight > innerHeight + 1,
      horizontal: d.scrollWidth > d.clientWidth + 1,
      offscreen: r.bottom > innerHeight + 1 || r.right > innerWidth + 1 };
  })()`)
  expect(await fits()).toEqual({ pageScroll: false, horizontal: false, offscreen: false })
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Open the full treasury ledger' }).click()
  dialog = page.getByRole('dialog', { name: 'THE TREASURY LEDGER — FULL HISTORY, EXACT' })
  await dialog.getByRole('button', { name: 'SAVINGS & FINANCING', exact: true }).click()
  await expect(dialog.getByText('SOVEREIGN FUND', { exact: true })).toBeVisible()
  await expect(dialog.getByText('NEW BORROWING', { exact: true })).toBeVisible()
  await expect(dialog.getByText('AVERAGE COUPON', { exact: true })).toBeVisible()
  await expect(dialog.getByText('REFINANCED', { exact: true })).toBeVisible()
  expect(await fits()).toEqual({ pageScroll: false, horizontal: false, offscreen: false })
  await expect(page).toHaveScreenshot('treasury-financing.png')
  await page.setViewportSize({ width: 820, height: 760 })
  expect(await fits()).toEqual({ pageScroll: false, horizontal: false, offscreen: false })
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.keyboard.press('Escape')
  await page.keyboard.press('Backquote')
  await page.getByRole('combobox').selectOption('meridia')
  await page.getByRole('spinbutton', { name: 'YEAR — 1946 to 2050', exact: true }).fill('1987')
  await page.getByRole('button', { name: 'RUN SCENARIO', exact: true }).click()
  await page.getByRole('button', { name: 'Close developer console', exact: true }).click()
  await expect(page.locator('header').first()).toContainText('1987')
  const count = page.getByRole('dialog', { name: 'THE COUNT' })
  await expect(count).toBeVisible()
  await count.getByRole('button', { name: 'Close dialog' }).click()
  await page.getByRole('tab', { name: 'REVENUE 5 CONTROLS' }).click()
  await page.getByRole('slider', { name: 'Surplus rebate', exact: true }).press('End')
  await page.getByRole('button', { name: 'ENACT & ADVANCE' }).click()
  await page.getByRole('button', { name: 'Open the full treasury ledger' }).click()
  dialog = page.getByRole('dialog', { name: 'THE TREASURY LEDGER — FULL HISTORY, EXACT' })
  await dialog.getByRole('button', { name: 'SAVINGS & FINANCING', exact: true }).click()
  await expect(dialog.getByText('SOVEREIGN FUND', { exact: true })).toHaveCount(2)
  await expect(dialog.getByText('REBATE PAID', { exact: true })).toBeVisible()
  expect(await fits()).toEqual({ pageScroll: false, horizontal: false, offscreen: false })
  await expect(page).toHaveScreenshot('sovereign-fund-financing.png')
  expect(errors).toEqual([])
})

test('financial overlay plots the position and the stance once surveyed', async ({ page }) => {
  // The empty state above proves the brass plates. This proves the figures —
  // and specifically the one thing no unit test can see: that the shaded
  // fragility corner is drawn against the same axes as the trail, so a dot
  // outside it really is outside it. The phase chart is the only figure in
  // the game whose x axis is not time, so it has no existing baseline to
  // inherit correctness from.
  await openGame(page)
  await runOpeningScenario(page)

  // `exact` matters here and not in the empty-state test above: once the rack
  // is fitted, the consumer-confidence strip's aria-label contains the word
  // "finances" and a loose name match resolves to two elements.
  await (await officeButton(page, 'FINANCE')).click()
  const finance = page.getByRole('dialog', { name: 'THE FINANCIAL SYSTEM' })
  await expect(finance.getByText('WHERE THE COUNTRY STANDS', { exact: true })).toBeVisible()
  await expect(page).toHaveScreenshot('finance-overlay-position.png')

  await finance.getByRole('button', { name: 'THE STANCE', exact: true }).click()
  // exact, unrevised, and available whether or not a survey was ever funded
  await expect(finance.getByText('POLICY RATE · %', { exact: true })).toBeVisible()
  await expect(page).toHaveScreenshot('finance-overlay-stance.png')

  await finance.getByRole('button', { name: 'THE BANKS', exact: true }).click()
  await expect(
    finance.getByText('BANK CAPITAL · % OF CREDIT, AGAINST YOUR FLOOR', { exact: true }),
  ).toBeVisible()
  await expect(page).toHaveScreenshot('finance-overlay-banks.png')
})

test('the paper sets a front page and files a searchable archive', async ({ page }) => {
  // The wire was a reversed array printed as a column of shouting capitals,
  // and #160 turned it into a newspaper. Everything that makes it one is
  // layout — a lead in the serif at a size nothing else uses, its columns
  // beside it, its briefs down the side, a masthead carrying the era — and
  // jsdom cannot see any of it. `tests/ui/newspaper.test.ts` pins which story
  // goes in which band; only this pins that the bands are set.
  //
  // The archive shot exists for one failure in particular: nine sections and
  // a count apiece was a rail wider than the dialog, and `SegmentedControl`
  // does not wrap, so the last desk was sheared off the right edge inside
  // `overflow-hidden` — invisible to every vertical overflow probe there is.
  await openGame(page)
  await page.keyboard.press('Backquote')
  await page.getByRole('spinbutton', { name: 'YEAR — 1946 to 2050', exact: true }).fill('1987')
  await page.getByRole('spinbutton', { name: 'STATISTICAL', exact: true }).fill('70')
  await page.getByRole('button', { name: 'RUN SCENARIO', exact: true }).click()
  await page.getByRole('button', { name: 'Close developer console', exact: true }).click()

  // A scenario arrives with a completed election behind it, so the count
  // scene opens over the wall; dismiss it before reaching for the wire.
  const count = page.getByRole('dialog', { name: 'THE COUNT' })
  await expect(count).toBeVisible()
  await count.getByRole('button', { name: 'Close dialog' }).click()

  await page.getByRole('button', { name: 'Read every dispatch on the news wire' }).click()
  const wire = page.getByRole('dialog', { name: 'THE WIRE' })
  await expect(wire.getByText('BACK NUMBERS', { exact: true })).toBeVisible()

  // Page back to an edition that actually leads on something. More than half
  // of all quarters are quiet by design, so whichever one the scenario lands
  // on is as likely as not to be a single brief — a true picture of a slow
  // news day, and no evidence at all about the three bands this shot exists
  // to prove. Deterministic for a fixed seed; bounded so a change that stops
  // producing leads fails here rather than looping.
  const earlier = wire.getByRole('button', { name: '← EARLIER' })
  const lead = wire.getByRole('article', { name: 'Lead story' })
  for (let i = 0; i < 40 && (await lead.count()) === 0; i++) await earlier.click()
  await expect(lead).toHaveCount(1)
  await expect(page).toHaveScreenshot('wire-front-page.png')

  // A briefs-only edition promotes its briefs into the main band — and the
  // grid must drop to ONE track when it does, or the promoted stories sit in
  // two thirds of the page beside an empty third, which is the broken-page
  // look the promotion exists to remove. `pageBands` is unit-tested; only a
  // real browser can say what the grid did with what it returned.
  const bands = await page.evaluate(bandTracks)
  // Both cases must actually have been sampled. An `if (found)` guard here
  // would turn "the probe never found a briefs-only edition" into a pass,
  // which is the shape of an assertion that quietly stops asserting.
  expect(bands.map((b) => b.sidebar).sort()).toEqual([false, true])
  expect(bands.find((b) => b.sidebar)?.tracks, 'a page with briefs keeps two tracks').toBe(2)
  expect(
    bands.find((b) => !b.sidebar)?.tracks,
    'a page without briefs must not leave an empty track',
  ).toBe(1)

  await wire.getByRole('button', { name: 'ARCHIVE', exact: true }).click()
  await expect(wire.getByRole('searchbox', { name: 'Search every dispatch' })).toBeVisible()
  // Every section on the rail, including the last one.
  await expect(wire.getByRole('button', { name: 'SCIENCE', exact: true })).toBeVisible()
  await expect(page).toHaveScreenshot('wire-archive.png')
})

test('household office shows poverty and both quintile views once surveyed', async ({ page }) => {
  await openGame(page)
  await page.keyboard.press('Backquote')
  await page
    .getByRole('combobox', { name: 'COUNTRY RECIPE' })
    .selectOption({ label: 'Costona — The landowners’ settlement' })
  await page.getByRole('spinbutton', { name: 'YEAR — 1946 to 2050' }).fill('1980')
  await page.getByRole('spinbutton', { name: 'STATISTICAL', exact: true }).fill('1')
  await page.getByRole('button', { name: 'RUN SCENARIO', exact: true }).click()
  await page.getByRole('button', { name: 'Close developer console', exact: true }).click()
  const count = page.getByRole('dialog', { name: 'THE COUNT' })
  await expect(count).toBeVisible()
  await count.getByRole('button', { name: 'Close dialog' }).click()

  await (await officeButton(page, 'HOUSEHOLDS')).click()
  const households = page.getByRole('dialog', {
    name: 'THE HOUSEHOLD OFFICE — INCOME AND POVERTY',
  })
  await expect(households.getByText('POVERTY RATE', { exact: true })).toBeVisible()
  await expect(households.getByText('THE FIVE FIFTHS', { exact: true })).toBeVisible()

  const fit = await page.evaluate<{
    horizontalPageScroll: boolean
    verticalPageScroll: boolean
    horizontalDialogScroll: boolean
    insideViewport: boolean
  }>(`(() => {
    const doc = document.scrollingElement;
    const dialog = document.querySelector('[role="dialog"]');
    const box = dialog?.getBoundingClientRect();
    return {
      horizontalPageScroll: (doc?.scrollWidth ?? 0) > (doc?.clientWidth ?? 0),
      verticalPageScroll: (doc?.scrollHeight ?? 0) > (doc?.clientHeight ?? 0),
      horizontalDialogScroll: (dialog?.scrollWidth ?? 0) > (dialog?.clientWidth ?? 0),
      insideViewport:
        box != null && box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight,
    };
  })()`)
  expect(fit).toEqual({
    horizontalPageScroll: false,
    verticalPageScroll: false,
    horizontalDialogScroll: false,
    insideViewport: true,
  })

  await page.mouse.move(0, 0)
  await expect(page).toHaveScreenshot('households-income.png')

  // The income figure is deliberately tall enough to read. Prove the rows
  // and filing stamp remain reachable inside the modal's own scroll, without
  // ever making the single-screen war room itself scroll.
  const lastRow = households.getByRole('row', { name: /Highest fifth/ })
  await lastRow.scrollIntoViewIfNeeded()
  await expect(lastRow).toBeVisible()
  const filingStamp = households.getByRole('contentinfo')
  await filingStamp.scrollIntoViewIfNeeded()
  await expect(filingStamp).toBeVisible()

  await households.getByRole('button', { name: 'INCOME SHARE', exact: true }).click()
  await expect(households.getByText('THIS SURVEY · SHARE OF INCOME', { exact: true })).toBeVisible()
  await page.mouse.move(0, 0)
  await expect(page).toHaveScreenshot('households-share.png')
})

test('labour office separates joblessness from work below training', async ({ page }) => {
  await openGame(page)
  await page.keyboard.press('Backquote')
  await page
    .getByRole('combobox', { name: 'COUNTRY RECIPE' })
    .selectOption({ label: 'Costona — The landowners’ settlement' })
  await page.getByRole('spinbutton', { name: 'YEAR — 1946 to 2050' }).fill('1980')
  await page.getByRole('spinbutton', { name: 'STATISTICAL', exact: true }).fill('1')
  await page.getByRole('button', { name: 'RUN SCENARIO', exact: true }).click()
  await page.getByRole('button', { name: 'Close developer console', exact: true }).click()
  const count = page.getByRole('dialog', { name: 'THE COUNT' })
  await expect(count).toBeVisible()
  await count.getByRole('button', { name: 'Close dialog' }).click()

  await (await officeButton(page, 'LABOUR')).click()
  const labour = page.getByRole('dialog', {
    name: 'THE LABOUR OFFICE — WORK AND OCCUPATION',
  })
  await expect(labour.getByText('LABOUR UNDERUSE', { exact: true })).toBeVisible()
  await expect(labour.getByText('WITHOUT WORK, BY CLASS', { exact: true })).toBeVisible()
  await expect(labour.getByText('WORKING BELOW TRAINING, BY CLASS', { exact: true })).toBeVisible()

  const fit = await page.evaluate(`(() => {
    const doc = document.scrollingElement;
    const dialog = document.querySelector('[role="dialog"]');
    const box = dialog?.getBoundingClientRect();
    return {
      horizontalPageScroll: (doc?.scrollWidth ?? 0) > (doc?.clientWidth ?? 0),
      verticalPageScroll: (doc?.scrollHeight ?? 0) > (doc?.clientHeight ?? 0),
      horizontalDialogScroll: (dialog?.scrollWidth ?? 0) > (dialog?.clientWidth ?? 0),
      insideViewport:
        box != null && box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight,
    };
  })()`)
  expect(fit).toEqual({
    horizontalPageScroll: false,
    verticalPageScroll: false,
    horizontalDialogScroll: false,
    insideViewport: true,
  })

  await page.mouse.move(0, 0)
  await expect(page).toHaveScreenshot('labour-office.png')
  await labour.getByRole('row', { name: /Professionals/ }).scrollIntoViewIfNeeded()
  await expect(labour.getByRole('row', { name: /Professionals/ })).toBeVisible()
})

test('census files life expectancy with the population flows', async ({ page }) => {
  await openGame(page)
  await runOpeningScenario(page)
  await expect(page.getByText('1949 Q1', { exact: true })).toBeVisible()

  await page.getByRole('button', { name: /POP \/ LABOUR/ }).click()
  const census = page.getByRole('dialog', { name: 'THE NATIONAL CENSUS' })
  await expect(census.getByText('NET MIGRATION', { exact: true })).toBeVisible()
  const lifeExpectancy = census.getByText(/LIFE \d+\.\d YRS/)
  await expect(lifeExpectancy).toBeVisible()
  await expect(lifeExpectancy).toBeInViewport()
  // The suite-wide 1% tolerance can swallow one compact summary reading.
  // Keep this baseline strict enough that a missing LIFE print is visible.
  await expect(page).toHaveScreenshot('census-migration.png', { maxDiffPixels: 100 })
})

test('modal paperwork contains and restores keyboard focus', async ({ page }) => {
  await openGame(page)
  const trigger = await officeButton(page, 'FINANCE')
  const offices = page.locator('details[data-tour="offices"]')
  await trigger.click()
  await expect(offices).not.toHaveAttribute('open', '')
  const dialog = page.getByRole('dialog', { name: 'THE FINANCIAL SYSTEM' })
  await expect(dialog.getByRole('button', { name: 'Close dialog' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  expect(await page.evaluate('document.querySelector(\'[role="dialog"]\')?.contains(document.activeElement)')).toBe(true)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(offices.locator('summary')).toBeFocused()
})

test('the engine atlas paints its three views inside its own edges', async ({ page }) => {
  await openGame(page)
  await (await officeButton(page, 'ATLAS')).click()
  const atlas = page.getByRole('dialog', { name: /THE ENGINE ATLAS/ })
  await expect(atlas).toBeVisible()
  // the snapshot is a separate chunk; the summary figures are what prove it landed
  await expect(atlas.getByText('SCANNED AT')).toBeVisible()
  await page.evaluate('document.fonts.ready')

  const shear = (dialog: Element) => {
    const box = dialog.getBoundingClientRect()
    const out: { cls: string; text: string }[] = []
    dialog.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.width === 0 && r.height === 0) return
      if (r.right > box.right + 1 || r.left < box.left - 1) {
        out.push({ cls: (el.getAttribute('class') || '').slice(0, 60), text: (el.textContent || '').slice(0, 40) })
      }
    })
    return out
  }

  for (const view of ['THE QUARTER', 'THE SYSTEM', 'THE FILES']) {
    await atlas.getByRole('button', { name: view, exact: true }).click()
    expect(await atlas.evaluate(shear), view).toEqual([])
  }

  // Every link out of the atlas is a permalink at the commit the map was drawn
  // at. A link to the moving branch would keep working and quietly land a
  // reader a few lines off the symbol it named — further off every month.
  const revision = (await atlas.getByText(/^[0-9a-f]{7,}$/).first().textContent())?.trim()
  expect(revision).toMatch(/^[0-9a-f]{7,}$/)
  const links = await atlas.locator('a[href*="github.com"]').evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('href')),
  )
  expect(links.length).toBeGreaterThan(0)
  for (const href of links) expect(href).toContain(`/blob/${revision}/`)
})
