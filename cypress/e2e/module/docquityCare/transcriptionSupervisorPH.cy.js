import { docCareloginPage as lgP, transcriptionPage as tsP } from "../../../pages/pages";

let data;

const acceptSupervisor = () => {
  it("Supervisor Accept ", function () {
    tsP.slectPharma()
    // const name = await tsP.verifyDetailsFromFilled()
    tsP.selectVerifiedTab("PH", data.firstName+ " " + data.lastName, data.prescriptionId )
    tsP.addRemark()
    tsP.approvePatientDetails()
    tsP.clickBackButton()
    tsP.verifyApprovedDetails(data.firstName+ " " + data.lastName)
  })
}

describe("Manage Doctors", () => {

  before(() => {
    cy.fixture("./pharmaPage/userDataForPH").then((chatbotData) => {
      data = chatbotData
    });
    cy.fixture("./pharmaPage/priscriptionPH").then((prescriptionId) => {
      data.prescriptionId = prescriptionId.id
    });
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("supervisorEmailId"))
    lgP.typePassword(Cypress.env("supervisorPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/supervisor/pending')

  });
  acceptSupervisor();
})



module.exports = {
  acceptSupervisor: acceptSupervisor,
};
// it("Supervisor Accept ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromFilled()
//     tsP.addRemark()
//     tsP.approvePatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyApprovedDetails(name)
//     })

// it("Supervisor Reject ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromFilled()
//     tsP.addRemark()
//     tsP.approverRejectPatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyRejectedDetails(name)
//     })



