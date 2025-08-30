class LoginPage {
  usernameField = 'input[name="username"]';
  passwordField = 'input[name="password"]';
  loginButton = 'button[type="submit"]';
  alertMessage = ".oxd-alert-content";
  requiredMessage = ".oxd-input-group__message";

  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
    );
  }

  login(username, password) {
    cy.intercept("POST", "**/auth/validate*").as("loginRequest");
    if (username) cy.get(this.usernameField).type(username);
    if (password) cy.get(this.passwordField).type(password);
    cy.get(this.loginButton).click();
  }
}

export default new LoginPage();
