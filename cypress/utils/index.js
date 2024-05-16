import { faker } from '@faker-js/faker';

/// <reference types="cypress"/>

const generateRandomNumber = (number) => {
  return Math.floor(100000 + Math.random() * number);
};

const generatePhoneNumber = (digits) => {
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits) - 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const generateRandomString = () => {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const length = 10; // You can adjust the length as needed
  let randomString = '';
  for (let i = 0; i < length; i++) {
    randomString += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  }
  return randomString;
}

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

export { generateRandomNumber, dataBaseQueryForThiland, generateRandomData, generateRandomString, generatePhoneNumber };
