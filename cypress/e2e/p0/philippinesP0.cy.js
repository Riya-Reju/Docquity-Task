// const phChatbotTest = require('../module/pharmaPage/patientChatbotPH.cy.js');
import {registerNewPatientOnPH as phChatbotTest} from '../module/pharmaPage/patientChatbotPH.cy.js'
const phApproverTest = require("../module/docquityCare/transcriptionApproverAcceptPH.cy.js")
const phApproverRejectTest = require("../module/docquityCare/transcriptionApproverRejectPH.cy.js")
const acceptSupervisor = require("../module/docquityCare/transcriptionSupervisorPH.cy.js")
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

describe("Philippines Test Suit:", () => {
    it("Chatbot ->  Approver( reject ) -> Supervisor( approve)",()=>{
        phApproverRejectTest.rejectTestPH();
        phChatbotTest.registerNewPatientOnPH();
        // phApproverTest.approverTestPH();
        // acceptSupervisor.acceptSupervisor()
    })
    it("Chatbot ->  Approver( approve ) -> Supervisor( approve)",()=>{
        phChatbotTest.registerNewPatientOnPH();
        phApproverTest.approverTestPH();
        // phApproverTest.approverTestPH();
        // acceptSupervisor.acceptSupervisor()
    })
   

});

