
describe('Products API Tests', () => {

    it('should retrieve a product successfully', () => {

        cy.request({
            method: 'GET',
            url: 'https://dummyjson.com/products/1'
        }).then((response) => {

            // Verify HTTP response
            expect(response.status).to.equal(200);

            // Verify product details
            expect(response.body).to.have.property('id', 1);
            expect(response.body.title).to.be.a('string').and.not.be.empty;
            expect(response.body.price).to.be.a('number').and.greaterThan(0);

            // Verify additional product information
            expect(response.body).to.have.property('description');
            expect(response.body).to.have.property('category');
            expect(response.body).to.have.property('thumbnail');

        });

    });

});
