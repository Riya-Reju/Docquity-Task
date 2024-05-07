class approveDoctorPage{
    elements ={
        verifiedTab: () => cy.get('#pills-verified-tab'),
        filterIcon: () => cy.get('.icon-filter'),
        verifiedEmailField: () => cy.get('#emailVerify', { timeout: 10000 }),
        verifyFilterApplyButton : () => cy.get('#verifiedDoctorFilter .adminFilter__action button.btn-danger').contains('Apply').should('be.visible'),
        emailFromVerifiedTable: () => cy.get('#verifiedDoctors > :nth-child(1) > :nth-child(4)'),
        
    }

    clickVerifiedTab(){
        this.elements.verifiedTab().click()
    }

    writeVerifiedEmail(email){
        this.elements.filterIcon().click().wait(2000)
        this.elements.verifiedEmailField().type(email)
    }

    clickApproveEmailApplyButton(){
        this.elements.verifyFilterApplyButton().click().wait(2000)
    }
    
     matchEmailForApproval(approvedEmail) {
         this.elements.emailFromVerifiedTable().invoke('text').then((text) => {
            expect(text.trim()).to.equal(approvedEmail)
        });
    }
}
module.exports = new approveDoctorPage();