import { test } from '@/fixtures/booking/ui/index.fixtures';

test.describe('Booking UI', { tag: ['@ui'] }, () => {
  test('Q01-01 · customer books and staff reschedules and cancels', async ({
    bookingLifecycle,
  }) => {
    await test.step('Book a slot through the public form', () =>
      bookingLifecycle.bookAppointment());
    await test.step('The customer sees the booking confirmation', () =>
      bookingLifecycle.expectBookingConfirmation());
    await test.step('Open the customer’s booking as administrator', () =>
      bookingLifecycle.openAppointmentAsAdmin());
    await test.step('The booking has the correct time and contact details', () =>
      bookingLifecycle.expectConfirmedAppointment());
    await test.step('Reschedule the booking', () =>
      bookingLifecycle.rescheduleAppointment());
    await test.step('The original slot is free and the new slot is reserved', () =>
      bookingLifecycle.expectRescheduledAppointment());
    await test.step('Cancel the rescheduled booking', () =>
      bookingLifecycle.cancelAppointment());
    await test.step('The booking is cancelled and the slot is free', () =>
      bookingLifecycle.expectCancelledAppointment());
  });

  test('Q01-02 · a barber sees only their appointments and no customer contacts', async ({
    bookingApiFlow,
    staffAccess,
  }) => {
    const { own, other } =
      await test.step('Prepare an appointment for each barber', () =>
        bookingApiFlow.seedStaffAppointments());

    await test.step('A guest is redirected to staff sign-in', () =>
      staffAccess.expectGuestRedirect(own.id));
    await test.step('The barber sees only their own appointment in the calendar', () =>
      staffAccess.openCalendarAndVerifyBarberScope(own, other));
    await test.step('The barber can open their appointment with contact details hidden', () =>
      staffAccess.expectOwnAppointmentWithoutContacts(own));
    await test.step('Opening the other barber’s appointment returns 404', () =>
      staffAccess.expectOtherAppointmentDenied(other));
  });
});
