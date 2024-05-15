import {docCareloginPage as lgP} from  "../../../pages/pages";

describe("Manage Doctors", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    
  });

      
it("Login Supervisor ", function () {
    // data.forEach(countryObj => {
    // const country = countryObj.country;
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("supervisorEmailId"))
    lgP.typePassword(Cypress.env("supervisorPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/supervisor/pending')
    // lgP.clickAdminProfileButton()
    // lgP.clickLogoutButton()
    })
})
// });