import { test } from '@/fixtures/smoke/ui/staff.fixtures';
import { reviewPage, staffPages } from '@/test-data/site-smoke';

test.describe('Staff UI', { tag: ['@ui', '@smoke'] }, () => {
  test('Admin pages render the controls for the seeded studio', async ({
    site,
    staffPage,
  }) => {
    await test.step('Sign in with the synthetic administrator', () =>
      staffPage.login('ADMIN'));
    for (const check of staffPages) {
      await test.step(`Verify the staff page controls (${check[0]})`, () =>
        site.expectPage(check));
    }
  });

  test('Review form and legacy invitation render from a completed appointment', async ({
    site,
    staffPage,
  }) => {
    const invitation =
      await test.step('Read the seeded review invitation as administrator', async () => {
        await staffPage.login('ADMIN');
        await staffPage.openAppointment(900002);
        return site.invitationPath();
      });
    const [title, controls] = reviewPage;
    await test.step('Verify the review form', () =>
      site.expectPage([invitation, title, controls]));
    await test.step('Verify the legacy invitation redirects to the same form', () =>
      site.expectPage(
        [invitation.replace('/review/', '/review-invite/'), title, controls],
        invitation,
      ));
  });
});
