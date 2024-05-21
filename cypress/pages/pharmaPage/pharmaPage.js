
import { generateRandomData, generateRandomNumber } from "../../utils/index";
class pharmaPage {
  element = {
    docquityLogo: () => cy.get('img[src="assets/images/docquity-only.svg"]'),
    programsTab: () => cy.contains("Programs"),
    privacyPolicyTab: () => cy.contains("Privacy Policy"),
    signUpAsDoctorBtn: () => cy.contains("Signup as a Doctor"),
    thaiLanguage: () => cy.contains("THAI"),
    languageDropdown: () => cy.get(".d-md-flex > dngx-language-selector > dngx-drop-down > .p-fluid > .p-inputwrapper-filled > .bg-transparent > .p-dropdown-trigger > .p-dropdown-trigger-icon"),
    chatbot: () => cy.contains(" Patient Registration "),
    registerForProgramBtn: () => cy.contains("Register for Program"),
    mobileNumberField: () => cy.get("#phoneNumber"),
    emailIdField: () => cy.get("input[type='email']"),
    letsGetStartedBtn: () => cy.contains(" Let's Get Started "),
    programOrDrugNameField: () => cy.get("#searchdrug"),
    submitAndProceedBtn: () => cy.contains(" Submit & Proceed "),
    acceptAndProceedBtn: () => cy.contains("Accept & Proceed"),
    applicationRecivedDateField: ()=> cy.get("input[placeholder='Select application receival date']"),
    intrectionIdField: ()=> cy.get("input[placeholder='Enter Omnichannel ID']"),
    doctorConstentDateField: ()=> cy.get("input[placeholder='Select Doctor Consent Date']"),
    papPrescribingDoctorNameField: ()=> cy.get("input[ng-reflect-name='doctorName']"),
    saveAndProceedBtn: ()=> cy.get("button[type='submit']"),
    firstNameField: () => cy.get("input[placeholder='Enter your first name']"),
    lastNameField: () => cy.get("input[placeholder='Enter your last name']"),
    patientInitialsNameField: () => cy.get("input[placeholder='Enter Patient Initials']"),
    dobField: () => cy.get("input[placeholder='DD MMM YYYY']"),
    genderDropdown: "select[ng-reflect-name='gender']",
    addressField: ()=> cy.get("textarea[placeholder='Enter Address']"),
    subDistrictField: ()=> cy.get("input[placeholder='Enter Sub District']"),
    hospitalOfTreatmentField: ()=> cy.contains("Select Hospital"),
    searchFieldForTreatmentHospitals: ()=> cy.get("input[placeholder='Search']"),
    patientHnField: ()=> cy.get("input[placeholder='Enter Patient HN']"),
    patientHnFieldForShippingHospital: ()=> cy.get("input[ng-reflect-name='shippingPatientID']"),
    selectUserField: ()=> cy.contains("Select User"),
    idCardType: "select[ng-reflect-name='idCardType']",
    idCradNumberField: ()=> cy.get("input[ng-reflect-name='idCardNumber']"),
    submitApplicationBtn: ()=> cy.contains(" Submit Application "),
    programOrDrugNameDropdown: ".mb-1",
    orderDetailText: ()=>  cy.get(".w-100.ng-invalid > .bg-white > .text-abbey-grey > :nth-child(2)"),
    dobText: ()=> cy.get(":nth-child(6) > .form-group > .fnt-size10px"),
    patientConsentDate: ()=>cy.get("input[placeholder='Select Patient Consent Date']"),
    patientTestDate:() => cy.get('.p-datepicker-today > .ng-tns-c64-9'),
    hospitalDropdown: "ul[role='listbox']",
    nationalHealthSecurityProfileField: "select[ng-reflect-name='securityProfile']",
    uploadPrescriptionPaperBtn: ()=> cy.get('input[type="file"]'),
    startDateOfAdminstration: ()=> cy.get("input[placeholder='Select Date']"),
    discountField: ()=> cy.get("input[ng-reflect-name='discount']"),
  };

