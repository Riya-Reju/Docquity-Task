import {docCareloginPage as lgP,
    storeOperatorPage as storeOperator, 
    transcriptionPage as tsP} from  "../../../pages/pages";

describe("Store Operator", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("storeOperatorEmailIdPH"))
    lgP.typePassword(Cypress.env("storeOperatorPasswordPH"))
    lgP.clickLoginButton()
    cy.url().should('include', '/store')
    
  });

    it("Prescription OTP Request", async function () {
        storeOperator.otpRequest()
        cy.pause()
        storeOperator.otpFill()
        storeOperator.dispenseDetails()
        })
})


