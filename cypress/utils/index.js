import { faker } from '@faker-js/faker';

/// <reference types="cypress"/>

const generateRandomNumber = (number) => {
  return Math.floor(100000 + Math.random() * number);
};

const dataBaseQueryForThiland = (query, index, fieldName) => {
  return new Cypress.Promise((resolve, reject) => {
    cy.task("dataBaseThiland", query).then((fetchedOtp) => {
      if (fetchedOtp) {
        resolve(fetchedOtp[index][fieldName]);
      } else {
        cy.log("Error fetching OTP!");
        resolve(undefined);
      }
    });
  });
};

const generateRandomData = () => {
  const firstName = faker.name.firstName();
  const lastName = faker.name.lastName();
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${faker.internet.domainName()}`;
  return { firstName, lastName, email };
};

export { generateRandomNumber, dataBaseQueryForThiland, generateRandomData };
