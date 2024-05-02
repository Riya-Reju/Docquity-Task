import oazChatbotPage from "../pages/oazChatbotPage";
import {generateRandomNumber} from '../../utils/index';

describe("OAZ Chatbot", () => {
  let data;
  before(() => {
    cy.fixture("devChatbot").then((chatbotData) => {
      data = chatbotData;
    });
  });

  it("Verify a new patient is able to Register", function () {
    const oaz = new oazChatbotPage();
    if (!data) {
      throw new Error("Fixture data is not loaded");
    }
    const ramdomNumber = Math.floor(100000 + Math.random() * 900000000);
    cy.visit(Cypress.env("chatbotUrl"));
    oaz.getMobileNumberField().type(generateRandomNumber(9000000000));
    oaz.getBtnLetsGetStarted();
    oaz.getProgramNameField(data.programName);
    oaz.dynamicDropDown();
    oaz.clickOnSaveAndProceedBtn();
    oaz.clickOnAcceptAndProceedBtn();
    cy.task("queryDatabase").then((queryResponse) => {
      cy.log(queryResponse);
      console.log(queryResponse);
      const otp = queryResponse[0].otp;
      cy.log(`OTP: ${otp}`);
      oaz.getEnterOtpField().type(otp);
    });
    oaz.clickOnVerifyOtpBtn();
    oaz.clickOnUploadPrescriptionPaperBtn();
    cy.get('input[type="file"]').selectFile("cypress/fixtures/image.png", {
      force: true,
    });
    cy.wait(15000);
    oaz.clickOnSubmitBtn();
    oaz.enterFirstName(data.firstName);
    oaz.enterMiddleName(data.middleName);
    oaz.enterLastName(data.lastName);
    oaz.enterCaregiverName(data.caregiverName);
    oaz.clickOnSubmitBtn();
  });
});
