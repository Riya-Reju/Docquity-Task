import {
  docCareloginPage as lgP,
  patientList as pL,
  transcriptionPage as tsP,
  transcriptionPopfRfPage as PurchaseProof
} from "../../../pages/pages";

before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("thailandApproverEmailId"))
  lgP.typePassword(Cypress.env("thailandApproverPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/approval/pending')

});

const patientListChangeStatusTH = () => {
  it("Change Patient Status", async function () {
    tsP.slectPharma()
    pL.clickPatientListFromSidebar()
    pL.patientOnHold()
    pL.patientWithdraw()
    pL.patientDeceased()
  })
}
const patientListPoPTH = () => {
  it("Thailand flow for Proof of Purchase", function () {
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
}

describe("Patient List TH", () => {
  patientListChangeStatusTH()
  patientListPoPTH()
})


module.exports = {
  patientListPoPTH: patientListPoPTH,
  patientListChangeStatusTH: patientListChangeStatusTH
};
