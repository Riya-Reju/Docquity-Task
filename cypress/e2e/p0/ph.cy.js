// const phChatbotTest = require('../module/pharmaPage/patientChatbotPH.cy');
const approverTest = require('../module/docquityCare/transcriptionApprover.cy')

describe("Philippine p0 flow", () => {
    it("Chatbot ->  Approver ( accept ) -> Supervisor  ( reject)",()=>{
        approverTest.ApproverTest();
        // phChatbotTest.registerNewPatientOnPH();
    })
});