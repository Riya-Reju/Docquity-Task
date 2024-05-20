// import {
//   docCareloginPage as lgP,
//   transcriptionPage as tsP,
//   pharmaPage as pCB,
// } from "../../pages/pages";

// let chatbotData, userData, prescriptionId;

// beforeEach(() => {
//   cy.fixture("./pharmaPage/userDataForPH").then((userData) => {
//     userData = userData;
//   });

//   cy.fixture("./pharmaPage/priscriptionPH").then((prescriptionId) => {
//     prescriptionId = prescriptionId.id;
//   });

//   cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as(
//     "patchPatientProfile"
//   );

//   cy.fixture("./pharmaPage/chatbotDataForPH").then((chatbotdata) => {
//     chatbotData = chatbotdata;
//   });
// });

// describe("Approver DocquityCare", () => {
//   it("Patientchatbot", () => {
//     pCB.phChatbotFill(chatbotData);
//   });

//   it("Approver Accpect ", () => {
//     lgP.loginPH();
//     cy.log(userData.firstName);
//   });
// });

import {
  docCareloginPage as lgP,
  transcriptionPage as tsP,
  pharmaPage as pCB,
} from "../../pages/pages";

let chatbotData, userData, prescriptionId;

describe("Approver DocquityCare", () => {
  beforeEach(() => {
    cy.fixture("./pharmaPage/userDataForPH", { cache: false }).then(
      (userDataFixture) => {
        userData = userDataFixture;
      }
    );

    cy.fixture("./pharmaPage/priscriptionPH").then((prescriptionIdFixture) => {
      prescriptionId = prescriptionIdFixture.id;
    });

    cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as(
      "patchPatientProfile"
    );

    cy.fixture("./pharmaPage/chatbotDataForPH").then((chatbotDataFixture) => {
      chatbotData = chatbotDataFixture;
    });
  });
  it("Patientchatbot", () => {
    pCB.phChatbotFill(chatbotData);
    cy.reload();
  });

  it("Approver Accept ", () => {
    lgP.loginPH();
    cy.wait(5000);
    cy.readFile("cypress/fixtures/pharmaPage/userDataForPH.json").then((data)=>{
      cy.log(data.firstName);
    })
    cy.log(userData.firstName);
    // cy.fixture("./pharmaPage/userDataForPH", { cache: false }).then(
    //   (userDataFixture) => {
    //    let data = userDataFixture;
    //   }
    // );
  });
});




