import loginPage from '../pages/loginPage';
import homePage from '../pages/homePage';

describe('Login Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Verify wrong login shows error', () => {
    cy.login('wrong_user', 'wrong_pass');
    loginPage.verifyErrorMessage('Epic sadface: Username and password do not match any user in this service');
  });

  it('Verify login works and user lands on home page', () => {
    cy.login('ahsan', 'ahsan123');
    homePage.verifyHomePage();
  });
});
