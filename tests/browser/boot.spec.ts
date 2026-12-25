import { expect, test } from '@playwright/test';

test('starts the production scene and loads its sprite', async ({ page, baseURL }) => {
  const failures: string[] = [];
  page.on('requestfailed', (request) => failures.push(request.url()));
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
  });
  page.on('pageerror', (error) => failures.push(error.message));

  const spriteResponse = page.waitForResponse(new URL('assets/sol.png', baseURL).href);
  await page.goto('./');
  expect((await spriteResponse).ok()).toBe(true);
  await expect(page.getByRole('status')).toHaveText('Ready to start.');
  const canvas = page.locator('#game canvas');
  await expect(canvas).toBeVisible();
  const before = await canvas.screenshot();
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByRole('status')).toHaveText('Sol is ready for a walk.');
  await expect.poll(async () => (await canvas.screenshot()).equals(before)).toBe(false);
  expect(failures).toEqual([]);
});

test('keeps Start disabled if the sprite fails to load', async ({ page }) => {
  await page.route('**/assets/sol.png', (route) => route.abort());
  await page.goto('./');
  await expect(page.getByRole('status')).toContainText('could not load');
  await expect(page.getByRole('button', { name: 'Start' })).toBeDisabled();
});
