import { docCareloginPage as lgP, transcriptionPage as tsP } from "../../../pages/pages";


before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("supervisorEmailId"))
  lgP.typePassword(Cypress.env("supervisorPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/supervisor/pending')
});

const SupervisorAcceptTest = () => {
  it("Supervisor Accept ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromFilled()
    tsP.addRemark()
    tsP.approvePatientDetails()
    tsP.clickBackButton()
    tsP.verifyApprovedDetails(name)
  })
}
const SupervisorRejectTest = () => {
  it("Supervisor Reject ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromFilled()
    tsP.addRemark()
    tsP.approverRejectPatientDetails()
    tsP.clickBackButton()
    tsP.verifyRejectedDetails(name)
  })
}
describe("Transcription Supervisor PH", () => {
  SupervisorAcceptTest()
  SupervisorRejectTest()
})

module.exports = {
  SupervisorAcceptTest: SupervisorAcceptTest,
  SupervisorRejectTest: SupervisorRejectTest,
};

