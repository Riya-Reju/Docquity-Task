import {generateRandomString, generatePhoneNumber} from '../../utils/index';
class patientList{
    elements={
        patientListSidebar: () => cy.get('#sidebar a[ng-reflect-router-link="/approval/patient/list"]'),
        firstPatient: () => cy.get('.p-datatable-tbody > :nth-child(5) > :nth-child(1)'),
        contactDateCalendar: () => cy.get('.col-8 > dngx-date-form > .p-fluid > .form-control > .h-100 > .border-0'),
        contactDateThailand: () => cy.get('.p-datepicker-today > .ng-tns-c64-10'),
        contactDatePhilipines: () => cy.get('.p-datepicker-today > .ng-tns-c64-9'),
        patientStatus: () => cy.get('.ng-untouched > .form-control > .p-dropdown-label'),
        patientStatusDropdown: () => cy.get('.p-dropdown-items-wrapper'),
        patientDropdownOnHold: () => cy.get('[ng-reflect-label="On-Hold"] > .p-dropdown-item'),
        patientDropdownWithdrawn: () => cy.get('[ng-reflect-label="Withdrawn"] > .p-dropdown-item'),
        patientDropdownDeceased: () =>  cy.get('[ng-reflect-label="Deceased"] > .p-dropdown-item'),
        saveButton: () =>  cy.get('.btn.btn-success').contains('Save'),
        // not able to close
        successCloseButton: () => cy.get('.p-dialog-header-close-icon'),

    }

    clickPatientListFromSidebar(){
        this.elements.patientListSidebar().click().wait(1000)
        this.elements.firstPatient().click()
    }

    patientOnHold(){   
        this.elements.contactDateCalendar().click()
        // this.elements.contactDateThailand().click().wait(1000)
        this.elements.contactDatePhilipines().click().wait(1000)
        this.elements.patientStatus().click().wait(1000)
        this.elements.patientDropdownWithdrawn().click()
        this.elements.saveButton().click()
        this.elements.successCloseButton({force: true}).click().wait(1000)
    }

    patientWithdraw(){
        this.elements.patientStatus().click().wait(1000)
        this.elements.patientStatusDropdown().should('not.contain', 'On-Hold');
        this.elements.patientDropdownWithdrawn().click()
        this.elements.saveButton().click()
        this.elements.successCloseButton().click({force: true}).wait(1000)
    }

    patientDeceased(){
        this.elements.patientStatus().click().wait(1000)
        this.elements.patientStatusDropdown().should('not.contain', 'On-Hold');
        this.elements.patientStatusDropdown().should('not.contain', 'Withdrawn');
        this.elements.patientDropdownDeceased().click()
        this.elements.saveButton().click()
        this.elements.successCloseButton({force: true}).click()
    }

}

module.exports = new patientList();