import { docCareloginPage as lgP, addDoctorPage as adP, transcriptionPage as tsP } from "../../../pages/pages";

before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("thailandApproverEmailId"))
  lgP.typePassword(Cypress.env("thailandApproverPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/approval/pending')
});

const addDoctorPH = () => {
  it("Add Doctor ", function () {
    tsP.slectPharma()
    adP.clickAddDcotorFromSidebar()
    adP.fillDetails()
  })
}


describe("Add Doctor PH", () => {
  addDoctorPH()
})

module.exports = {
  addDoctorPH: addDoctorPH
};