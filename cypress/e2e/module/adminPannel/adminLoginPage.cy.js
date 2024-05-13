import {loginPage as lgP} from  "../../../pages/pages";

describe("Manage Doctors", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    
  });

      
it("Login Admin ", function () {
    console.log('Loaded countries:', data);
    data.forEach(countryObj => {
        const country = countryObj.country;
    cy.setCookie('country', 'TH')
    cy.visit(Cypress.env("papUrl"))
    cy.clearCookie('country');
    cy.get('select').select(country)
    lgP.typeEmailId(Cypress.env("userEmail"))
    lgP.typePassword(Cypress.env("userPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/admin/dashboard')
    lgP.clickAdminProfileButton()
    lgP.clickLogoutButton()
    })
})
});
