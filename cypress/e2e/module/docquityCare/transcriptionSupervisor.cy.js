import {docCareloginPage as lgP, transcriptionPage as tsP} from  "../../../pages/pages";

describe("Manage Doctors", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("supervisorEmailId"))
    lgP.typePassword(Cypress.env("supervisorPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/supervisor/pending')
    
  });

      
// it("Supervisor Accept ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromFilled()
//     tsP.addRemark()
//     tsP.approvePatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyApprovedDetails(name)
//     })

    it("Supervisor Reject ", async function () {
        tsP.slectPharma()
        const name = await tsP.verifyDetailsFromFilled()
        tsP.addRemark()
        tsP.approverRejectPatientDetails()
        tsP.clickBackButton()
        tsP.verifyRejectedDetails(name)
        })
})


