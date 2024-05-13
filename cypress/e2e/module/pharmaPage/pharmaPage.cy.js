import { pharmaPage, privacyPolicyPage } from "../../../pages/pages";

describe("Verify pharma page", () => {
  let data;
  before(() => {
    cy.fixture("").then((data) => {
      data = data;
    });
  });
  beforeEach(() => {
    cy.visit(Cypress.env("pharmaPageUrlTH"));
  });

  it("Verify the navbar content", () => {
    pharmaPage.verifyProgramTabIsVisible();
    pharmaPage.verifyPrivacyPolicyTabIsVisible();
    pharmaPage.verifySignUpAsDoctorBtnIsVisible();
    pharmaPage.clickOnLanguageDropdown();
    pharmaPage.clickOnThaiFromLanguageDropdown();
    pharmaPage.clickOnProgramTab();
  });

  it("Verify the privacy policy", () => {
    pharmaPage.clickOnPrivacyPolicyTab();
    privacyPolicyPage.verifyPrivacyPolicyTitleIsVisible();
  });
});
