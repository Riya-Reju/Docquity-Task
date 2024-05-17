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

describe("Approver DocquityCare", () => {
  before(() => {
    cy.fixture("./pharmaPage/userDataForPH").then((chatbotData) => {
      data = chatbotData
    });
    lgP.loginPH()
  });
    approverTestPH();
});

module.exports = {
  approverTestPH: approverTestPH,
};




