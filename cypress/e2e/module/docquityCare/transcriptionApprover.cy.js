import {
  docCareloginPage as lgP,
  transcriptionPage as tsP,
} from "../../../pages/pages";

const ApproverTest = () => {
  it("Approver Accept ", async function () {
    tsP.slectPharma();
    const name = await tsP.verifyDetailsFromPending();
    tsP.clickPendingVeiwDetail();
    tsP.addDrug();
    tsP.addDoctorMrn();
    tsP.verifyPrescriptionDate();
    tsP.approvePatientDetails();
    tsP.clickBackButton();
    tsP.verifyApprovedDetails(name);
  });
};
describe("Approver DocquityCare", () => {
  let data;
  before(() => {
    cy.fixture("login").then((countries) => {
      data = countries.countries;
    });
    cy.visit(Cypress.env("docquityCareUrl"));
    lgP.clickCountryDropdown();
    lgP.typeEmailId(Cypress.env("approverEmailId"));
    lgP.typePassword(Cypress.env("approverPassword"));
    lgP.clickLoginButton();
    cy.url().should("include", "/approval/pending");
  });
  ApproverTest();
});

module.exports = {
  ApproverTest: ApproverTest,
};

// it("Approver Reject ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.approverRejectPatientDetails()
//     tsP.clickBackButton()
//     tsP.verifyRejectedDetails(name)
//     })

// it("Approver On-Hold ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.onHoldThePatient()
//     tsP.clickBackButton()
//     tsP.verifyOnHoldDetails(name)
//     })
