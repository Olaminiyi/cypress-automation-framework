import LoginPage from '../pages/LoginPage';

const loginPage = new LoginPage();

export const loginUser = (user) => {
    loginPage.visit();
    loginPage.enterUsername(user.username);
    loginPage.enterPassword(user.password);
    loginPage.clickLogin();
};

export const verifySuccessfulLogin = () => {
    loginPage.verifySuccessfulLogin();
};

export const verifyLoginError = (expectedMessage) => {
    loginPage.verifyLoginError(expectedMessage);
};

export const attemptLoginWithoutCredentials = () => {
    loginPage.visit();
    loginPage.clickLoginWithoutEnteringCredentials();
};