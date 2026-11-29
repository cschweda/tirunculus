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

for (const path of ['/settings', '/voices'])
  test(`${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
    await page.goto(path)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(results.violations).toEqual([])
  })

test('clicking a Latin word plays its recording in the default voice', async ({ page }) => {
  await page.goto('/')
  const clip = page.waitForResponse(
    (r) => r.url().includes('/audio/isabella/') && r.url().endsWith('.mp3'),
  )
  await page.getByRole('button', { name: 'Play tīrunculōrum' }).click()
  expect((await clip).ok()).toBe(true)
})

test('a word can be played from the keyboard and from its menu', async ({ page }) => {
  await page.goto('/')
  const word = page.getByRole('button', { name: 'Play verbīs' }).first()

  let clip = page.waitForResponse((r) => r.url().includes('/audio/') && r.url().endsWith('.mp3'))
  await word.focus()
  await page.keyboard.press('Enter')
  expect((await clip).ok()).toBe(true)

  // A different word, so that its recording is fetched and not taken from the cache.
  await page.getByRole('button', { name: 'Play verba' }).first().click({ button: 'right' })
  await expect(page.getByRole('menuitem', { name: 'Choose a voice' })).toBeVisible()
  clip = page.waitForResponse((r) => r.url().includes('/audio/') && r.url().endsWith('.mp3'))
  await page.getByRole('menuitem', { name: 'Play this' }).click()
  expect((await clip).ok()).toBe(true)
})

test('the round button plays a whole sentence as one recording', async ({ page }) => {
  await page.goto('/')
  const requests: string[] = []
  page.on('request', (r) => r.url().endsWith('.mp3') && requests.push(r.url()))
  const clip = page.waitForResponse((r) => r.url().endsWith('.mp3'))
  await page.getByRole('button', { name: 'Play the sentence: Omnia vincit Amor.' }).click()
  expect((await clip).ok()).toBe(true)
  expect(requests).toHaveLength(1)
})

test('the voice chosen in Settings is remembered and used', async ({ page }) => {
  await page.goto('/settings')
  await expect(page.getByRole('radio', { name: 'Isabella The default.' })).toBeChecked()
  await page.getByRole('radio', { name: /^Lily/ }).check()

  await page.goto('/')
  const clip = page.waitForResponse((r) => r.url().endsWith('.mp3'))
  await page.getByRole('button', { name: 'Play tīrunculōrum' }).click()
  expect((await clip).url()).toContain('/audio/lily/')

  await page.goto('/settings')
  await expect(page.getByRole('radio', { name: /^Lily/ })).toBeChecked()
})

test('the Voices page plays its samples in the voice picked there', async ({ page }) => {
  await page.goto('/voices')
  await page.getByRole('radio', { name: 'George' }).check()
  await expect(page.getByRole('status')).toContainText('George')
  const clip = page.waitForResponse((r) => r.url().endsWith('.mp3'))
  await page.getByRole('button', { name: 'Play the sentence: Carpe diem.' }).click()
  const response = await clip
  expect(response.url()).toContain('/audio/george/')
  expect(response.ok()).toBe(true)
})
