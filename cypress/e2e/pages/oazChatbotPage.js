class oazchatbotPage {
  //Locators
  MOBILE_NUMBER_FIELD = "#phoneNumber";
  LETSGET_STARTED_BTN = ".btn";
  PROGRAM_FIELD = "#searchdrug";
  OTP_FIELD = ".form-group > .form-control";
  PROGRAM_DROPDOWN = ".p-autocomplete-item";
  SAVE_AND_PROCEED_BTN = " Submit & Proceed ";
  ACCEPT_AND_PROCEED_BTN = ":nth-child(5) > :nth-child(1) > .ml-2 > .w-100 > .bg-white > .btn";
  VERIFY_OTP_BTN = "Verify OTP";
  UPLOAD_PRESCRIPTION_PAPER_BTN = " Upload Prescription Paper ";
  SUBMIT_BTN = 'button[type="submit"]';
  FIRST_NAME_FIELD = 'input[placeholder="Enter your first name"]';
  MIDDLE_NAME_FIELD = 'input[placeholder="Enter your middle name"]';
  LAST_NAME_FIELD = 'input[placeholder="Enter your last name"]';
  CAREGIVER_NAME_FIELD = 'input[placeholder="Enter Caregiver Name"]';

  getMobileNumberField() {
    return cy.get(this.MOBILE_NUMBER_FIELD);
  }
  getBtnLetsGetStarted() {
    return cy.get(this.LETSGET_STARTED_BTN).click();
  }
  getProgramNameField(programName) {
    return cy.get(this.PROGRAM_FIELD).type(programName);
  }
  getEnterOtpField() {
    return cy.get(this.OTP_FIELD);
  }
  dynamicDropDown() {
    // Unitile function
    return cy.get(this.PROGRAM_DROPDOWN).each(($el, index, $list) => {
      if ($el.text() === "OAZisCare") {
        cy.wrap($el).click();
      } else {
        cy.log("OAZisCare not found");
      }
    });
  }
  clickOnSaveAndProceedBtn() {
    return cy.contains(this.SAVE_AND_PROCEED_BTN).click();
  }
  clickOnAcceptAndProceedBtn() {
    return cy.get(this.ACCEPT_AND_PROCEED_BTN).click();
  }
  clickOnVerifyOtpBtn() {
    return cy.contains(this.VERIFY_OTP_BTN).click();
  }
  clickOnVerifyOtpBtn() {
    return cy.contains(this.VERIFY_OTP_BTN).click();
  }
  clickOnUploadPrescriptionPaperBtn() {
    return cy.contains(this.UPLOAD_PRESCRIPTION_PAPER_BTN).click();
  }
  clickOnSubmitBtn() {
    return cy.get(this.SUBMIT_BTN).click();
  }

  enterFirstName(firstName) {
    return cy.get(this.FIRST_NAME_FIELD).type(firstName);
  }
  enterMiddleName(middleName) {
    return cy.get(this.MIDDLE_NAME_FIELD).type(middleName);
  }
  enterLastName(lastName) {
    return cy.get(this.LAST_NAME_FIELD).type(lastName);
  }
  enterCaregiverName(caregiverName) {
    return cy.get(this.CAREGIVER_NAME_FIELD).type(caregiverName);
  }
}

export default oazchatbotPage;
