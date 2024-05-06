import {loginPage as lgP, manageDoctorsPage as mgD} from  "../../pages/pages";

describe("Manage Doctors", () => {
    // beforeEach(() => {
    //     // run these tests as if in a desktop
    //     // browser with a 720p monitor
    //     cy.viewport(1280, 720)
    //   })

    it("Verify Doctor", function () {
        // cy.setCookie('country', 'TH')
        // cy.visit(Cypress.env("papUrl"))
        // cy.clearCookie('country');
        // cy.get('select').select('Philippines')
        // lgP.typeEmailId(Cypress.env("userEmail"))
        // lgP.typePassword(Cypress.env("userPassword"))
        // lgP.clickLoginButton()
        // cy.url().should('include', '/admin/dashboard')
        mgD.clickManageDoctorSideBar()
        mgD.clickOnThreeDots()
        mgD.clickEditButtonFromDropdown()
        mgD.getPrcNumberText()
        mgD.clickOnThreeDots()
        mgD.clickVerifyButtonFromDropdown()
    });

    it("Reject Doctor", function(){
      mgD.clickManageDoctorSideBar()
      mgD.clickOnThreeDots()
    })
  });