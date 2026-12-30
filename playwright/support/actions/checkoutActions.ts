import { Page, expect } from '@playwright/test'

export function createCheckoutActions(page: Page) {
  return {
    async expectLoaded() {
      await expect(page).toHaveURL(/\/order$/)
    },

    async expectTotalPrice(price: string) {
      const priceElement = page.getByTestId('summary-total-price')
      await expect(priceElement).toBeVisible()
      await expect(priceElement).toHaveText(price)
    },
  }
}
