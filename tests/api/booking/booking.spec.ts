import { test } from '@/fixtures/booking/api/index.fixtures';
import { bookingCases } from '@/test-data/booking';

test.describe('Booking API', { tag: ['@api'] }, () => {
  test('Q01-03 · concurrent requests produce one appointment and one conflict', async ({
    bookingApiFlow,
  }) => {
    const startsAt =
      await test.step('Find the first free slot for the barber', () =>
        bookingApiFlow.firstAvailableStart());
    await test.step(`Only one simultaneous reservation succeeds (slot: ${startsAt})`, () =>
      bookingApiFlow.expectOneReservationWins(startsAt));
    await test.step('The reserved slot disappears from availability', () =>
      bookingApiFlow.expectUnavailable(startsAt));
  });

  test('Q01-04 · a service may end at closing but cannot cross a break', async ({
    bookingApiFlow,
  }) => {
    await test.step('Availability stops at the start of the break', () =>
      bookingApiFlow.expectBreakAvailability(
        bookingCases.lastStartBeforeBreak,
        bookingCases.overlappingStart,
      ));
    await test.step('A reservation crossing the break is rejected', () =>
      bookingApiFlow.expectOverlappingReservationRejected(
        bookingCases.overlappingStart,
      ));
    await test.step('A reservation ending exactly at the break succeeds', () =>
      bookingApiFlow.expectReservationEndsAt(
        bookingCases.lastStartBeforeBreak,
        bookingCases.breakStart,
      ));
  });

  test('Q01-05 · rejects malformed and past booking dates', async ({
    bookingApiFlow,
  }) => {
    await test.step('Availability rejects a malformed date', () =>
      bookingApiFlow.expectMalformedDateRejected());
    await test.step('Availability and reservation both reject a past date', () =>
      bookingApiFlow.expectPastDateRejected());
  });
});
