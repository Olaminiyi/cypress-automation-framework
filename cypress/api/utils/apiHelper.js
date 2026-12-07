
export const apiRequest = (method, endpoint, body = null, options = {}) => {

    return cy.request({
        method: method,
        url: `${Cypress.expose('apiUrl')}${endpoint}`,
        ...(body && { body: body }),
        ...options
    });

};
