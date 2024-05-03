import {loginPage as lgP} from  "../../pages/pages";

describe("OAZ Chatbot", () => {
  
    it("Verify a new patient is able to Register", function () {
      cy.visit(Cypress.env("papUrl"));
      cy.pause()
      cy.visit(Cypress.env("newPapUrl"));
    //   lgP.typeEmailId(Cypress.env("userEmail"))
      
    });
  });