import {docCareloginPage as lgP, transcriptionPage as tsP} from  "../../../pages/pages";

describe("Approver DocquityCare", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("thailandApproverEmailId"))
    lgP.typePassword(Cypress.env("thailandApproverPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/approval/pending')
    
  });

      
// it("Approver Accept ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.addDoctorMrn('TH')
//     tsP.approvePatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyApprovedDetailsApprover(name)
//     })


// it("Approver Reject ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.approverRejectPatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyRejectedDetails(name)
//     })

    it("Approver On-Hold ", async function () {
        tsP.slectPharma()
        const name = await tsP.verifyDetailsFromPending()
        tsP.clickPendingVeiwDetail()
        tsP.onHoldThePatient()
        tsP.clickBackButton()
        tsP.verifyOnHoldDetails(name)
        })


})


