class docquityCareloginPage{
    elements={
        countryDropdown: () => cy.get('.p-dropdown-label'),
        slectCountry: () => cy.get('.ng-star-inserted').contains('philippines'),
        emailIdField: () => cy.get('[placeholder="youremailid@docquity.com"]').should('be.visible'),
        passwordField: () => cy.get('[placeholder="Your Password"]'),
        loginButton: () => cy.get('button.btn.btn-success.btn-block.mt-3').contains('Log in'),
        adminProfileDropdown: () => cy.get('.cursor-pointer > div'),
        logoutButton: () => cy.get('.logout ')
    }

    clickCountryDropdown(){
        this.elements.countryDropdown().click().wait(1000)
        this.elements.slectCountry().click()
    }

    typeEmailId(email) {
        this.elements.emailIdField().type(email);
      }

    typePassword(pass){
        this.elements.passwordField().type(pass)
    }

    clickLoginButton(){
        this.elements.loginButton().click().wait(2000)
    }

    clickAdminProfileButton(){
        this.elements.adminProfileDropdown().click()
    }

    clickLogoutButton(){
        this.elements.logoutButton().click()
    }

    loginPH(){
        cy.visit(Cypress.env("docquityCareUrl"));
        this.clickCountryDropdown();
        this.typeEmailId(Cypress.env("approverEmailId"));
        this.typePassword(Cypress.env("approverPassword"));
        this.clickLoginButton();
        cy.url().should("include", "/approval/pending");
    }
}

module.exports = new docquityCareloginPage();