class LoginPage {
  elements = {
    usernameInput: () => cy.get('#user-name'),
    passwordInput: () => cy.get('#password'),
    loginButton: () => cy.get('#login-button'),
    errorMessage: () => cy.get('[data-test="error"]')
  }

  enterUsername(username) {
    this.elements.usernameInput().type(username);
  }

  enterPassword(password) {
    this.elements.passwordInput().type(password);
  }

  clickLogin() {
    this.elements.loginButton().click();
  }

  verifyErrorMessage(expectedMessage) {
    this.elements.errorMessage().should('have.text', expectedMessage);
  }
}

export default new LoginPage();
