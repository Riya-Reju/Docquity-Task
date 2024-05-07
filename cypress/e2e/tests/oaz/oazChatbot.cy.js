import { generateRandomNumber, dataBaseQueryForThiland } from "../../../utils";
import {oazchatbotPage as oaz} from "../../../pages/pages";

describe("OAZ Chatbot", () => {
  let data;
  before(() => {
    cy.fixture("devChatbot").then((chatbotData) => {
      data = chatbotData;
    });
  });

  it("Verify a new patient is able to Register", function () {
    if (!data) {
      throw new Error("Fixture data is not loaded");
    }
    cy.visit(Cypress.env("chatbotUrl"));
    oaz.typeMobileNumber(generateRandomNumber(9000000000))
    oaz.clickOnLetsGetStartedBtn();
    oaz.typeProgramName(data.programName);
    cy.dynamicDropDown(".p-autocomplete-item","OAZisCare");
    oaz.clickOnSaveAndProceedBtn();
    oaz.clickOnAcceptAndProceedBtn();
    dataBaseQueryForThiland(data.thilandCurrentUserOtp, 0 ,"otp")
      .then((fetchedOtp) => { 
        if (fetchedOtp) {
          cy.log(`OTP:${fetchedOtp}`);
          oaz.typeOtp(fetchedOtp)
        } else {
          cy.log("Error fetching OTP!");
        }
    });
    oaz.clickOnVerifyOtpBtn();
    oaz.clickOnUploadPrescriptionPaperBtn();
    cy.singleFileUpload();
    cy.wait(15000);
    oaz.clickOnSubmitBtn();
    oaz.typeFirstName(data.firstName);
    oaz.typeMiddleName(data.middleName);
    oaz.typeLastName(data.lastName);
    oaz.typeCaregiverName(data.caregiverName);
    oaz.clickOnSubmitBtn();
  });
});