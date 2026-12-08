export const API_ENDPOINTS = {
    PRODUCTS: '/products',
    SINGLE_PRODUCT: (id) => `/products/${id}`,
    ADD_PRODUCT: '/products/add',
    PRODUCT_SEARCH: '/products/search',
    PRODUCT_CATEGORY: (category) => `/products/category/${category}`
};