import { docCareloginPage as lgP, transcriptionPage as tsP } from "../../../pages/pages";

before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("thailandSupervisorEmailId"))
  lgP.typePassword(Cypress.env("thailandSupervisorPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/supervisor/pending')
});

const SupervisorAcceptTHTest = () => {
  it("Supervisor Accept ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromFilled('TH')
    tsP.addRemark()
    tsP.approvePatientDetails()
    tsP.clickBackButton()
    tsP.verifyApprovedDetails(name)
  })
}
const SupervisorRejectTHTest = () => {
  it("Supervisor Reject ", async function () {
    tsP.slectPharma()
    const name = await tsP.verifyDetailsFromFilled('TH')
    tsP.addRemark()
    tsP.approverRejectPatientDetails()
    tsP.clickBackButton()
    tsP.verifyRejectedDetails(name)
  })
}
describe("Transcription Supervisor TH", () => {
  SupervisorAcceptTHTest()
  SupervisorRejectTHTest()
})

module.exports = {
  SupervisorAcceptTHTest: SupervisorAcceptTHTest,
  SupervisorRejectTHTest: SupervisorRejectTHTest,
};
