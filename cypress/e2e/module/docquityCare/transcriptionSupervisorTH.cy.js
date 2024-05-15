import {docCareloginPage as lgP, transcriptionPage as tsP} from  "../../../pages/pages";

describe("Manage Doctors", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("thailandSupervisorEmailId"))
    lgP.typePassword(Cypress.env("thailandSupervisorPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/supervisor/pending')
    
  });

      
it("Supervisor Accept ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromFilled('TH')
    tsP.addRemark()
    tsP.approvePatientDetails()
    tsP.clickBackButton()
    tsP.verifyApprovedDetails(name)
    })

    // it("Supervisor Reject ", async function () {
    //     tsP.slectPharma()
    //     const name = await tsP.verifyDetailsFromFilled('TH')
    //     tsP.addRemark()
    //     tsP.approverRejectPatientDetails()
    //     tsP.clickBackButton()
    //     tsP.verifyRejectedDetails(name)
    //     })
})


