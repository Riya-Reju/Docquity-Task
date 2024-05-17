// import { beforeEach } from "mocha";
import {
    docCareloginPage as lgP,
    transcriptionPage as tsP,
    pharmaPage as pCB
} from "../../pages/pages";

let data,chatbotData;

describe("Approver DocquityCare", () => {

    beforeEach(() => {
        cy.fixture("./pharmaPage/userDataForPH").then((chatbotData) => {
            data = chatbotData
        });
        cy.fixture("./pharmaPage/priscriptionPH").then((prescriptionId) => {
            data.prescriptionId = prescriptionId.id
        });
        // Intercept the PATCH API call
        cy.intercept("PATCH", "/api/v1/consent/patient/*/profile").as(
            "patchPatientProfile"
        );

        cy.fixture("./pharmaPage/chatbotDataForPH").then((chatbotdata) => {
            chatbotData = chatbotdata;
          });
    });

    it("Patientchatbot", () => {
        pCB.phChatbotFill(chatbotData)
    })

    it("Approver Accpect ", () => {
        lgP.loginPH()
        cy.log(data.firstName);
        tsP.slectPharma();
        // const name = await tsP.verifyDetailsFromPending()
        tsP.clickPendingVeiwDetail();
        tsP.addDrug();
        tsP.addDoctorMrn();
        tsP.verifyPrescriptionDate();
        cy.wait(1000).then(() => {
            cy.url().then(url => {
                const patientPrescriptionId = url.split('program/')[1];
                const jsonData = { "id": patientPrescriptionId };
                cy.writeFile("cypress/fixtures/pharmaPage/priscriptionPH.json", jsonData);
            });
        });
        tsP.approvePatientDetails();
        tsP.clickBackButton();
        tsP.verifyApprovedDetailsApprover(data.firstName + " " + data.lastName)
    });

    it("SUpervisor Acceptance", () => {
        cy.visit(Cypress.env("docquityCareUrl"))
        lgP.clickCountryDropdown()
        lgP.typeEmailId(Cypress.env("supervisorEmailId"))
        lgP.typePassword(Cypress.env("supervisorPassword"))
        lgP.clickLoginButton()
        cy.url().should('include', '/supervisor/pending')

        tsP.slectPharma()
        // const name = await tsP.verifyDetailsFromFilled()
        tsP.selectVerifiedTab("PH", data.firstName + " " + data.lastName, data.prescriptionId)
        tsP.addRemark()
        tsP.approvePatientDetails()
        tsP.clickBackButton()
        tsP.verifyApprovedDetails(data.firstName + " " + data.lastName)
    })
});






