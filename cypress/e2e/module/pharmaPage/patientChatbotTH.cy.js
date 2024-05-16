import { pharmaPage } from "../../../pages/pages";
import { generateRandomData, generateRandomNumber} from "../../../utils";

let data;

const registerNewPatientOnTH = ()=>{

  it("Verify user is able to register as a new patient", () => {
    const { firstName, lastName, email } = generateRandomData();
    cy.visit(Cypress.env("pharmaPageUrlTH"));
    cy.wait(2000);
    pharmaPage.clickOnChatbot();
    pharmaPage.clickOnRegisterProgramBtn();
    pharmaPage.enterMobileNumber(generateRandomNumber(9000000000));
    pharmaPage.enterEmailId(email);
    pharmaPage.clickOnLetsGetStartedBtn();
    pharmaPage.typeProgramNameOrDrugName(data.patientDetails[0].programNameOrDrugName);
    pharmaPage.selectAdvancedBreastCancer7month(data.patientDetails[0].programNameOrDrugName);
    pharmaPage.clickOnSubmitAndProceedBtn();
    pharmaPage.typePatientConsentDate();
    pharmaPage.clickOnAcceptAndProceedBtn();
    pharmaPage.typeApplicationRecivedDate(data.patientDetails[0].applicationRecivedDate);
    pharmaPage.clickOnOrderDetailText();
    pharmaPage.typeInteractionId(data.patientDetails[0].interactionId);
    pharmaPage.typeDoctorConsentDate(data.patientDetails[0].doctorConsentDate);
    pharmaPage.typePapPrescribingDoctorName(data.patientDetails[0].papPrescribingDoctorName);
    pharmaPage.clickOnSaveAndProccedBtn();
    pharmaPage.typeFirstName(firstName);
    pharmaPage.typelastName(lastName);
    pharmaPage.typePatientInitial(data.patientDetails[0].patientInitial);
    pharmaPage.typeDob(data.patientDetails[0].dob);
    pharmaPage.clickOnDobText();
    pharmaPage.typePatientAddress(data.patientDetails[0].patientAddress);
    pharmaPage.typeSubDistrict(data.patientDetails[0].subDistrict);
    pharmaPage.clickOnSaveAndProccedBtn();
    pharmaPage.clickOnHospitalOfTreatmentOption();
    pharmaPage.typeHospitalOfTreatmentName(data.patientDetails[0].hospitalOfTreatmentName);
    pharmaPage.hospitalSearch();
    pharmaPage.typePatientHn(data.patientDetails[0].PatientHn);
    pharmaPage.clickOnDispensingHospitalName();
    pharmaPage.typeHospitalDispensingName(data.patientDetails[0].hospitalDispensingName);
    pharmaPage.hospitalSearch();
    pharmaPage.clickOnselectUserDropdown();
    pharmaPage.typeHospitalUserName(data.patientDetails[0].hospitalUserName);
    pharmaPage.hospitalUserSearch();
    pharmaPage.typePatientHnForShippingHospital(data.patientDetails[0].patientHnForShippingHospital);
    pharmaPage.selectSecurityProfile(data.patientDetails[0].securityProfileType);
    pharmaPage.clickOnSaveAndProccedBtn();
    pharmaPage.selectPatientCardType(data.patientDetails[0].patientCardType);
    pharmaPage.typeIdCardNumber(data.patientDetails[0].idCardNumber);
    pharmaPage.clickOnSubmitApplication();

    cy.wait("@patchPatientProfile").then((interception) => {
      const requestPayload = interception.request.body;
      cy.writeFile("cypress/fixtures/pharmaPage/userDataForTH.json", requestPayload);
    });
  });
};

describe("Patient chatbot for thailand", () => {
  before(() => {

    cy.fixture("./pharmaPage/chatbotDataForTH").then((chatbotdata) => {
      data = chatbotdata;
    });

    cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as("patchPatientProfile");
  });
  registerNewPatientOnTH();
});

module.exports = {
  registerNewPatientOnTH: registerNewPatientOnTH
}