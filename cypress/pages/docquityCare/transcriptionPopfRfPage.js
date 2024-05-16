import {generateRandomString, generatePhoneNumber} from '../../utils/index';
class transcriptionPopfRfPage{
    elements={
viewButton: () => cy.get(':nth-child(1) > .row > :nth-child(6) > span.ng-star-inserted > .fontSize-12 > .d-inline-flex'),
        //Create order
        typeOfFormDropdown: () => cy.get(':nth-child(1) > .form-group > .form-control'),
        typeOfForm: () => cy.get('[ng-reflect-value="Redemption Form"]'),
        purchaseId: () => cy.get(':nth-child(2) > .form-group > .form-control'),
        invoiceDateCalendar: () => cy.get(':nth-child(4) > .form-group > .calendar-field > .ng-untouched > .p-calendar > .form-control'),
        invoiceDate: () => cy.get('.p-datepicker-today > .ng-tns-c64-21'),
        orderFormUploadButton: ':nth-child(6) > .form-group > :nth-child(2) > .form-control > .border',
        HCPformUpload: ':nth-child(7) > .form-group > :nth-child(2) > .form-control > .border',
        noOfTransaction: () => cy.get(':nth-child(9) > .form-group > .form-control'),
        patientAppointmentDateCalendar: () => cy.get('.border-0 > .form-control'),
        patientAppointmentdate: () => cy.get('.p-datepicker-today > .ng-tns-c64-22'),

        //Add drug
        drugName:'#inputdrug',
        purchaseQty: () => cy.get('input[formcontrolname="quantity"]'),
        boxSize: () => cy.get('input[formcontrolname="boxSize"]'),
        addDrugButton: () =>  cy.get('.ng-star-inserted.ng-dirty > :nth-child(1) > .text-right > .btn'),
// add Dcotor

doctorId: () => cy.get('.w-100 > .ng-tns-c67-23'),
doctorDropdown: () => cy.get('.p-autocomplete-item > .mb-1'),

    }

    redemptionForm(){
        this.elements.typeOfFormDropdown().select('REDEMPTION_FORM').wait(1000) 
    }
    createOrder(){   
        // this.elements.typeOfForm().click().wait(1000)
        this.elements.purchaseId().type('xyzz')
        this.elements.invoiceDateCalendar().click().wait(1000)
        this.elements.invoiceDate().click()
        this.elements.noOfTransaction().type('2')
        this.elements.patientAppointmentDateCalendar().click().wait(1000)
        this.elements.patientAppointmentdate().click().wait(1000)
        // orderFormUploadButton  HCPformUpload
        cy.singleFileUpload(this.elements.orderFormUploadButton).wait(2000)
        cy.singleFileUpload(this.elements.HCPformUpload).wait(2000)
    }

    addDrug(){
        cy.get('.investigations > .fnt-size16px').invoke('text').then((text) => {
                const name = text.trim().split(/\s|\(|\)/)
                 cy.log('Text of the second div:', text.trim(), name[0]);
             cy.get(this.elements.drugName).type(name[0])
             cy.dynamicDropDown('ul[role="listbox"]', name[0])
             this.elements.purchaseQty().type("2")
             this.elements.boxSize().type("1")
             this.elements.addDrugButton().click()
    });
}


addDoctorMrn(){
    this.elements.doctorId().type('2368').wait(1000)
    this.elements.doctorDropdown().click().wait(1000)
}
}

module.exports = new transcriptionPopfRfPage();