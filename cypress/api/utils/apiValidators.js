export const validateStatusCode = (response, expectedStatus) => {
    expect(response.status).to.equal(expectedStatus);
};

export const validateContentType = (response, expectedType = 'application/json') => {
    expect(response.headers['content-type']).to.include(expectedType);
};

export const validateResponseTime = (response, maxDuration = 2000) => {
    expect(response.duration).to.be.lessThan(maxDuration);
};