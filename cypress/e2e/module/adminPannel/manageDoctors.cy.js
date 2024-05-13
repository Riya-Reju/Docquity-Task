import {loginPage as lgP, 
  manageDoctorsPage as mgD, 
  rejectDoctorPage as rjD,
  approveDoctorPage as apD
} from  "../../../pages/pages";

describe("Manage Doctors", () => {

  before(() => {
    cy.setCookie('country', 'TH')
    cy.visit(Cypress.env("papUrl"))
    cy.clearCookie('country');
    cy.get('select').select('Philippines')
    lgP.typeEmailId(Cypress.env("userEmail"))
    lgP.typePassword(Cypress.env("userPassword"))
    lgP.clickLoginButton()
    cy.url().should('include', '/admin/dashboard')
    mgD.clickManageDoctorSideBar()
});

    it("Verify Doctor", async function () {
       const email = await mgD.getEmailFromNotVerifiedTable()
        mgD.clickOnThreeDots()
        mgD.clickEditButtonFromDropdown()
        mgD.getPrcNumberText()
        mgD.clickOnThreeDots()
        mgD.clickVerifyButtonFromDropdown()
        apD.clickVerifiedTab()
        apD.writeVerifiedEmail(email)
        apD.clickApproveEmailApplyButton()
        apD.matchEmailForApproval(email)
    });

    // it("Reject Doctor", async function(){
    //   mgD.clickManageDoctorSideBar()
    //   const email = await mgD.getEmailFromNotVerifiedTable()
    //   mgD.clickOnThreeDots()
    //   mgD.clickRejectButtonFromDropdown()
    //   mgD.writeRejectReason()
    //   rjD.clickRejectedTab()
    //   mgD.writeRejectEmail(email)
    //   mgD.clickRejectEmailApplyButton()
    //   rjD.matchEmailForRejection(email)
    // })
  });