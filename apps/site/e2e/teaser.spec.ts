import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('the teaser has no WCAG 2.2 AA violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations).toEqual([])
})

test('the declension table is a real table in the house layout', async ({ page }) => {
  await page.goto('/')
  const table = page.locator('table')

  await expect(table.locator('caption')).toContainText('Second declension')
  await expect(table.locator('th[scope="col"]')).toHaveCount(2)
  await expect(table.locator('th[scope="rowgroup"]')).toHaveText(['Singular', 'Plural'])

  // Cases down the left, in the house order, singular block first.
  const rows = table.locator('tbody').first().locator('th[scope="row"]')
  await expect(rows).toHaveText(['Nom.', 'Gen.', 'Dat.', 'Acc.', 'Abl.', 'Voc.'])

  // Every Latin cell is marked as Latin.
  const cells = table.locator('tbody td')
  await expect(cells).toHaveCount(22)
  for (const cell of await cells.all()) {
    await expect(cell).toHaveAttribute('lang', 'la')
  }
  await expect(cells.first()).toHaveText('tīrunculus')
})

test('the sharing image is wired up', async ({ page, request }) => {
  await page.goto('/')
  const image = page.locator('meta[property="og:image"]')
  await expect(image).toHaveAttribute('content', 'https://tirunculus.com/og-image.png')
  expect((await request.get('/og-image.png')).ok()).toBe(true)
})

test('the voice samples page is accessible and its clips exist', async ({ page, request }) => {
  await page.goto('/voices')
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations).toEqual([])
  await expect(
    page.getByRole('button', { name: 'Play tīrunculus, Emma', exact: true }),
  ).toBeVisible()
  expect((await request.get('/voice-spike/emma/tirunculus.mp3')).ok()).toBe(true)
  expect(
    (await request.get('/voice-spike/lily/arma-virumque-cano-troiae-qui-primus-ab-oris.mp3')).ok(),
  ).toBe(true)
})
