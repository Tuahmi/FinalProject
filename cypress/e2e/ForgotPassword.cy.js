import ForgotPasswordPage from "../pages/ForgotPasswordPage";

describe("Fitur Forgot Password OrangeHRM", () => {
  it("TC_008 - Reset password dengan username valid", () => {
    ForgotPasswordPage.navigate();
    ForgotPasswordPage.resetPassword("Admin");
    cy.get(ForgotPasswordPage.successMessage).should(
      "contain",
      "Reset Password link sent successfully"
    );
  });
});
