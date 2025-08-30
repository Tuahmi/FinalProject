import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";

describe("Fitur Directory di Dashboard OrangeHRM", () => {
  beforeEach(() => {
    LoginPage.visit();
    LoginPage.login("Admin", "admin123");
    cy.wait("@loginRequest");
  });

  it("TC_009 - Akses menu Directory", () => {
    DashboardPage.openDirectory();
    DashboardPage.verifyDirectoryPage();
  });
});
