import { generateRandomString } from '../../utils/index';
class addResourcesPopUp {
    elements = {
        addResource: () => cy.get('label[for="addResource"]'),
        addThumbnailTitle: () => cy.get("#title"),
        submitThumbnailButton: () => cy.get("#cropButton").contains("Submit"),
        addResourceSubmitButton: () => cy.get("#submitBtn").contains("Add Resource")
    }
    clickAddResource() {
        this.elements.addResource().click()
        this.elements.addThumbnailTitle().type(generateRandomString())
    }

    clickAddThumnail() {
        cy.singleFileUpload('#thumbnailImg').wait(2000),
            this.elements.submitThumbnailButton().click().wait(2000)

    }

    clickUploadResource() {
        cy.singleFileUpload('#updoadResource').wait(2000)
    }

    clickAddResourceSubmitButton() {
        this.elements.addResourceSubmitButton().click()
    }
}

module.exports = new addResourcesPopUp();