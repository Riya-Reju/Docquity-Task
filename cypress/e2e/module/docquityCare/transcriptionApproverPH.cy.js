import {
  docCareloginPage as lgP,
  transcriptionPage as tsP,
} from "../../../pages/pages";

let data;

const rejectTestPH = () => {
  it("Approver Reject ", function () {
    tsP.slectPharma()
    // const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.approverRejectPatientDetails()
    tsP.clickBackButton()
    tsP.verifyRejectedDetails(data.firstName + " " + data.lastName)
  })
}

const approverTestPH = () => {
  it("Approver Accpect ", () => {
    cy.log(data.firstName);
    tsP.slectPharma();
    // const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail();
    tsP.addDrug();
    tsP.addDoctorMrn();
    tsP.verifyPrescriptionDate();
    cy.wait(1000).then(() => {
      cy.url().then(url => {
        const patientPrescriptionId = url.split('program/')[1];
        const jsonData = { "id": patientPrescriptionId };
        cy.writeFile("cypress/fixtures/pharmaPage/priscriptionPH.json", jsonData);
      });
    });
    tsP.approvePatientDetails();
    tsP.clickBackButton();
    tsP.verifyApprovedDetailsApprover(data.firstName + " " + data.lastName)
  });
};

// it("Approver On-Hold ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.onHoldThePatient()
//     tsP.clickBackButton()
//     tsP.verifyOnHoldDetails(name)
//     })

describe("Approver DocquityCare", (val) => {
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
  if (val === "Reject") {
    rejectTestPH()
  } else {
    approverTestPH();
  }
});

module.exports = {
  approverTestPH: approverTestPH,
  rejectTestPH: rejectTestPH
};




