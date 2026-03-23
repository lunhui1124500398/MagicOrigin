import { expect, test } from '@playwright/test'

test('opens the MagicOrigin shell', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('MagicOrigin')
  await expect(
    page.getByRole('heading', { name: 'MagicOrigin' }),
  ).toBeVisible()
  await expect(page.getByText(/Foundation checklist/i)).toBeVisible()
  await expect(page.getByText(/Phase 2 Focus/i)).toBeVisible()
})
