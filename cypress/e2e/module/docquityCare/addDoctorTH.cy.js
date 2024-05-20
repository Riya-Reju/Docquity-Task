import { docCareloginPage as lgP, addDoctorThailandPage as adP, transcriptionPage as tsP } from "../../../pages/pages";

before(() => {
  cy.visit(Cypress.env("docquityCareUrl"))
  lgP.clickCountryDropdown()
  lgP.typeEmailId(Cypress.env("thailandApproverEmailId"))
  lgP.typePassword(Cypress.env("thailandApproverPassword"))
  lgP.clickLoginButton()
  cy.url().should('include', '/approval/pending')

});

const addDoctorTH = () => {
  it("Add Doctor ", async function () {
    tsP.slectPharma()
    adP.clickAddDcotorFromSidebar()
    adP.fillDetails()
  })
}

describe("Add Doctor TH", () => {
  addDoctorTH()
})


module.exports = {
  addDoctorTH: addDoctorTH
};

