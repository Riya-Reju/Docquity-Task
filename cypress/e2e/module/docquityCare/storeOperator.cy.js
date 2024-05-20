import {docCareloginPage as lgP,
    storeOperatorPage as storeOperator, 
    transcriptionPage as tsP} from  "../../../pages/pages";
    
    before(() => {
      cy.visit(Cypress.env("docquityCareUrl"))
      lgP.clickCountryDropdown()
      lgP.typeEmailId(Cypress.env("storeOperatorEmailIdPH"))
      lgP.typePassword(Cypress.env("storeOperatorPasswordPH"))
      lgP.clickLoginButton()
      cy.url().should('include', '/store')
      
    });
    const storOperator = () => {    
    it("Prescription OTP Request", async function () {
      storeOperator.otpRequest()
      cy.pause()
      storeOperator.otpFill()
      storeOperator.dispenseDetails()
      })
    }

describe("Store Operator", () => {
  storOperator()
})


module.exports = {
  storOperator: storOperator
};


