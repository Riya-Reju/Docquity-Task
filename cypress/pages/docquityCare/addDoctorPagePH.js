import {generateRandomString, generatePhoneNumber} from '../../utils/index';
class addDoctorPage{
    elements={
        addDcotorSidebar: () => cy.get('#sidebar a[ng-reflect-router-link="/approval/addDoctor"]'),
        firstName: () => cy.get('input[ng-reflect-name="firstName"]'),
        lastName: () => cy.get('input[ng-reflect-name="lastName"]'),
        mobileNumber: () => cy.get('input[ng-reflect-name="phoneNumber"]'),
        emailId: () => cy.get('input[ng-reflect-name="email"]'),
        genderMale: () => cy.get('input[value="male"]'),
        genderFemale: () => cy.get('input[value="female"]'),
        speciality: () => cy.get(':nth-child(2) > .form-group > .ng-untouched > .form-control > .p-dropdown-label'),
        educationalDegree: () =>cy.get('.ng-tns-c56-7.ng-untouched > .form-control > .p-dropdown-label'),
        prcNumber: () => cy.get('input[placeholder="Enter PRC number"]'),
        prcIdUpload: () => cy.get('label[for="uploadPrc"]'),
        papProgram: () => cy.get('input#selectPap82'),
        acceptSubmitButton: () => cy.get('.btn'),
        successText: () => cy.get('.my-2'),
        successOkButton: () => cy.get('.btn.btn-outline-success').contains('Okay'),

    }

    clickAddDcotorFromSidebar(){
        this.elements.addDcotorSidebar().click()
    }

    fillDetails(){
        
        this.elements.firstName().type(generateRandomString())
        this.elements.lastName().type(generateRandomString())
        this.elements.educationalDegree().type('m').wait(1000)
        this.elements.speciality().type('c')
        this.elements.emailId().type(generateRandomString() + '@yopmail.com')
        this.elements.mobileNumber().type(generatePhoneNumber(8))
        this.elements.prcNumber().type(generateRandomString())
        this.elements.genderFemale().click()
        this.elements.papProgram().check({ force: true }).should('be.checked')
        cy.singleFileUpload('label[for="uploadPrc"]').wait(2000)
        this.elements.acceptSubmitButton().click().wait(2000)
        this.elements.successText().contains('Profile successfully created')
        this.elements.successOkButton().click()
        
        
        

        
        //Upload
        //Dropdown 2
    }

}

module.exports = new addDoctorPage();