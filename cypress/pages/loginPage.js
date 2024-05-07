class loginPage{
    elements={
        countryDropdown: () => cy.get('#selectCountry'),
        emailIdField: () => cy.get('#loginForm > :nth-child(2) > .form-control').should('be.visible'),
        passwordField: () => cy.get(':nth-child(3) > .form-control'),
        loginButton: () => cy.get('#loginBtn'),
        adminProfileDropdown: () => cy.get('.font-md'),
        logoutButton: () => cy.get('[href="https://dev.docquityclinic.com/admin/logout"]')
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

    clickAdminProfileButton(){
        this.elements.adminProfileDropdown().click()
    }

    clickLogoutButton(){
        this.elements.logoutButton().click()
    }
}

module.exports = new loginPage();