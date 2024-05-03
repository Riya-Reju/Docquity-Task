class loginPage{
    elements={
        emailIdField: () => cy.get('#loginForm > :nth-child(2) > .form-control'),
        philipinesSelect: () => cy.get(':nth-child(2) > .d-block > .d-flex'),
        proceedButtonClick: () => cy.get('.btn')
    }

    typeEmailId(email) {
        this.elements.emailIdField().type(email);
      }
}

module.exports = new loginPage();