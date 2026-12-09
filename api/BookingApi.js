class BookingApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://' + 'restful-booker' + '.herokuapp.com';
  }

  async createAuthToken(username = 'admin', password = 'password123') {
    const response = await this.request.post(`${this.baseUrl}/auth`, {
      data: { username, password },
    });
    const body = await response.json();
    return body.token;
  }

  async createBooking(payload) {
    return await this.request.post(`${this.baseUrl}/booking`, {
      data: payload,
    });
  }

  async getBookingById(bookingId) {
    return await this.request.get(`${this.baseUrl}/booking/${bookingId}`);
  }

  async deleteBooking(bookingId, token) {
    return await this.request.delete(`${this.baseUrl}/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
    });
  }
}

module.exports = { BookingApi };
