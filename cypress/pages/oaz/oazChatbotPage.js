class oazchatbotPage {
  elements = {
    mobileNumberField: () => cy.get("#phoneNumber"),
    letsGetStartedBtn: () => cy.get(".btn"),
    programNameField: () => cy.get("#searchdrug"),
    otpField: () => cy.get(".form-group > .form-control"),
    programDropdown: () => cy.get(".p-autocomplete-item"),
    saveAndProccedBtn: () => cy.contains(" Submit & Proceed "),
    acceptAndProceedBtn: () =>
      cy.get(
        ":nth-child(5) > :nth-child(1) > .ml-2 > .w-100 > .bg-white > .btn"
      ),
    verifyOtpBtn: () => cy.contains("Verify OTP"),
    uploadPrescriptionPaperBtn: () =>
      cy.contains(" Upload Prescription Paper "),
    submitBtn: () => cy.get('button[type="submit"]'),
    firstNameField: () => cy.get('input[placeholder="Enter your first name"]'),
    middleNameField: () =>
      cy.get('input[placeholder="Enter your middle name"]'),
    lastNameField: () => cy.get('input[placeholder="Enter your last name"]'),
    caregiverNameField: () =>
      cy.get('input[placeholder="Enter Caregiver Name"]'),
  };

  typeMobileNumber(mobileNumber) {
    this.elements.mobileNumberField().fill(mobileNumber);
  }
  clickOnLetsGetStartedBtn() {
    this.elements.letsGetStartedBtn().click();
  }
  typeProgramName(programName) {
    this.elements.programNameField().type(programName);
  }
  typeOtp(otp) {
    this.elements.otpField().fill(otp);
  }
  clickOnSaveAndProceedBtn() {
    this.elements.saveAndProccedBtn().click();
  }
  clickOnAcceptAndProceedBtn() {
    this.elements.acceptAndProceedBtn().click();
  }
  clickOnVerifyOtpBtn() {
    this.elements.verifyOtpBtn().click();
  }

  clickOnUploadPrescriptionPaperBtn() {
    this.elements.uploadPrescriptionPaperBtn().click();
  }
  clickOnSubmitBtn() {
    this.elements.submitBtn().click();
  }
  typeFirstName(firstName) {
    this.elements.firstNameField().fill(firstName);
  }
  typeMiddleName(middleName) {
    this.elements.middleNameField().fill(middleName);
  }
  typeLastName(lastName) {
    this.elements.lastNameField().fill(lastName);
  }
  typeCaregiverName(caregiverName) {
    this.elements.caregiverNameField().fill(caregiverName);
  }
}

module.exports = new oazchatbotPage();
