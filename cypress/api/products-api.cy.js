import { apiRequest } from './utils/apiHelper';
import { API_ENDPOINTS } from './utils/apiEndpoints';
import {
    validateStatusCode,
    validateContentType,
    validateResponseTime,
    validateProductSchema
} 

from './utils/apiValidators';

describe('Products API Tests', () => {

    it('should retrieve a product successfully', () => {

        apiRequest('GET', API_ENDPOINTS.SINGLE_PRODUCT(1))
        .then((response) => {

            // Verify HTTP response
           // expect(response.status).to.equal(200);
           // expect(response.headers['content-type']).to.include('application/json');
           // expect(response.duration).to.be.lessThan(2000);
           
           validateStatusCode(response, 200);
           validateContentType(response);
           validateResponseTime(response);
           validateProductSchema(response.body);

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


it('should return 404 when a product does not exist', () => {

   apiRequest('GET', API_ENDPOINTS.SINGLE_PRODUCT(999999), null, {
    failOnStatusCode: false
})
   .then((response) => {
        expect(response.status).to.equal(404);
    });
});


it('should create a new product successfully', () => {

    apiRequest('POST', API_ENDPOINTS.ADD_PRODUCT, { title: 'Automation Test Laptop', 
        price: 1500, 
        category: 'laptops' })
    .then((response) => {

        expect(response.status).to.equal(201);

        expect(response.body).to.have.property(
            'title',
            'Automation Test Laptop'
        );

        expect(response.body).to.have.property('price', 1500);

        expect(response.body).to.have.property('id');

    });
});

it('should update an existing product successfully', () => {

    apiRequest('PUT', API_ENDPOINTS.SINGLE_PRODUCT(1), { 
        title: 'Updated Automation Laptop', 
        price: 1800 })
        .then((response) => {

        expect(response.status).to.equal(200);

        expect(response.body).to.have.property(
            'title',
            'Updated Automation Laptop'
        );

        expect(response.body).to.have.property('price', 1800);

        expect(response.body).to.have.property('id', 1);

    });

});


it('should partially update an existing product successfully', () => {

    apiRequest('PATCH', API_ENDPOINTS.SINGLE_PRODUCT(1), { 
        price: 2000 })
    .then((response) => {

        expect(response.status).to.equal(200);

        expect(response.body).to.have.property('id', 1);

        expect(response.body).to.have.property('price', 2000);

        expect(response.body).to.have.property('title');

    });

});


it('should delete an existing product successfully', () => {

    apiRequest('DELETE', API_ENDPOINTS.SINGLE_PRODUCT(1))
    .then((response) => {

        expect(response.status).to.equal(200);

        expect(response.body).to.have.property('id', 1);

        expect(response.body).to.have.property('isDeleted', true);

    });

});
it('should search for products using a search query', () => {

    apiRequest('GET', API_ENDPOINTS.PRODUCT_SEARCH, null, {
        params: {
            q: 'phone'
        }
    }).then((response) => {

        validateStatusCode(response, 200);

        expect(response.body).to.have.property('products');
        expect(response.body.products).to.be.an('array');
        response.body.products.forEach((product) => {
        validateProductSchema(product);
});
        expect(response.body.products.length).to.be.greaterThan(0);

        response.body.products.forEach((product) => {
            expect(product).to.have.property('id');
             expect(product).to.have.property('title');
        });

    });

});

it('should filter products by category', () => {

    apiRequest('GET', API_ENDPOINTS.PRODUCT_CATEGORY('smartphones'))
        .then((response) => {

            validateStatusCode(response, 200);
            expect(response.body).to.have.property('products');
            expect(response.body.products).to.be.an('array');
            response.body.products.forEach((product) => {
            validateProductSchema(product);
});
            expect(response.body.products.length).to.be.greaterThan(0);

            response.body.products.forEach((product) => {
                expect(product.category).to.equal('smartphones');
            });

        });
});
it('should retrieve products using pagination', () => {

    apiRequest('GET', API_ENDPOINTS.PRODUCTS, null, {
        qs: {
            limit: 10,
            skip: 10
        }
    }).then((response) => {

        validateStatusCode(response, 200);

        expect(response.body.products).to.be.an('array');
        expect(response.body.products).to.have.length(10);

        expect(response.body.limit).to.equal(10);
        expect(response.body.skip).to.equal(10);
        expect(response.body.total).to.be.greaterThan(10);

    });

});
it('should reject login with invalid credentials', () => {

    apiRequest('POST', API_ENDPOINTS.AUTH_LOGIN, {
        username: 'emilys',
        password: 'wrongpassword'
    }, {
        failOnStatusCode: false
    }).then((response) => {

        validateStatusCode(response, 400);

        expect(response.body.message).to.equal('Invalid credentials');

    });
});

it('should login successfully with valid credentials', () => {

    apiRequest('POST', API_ENDPOINTS.AUTH_LOGIN, {
        username: 'emilys',
        password: 'emilyspass'
    }).then((response) => {

        validateStatusCode(response, 200);

        expect(response.body.username).to.equal('emilys');

        expect(response.body).to.have.property('accessToken');

        expect(response.body).to.have.property('refreshToken');

    });

});

it('should retrieve the authenticated user profile', () => {

    apiRequest('POST', API_ENDPOINTS.AUTH_LOGIN, {
        username: 'emilys',
        password: 'emilyspass'
    }).then((loginResponse) => {

        const accessToken = loginResponse.body.accessToken;

        apiRequest('GET', API_ENDPOINTS.AUTH_ME, null, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }).then((response) => {

            validateStatusCode(response, 200);

            expect(response.body.username).to.equal('emilys');

            expect(response.body).to.have.property('email');

        });

    });

});

it('should reject access to user profile without authentication', () => {

    apiRequest('GET', API_ENDPOINTS.AUTH_ME, null, {
        failOnStatusCode: false
    }).then((response) => {

        validateStatusCode(response, 401);

    });

});



});
