class manageDoctorPage{
    elements={
        manageDoctorSideBar: () => cy.get('aside.sideMenu').find('a.sideMenu__link').contains('Manage Doctors'),
        
        // using nth child as its a table and the columns are fixed
        actionThreeDots: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10)'),
        dropdownMenuVerifyButton: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10) .dropdown-item.verifyDoctor'),
        dropdownMenuRejectButton: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10) .dropdown-item.rejectDoctor'),
        dropdownEditButton: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10) .dropdown-item').contains('View or Edit Details'),
        prcNumberTextField: () => cy.get('#prcNumber'),
        emailIdFromManageDoctorPage: () => cy.get('#commonListing > :nth-child(1) > :nth-child(4)'),
        emailIdText: () => cy.get(':nth-child(1) > .text-break'),
        phoneNumberText: () => cy.get(':nth-child(6) > p'),
        editButtonForDoctorProfessionalDetails: () => cy.get('#professionalDetails .updateDetailsEditButton'),
        updateButtonForDoctorProfessionalDetails: () => cy.get('#updateProfessionalButton'),
        manageDoctorsFromBreadCrumbs: () => cy.get('.breadcrumb-item').contains("Manage Doctors"),
        
        
        rejectReasonTextArea: () => cy.get('#reject_reason'),
        rejectSubmitReason: () => cy.get('#rejectDoctorSubmitBtn'),
        filterIcon: () => cy.get('.icon-filter'),
        rejectEmailField: () => cy.get('#emailReject', { timeout: 10000 }),
        rejectFilterApplyButton : () => cy.get('#rejectedDoctorFilter .adminFilter__action button.btn-danger').contains('Apply').should('be.visible'),
        
         
    }

    clickManageDoctorSideBar(){
        this.elements.manageDoctorSideBar().click()
    }

    clickOnThreeDots(){
        this.elements.actionThreeDots().click()
    }

    clickVerifyButtonFromDropdown(){
        this.elements.dropdownMenuVerifyButton().click()
    }

    clickRejectButtonFromDropdown(){
        this.elements.dropdownMenuRejectButton().click()
    }

    clickEditButtonFromDropdown(){
        this.elements.dropdownEditButton().click()
    }

   

    getPrcNumberText(){
        this.elements.prcNumberTextField().invoke('val').then(prcNumber => {
            if (!prcNumber) {
                // If the input field is empty, add a random value
                this.elements.editButtonForDoctorProfessionalDetails().click();
                const randomValue = Math.random().toString(36).substring(7); // Generate a random string
                this.elements.prcNumberTextField().type(randomValue).wait(4000);
                this.elements.updateButtonForDoctorProfessionalDetails().should('not.have.class', 'disabledButton').contains('Update').click({force: true})
                this.elements.manageDoctorsFromBreadCrumbs().click()
            } else {
                // If the PRC number field is not empty
                this.elements.manageDoctorsFromBreadCrumbs().click()
            }
        });
    }

    writeRejectReason(){
        const randomValue = Math.random().toString(36).substring(7);
        this.elements.rejectReasonTextArea().type(randomValue)
        this.elements.rejectSubmitReason().click()
    }

    writeRejectEmail(email){
        this.elements.filterIcon().click().wait(2000)
        this.elements.rejectEmailField().type(email)
    }

    

    getEmailId(){
        this.elements.emailIdText().invoke('val')
    }

    getPhoneNumber(){
        this.elements.phoneNumberText().invoke('val')
    }

    async getEmailFromNotVerifiedTable() {
        const $value = await this.elements.emailIdFromManageDoctorPage();
        console.log("email value", $value.text())
        return $value.text();
    }

    clickRejectEmailApplyButton(){
        this.elements.rejectFilterApplyButton().click().wait(2000)
    }

   

    
}

module.exports = new manageDoctorPage();
