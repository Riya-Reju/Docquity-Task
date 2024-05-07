class rejectDoctorPage{
    elements={
        emailFromRejectedTable: () => cy.get('#rejectedDoctors > :nth-child(1) > :nth-child(4)'),
        rejectedTab: () => cy.get('#pills-rejected-tab'),
    }

    clickRejectedTab(){
        this.elements.rejectedTab().click().wait(4000)
    } 
    
     matchEmailForRejection(rejectEmail) {
         this.elements.emailFromRejectedTable().invoke('text').then((text) => {
            expect(text.trim()).to.equal(rejectEmail)
        });
    }
}
module.exports = new rejectDoctorPage();