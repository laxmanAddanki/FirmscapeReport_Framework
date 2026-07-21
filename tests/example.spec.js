import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://predeploy.leopardsolutions.com/app/Login', { waitUntil: 'networkidle' });

  await page.getByRole('textbox', { name: 'Email' }).waitFor({ timeout: 15000 });
  await page.getByRole('textbox', { name: 'Email' }).fill('peggbaddet211@kmwalls.com');

  await page.getByRole('textbox', { name: 'Password' }).waitFor({ timeout: 15000 });
  await page.getByRole('textbox', { name: 'Password' }).fill('Leopard@1234');

  await page.getByRole('button', { name: 'Sign In' }).waitFor({ state: 'visible', timeout: 15000 });
  await page.getByRole('button', { name: 'Sign In' }).click({ timeout: 15000 });

  await page.waitForLoadState('networkidle', { timeout: 45000 });

  await page.getByRole('link', { name: 'Firmscape' }).waitFor({ state: 'visible', timeout: 15000 });
  await page.getByRole('link', { name: 'Firmscape' }).click({ timeout: 15000 });

  await page.waitForLoadState('networkidle', { timeout: 45000 });

  await page.getByRole('link', { name: 'Firmscape Report Search for' }).waitFor({ state: 'visible', timeout: 15000 });
  await page.getByRole('link', { name: 'Firmscape Report Search for' }).click({ timeout: 15000 });

  await page.goto('https://predeploy.leopardsolutions.com/app/firmscape/list', { waitUntil: 'networkidle' });

  await page.getByRole('heading', { name: 'Firmscape Report Mark as' }).waitFor({ state: 'visible', timeout: 30000 });
  await page.getByRole('heading', { name: 'Firmscape Report Mark as' }).click({ timeout: 15000 });
});