import {loginPage as lgP, 
    managePharmaPage as mpP,
    addResourcesPopUp as addRes
} from  "../../../pages/pages";
describe("Manage Pharma", () => {   
    beforeEach(() => {
        cy.setCookie('country', 'TH')
        cy.visit(Cypress.env("papUrl"))
        cy.clearCookie('country');
        cy.get('select').select('Philippines')
        lgP.typeEmailId(Cypress.env("userEmail"))
        lgP.typePassword(Cypress.env("userPassword"))
        lgP.clickLoginButton()
        cy.url().should('include', '/admin/dashboard')
      
    });
    it("New Pharma Creation ", function () {
        mpP.clickManagePharmaSideBar()
        mpP.clickOnCreatePharamaButton()
        cy.url().should('include', Cypress.env("addPharmaUrl"))
        const name = mpP.writePharmaName()
        // mpP.writePrivacyPolicy()
        // mpP.clickAddLogo()
//         addRes.clickAddResource()
// addRes.clickAddThumnail()
// addRes.clickUploadResource()
// addRes.clickAddResourceSubmitButton()
     
    })
  });

