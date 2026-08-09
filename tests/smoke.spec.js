import { expect, test } from '@playwright/test'

test('home loads and primary routes work', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Nocturne' })).toBeVisible()

  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' }).click()
  await expect(page).toHaveURL(/\/work$/)
  await expect(page.getByRole('heading', { name: 'Selected Work' })).toBeVisible()

  await page.getByRole('link', { name: /Midnight Drive/i }).first().click()
  await expect(page).toHaveURL(/\/work\/midnight-drive$/)
  await expect(page.getByRole('heading', { name: 'Midnight Drive' })).toBeVisible()

  await page.getByRole('link', { name: /Back to work/i }).click()
  await expect(page).toHaveURL(/\/work$/)

  await page.goto('/services')
  await expect(page.getByRole('heading', { name: 'Production disciplines' })).toBeVisible()

  await page.goto('/studio')
  await expect(page.getByRole('heading', { name: 'Studio' })).toBeVisible()

  await page.goto('/contact')
  await expect(page.getByRole('heading', { name: /Start/i })).toBeVisible()
  await page.getByLabel('Name').focus()
  await expect(page.getByLabel('Name')).toBeFocused()
})

test('mobile menu opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await expect(page.locator('#mobile-menu')).toHaveAttribute('aria-hidden', 'false')
  await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Work' }).click()
  await expect(page).toHaveURL(/\/work$/)
  await expect(page.locator('#mobile-menu')).toHaveAttribute('aria-hidden', 'true')
})

test('custom pointer layers do not capture clicks', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/work')
  const pointer = page.locator('.custom-pointer')
  if (await pointer.count()) {
    await expect(pointer).toHaveCSS('pointer-events', 'none')
    await expect(page.locator('.project-preview')).toHaveCSS('pointer-events', 'none')
  }
  await page.getByRole('link', { name: /Midnight Drive/i }).first().click()
  await expect(page).toHaveURL(/\/work\/midnight-drive$/)
})
