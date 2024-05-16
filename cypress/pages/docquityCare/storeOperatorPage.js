import {generateRandomString, generatePhoneNumber} from '../../utils/index';
class storeOperatorPage{
    elements={
        // PAP1715600502137
        prescriptionId: () => cy.get('.form-control'),
        searchButton: () => cy.get('.btn.btn-success'),
        OtpRequest: () => cy.get('.dashboard_Rightpart-Patient_List__Inner'),
        otpField: () => cy.get('#enterOtp'),
        verifyOtpButton: () => cy.get('.btn.btn-success'),
        qtyDropdown: () => cy.get('.pr-2 > .form-control'),
        qtySelect: '.mt-5 .ng-star-inserted',
        calculateButton: () => cy.get('.btn.btn-success'),
        //Dispense details
        invoiceNumber: () =>cy.get('[maxlength="50"]'),
        invoiceAmt: () =>cy.get('.fnt-size16px.ng-star-inserted'),
        storeName: 'select.ng-pristine',
        dispenseButton: () => cy.get('.btn.btn-success'),
        goToHomeButton: () => cy.get('.pl-2 > .btn')

    }

    otpRequest(){
        this.elements.prescriptionId().type('PAP1715596761000').wait(2000)
        this.elements.searchButton().click().wait(2000)
        this.elements.OtpRequest().click().wait(2000)  
    }

    otpFill(otp){
        // this.elements.otpField().type(otp).wait(2000)
        this.elements.verifyOtpButton().click().wait(2000)
        cy.get('select').select(1).wait(2000) 
        this.elements.calculateButton().click().wait(2000)    
    }

    dispenseDetails(){
        this.elements.invoiceNumber().type('PAP1137')
        this.elements.invoiceAmt().type('2137')
        cy.get( this.elements.storeName).select(1).wait(2000)
        this.elements.dispenseButton().click().wait(2000)
        this.elements.goToHomeButton().click()
        
    }

}

module.exports = new storeOperatorPage();