import {
    loginUser,
    verifySuccessfulLogin
} from '../actions/loginActions';

describe('Login functionality', () => {

    beforeEach(function () {
        cy.fixture('users').then((data) => {
            this.user = data.customer;
        });
    });

    it('should successfully log in with valid credentials', function () {
        loginUser(this.user);
        verifySuccessfulLogin();
    });

    it('should display an error when invalid credentials are provided', () => {
    loginUser({
        username: 'invalid_user',
        password: 'wrong_password'
    });

    cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain.text', 'Username and password do not match');
});

});