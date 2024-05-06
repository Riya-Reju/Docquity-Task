class loginPage{
    elements={
        countryDropdown: () => cy.get('#selectCountry'),
        emailIdField: () => cy.get('#loginForm > :nth-child(2) > .form-control').should('be.visible'),
        passwordField: () => cy.get(':nth-child(3) > .form-control'),
        loginButton: () => cy.get('#loginBtn')
    }

    typeEmailId(email) {
        this.elements.emailIdField().type(email);
      }

    typePassword(pass){
        this.elements.passwordField().type(pass)
    }

    clickLoginButton(){
        this.elements.loginButton().click()
    }
}

module.exports = new loginPage();