import { expect, test } from '@playwright/test'
import { openGame, runOpeningScenario, wallOverflow } from './game'

test('cabinet draft review', async ({ page }) => {
  await openGame(page)
  await page.getByRole('button', { name: 'Increase Income' }).click()
  await expect(page.getByText('1 ORDER DRAFTED')).toBeVisible()
  await expect(page).toHaveScreenshot('cabinet-draft.png')
})

test('central bank exposes conventional, QE, macroprudential and currency controls', async ({ page }) => {
  await openGame(page)
  await page.getByRole('tab', { name: 'CENTRAL BANK 5 CONTROLS' }).click()
  await expect(page.getByRole('slider', { name: 'Policy rate' })).toHaveValue('0.04')
  await expect(page.getByRole('slider', { name: 'Asset purchases' })).toHaveValue('0')
  await expect(page.getByRole('slider', { name: 'Borrowing maturity' })).toHaveValue('0.5')
  await expect(page.getByRole('slider', { name: 'Bank capital floor' })).toHaveValue('0.06')
  // The only signed lever on the desk (ADR-0034). Both rails are asserted
  // because a slider that cannot go below zero is a currency market with no
  // sell side, and it would look entirely correct in a screenshot.
  const fx = page.getByRole('slider', { name: 'FX intervention' })
  await expect(fx).toHaveValue('0')
  await expect(fx).toHaveAttribute('min', '-0.1')
  await expect(fx).toHaveAttribute('max', '0.1')
  await expect(page).toHaveScreenshot('central-bank-controls.png')
})

test('central bank briefs the desk on its stance from the prints, and says when it cannot', async ({ page }) => {
  await openGame(page)
  await page.getByRole('tab', { name: 'CENTRAL BANK 5 CONTROLS' }).click()
  const briefing = page.getByRole('region', { name: 'Monetary stance briefing' })
  // at the posting nothing has been released, and the desk says so rather
  // than reading a stance off nothing (ADR-0043)
  await expect(briefing).toContainText('NO BRIEFING')
  await expect(briefing).toContainText('cannot place neutral yet')
  // a well-funded office confesses bands, so the desk can stand behind a range
  await runOpeningScenario(page, '1', 6)
  await page.getByRole('tab', { name: 'CENTRAL BANK 5 CONTROLS' }).click()
  await expect(briefing).toContainText(/(BELOW|NEAR|ABOVE) NEUTRAL/)
  await expect(briefing).toContainText('The desk puts short-rate neutral between')
  await expect(briefing).toContainText('Five-year real funding')
  await expect(briefing).toContainText('FAIR CONFIDENCE')
  for (const driver of ['Real-rate anchor', 'Expected inflation', 'Sovereign funding', 'Asset purchases']) {
    await expect(briefing.getByRole('button', { name: `Explain ${driver}` })).toBeVisible()
  }
  // the briefing sits above the sliders inside the scrolling drawer, and the
  // rail it lives in still fits the screen it was pinned against
  const cabinet = page.getByRole('complementary', { name: 'Cabinet controls' })
  const box = await cabinet.boundingBox()
  expect(box!.y + box!.height).toBeLessThanOrEqual(720 + 1)
  expect(await page.evaluate('document.documentElement.scrollHeight > innerHeight + 1')).toBe(false)
  await expect(page).toHaveScreenshot('central-bank-stance.png')
})

test('migration desk exposes the annual immigration ceiling', async ({ page }) => {
  await openGame(page)
  await page.getByRole('tab', { name: 'BORDERS 1 CONTROL' }).click()
  const ceiling = page.getByRole('slider', { name: 'Immigration ceiling' })
  await expect(ceiling).toHaveValue('0.012')
  await expect(ceiling).toHaveAttribute('max', '0.02')
  await page.getByRole('button', { name: 'Decrease Immigration ceiling' }).click()
  await expect(page.getByText('1 ORDER DRAFTED')).toBeVisible()
  await expect(page).toHaveScreenshot('migration-controls.png')
})

