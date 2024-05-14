import {generateRandomString, generatePhoneNumber} from '../../utils/index';
class addDoctorThailandPage{
    elements={
        addDcotorSidebar: () => cy.get('#sidebar a[ng-reflect-router-link="/approval/addDoctor"]'),
        firstName: () => cy.get(':nth-child(1) > .form-group > .form-control'),
        lastName: () => cy.get(':nth-child(1) > :nth-child(2) > .form-group > .form-control'),
        mobileNumber: () => cy.get(':nth-child(1) > .form-group > div.d-flex > :nth-child(2) > .form-control'),
        emailId: () => cy.get(':nth-child(2) > :nth-child(2) > .form-group > .position-relative > .form-control'),
        genderMale: () => cy.get('input[value="male"]'),
        genderFemale: () => cy.get('input[value="female"]'),
        speciality: () => cy.get(':nth-child(2) > .form-group > .ng-untouched > .form-control > .p-dropdown-label'),
        educationalDegree: () =>cy.get('.ng-untouched > .form-control > .p-dropdown-label'),
        hospitalSpeciality: () => cy.get('.p-autocomplete-input-token > .ng-tns-c67-7'),
        selectHospitalSpeciality: () => cy.get('#p-highlighted-option > .ng-star-inserted'),

        papProgram: () => cy.get('input#selectPap2'),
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
        this.elements.papProgram().check({ force: true }).should('be.checked')
        this.elements.hospitalSpeciality().click().wait(1000)
        this.elements.selectHospitalSpeciality().click()
        
        this.elements.acceptSubmitButton().click().wait(2000)
        this.elements.successText().contains('Profile successfully created')
        this.elements.successOkButton().click()
        
        
        

        
        //Upload
        //Dropdown 2
    }

}

module.exports = new addDoctorThailandPage();