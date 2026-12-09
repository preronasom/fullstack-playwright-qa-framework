class BookingPage {
  constructor(page) {
    this.page = page;
    this.nameInput = page.getByTestId('ContactName');
    this.emailInput = page.getByTestId('ContactEmail');
    this.phoneInput = page.getByTestId('ContactPhone');
    this.subjectInput = page.getByTestId('ContactSubject');
    this.descriptionInput = page.getByTestId('ContactDescription');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.successHeading = page.locator('#contact h3, #contact h2').first();
  }

  async goto() {
    await this.page.goto('https://automationintesting.online/');
  }

  async submitContactForm({ name, email, phone, subject, description }) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
    await this.subjectInput.fill(subject);
    await this.descriptionInput.fill(description);
    await this.submitButton.click();
  }
}

module.exports = { BookingPage };
