const phChatbotTest = require('../module/pharmaPage/patientChatbotPH.cy.js');
const phApproverTest = require("../module/docquityCare/transcriptionApproverPH.cy.js")
// const acceptSupervisor = require("../module/docquityCare/transcriptionSupervisorPH.cy.js")
// const thChatbotTest = require("../module/pharmaPage/patientChatbotTH.cy.js");

// describe("Philippines: ", ()=>{
    
 
    
//     describe("Chatbot ->  Approver( approve )", () => {
//         it("Chatbot ->  Approver( approve ) -> Supervisor( approve)",()=>{
//             phChatbotTest.registerNewPatientOnPH();
//             phApproverTest.approverTestPH("Approve");
//             // phApproverTest.rejectTestPH();
//             // acceptSupervisor.acceptSupervisor()
//         })
    
    
//     });
// })

describe("Chatbot ->  Approver( approve ) -> Supervisor( approve)", () => {
    it("Chatbot ->  Approver( approve ) -> Supervisor( approve)",()=>{
        phChatbotTest.registerNewPatientOnPH();
        phApproverTest.rejectTestPH("Reject");
        // phApproverTest.approverTestPH();
        // acceptSupervisor.acceptSupervisor()
    })
});

