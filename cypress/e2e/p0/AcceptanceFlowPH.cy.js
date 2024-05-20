import { before } from "mocha";
import {docCareloginPage as doqCareLoginPage, transcriptionPage as tsP, pharmaPage as pCB,} from "../../pages/pages";

let data, chatbotData, userData;

before(() => {
  cy.fixture("./pharmaPage/userDataForPH").then((chatbotData) => {
    userData = chatbotData;
  });
});

beforeEach(() => {
  cy.fixture("./pharmaPage/priscriptionPH").then((prescriptionId) => {
    data.prescriptionId = prescriptionId.id;
  });
  cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as(
    "patchPatientProfile"
  );
  cy.fixture("./pharmaPage/chatbotDataForPH").then((chatbotdata) => {
    chatbotData = chatbotdata;
  });
});

describe("Approver DocquityCare", () => {
  it("Patientchatbot", () => {
    pCB.phChatbotFill(chatbotData);
  });

  it("Approver Accpect ", () => {
    // cy.fixture("./pharmaPage/userDataForPH").then((userData) => {
    //   userData = userData;
    // });
    doqCareLoginPage.loginPH();
    cy.log(userData.firstName);
    cy.pause();
    tsP.slectPharma();
    // const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail();
    tsP.addDrug();
    tsP.addDoctorMrn();
    tsP.verifyPrescriptionDate();
    cy.wait(1000).then(() => {
      cy.url().then((url) => {
        const patientPrescriptionId = url.split("program/")[1];
        const jsonData = { id: patientPrescriptionId };
        cy.writeFile(
          "cypress/fixtures/pharmaPage/priscriptionPH.json",
          jsonData
        );
      });
    });
    tsP.approvePatientDetails();
    tsP.clickBackButton();
    tsP.verifyApprovedDetailsApprover(
      userData.firstName + " " + userData.lastName
    );
  });

  it("SUpervisor Acceptance", () => {
    cy.visit(Cypress.env("docquityCareUrl"));
    doqCareLoginPage.clickCountryDropdown();
    doqCareLoginPage.typeEmailId(Cypress.env("supervisorEmailId"));
    doqCareLoginPage.typePassword(Cypress.env("supervisorPassword"));
    doqCareLoginPage.clickLoginButton();
    cy.url().should("include", "/supervisor/pending");

    tsP.slectPharma();
    // const name = await tsP.verifyDetailsFromFilled()
    tsP.selectVerifiedTab(
      "PH",
      data.firstName + " " + data.lastName,
      data.prescriptionId
    );
    tsP.addRemark();
    tsP.approvePatientDetails();
    tsP.clickBackButton();
    tsP.verifyApprovedDetails(data.firstName + " " + data.lastName);
  });
});
