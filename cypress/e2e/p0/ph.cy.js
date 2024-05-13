const phChatbotTest = require('../module/pharmaPage/patientChatbotPH.cy');

describe("Philippine p0 flow", () => {
    it("Chatbot ->  Approver ( accept ) -> Supervisor  ( reject)",()=>{
        phChatbotTest.registerNewPatientOnPH();
    })
});