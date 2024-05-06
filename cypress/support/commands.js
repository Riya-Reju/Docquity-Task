// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
Cypress.Commands.add('singleFileUpload', () => {
    cy.get('input[type="file"]').selectFile("cypress/fixtures/image.png", {
        force: true,
      });
});

Cypress.Commands.add('dynamicDropDown',(element, searchText)=>{
  return cy.get(element).each(($el, index, $list) => {
    if ($el.text() === searchText) {
      cy.wrap($el).click();
    } else {
      cy.log("searchText not found");
    }
  });
})

// Login by pass for the testing

Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test
  return false
})

//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })