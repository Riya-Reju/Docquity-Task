import {
  docCareloginPage as lgP,
  patientList as pL,
  transcriptionPage as tsP
} from "../../../pages/pages";


before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("approverEmailId"))
  lgP.typePassword(Cypress.env("approverPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/approval/pending')

});

const patientListChangeStatusPH = () => {
  it("Change Patient Status", function () {
    tsP.slectPharma()
    pL.clickPatientListFromSidebar()
    pL.patientOnHold()
    pL.patientWithdraw()
    pL.patientDeceased()
  })
}

describe("Patient List PH", () => {
  patientListChangeStatusPH()
})


module.exports = {
  patientListChangeStatusPH: patientListChangeStatusPH
};
