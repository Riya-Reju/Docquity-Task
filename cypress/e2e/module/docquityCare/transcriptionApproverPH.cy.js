import {
  docCareloginPage as lgP,
  transcriptionPage as tsP,
} from "../../../pages/pages";

let data;

const approverTestPH = () => {
  it("Approver Accpect ", () => {
    cy.log(data.firstName);
    tsP.slectPharma();
    // const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail();
    tsP.addDrug();
    tsP.addDoctorMrn();
    tsP.verifyPrescriptionDate();
    tsP.approvePatientDetails();
    tsP.clickBackButton();
    // tsP.verifyApprovedDetailsApprover(name)
  });
};

describe("Approver DocquityCare", () => {
  before(() => {
    cy.fixture("./pharmaPage/userDataForPH").then((chatbotData) => {
      data = chatbotData
    });
    cy.visit(Cypress.env("docquityCareUrl"));
    lgP.clickCountryDropdown();
    lgP.typeEmailId(Cypress.env("approverEmailId"));
    lgP.typePassword(Cypress.env("approverPassword"));
    lgP.clickLoginButton();
    cy.url().should("include", "/approval/pending");
  });

  approverTestPH();
});

module.exports = {
  approverTestPH: approverTestPH,
};

// it("Approver Reject ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.approverRejectPatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyRejectedDetails(name)
//     })

// it("Approver On-Hold ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.onHoldThePatient()
//     tsP.clickBackButton()
//     tsP.verifyOnHoldDetails(name)
//     })
