import {docCareloginPage as lgP, addDoctorThailandPage as adP,  transcriptionPage as tsP} from  "../../../pages/pages";

describe("DocquityCare Login", () => {
    let data;
    before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    cy.visit(Cypress.env("docquityCareUrl"))
    lgP.clickCountryDropdown()
    lgP.typeEmailId(Cypress.env("thailandApproverEmailId"))
    lgP.typePassword(Cypress.env("thailandApproverPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/approval/pending')
    
  });

      
it("Add Doctor ", async function () {
    tsP.slectPharma()
    adP.clickAddDcotorFromSidebar()
    adP.fillDetails()
    })


})


