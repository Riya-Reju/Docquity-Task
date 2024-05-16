const { defineConfig } = require("cypress");
const { db } = require("./dbConfig");

module.exports = defineConfig({
  projectId: "pcnwih",
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    charts: true,
    reportPageTitle: "custom-title",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    videoOnFailOnly: true,
    video: true,
  },
  env:{
    papUrl: "https://dev.docquityclinic.com/admin/login",
    newPapUrl: "https://dev.docquityclinic.com/admin",
    addPharmaUrl: "https://dev.docquityclinic.com/admin/pharma/view",
    chatbotUrl: "https://dev.docquitycare.com/patient/PHM177?pap=27&country=TH",
    userEmail: "admin@docquity.com",
    userPassword: "test@123",
    dummyUrl: "https://rahulshettyacademy.com/AutomationPractice/",
    docquityCareUrl: "https://dev.docquitycare.com/",
    approverEmailId: "hirak_approver@yopmail.com",
    approverPassword: "Docquitycare",
    supervisorEmailId: "hirak_supervisor@yopmail.com",
    supervisorPassword: "Docquitycare",
    pharmaPageUrlTH: "https://dev.docquitycare.com/pharma/Nova/TH?code=PHM408",
    pharmaPageUrlPH: "https://dev.docquitycare.com/pharma/iNOV?code=PHM11",
    thailandApproverEmailId: "riya_approver@yopmail.com",
    thailandApproverPassword: "Docquity@care",
    thailandSupervisorEmailId: "devth_super@yopmail.com",
    thailandSupervisorPassword: "Docquitycare",
    pharmaPageUrl: "https://dev.docquitycare.com/pharma/Nova/TH?code=PHM408",
    storeOperatorEmailIdPH: "hirak_store@yopmail.com",
    storeOperatorPasswordPH: "Docquitycare",
    storeOperatorEmailIdTH: "riya_store@yopmail.com",
    storeOperatorPasswordTH: "Docquitycare",
    supervisorPrescriptionUrl: "https://dev.docquitycare.com/supervisor/program/",
  },
  e2e: {
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      on("task", {
        dataBaseThiland(query) {
          if (typeof query !== "string") {
            query = String(query);
          }
          return db.any(query);
        },
      });
    },
    specPattern: "cypress/e2e/**/*cy.js",
    defaultCommandTimeout: 8000,
    viewportHeight: 1080,
    viewportWidth: 1360,
    // testIsolation: false
  },
});
