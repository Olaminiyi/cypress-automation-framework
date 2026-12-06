import {
    loginUser,
    verifySuccessfulLogin,
    verifyLoginError,
    attemptLoginWithoutCredentials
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

    verifyLoginError(
        'Username and password do not match'
    );
});

it('should prevent a locked-out user from logging in', () => {
    loginUser({
        username: 'locked_out_user',
        password: 'secret_sauce'
    });

    verifyLoginError(
        'Sorry, this user has been locked out.'
    );
});

it('should display an error when login fields are empty', () => {
    attemptLoginWithoutCredentials();

    verifyLoginError('Username is required');
});

});