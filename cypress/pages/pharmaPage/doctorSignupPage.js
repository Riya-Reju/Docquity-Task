class doctorSignupPage {
  element = {
    mobileNumberField: () => cy.get("input[placeholder='Enter mobile number']"),
    verifyButton: () => cy.get("button[type='button']"),
    otpField: () => cy.get("input[formcontrolname='otp1']"),
    emailIdRadioBtn: ()=> cy.get("label[for='emailRadio']"),
    emailIdField: ()=> cy.get("input[type='email']"),
    otpField: ()=> cy.get('input[inputmode="numeric"]'),
  };

  typeMobileNumber(mobileNumber) {
    this.element.mobileNumberField().fill(mobileNumber);
  }
  clickOnVerifyButton() {
    this.element.verifyButton().click();
  }
  enterOtp(otp) {
    this.element.otpField().fill(otp);
  }
  clikOnEmailIdRadioButton(){
    this.element.emailIdRadioBtn().click();
  }
  typeDoctorEmailId(emailId){
    this.element.emailIdField().type(emailId)
  }
  typeOtp(){
    this.element.otpField().each(($input, index) => {
      const otp = "1234"; 
      cy.wrap($input).type(otp[index]);
    });
  }
}
module.exports = new doctorSignupPage();
