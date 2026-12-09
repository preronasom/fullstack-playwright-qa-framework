const { test, expect } = require('@playwright/test');
const { BookingPage } = require('../pages/BookingPage');
const { BookingApi } = require('../api/BookingApi');

test.describe('Hotel Booking & Inquiry Full-Stack QA Suite', () => {

  test('API CRUD: Should create, retrieve, and delete a booking with auth token', async ({ request }) => {
    const bookingApi = new BookingApi(request);

    // 1. Create a booking (POST)
    const createResponse = await bookingApi.createBooking({
      firstname: 'Rohan',
      lastname: 'Sharma',
      totalprice: 250,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-12-15',
        checkout: '2026-12-18',
      },
      additionalneeds: 'Breakfast',
    });
    expect(createResponse.status()).toBe(200);
    const createdBody = await createResponse.json();
    const bookingId = createdBody.bookingid;
    expect(bookingId).toBeTruthy();

    // 2. Verify booking persists (GET)
    const getResponse = await bookingApi.getBookingById(bookingId);
    expect(getResponse.status()).toBe(200);
    const bookingDetails = await getResponse.json();
    expect(bookingDetails.firstname).toBe('Rohan');

    // 3. Authenticate and clean up test data (DELETE)
    const token = await bookingApi.createAuthToken();
    const deleteResponse = await bookingApi.deleteBooking(bookingId, token);
    expect(deleteResponse.status()).toBe(201);
  });

  test('API Negative: Should reject malformed booking payload', async ({ request }) => {
    const bookingApi = new BookingApi(request);
    const response = await bookingApi.createBooking({
      firstname: 'IncompleteUser',
    });

    expect([400, 500]).toContain(response.status());
  });

  test('UI E2E: Should submit a valid inquiry through the storefront contact form', async ({ page }) => {
    const bookingPage = new BookingPage(page);
    await bookingPage.goto();

    await bookingPage.submitContactForm({
      name: 'Rohan Sharma',
      email: 'rohan.qa@example.com',
      phone: '98765432101',
      subject: 'Suite Availability Inquiry',
      description: 'Looking to book a double room for next weekend.',
    });

    await expect(bookingPage.successHeading).toContainText('Thanks for getting in touch Rohan Sharma!');
  });
});
