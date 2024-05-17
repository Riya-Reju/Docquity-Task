import {
  docCareloginPage as lgP,
  transcriptionPage as tsP,
} from "../../../pages/pages";

let data;

const rejectTestPH = () => {
  it("Approver Reject ", function () {
    tsP.slectPharma()
    // const name = await tsP.verifyDetailsFromPending()
    tsP.clickPendingVeiwDetail()
    tsP.approverRejectPatientDetails()
    tsP.clickBackButton()
    tsP.verifyRejectedDetails(data.firstName + " " + data.lastName)
  })
}

// it("Approver On-Hold ", async function () {
//     tsP.slectPharma()
//     const name = await tsP.verifyDetailsFromPending()
//     tsP.clickPendingVeiwDetail()
//     tsP.onHoldThePatient()
//     tsP.clickBackButton()
//     tsP.verifyOnHoldDetails(name)
//     })

describe("Approver DocquityCare", () => {
  before(() => {
    cy.fixture("./pharmaPage/userDataForPH").then((chatbotData) => {
      data = chatbotData
    });
    lgP.loginPH()
  });
  rejectTestPH()
});

module.exports = {
  rejectTestPH: rejectTestPH
};




