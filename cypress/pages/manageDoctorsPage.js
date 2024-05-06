class manageDoctorPage{
    elements={
        manageDoctorSideBar: () => cy.get('aside.sideMenu').find('a.sideMenu__link').contains('Manage Doctors'),
        
        // using nth child as its a table and the columns are fixed
        actionThreeDots: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10)'),
        dropdownMenuVerifyButton: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10) .dropdown-item.verifyDoctor'),
        dropdownMenuRejectButton: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10) .dropdown-item.rejectDoctor'),
        dropdownEditButton: () => cy.get('#commonListing > :nth-child(1) > :nth-child(10) .dropdown-item').contains('View or Edit Details'),
        prcNumberTextField: () => cy.get('#prcNumber'),
        emailIdText: () => cy.get(':nth-child(1) > .text-break'),
        phoneNumberText: () => cy.get(':nth-child(6) > p'),
        editButtonForDoctorProfessionalDetails: () => cy.get('.updateDetailsEditButton'),
        manageDoctorsFromBreadCrumbs: () => cy.get('.breadcrumb-item').contains("Manage Doctors"),
        verifiedTab: () => cy.get('#pills-verified-tab')
         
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

    clickVerifiedTab(){
        this.elements.verifiedTab().click()
    }

    getPrcNumberText(){
        this.elements.prcNumberTextField().invoke('val').then(prcNumber => {
            if (!prcNumber) {
                // If the input field is empty, add a random value
                const randomValue = Math.random().toString(36).substring(7); // Generate a random string
                this.elements.prcNumberTextField().type(randomValue);
                this.elements.editButtonForDoctorProfessionalDetails();
                this.elements.manageDoctorsFromBreadCrumbs().click()
            } else {
                // If the PRC number field is not empty
                this.elements.manageDoctorsFromBreadCrumbs().click()
            }
        });
    }

    getEmailId(){
        this.elements.emailIdText().invoke('val')
    }

    getPhoneNumber(){
        this.elements.phoneNumberText().invoke('val')
    }


    
}

module.exports = new manageDoctorPage();
