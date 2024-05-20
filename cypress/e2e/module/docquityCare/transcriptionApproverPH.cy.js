import { docCareloginPage as lgP, transcriptionPage as tsP } from "../../../pages/pages";

before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("approverEmailId"))
  lgP.typePassword(Cypress.env("approverPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/approval/pending')
});

const ApproverAcceptPHTest = () => {
  it("Approver Accept ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.addDrug()
    tsP.addDoctorMrn()
    tsP.verifyPrescriptionDate()
    tsP.approvePatientDetails()
    tsP.clickBackButton()
    tsP.verifyApprovedDetailsApprover(name)
  })
}
const ApproverRejectPHTest = () => {
  it("Approver Reject ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.approverRejectPatientDetails()
    tsP.clickBackButton()
    tsP.verifyRejectedDetails(name)
  })
}
const ApproverOnHoldPHTest = () => {
  it("Approver On-Hold ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.onHoldThePatient()
    tsP.clickBackButton()
    tsP.verifyOnHoldDetails(name)
  })
}
describe("Transcription Approver PH", () => {
  ApproverAcceptPHTest();
  ApproverRejectPHTest()
  ApproverOnHoldPHTest()
});

module.exports = {
  ApproverAcceptPHTest: ApproverAcceptPHTest,
  ApproverRejectPHTest: ApproverRejectPHTest,
  ApproverOnHoldPHTest: ApproverOnHoldPHTest
};

