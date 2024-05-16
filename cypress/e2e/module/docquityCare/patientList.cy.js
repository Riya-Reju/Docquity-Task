import {docCareloginPage as lgP, 
  patientList as pL,  
  transcriptionPage as tsP,
  transcriptionPopfRfPage as PurchaseProof} from  "../../../pages/pages";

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
    // lgP.typeEmailId(Cypress.env("approverEmailId"))
    // lgP.typePassword(Cypress.env("approverPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/approval/pending')
    
  });

      
// it("Change Patient Status", async function () {
//     tsP.slectPharma()
//     pL.clickPatientListFromSidebar()
//     pL.patientOnHold()
//     pL.patientWithdraw()
//     pL.patientDeceased()
//     })


    it("Thailand flow for Proof of Purchase", async function () {
      tsP.slectPharma()
      pL.clickPatientListFromSidebar()
      pL.createOrderPopUp()
      // To select Redemption form
      PurchaseProof.redemptionForm()
      // Direct Proof of purchase
      PurchaseProof.createOrder()
      PurchaseProof.addDrug()
      PurchaseProof.addDoctorMrn()
      tsP.approvePatientDetails()
      })



})


