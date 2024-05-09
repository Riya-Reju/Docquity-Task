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

import 'cypress-fill-command'

Cypress.Commands.add('singleFileUpload', (element) => {
    cy.get(element).selectFile("cypress/fixtures/image.png", {
        force: true,
      });
});

Cypress.Commands.add('dynamicDropDown',(element, searchText)=>{
  return cy.get(element).each(($el, index, $list) => {
    const text = $el.text();
    cy.log(element,searchText,text, $el)
    if (text.includes(searchText)) {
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

Cypress.Commands.add("staticDropdown", (element, text)=>{
  return cy.get(element).select(text);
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