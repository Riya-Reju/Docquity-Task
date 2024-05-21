class transcriptionPage {
  elements = {
    pharmaDropdown: () => cy.get(".p-dropdown-label"),
    slectPharma: () => cy.get('[ng-reflect-label="iNOVA"] > .p-dropdown-item'),
    scrollBody: () => cy.get(".p-datatable-scrollable-body"),

    pendingViewDetailButton: () =>
      cy
        .get(":nth-child(1) > :nth-child(7) > .ng-star-inserted > .btn")
        .contains("View Detail"),
    statusInPendingTable: () =>
      cy.get(".p-datatable-tbody > :nth-child(1) > :nth-child(6)"),
    nameInPendingTable: () =>
      cy.get(".p-datatable-tbody > :nth-child(1) > :nth-child(3) > span"),

    verifiedTab: () =>
      cy.get(
        ".row.h-100 > :nth-child(1) > :nth-child(1) > :nth-child(1) > .fnt-size14px > :nth-child(2)"
      ),
    viewDetailsVerifiedTable: () =>
      cy.get(":nth-child(1) > :nth-child(7) > .ng-star-inserted > .btn"),
    approvedTab: () =>
      cy.get(
        ".row.h-100 > :nth-child(1) > :nth-child(1) > :nth-child(1) > .fnt-size14px > :nth-child(3)"
      ),
    remarkField: () => cy.get("form.ng-pristine > .form-control"),
    saveRemarkButton: () =>
      cy.get("form.ng-dirty > .text-right > .btn").contains("Save"),
    approveButton: () =>
      cy
        .get(".d-flex.mt-3.ng-star-inserted > .text-right > .btn-success")
        .contains("Approve Patient"),
    backButton: () =>
      cy.get(".row > :nth-child(1) > .cursor-pointer").contains("Back"),
    rejectedTab: () =>
      cy.get(
        ".row.h-100 > :nth-child(1) > :nth-child(1) > :nth-child(1) > .fnt-size14px > :nth-child(4)"
      ),
    rejectedNameFromRejectedTable: () =>
      cy.get(".p-datatable-tbody > :nth-child(1) > :nth-child(3) > span"),
    rejectButton: () => cy.get(":nth-child(1) > .btn").contains("Reject"),
    rejectCheckBoxReason: () => cy.get(".custom-control-label > .fnt-size14px"),
    approverRejectCheckBox: () =>
      cy.get('input[type="checkbox"][id="checkbox_other"]'),
    rejectReasonTextArea: () => cy.get(".pl-4 > .pr-4"),
    rejectReasonSubmitButton: () =>
      cy.get(".d-flex > .btn-success").contains("Submit"),
    verifiedName: () =>
      cy.get(".p-datatable-tbody > :nth-child(1) > :nth-child(3) > span"),
    nameFromDetailPage: () =>
      cy.get(
        ":nth-child(7) > :nth-child(1) > .d-flex > .patientIdCard__detail > :nth-child(1) > :nth-child(1) > :nth-child(2) > .fnt-size16px"
      ),
    nameFromDetailPageSupervisorTH: () =>
      cy.get(":nth-child(1) > :nth-child(2) > .fnt-size16px"),
    onHoldButton: () => cy.get(".btn-outline-secondary").contains("On-Hold"),
    onHoldReason: () => cy.get(".reasonOthertextarea "),
    onHoldSubmitButton: () => cy.get(".btn.btn-success").contains("Submit"),

    drugName: () => cy.get("#inputdrug"),
    strength: () => cy.get(".col-8 > .form-control"),
    strengthUnit: () => cy.get(".col-4 > .form-control"),
    formulation: () => cy.get(":nth-child(3) > .form-group > .form-control"),
    quantity: () => cy.get(":nth-child(1) > .col-3 > .form-control"),
    frequency: () => cy.get(".col-5 > .form-control"),
    frequencyDropdown: () => cy.get(".col-7 > .form-control"),
    duration: () => cy.get(".col-9 > .form-control"),
    durationDropdown: () =>
      cy.get(".form-group > .row > .col-3 > .form-control"),
    addDrugButton: () =>
      cy.get(".ng-star-inserted.ng-dirty > :nth-child(1) > .text-right > .btn"),

    presciptionDate: () => cy.get('input[placeholder="Please select Date"]'),
    validTillText: () =>
      cy.get(".col-5 > .row > :nth-child(1) > .form-control"),
    validTextDropdown: () =>
      cy.get(".col-5 > .row > :nth-child(2) > .form-control"),

    doctorsMrn: () => cy.get(".w-100 > .ng-tns-c67-10"),
    doctorsEmailId: () => cy.get('input[name="doctorEmail"]'),
  };

  slectPharma() {
    this.elements.pharmaDropdown().click().wait(1000);
    this.elements.slectPharma().click().wait(1000);
  }

  selectVerifiedTab(countryCode, patientName, prescriptionId) {
    cy.log(countryCode, patientName, prescriptionId);
    this.elements.verifiedTab().click().wait(1000);
    cy.visit(Cypress.env("supervisorPrescriptionUrl") + prescriptionId).wait(
      1000
    );
    // this.elements.viewDetailsVerifiedTable().click().wait(4000);
    if (countryCode === "TH") {
      this.elements
        .nameFromDetailPageSupervisorTH()
        .invoke("val")
        .then((text) => {
            cy.log(patientName)
        //   expect(text.trim().toLowerCase()).to.equal(patientName);
        });
    } else {
      this.elements
        .nameFromDetailPage()
        .invoke("val")
        .then((text) => {
            cy.log(patientName)
        //   expect(text.trim().toLowerCase()).to.equal(patientName);
        });
    }
  }

  async verifyDetailsFromFilled(countryCode) {
    let $value;
    this.elements.verifiedTab().click().wait(1000);
    this.elements.viewDetailsVerifiedTable().click().wait(4000); // Dynamic content pick
    if (countryCode === "TH") {
      $value = await this.elements.nameFromDetailPageSupervisorTH();
    } else {
      $value = await this.elements.nameFromDetailPage();
    }
    console.log("name value", $value.text());
    return $value.text();
    // ToDo
  }

  async verifyDetailsFromPending() {
    // this.elements.scrollBody().scrollTo('top')
    const $value = await this.elements.nameInPendingTable();
    console.log("name value", $value.text());
    return $value.text();
    // ToDo
  }

  clickPendingVeiwDetail() {
    this.elements.pendingViewDetailButton().click().wait(1000);
    this.elements.pendingViewDetailButton().click();
  }

  addDrug() {
    // let name;
    for (var i = 1; i < 3; i++) {
      cy.get(".investigations")
        .find("div")
        .eq(i)
        .invoke("text")
        .then((text) => {
          const name = text.trim().split(/\s|\(|\)/);
          cy.log("Text of the second div:", text.trim(), name[0]);
          cy.get("#inputdrug").type(name[0]);
          cy.dynamicDropDown('ul[role="listbox"]', name[0]);
          //  this.elements.strength().type('2')
          //  this.elements.strengthUnit().select('cc')
          //  this.elements.formulation().type('2')
          this.elements.quantity().type("2");
          this.elements.frequency().type("2");
          this.elements.frequencyDropdown().select("Times a Week");
          this.elements.duration().type("2");
          this.elements.durationDropdown().select("Month").wait(2000);
          this.elements.addDrugButton().click();
        });
    }
  }

  addDoctorMrn(countryCode) {
    if (countryCode === "TH") {
      cy.get(".w-100 > .ng-tns-c67-12").type("2580");
      cy.dynamicDropDown('ul[role="listbox"]', "2580");
      cy.wait(2000);
    } else {
      cy.get(".w-100 > .ng-tns-c67-10").type("hgvcfd786");
      cy.dynamicDropDown('ul[role="listbox"]', "hgvcfd786");
      cy.wait(2000);
      this.elements
        .doctorsEmailId()
        .invoke("val")
        .then((text) => {
          expect(text.trim().toLowerCase()).to.equal("ritik_doc@yopmail.com");
        });
    }
  }

  verifyPrescriptionDate() {
    this.elements
      .presciptionDate()
      .invoke("val")
      .then((dateValue) => {
        expect(dateValue.trim()).not.to.equal("");
      });
  }

  addRemark() {
    this.elements.remarkField().type("xyz");
    this.elements.saveRemarkButton().click();
  }

  approvePatientDetails() {
    this.elements.approveButton().click();
  }

  approverRejectPatientDetails() {
    this.elements.rejectButton().click().wait(1000);
    this.elements.approverRejectCheckBox().check({ force: true }).wait(1000);
    this.elements.rejectReasonTextArea().type("xyz");
    this.elements.rejectReasonSubmitButton().click();
  }

  onHoldThePatient() {
    this.elements.onHoldButton().click().wait(1000);
    this.elements.onHoldReason().type("xyz");
    this.elements.onHoldSubmitButton().click().wait(1000);
  }

  rejectPatientDetails() {
    this.elements.rejectButton().click().wait(1000);
    this.elements.rejectCheckBoxReason().check().wait(1000);
    this.elements.rejectReasonTextArea().type("xyz");
    this.elements.rejectReasonSubmitButton().click();
  }

  clickBackButton() {
    this.elements.backButton().click().wait(2000);
  }

  verifyApprovedDetailsApprover(nameVerified) {
    cy.log(nameVerified);
    this.elements.verifiedTab().click();
    this.elements
      .verifiedName()
      .invoke("text")
      .then((text) => {
        cy.log(text);
        expect(text.trim().toLowerCase()).to.equal(
          nameVerified.trim().toLowerCase()
        );
      });
  }

  verifyApprovedDetails(nameVerified) {
    this.elements.approvedTab().click();
    this.elements
      .verifiedName()
      .invoke("text")
      .then((text) => {
        cy.log(text);
        cy.log(nameVerified);
        // expect(text.trim().toLowerCase()).to.equal(
        //   nameVerified.trim().toLowerCase()
        // );
      });
    // verify details
  }

  verifyRejectedDetails(name) {
    this.elements.rejectedTab().click();
    this.elements
      .rejectedNameFromRejectedTable()
      .invoke("text")
      .then((text) => {
        expect(text.trim().toLowerCase()).to.equal(name.trim().toLowerCase());
      });

    // verify details
  }

  verifyOnHoldDetails(name) {
    this.elements
      .nameInPendingTable()
      .invoke("text")
      .then((text) => {
        expect(text.trim().toLowerCase()).to.equal(name.trim().toLowerCase());
      });
    this.elements
      .statusInPendingTable()
      .invoke("text")
      .then((statusText) => {
        expect(statusText.trim()).to.contain("On-Hold by DCPM");
      });
  }

getPatientPrescriptionId(){
  cy.wait(1000).then(() => {
    cy.url().then((url) => {
      const patientPrescriptionId = url.split("program/")[1];
      const jsonData = { id: patientPrescriptionId };
      cy.writeFile(
        "cypress/fixtures/pharmaPage/priscriptionPH.json",
        jsonData
      );
    });
  });
}

verifySupervisourUrl(){
  cy.url().should("include", "/supervisor/pending");
}
}

module.exports = new transcriptionPage();
