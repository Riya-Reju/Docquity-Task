import {
  docquityCareloginPage as doqCareLoginPage,
  transcriptionPage as transcriptPage,
  pharmaPage,
} from "../../pages/pages";

let chatbotData, userData, prescriptionId;

describe("Approver DocquityCare", () => {
  beforeEach(() => {
    cy.fixture("./pharmaPage/userDataForPH", { cache: false }).then(
      (userDataFixture) => {
        userData = userDataFixture;
      }
    );

    cy.fixture("./pharmaPage/priscriptionPH").then((prescriptionIdFixture) => {
      prescriptionId = prescriptionIdFixture.id;
    });

    cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as(
      "patchPatientProfile"
    );

    cy.fixture("./pharmaPage/chatbotDataForPH").then((chatbotDataFixture) => {
      chatbotData = chatbotDataFixture;
    });
  });

  it("Patientchatbot", () => {
    pharmaPage.registerNewPatientForPH(chatbotData);
  });

  it("Approver Accpect ", () => {
    doqCareLoginPage.loginPH();
    cy.readFile("cypress/fixtures/pharmaPage/userDataForPH.json").then(
      (patientData) => {
        cy.log(patientData.firstName);
        transcriptPage.slectPharma();
        transcriptPage.clickPendingVeiwDetail();
        transcriptPage.addDrug();
        transcriptPage.addDoctorMrn();
        transcriptPage.verifyPrescriptionDate();
        transcriptPage.getPatientPrescriptionId();
        transcriptPage.approvePatientDetails();
        transcriptPage.clickBackButton();
        transcriptPage.verifyApprovedDetailsApprover(patientData.firstName + " " + patientData.lastName);
      }
    );
  });

  it("Supervisor Acceptance", () => {
    cy.visit(Cypress.env("docquityCareUrl"));
    doqCareLoginPage.clickCountryDropdown();
    doqCareLoginPage.typeEmailId(Cypress.env("supervisorEmailId"));
    doqCareLoginPage.typePassword(Cypress.env("supervisorPassword"));
    doqCareLoginPage.clickLoginButton();
    transcriptPage.verifySupervisourUrl();
    transcriptPage.slectPharma();
    cy.log(prescriptionId);
    cy.readFile("cypress/fixtures/pharmaPage/userDataForPH.json").then(
      (patientData) => {
        cy.log(prescriptionId);
        transcriptPage.selectVerifiedTab(chatbotData.country, patientData.firstName + " " + patientData.lastName, prescriptionId);
        transcriptPage.addRemark();
        transcriptPage.approvePatientDetails();
        transcriptPage.clickBackButton();
        transcriptPage.verifyApprovedDetails(patientData.firstName + " " + patientData.lastName
        );
      }
    );
  });
});
