import homePage from '../pages/homePage';
import productPage from '../pages/productPage';

describe('Product Navigation Tests', () => {
  const productName = 'Sauce Labs Bike Light';

  beforeEach(() => {
    cy.visit('/');
    cy.login('ahsan', 'ahsan123');
  });

  it(`Verify navigation to ${productName} page`, () => {
    homePage.clickProduct(productName);
    productPage.verifyProductPage(productName);
  });
});
