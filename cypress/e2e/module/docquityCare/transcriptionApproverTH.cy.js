import { docCareloginPage as lgP, transcriptionPage as tsP } from "../../../pages/pages";

before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("thailandApproverEmailId"))
  lgP.typePassword(Cypress.env("thailandApproverPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/approval/pending')

});


const ApproverAcceptTest = () => {
  it("Approver Accept ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.addDoctorMrn('TH')
    tsP.approvePatientDetails()
    tsP.clickBackButton()
    tsP.verifyApprovedDetailsApprover(name)
  })
}


const ApproverRejectTest = () => {
  it("Approver Reject ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.approverRejectPatientDetails()
    tsP.clickBackButton()
    tsP.verifyRejectedDetails(name)
  })
}
const ApproverOnHoldTest = () => {
  it("Approver On-Hold ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.onHoldThePatient()
    tsP.clickBackButton()
    tsP.verifyOnHoldDetails(name)
  })
}


describe("Transcription Approver TH", () => {
  ApproverAcceptTest();
  ApproverRejectTest()
  ApproverOnHoldTest()
});

module.exports = {
  ApproverAcceptTest: ApproverAcceptTest,
  ApproverRejectTest: ApproverRejectTest,
  ApproverOnHoldTest: ApproverOnHoldTest
};


