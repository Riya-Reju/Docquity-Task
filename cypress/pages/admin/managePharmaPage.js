import {generateRandomString} from '../../utils/index';
class managePharmaPage{
    elements={
        managePharmaSideBar: () => cy.get('aside.sideMenu').find('a.sideMenu__link').contains('Manage Pharmaceutical'),
        createPharmaButton: () => cy.get('.adminPageTitle .adminPageTitle__right .btn.btn-success').contains('Create Pharma'),
        addPharmaName: () => cy.get('#pharmaName'),
        addPrivacyPolicy: () =>cy.get('#cke_1_contents > .cke_wysiwyg_frame'),
        addDoctorConsent: () => cy.get('#cke_description-doctor-consent .cke_editable'),
        submitButton: () => cy.get('#submitActive').should('not.be.disabled'),
        addLogo: () => cy.get('#uploadImage'),
        pharmaNameVerify: () => cy.get(':nth-child(1) > :nth-child(2) > .pharmaListRow')
       
    }


    clickAddLogo(){
        cy.singleFileUpload('#uploadImage') 
    }

    clickManagePharmaSideBar(){
        this.elements.managePharmaSideBar().click()
    }

    clickOnCreatePharamaButton(){
        this.elements.createPharmaButton().click()
    }

    writePharmaName(){
        const name = generateRandomString()
        this.elements.addPharmaName().type(name)
        return name
    }

    writePrivacyPolicy(){
        this.elements.addPrivacyPolicy().type(generateRandomString()).should('have.value')
}

    clickSubmitButton(){
        this.elements.submitButton().click() 
    }

    matchNewPharmaName(nameAdded) {
        this.elements.pharmaNameVerify().invoke('text').then((text) => {
           expect(text.trim()).to.equal(nameAdded)
       });
   }
}
module.exports = new managePharmaPage();