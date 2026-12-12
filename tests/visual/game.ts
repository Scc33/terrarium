import { expect, type Page } from '@playwright/test'
import { tickLabel } from '../../packages/ui/src/devScenario'
import { BRIEFED_KEY } from '../../packages/ui/src/walkthrough'

/** Each game opens in a browser that has never run the game,
 * which is precisely the browser the opening walkthrough introduces itself in
 * (#33). Mark it briefed before the app mounts, so these shots stay pictures
 * of the war room rather than of the tour card. The tour has a shot of its
 * own, in the cabinet suite. */
export async function openGame(page: Page, cabinetVisible = true) {
  await page.addInitScript({ content: `localStorage.setItem(${JSON.stringify(BRIEFED_KEY)}, '1')` })
  await page.goto('/?seed=visual-regression')
  if (cabinetVisible) await expect(page.getByRole('complementary', { name: 'Cabinet controls' })).toBeVisible()
  else await expect(page.getByRole('button', { name: /OPEN CABINET/ })).toBeVisible()
  await page.evaluate('document.fonts.ready')
}

export async function officeButton(page: Page, name: string) {
  const offices = page.locator('summary').filter({ hasText: 'OFFICES' })
  if (await offices.isVisible()) await offices.click()
  return page.getByRole('button', { name, exact: true })
}

/** Start at the opening quarter. Each turn is asynchronous in the worker. */
export async function runOpeningScenario(page: Page, statistical = '1', quarters = 12) {
  await page.keyboard.press('Backquote')
  await page.getByRole('spinbutton', { name: 'STATISTICAL', exact: true }).fill(statistical)
  await page.getByRole('button', { name: 'RUN SCENARIO', exact: true }).click()
  await page.getByRole('button', { name: 'Close developer console', exact: true }).click()

  const advance = page.getByRole('button', { name: 'ADVANCE QUARTER' })
  await expect(page.getByText(tickLabel(0), { exact: true })).toBeVisible()
  for (let tick = 1; tick <= quarters; tick++) {
    await advance.click()
    await expect(page.getByText(tickLabel(tick), { exact: true })).toBeVisible()
  }
}

/** Run inside the browser on the wall element, including its nested tiles. */
export function wallOverflow(wall: Element) {
  const bounds = wall.getBoundingClientRect()
  const belowFold = [...wall.querySelectorAll('*')].filter((element) => {
    const rect = element.getBoundingClientRect()
    return rect.height > 0 && rect.bottom > bounds.bottom + 1
  })
  return { scrolls: wall.scrollHeight > bounds.height + 1, belowFold: belowFold.length }
}
