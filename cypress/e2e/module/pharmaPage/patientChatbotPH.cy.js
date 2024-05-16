import { generateRandomData, generateRandomNumber } from "../../../utils";
import { pharmaPage } from "../../../pages/pages";

let data;

const registerNewPatientOnPH = () => {

    it("Verify user is able to register as a new patient", () => {
      const { firstName, lastName, email } = generateRandomData();
      cy.visit(Cypress.env("pharmaPageUrlPH"));
      cy.wait(2000);
      pharmaPage.clickOnChatbot();
      pharmaPage.clickOnRegisterProgramBtn();
      pharmaPage.enterMobileNumber(generateRandomNumber(9000000000));
      pharmaPage.enterEmailId(email);
      pharmaPage.clickOnLetsGetStartedBtn();
      pharmaPage.typeProgramNameOrDrugName(data.programNameOrDrugName);
      pharmaPage.selectHopeKaninoMan(data.programNameOrDrugName);
      pharmaPage.clickOnSubmitAndProceedBtn();
      pharmaPage.clickOnAcceptAndProceedBtn();
      pharmaPage.uploadPrescriptionPaper(data.prescriptionImage);
      pharmaPage.typePapPrescribingDoctorName(data.papPrescribingDoctorName);
      pharmaPage.typeStartDateOfAdminstration(data.startDateOfAdminstration);
      pharmaPage.clickOnSaveAndProccedBtn();
      pharmaPage.typeFirstName(firstName);
      pharmaPage.typelastName(lastName);
      pharmaPage.typeDob(data.dob);    
      pharmaPage.clickOnDobText();
      pharmaPage.selectGender(data.gender);
      pharmaPage.clickOnSaveAndProccedBtn();
      // cy.pause();
      // pharmaPage.clickOnSubmitApplication();
      cy.wait("@patchPatientProfile").then((interception) => {
        const requestPayload = interception.request.body;
        cy.writeFile("cypress/fixtures/pharmaPage/userDataForPH.json", requestPayload);
      });
    });
  };
  describe("Patient chatbot for philippine", () => {
    before(() => {

      //Load fixture files
      cy.fixture("./pharmaPage/chatbotDataForPH").then((chatbotdata) => {
        data = chatbotdata;
      });
    
      // Intercept the PATCH API call
      cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as(
        "patchPatientProfile"
      );
    });
  registerNewPatientOnPH();
});

module.exports = {
  registerNewPatientOnPH: registerNewPatientOnPH
};
