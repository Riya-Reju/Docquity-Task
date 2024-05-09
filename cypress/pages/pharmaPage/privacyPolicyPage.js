class privacyPolicyPage {
  element = {
    privacyPolicyTitle: () => cy.contains("Privacy Policy"),
  };

  verifyPrivacyPolicyTitleIsVisible() {
    this.element.privacyPolicyTitle().should("be.visible");
  }
}
module.exports = new privacyPolicyPage();