  verifyProgramTabIsVisible() {
    this.element.programsTab().should("be.visible");
  }
  clickOnProgramTab() {
    this.element.programsTab().click();
  }
  verifyPrivacyPolicyTabIsVisible() {
    this.element.privacyPolicyTab().should("be.visible");
  }
  clickOnPrivacyPolicyTab() {
    this.element.privacyPolicyTab().click();
  }
  verifySignUpAsDoctorBtnIsVisible() {
    this.element.signUpAsDoctorBtn().should("be.visible");
  }
  clickSignUpAsDoctorBtn() {
    this.element.signUpAsDoctorBtn().click();
  }
  verifyThaiLanguageIsVisible() {
    this.element.thaiLanguage().should("be.visible");
  }
  clickOnLanguageDropdown() {
    this.element.languageDropdown().click();
  }
  clickOnThaiFromLanguageDropdown() {
    this.element.thaiLanguage().click();
  }
  clickOnChatbot() {
    this.element.chatbot().click();
  }
  clickOnRegisterProgramBtn() {
    this.element.registerForProgramBtn().click();
  }
  enterMobileNumber(mobileNumber) {
    this.element.mobileNumberField().fill(mobileNumber);
  }
  enterEmailId(emailId) {
    this.element.emailIdField().fill(emailId);
  }
  clickOnLetsGetStartedBtn() {
    this.element.letsGetStartedBtn().click();
  }
  typeProgramNameOrDrugName(programOrDrugName) {
    this.element.programOrDrugNameField().type(programOrDrugName);
  }
  clickOnSubmitAndProceedBtn() {
    this.element.submitAndProceedBtn().click({force:true});
  }
  clickOnAcceptAndProceedBtn() {
    this.element.acceptAndProceedBtn().click();
  }
  typeApplicationRecivedDate(applicationRecivedDate){
    this.element.applicationRecivedDateField().type(applicationRecivedDate); 
  }
  typeInteractionId(id){
    this.element.intrectionIdField().fill(id);
  }
  typeDoctorConsentDate(date){
    this.element.doctorConstentDateField().type(date);
  }
  typeStartDateOfAdminstration(date){
    this.element.startDateOfAdminstration().type(date);
  }
  typePatientConsentDate(){
    this.element.patientConsentDate().click();
    this.element.patientTestDate().click();
  }
  typePapPrescribingDoctorName(doctorName){
    this.element.papPrescribingDoctorNameField().fill(doctorName);
  }
  clickOnSaveAndProccedBtn(){
    this.element.saveAndProceedBtn().click({force: true});
  }
  typeFirstName(firstName){
    this.element.firstNameField().fill(firstName);
  }
  typelastName(lastName){
    this.element.lastNameField().type(lastName);
  }
  typeDob(dob){
    this.element.dobField().type(dob);
  }
  typePatientInitial(patientInitial){
    this.element.patientInitialsNameField().fill(patientInitial);
  }
  typePatientAddress(address){
    this.element.addressField().fill(address)
  }
  typeSubDistrict(subDistrict){
    this.element.subDistrictField().fill(subDistrict)
  }
  clickOnHospitalOfTreatmentOption(){
    this.element.hospitalOfTreatmentField().click();
  }
  clickOnDispensingHospitalName(){
    this.element.hospitalOfTreatmentField().click();
  }
  typeHospitalOfTreatmentName(hospitalOfTreatmentName){ 
    this.element.searchFieldForTreatmentHospitals().fill(hospitalOfTreatmentName);
  }
  typeHospitalUserName(hospitalUserName){ 
    this.element.searchFieldForTreatmentHospitals().fill(hospitalUserName);
  }
  typeHospitalDispensingName(hospitalDispensingtName){ 
    this.element.searchFieldForTreatmentHospitals().fill(hospitalDispensingtName);
  }
  typePatientHn(patientHN){
    this.element.patientHnField().fill(patientHN);
  }
  typePatientHnForShippingHospital(patientHN){
    this.element.patientHnFieldForShippingHospital().type(patientHN);
  }
  clickOnselectUserDropdown(){
    this.element.selectUserField().click();
  }
  selectPatientCardType(cardType){
    cy.staticDropdown(this.element.idCardType, cardType)
  }
  selectGender(genderType){
    cy.staticDropdown(this.element.genderDropdown, genderType)
  }
  typeIdCardNumber(idCardNumber){
    this.element.idCradNumberField().fill(idCardNumber);
  }
  clickOnSubmitApplication(){
    this.element.submitApplicationBtn().click();
  }
  selectAdvancedBreastCancer7month(programNameOrDrugName){
    cy.dynamicDropDown(this.element.programOrDrugNameDropdown, programNameOrDrugName);
  }
  selectHopeKaninoMan(programNameOrDrugName){
    cy.dynamicDropDown1(this.element.programOrDrugNameDropdown, programNameOrDrugName);
  }
  clickOnOrderDetailText(){
    this.element.orderDetailText().click();
  }
  clickOnDobText(){
    this.element.dobText().click({force: true});
  }
  hospitalSearch(){
    cy.dynamicDropDown(this.element.hospitalDropdown, "Mercy Medical help test Center");
  }
  hospitalUserSearch(){
    cy.dynamicDropDown(this.element.hospitalDropdown, "Mercy staff S");
  }
  selectSecurityProfile(profileType){
    cy.staticDropdown(this.element.nationalHealthSecurityProfileField, profileType);
  }
  uploadPrescriptionPaper(file){
    this.element.uploadPrescriptionPaperBtn().invoke('show');
    this.element.uploadPrescriptionPaperBtn().attachFile(`./images/${file}`);
    cy.wait(8000);
  }
  uploadPatientID(file){
    cy.get('input[type="file"]').invoke('show').then(()=>{
      cy.get('input[type="file"]').attachFile(file);
    })
  }
  typeDiscount(discount){
    this.element.discountField().fill(discount);
  }

  registerNewPatientForPH(data){
    cy.log("data", data)
    const { firstName, lastName, email } = generateRandomData();
    cy.visit(Cypress.env("pharmaPageUrlPH"));
    cy.wait(2000);
    this.clickOnChatbot();
    this.clickOnRegisterProgramBtn();
    this.enterMobileNumber(generateRandomNumber(9000000000));
    this.enterEmailId(email);
    this.clickOnLetsGetStartedBtn();
    this.typeProgramNameOrDrugName(data.programNameOrDrugName);
    this.selectHopeKaninoMan(data.programNameOrDrugName);
    this.clickOnSubmitAndProceedBtn();
    this.clickOnAcceptAndProceedBtn();
    this.uploadPrescriptionPaper(data.prescriptionImage);
    this.typePapPrescribingDoctorName(data.papPrescribingDoctorName);
    this.typeStartDateOfAdminstration(data.startDateOfAdminstration);
    this.clickOnSaveAndProccedBtn();
    this.typeFirstName(firstName);
    this.typelastName(lastName);
    this.typeDob(data.dob);    
    this.clickOnDobText();
    this.selectGender(data.gender);
    this.clickOnSaveAndProccedBtn();
    // cy.pause();
    // pharmaPage.clickOnSubmitApplication();
    cy.wait("@patchPatientProfile").then((interception) => {
      const requestPayload = interception.request.body;
      cy.writeFile("cypress/fixtures/pharmaPage/userDataForPH.json", requestPayload);
    })
  }
}
module.exports = new pharmaPage();