test('the statute book shows what was written beside what is obeyed', async ({ page }) => {
  await openGame(page)
  await page.getByRole('tab', { name: 'STATUTES 0 IN FORCE' }).click()

  // The two figures that make a statute different from a dial: the rung and
  // the compliance. In 1946 Meridia the civil service is thin, so the drawer
  // should be saying out loud that a law written today would be widely evaded.
  const ladder = page.getByRole('group', { name: 'Minimum wage level' })
  await expect(ladder.getByRole('button', { name: /No statutory wage/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByText('Widely evaded').first()).toBeVisible()

  // …and the ladder is climbed a rung at a time, because the top rung costs
  // more than a new government is holding
  await ladder.getByRole('button', { name: /Subsistence floor/ }).click()
  await expect(page.getByText('1 ORDER DRAFTED')).toBeVisible()
  await expect(page).toHaveScreenshot('statute-book.png')
})

test('spending desk drafts CPI and official-GDP rules', async ({ page }) => {
  await openGame(page)
  await page.getByRole('tab', { name: 'SPENDING 4 CONTROLS' }).click()
  const transfers = page.getByRole('group', { name: 'Transfers spending rule' })
  const procurement = page.getByRole('group', { name: 'Procurement spending rule' })
  const gdpRule = procurement.getByRole('button', { name: '% GDP', exact: true })
  await expect(gdpRule).toBeDisabled()
  const advance = page.getByRole('button', { name: 'ADVANCE QUARTER' })
  for (const quarter of ['1946 Q2', '1946 Q3', '1946 Q4']) {
    await advance.click()
    await expect(page.getByText(quarter, { exact: true })).toBeVisible()
  }
  await expect(gdpRule).toBeEnabled()
  await transfers.getByRole('button', { name: 'CPI', exact: true }).click()
  await gdpRule.click()
  await page.getByRole('button', { name: 'Increase Procurement' }).click()
  await expect(transfers.getByRole('button', { name: 'CPI', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(procurement.getByRole('button', { name: '% GDP', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.getByText('2 ORDERS DRAFTED')).toBeVisible()
  await expect(page.getByRole('tabpanel')).not.toContainText('WHO IT REACHES')
  await page.evaluate(`document.querySelector('[role="tabpanel"]').scrollTop = 0`)
  await expect(page).toHaveScreenshot('spending-rule-draft.png')
})

test('unfitted instrument routes to its capacity investment', async ({ page }) => {
  await openGame(page)
  await page.getByRole('button', { name: 'Collapse cabinet controls' }).click()
  await page.getByRole('button', { name: 'Open Institutions to fund LABOUR FORCE SURVEY' }).click()
  await expect(page.getByRole('button', { name: 'Expand cabinet controls' })).toBeHidden()
  await expect(page.getByRole('tabpanel')).toContainText('BUILD THE STATE THAT DELIVERS THE POLICY')
  await expect(page.getByRole('button', { name: 'ADVANCE QUARTER' })).toBeVisible()
  await expect(page).toHaveScreenshot('instrument-capacity-route.png')
})

test('ministry funding can be resized and keeps overlapping cash bills visible', async ({ page }) => {
  await openGame(page)
  await page.getByRole('tab', { name: /CAPACITY/ }).click()
  const tax = page.getByRole('tabpanel').locator('div.border').filter({ has: page.getByText('Tax admin', { exact: true }) })
  await expect(tax).toContainText('2.0 PC · 2.0 TOTAL · 0.3 / QTR · 8Q')
  await tax.getByRole('button', { name: 'Halve Tax admin funding' }).click()
  await expect(tax).toContainText('2.0 PC · 1.0 TOTAL · 0.1 / QTR · 8Q')
  await page.getByRole('button', { name: 'ENACT & ADVANCE' }).click()
  await expect(tax).toContainText('BUILDING · 7Q LEFT · 0.1 / QTR · 0.9 DUE')
  await tax.getByRole('button', { name: 'FUND', exact: true }).click()
  await page.getByRole('button', { name: 'ENACT & ADVANCE' }).click()
  await expect(tax).toContainText('BUILDING · 7Q LEFT · 0.4 / QTR · 2.5 DUE')
  const overflow = await page.locator('main > div').evaluate(wallOverflow)
  expect(overflow).toEqual({ scrolls: false, belowFold: 0 })
  await expect(page).toHaveScreenshot('ministry-funding.png')
})

test('tablet wall reflows to two instrument columns', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 })
  await openGame(page, false)
  await expect(page.getByText('WATCH BOARD', { exact: true })).toBeVisible()
  await expect(page).toHaveScreenshot('tablet-wall-768.png')
})

test('smaller laptop cabinet drawer', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await openGame(page, false)
  await page.getByRole('button', { name: /OPEN CABINET/ }).click()
  await expect(page.getByRole('complementary', { name: 'Cabinet controls' })).toBeVisible()
  await expect(page).toHaveScreenshot('cabinet-drawer-1024.png')
})

test('desktop cabinet collapses into a persistent reading rail', async ({ page }) => {
  await openGame(page)
  const wall = page.locator('main[data-tour="wall"]')
  const openWidth = (await wall.boundingBox())?.width ?? 0

  await page.getByRole('button', { name: 'Increase Income' }).click()
  await expect(page.getByText('1 ORDER DRAFTED')).toBeVisible()
  await page.getByRole('button', { name: 'Collapse cabinet controls' }).click()
  const expand = page.getByRole('button', { name: 'Expand cabinet controls' })
  await expect(expand).toBeVisible()
  await expect(expand).toBeFocused()
  await expect(page.getByRole('status', { name: /1 order drafted, .* PC, will enact when the quarter advances/ })).toBeVisible()
  await expect(page.getByRole('tab', { name: 'REVENUE 5 CONTROLS' })).toBeHidden()
  expect((await wall.boundingBox())?.width ?? 0).toBeGreaterThan(openWidth + 300)
  await expect(page).toHaveScreenshot('cabinet-collapsed-1280.png')

  await page.reload()
  await expect(expand).toBeVisible()
  await expand.click()
  await expect(page.getByRole('tab', { name: 'REVENUE 5 CONTROLS' })).toBeFocused()
})

test('cabinet drawer tabs support keyboard navigation and focus return', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await openGame(page, false)
  const trigger = page.getByRole('button', { name: /OPEN CABINET/ })
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'Cabinet drawer' })
  const revenue = dialog.getByRole('tab', { name: 'REVENUE 5 CONTROLS' })
  await expect(revenue).toBeFocused()
  await revenue.press('End')
  const room = dialog.getByRole('tab', { name: 'THE ROOM 0 HOSTILE' })
  await expect(room).toHaveAttribute('aria-selected', 'true')
  await expect(room).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('the opening walkthrough introduces the room without covering it', async ({ page }) => {
  // deliberately NOT `openGame`: this is the first-run browser, and the tour
  // opening itself is the behaviour under test.
  await page.goto('/?seed=visual-regression')
  const card = page.getByRole('dialog', { name: 'Introduction to the war room' })
  await expect(card).toBeVisible()
  await page.evaluate('document.fonts.ready')

  // the card about the wall must not sit on the wall, and the card about the
  // cabinet must not sit on the cabinet. jsdom cannot see this and neither can
  // a pixel diff — a card in the wrong corner is a perfectly plausible render.
  // advanced from the keyboard, not the mouse: the card focuses its own NEXT
  // on every step (so the tour is usable without a pointer), and clicking
  // leaves the cursor resting on the wall, where it opens whichever tooltip
  // happens to be under it. That is a screenshot that changes with the mouse.
  await expect(page.getByRole('button', { name: 'NEXT' })).toBeFocused()
  await page.keyboard.press('Enter')
  const overlap = await page.evaluate<{ ring: string; coveredPx: number; ringed: string }>(`(() => {
    const card = document.querySelector('[aria-label="Introduction to the war room"]').getBoundingClientRect()
    const wallEl = document.querySelector('main[data-tour="wall"]')
    const wall = wallEl.getBoundingClientRect()
    const covered = Math.max(0, Math.min(card.right, wall.right) - Math.max(card.left, wall.left))
    return { ring: document.body.getAttribute('data-tour-active'), coveredPx: Math.round(covered), ringed: getComputedStyle(wallEl).outlineStyle }
  })()`)
  expect(overlap.ring).toBe('wall')
  expect(overlap.coveredPx).toBe(0)
  // and the region it names is actually ringed — the highlight is a stylesheet
  // rule keyed off an attribute, so it fails silently if either end is renamed
  expect(overlap.ringed).toBe('solid')

  await expect(page).toHaveScreenshot('walkthrough-wall.png')
})

/**
 * The atlas (#128), asserted rather than photographed.
 *
 * A screenshot is the wrong instrument here for a reason worth writing down:
 * the page prints the scan's own figures — the revision, the file count, the
 * line total — so every rescan of the repository would move a baseline without
 * anything about the layout having changed, and a baseline that is re-blessed
 * routinely is a baseline nobody reads. What is worth pinning is the part that
 * is invisible in review AND in jsdom: that 400KB of scanned repository, which
 * arrives by dynamic import and therefore exists only in a real browser, lands
 * in a dialog whose three views each fit inside their own edges.
 */
