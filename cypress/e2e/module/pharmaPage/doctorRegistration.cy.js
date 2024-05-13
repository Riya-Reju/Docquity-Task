import { pharmaPage, doctorSignupPage } from "../../../pages/pages";
import {generateRandomData} from "../../../utils/index";

describe("Doctor registration", () => {
  before(() => {
    // cy.fixture("").then((data) => {
    //   data = data;
    // });
  });

  it("Verify user is able to sign-up as a doctor", () => {
    const { firstName, lastName, email } = generateRandomData();
    cy.visit(Cypress.env("pharmaPageUrlTH"));
    pharmaPage.clickSignUpAsDoctorBtn();
    doctorSignupPage.clikOnEmailIdRadioButton();
    doctorSignupPage.typeDoctorEmailId(email);
    cy.wait(2000);
    doctorSignupPage.clickOnVerifyButton();
    doctorSignupPage.typeOtp();
    // dataBaseQueryForThiland()
    // doctorSignupPage.enterOtp(2344); 
  });
});
