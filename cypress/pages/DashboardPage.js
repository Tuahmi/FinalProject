class DashboardPage {
  directoryMenu = 'a[href="/web/index.php/directory/viewDirectory"]';
  directoryTitle = ".oxd-topbar-header-breadcrumb h6";

  openDirectory() {
    cy.get(this.directoryMenu).click();
  }

  verifyDirectoryPage() {
    cy.get(this.directoryTitle).should("contain", "Directory");
  }
}

export default new DashboardPage();
