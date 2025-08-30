class ForgotPasswordPage {
  forgotLink = ".orangehrm-login-forgot > .oxd-text";
  usernameField = 'input[name="username"]';
  resetButton = 'button[type="submit"]';
  successMessage = ".orangehrm-card-container";

  navigate() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
    cy.get(this.forgotLink).click();
  }

  resetPassword(username) {
    cy.intercept("POST", "**/requestPasswordResetCode").as("forgotRequest");
    cy.get(this.usernameField).type(username);
    cy.get(this.resetButton).click();
  }
}

export default new ForgotPasswordPage();
