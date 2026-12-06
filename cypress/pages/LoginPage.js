class LoginPage {

    visit() {
        cy.visit('/');
    }

    enterUsername(username) {
        cy.get('[data-test="username"]').type(username);
    }

    enterPassword(password) {
        cy.get('[data-test="password"]').type(password);
    }

    clickLogin() {
        cy.get('[data-test="login-button"]').click();
    }

    verifySuccessfulLogin() {
        cy.url().should('include', '/inventory.html');
    }

    verifyLoginError(expectedMessage) {
    cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain.text', expectedMessage);
}
clickLoginWithoutEnteringCredentials() {
    cy.get('[data-test="login-button"]').click();
}
}

export default LoginPage;