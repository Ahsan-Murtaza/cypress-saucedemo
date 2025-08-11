class ProductPage {
  elements = {
    productTitle: () => cy.get('.inventory_details_name')
  }

  verifyProductPage(expectedTitle) {
    this.elements.productTitle().should('have.text', expectedTitle);
  }
}

export default new ProductPage();
