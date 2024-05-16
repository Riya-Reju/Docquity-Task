// const phChatbotTest = require('../module/pharmaPage/patientChatbotPH.cy.js');
const phApproverTest = require("../module/docquityCare/transcriptionApproverPH.cy.js")
// const thChatbotTest = require("../module/pharmaPage/patientChatbotTH.cy.js");


describe("Philippine p0 flow", () => {
    it("Chatbot ->  Approver( approve ) -> Supervisor( approve)",()=>{
        // phChatbotTest.registerNewPatientOnPH();
        phApproverTest.approverTestPH();
        // thChatbotTest.registerNewPatientOnTH();
    })
});
