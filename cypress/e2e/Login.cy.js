import LoginPage from "../pages/LoginPage";

describe("Fitur Login OrangeHRM", () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it("TC_001 - Login dengan data valid", () => {
    LoginPage.login("Admin", "admin123");
    cy.wait("@loginRequest");
    cy.url().should("include", "/dashboard");
  });

  it("TC_002 - Login gagal dengan username salah", () => {
    LoginPage.login("User", "admin123");
    cy.get(LoginPage.alertMessage).should("contain", "Invalid credentials");
  });

  it("TC_003 - Login gagal dengan password salah", () => {
    LoginPage.login("Admin", "salah123");
    cy.get(LoginPage.alertMessage).should("contain", "Invalid credentials");
  });

  it("TC_004 - Login gagal username kosong", () => {
    LoginPage.login("", "admin123");
    cy.get(LoginPage.requiredMessage).should("contain", "Required");
  });

  it("TC_005 - Login gagal password kosong", () => {
    LoginPage.login("Admin", "");
    cy.get(LoginPage.requiredMessage).should("contain", "Required");
  });

  it("TC_006 - Login gagal username dan password kosong", () => {
    LoginPage.login("", "");
    cy.get(LoginPage.requiredMessage).should("contain", "Required");
  });

  it("TC_007 - Logout berhasil", () => {
    LoginPage.login("Admin", "admin123");
    cy.wait("@loginRequest");
    cy.get(".oxd-userdropdown-tab").click();
    cy.contains("Logout").click();
    cy.url().should("include", "/auth/login");
  });
});
