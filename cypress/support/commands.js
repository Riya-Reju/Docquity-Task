import 'cypress-fill-command'
import 'cypress-file-upload';


Cypress.Commands.add('singleFileUpload', (element) => {
    cy.get(element).selectFile("cypress/fixtures/image.png", {
        force: true,
      });
});

Cypress.Commands.add('dynamicDropDown1',(element, searchText)=>{
  return cy.get(element).each(($el, index, $list) => {
    const text = $el.text();
    cy.log(element,searchText,text, $el)
    if (text.includes(searchText)) {
      cy.wrap($el).click({force:true});
    } else {
      cy.log("searchText not found");
    }
  });
})

Cypress.Commands.add('dynamicDropDown', (element, searchText) => {
  return cy.get(element).then($dropdown => {
    // Visibility Check (Optional, but recommended)
    if (!$dropdown.is(':visible')) {
      // Handle hidden dropdown (wait, trigger visibility, etc.)
      cy.log(`${element} is hidden. Add logic to make it visible.`);
      // Example (if visibility depends on an action):
      // cy.get(triggerButton).click(); // Assuming a button triggers visibility
    }

    return cy.wrap($dropdown)
      .find(`li:contains("${searchText}")`) // More precise locator with `:contains()`
      .click({ force: true }); // Force click even if hidden or overlapped
      // .should('be.visible') // Assert visibility before clicking
  });
});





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