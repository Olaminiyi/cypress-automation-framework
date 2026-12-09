export const validateStatusCode = (response, expectedStatus) => {
    expect(response.status).to.equal(expectedStatus);
};

export const validateContentType = (response, expectedType = 'application/json') => {
    expect(response.headers['content-type']).to.include(expectedType);
};

export const validateResponseTime = (response, maxDuration = 2000) => {
    expect(response.duration).to.be.lessThan(maxDuration);
};

export const validateProductSchema = (product) => {

    expect(product).to.have.property('id').that.is.a('number');

    expect(product).to.have.property('title').that.is.a('string');

    expect(product).to.have.property('price').that.is.a('number');

    expect(product).to.have.property('description').that.is.a('string');

    expect(product).to.have.property('category').that.is.a('string');

    expect(product).to.have.property('thumbnail').that.is.a('string');

};