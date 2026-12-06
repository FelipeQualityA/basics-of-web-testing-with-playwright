import { test, expect } from '@playwright/test';

test.describe('TAT CSC form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html')
  })

  test('successfully submits the form', async ({ page }) => {
    await page.getByLabel('First name').fill('Felipe')
    await page.getByLabel('Last name').fill('Teste')
    await page.getByLabel('Email').fill('email@teste.com')
    await page.locator('textarea').fill('preciso resolver um problema')
    await page.getByRole('button', { name: 'Send' }).click()

    await expect(page.locator('.success')).toBeVisible()
    await expect(page.locator('.success')).toHaveText('Message successfully sent.')
  })

  test('successfully blocks empty form submission', async ({ page }) => {

    await page.getByRole('button', { name: 'Send' }).click()

    await expect(page.locator('.error')).toBeVisible()
    await expect(page.locator('.error')).toHaveText('Validate the required fields!')
  })

  test('successfully blocks wrong email the form', async ({ page }) => {
    await page.getByLabel('First name').fill('Felipe')
    await page.getByLabel('Last name').fill('Teste')
    await page.getByLabel('Email').fill('emailteste.com')
    await page.locator('textarea').fill('preciso resolver um problema')
    await page.getByRole('button', { name: 'Send' }).click()

    await expect(page.locator('.success')).toBeVisible()
    await expect(page.locator('.error')).toHaveText('Validate the required fields!')
  })
})