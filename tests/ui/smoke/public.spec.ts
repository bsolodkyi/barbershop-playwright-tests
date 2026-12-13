import { test } from '@/fixtures/smoke/ui/index.fixtures';
import { publicPages } from '@/test-data/site-smoke';

test.describe('Public UI', { tag: ['@ui', '@smoke'] }, () => {
  for (const check of publicPages) {
    const [path, title] = check;
    test(`Public ${path} · ${title}`, async ({ site }) => {
      await test.step('Allow read-only browser requests', () =>
        site.allowReadsOnly());
      await test.step('Verify the page and its main controls', () =>
        site.expectPage(check));
      if (path === '/reviews') {
        await test.step('Verify review content or the empty state', () =>
          site.expectReviews());
      }
    });
  }

  test('Guest sees the login screen when opening the admin', async ({
    site,
  }) => {
    await test.step('Allow read-only browser requests', () =>
      site.allowReadsOnly());
    await test.step('Follow the redirect to staff login', () =>
      site.expectPage(
        ['/admin', 'Вхід в адмінку', [['button', 'Увійти']]],
        '/admin/login',
      ));
  });
});
