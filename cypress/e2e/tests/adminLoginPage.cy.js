import {loginPage as lgP, manageDoctorsPage as mgD} from  "../../pages/pages";

it("Login Admin ", function () {
    cy.setCookie('country', 'TH')
    cy.visit(Cypress.env("papUrl"))
    cy.clearCookie('country');
    cy.get('select').select('Philippines')
    lgP.typeEmailId(Cypress.env("userEmail"))
    lgP.typePassword(Cypress.env("userPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/admin/dashboard')
});
