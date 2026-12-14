import { test, expect, type Page, type BrowserContext } from '@playwright/test';

async function watchLocalOnly(context: BrowserContext) {
  const unexpected: string[] = [];
  const errors: string[] = [];
  context.on('request', (request) => {
    if (new URL(request.url()).origin !== 'http://127.0.0.1:4173') {
      unexpected.push(request.url());
    }
  });
  context.on('page', (page) => page.on('pageerror', (error) => errors.push(error.message)));
  await context.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === 'http://127.0.0.1:4173') {
      return route.continue();
    }
    return route.abort('internetdisconnected');
  });
  return { unexpected, errors };
}

async function createGroup(page: Page) {
  await page.goto('/recipients');
  await page.getByRole('button', { name: 'Add Group', exact: true }).click();
  await page.getByLabel('Group Name', { exact: true }).fill('Demo Readers');
  await page.getByLabel('Description', { exact: true }).fill('Synthetic local recipients');
  await page.getByRole('button', { name: 'Create Group', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Demo Readers' })).toBeVisible();
}

test('recipient CRUD persists across a fresh browser context with no external requests', async ({ browser }) => {
  const context = await browser.newContext();
  const watch = await watchLocalOnly(context);
  const page = await context.newPage();
  await createGroup(page);
  await page.getByText('0 users', { exact: true }).click();
  await page.getByPlaceholder('Name', { exact: true }).fill('Alex Example');
  await page.getByPlaceholder('Email', { exact: true }).fill('alex@example.com');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(page.getByText('alex@example.com', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByTitle('Edit group', { exact: true }).click();
  await page.getByLabel('Group Name', { exact: true }).fill('Demo Readers Updated');
  await page.getByRole('button', { name: 'Update Group', exact: true }).click();
  const state = await context.storageState();
  await context.close();

  const restored = await browser.newContext({ storageState: state });
  const restoredWatch = await watchLocalOnly(restored);
  const nextPage = await restored.newPage();
  await nextPage.goto('/recipients');
  await expect(nextPage.getByRole('heading', { name: 'Demo Readers Updated' })).toBeVisible();
  await nextPage.getByText('1 user', { exact: true }).click();
  await expect(nextPage.getByText('alex@example.com', { exact: true })).toBeVisible();
  await nextPage.getByRole('button', { name: 'Remove Alex Example' }).click();
  await expect(nextPage.getByText('No users in this group yet')).toBeVisible();
  await nextPage.getByRole('button', { name: 'Close', exact: true }).click();
  nextPage.on('dialog', (dialog) => dialog.accept());
  await nextPage.getByTitle('Delete group', { exact: true }).click();
  await nextPage.reload();
  await expect(nextPage.getByRole('heading', { name: 'No groups yet' })).toBeVisible();
  expect([...watch.unexpected, ...restoredWatch.unexpected]).toEqual([]);
  expect([...watch.errors, ...restoredWatch.errors]).toEqual([]);
  await restored.close();
});

test('build, preview, click tracking and campaign persistence work without internet', async ({ browser }) => {
  const context = await browser.newContext();
  const watch = await watchLocalOnly(context);
  const page = await context.newPage();
  await createGroup(page);
  await page.getByText('0 users', { exact: true }).click();
  await page.getByPlaceholder('Name', { exact: true }).fill('Sam Example');
  await page.getByPlaceholder('Email', { exact: true }).fill('sam@example.org');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await page.goto('/');
  await page.getByRole('button', { name: /Celebration/ }).click();
  await page.getByPlaceholder('Enter your newsletter title...').fill('Demo Community Update');
  await page.getByPlaceholder('Write your newsletter content here...').fill('Synthetic campaign content for local testing.');
  await page.getByPlaceholder('e.g., View Details').fill('Read Demo');
  await page.getByPlaceholder('https://example.com').fill('https://');
  await expect(page.getByRole('heading', { name: 'Newsletter Builder' })).toBeVisible();
  await page.getByPlaceholder('https://example.com').fill('https://example.com/demo');
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: 'Demo Readers (1 users)' }).click();
  await page.getByRole('button', { name: 'Select color 2' }).click();
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(page).toHaveURL('/campaigns');
  await expect(page.getByRole('heading', { name: 'Demo Community Update' })).toBeVisible();
  const previewPromise = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Visit Link' }).click();
  const preview = await previewPromise;
  await expect(preview.getByRole('heading', { name: 'Demo Community Update' })).toBeVisible();
  const cta = preview.getByRole('link', { name: 'Read Demo' });
  await expect(cta).not.toHaveAttribute('href');
  await cta.click();
  await preview.reload();
  await expect(preview.getByRole('heading', { name: 'Demo Community Update' })).toBeVisible();
  await page.reload();
  await expect(page.getByText('100% opened', { exact: true })).toBeVisible();
  await expect(page.getByText('1 clicks', { exact: true })).toBeVisible();
  await preview.goto('/view/nonexistent-demo-link');
  await expect(preview.getByRole('heading', { name: 'Newsletter Not Found' })).toBeVisible();
  const state = await context.storageState();
  const previewUrl = state.origins[0].localStorage.find((item) => item.name === 'campaigns-storage');
  expect(previewUrl).toBeDefined();
  await context.close();

  const restored = await browser.newContext({ storageState: state });
  const restoredWatch = await watchLocalOnly(restored);
  const nextPage = await restored.newPage();
  await nextPage.goto('/campaigns');
  await expect(nextPage.getByRole('heading', { name: 'Demo Community Update' })).toBeVisible();
  await expect(nextPage.getByText('100% opened', { exact: true })).toBeVisible();
  await expect(nextPage.getByText('1 clicks', { exact: true })).toBeVisible();
  await nextPage.goto('/missing-demo-route');
  await expect(nextPage.getByText('404', { exact: true })).toBeVisible();
  expect([...watch.unexpected, ...restoredWatch.unexpected]).toEqual([]);
  expect([...watch.errors, ...restoredWatch.errors]).toEqual([]);
  await restored.close();
});
