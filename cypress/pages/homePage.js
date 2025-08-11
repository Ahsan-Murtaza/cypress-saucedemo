class HomePage {
  elements = {
    title: () => cy.get('.title'),
    productByName: (name) => cy.contains('.inventory_item_name', name)
  }

  verifyHomePage() {
    this.elements.title().should('have.text', 'Products');
  }

  clickProduct(name) {
    this.elements.productByName(name).click();
  }
}

export default new HomePage();
