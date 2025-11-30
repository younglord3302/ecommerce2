const request = require('supertest');
const app = require('../server');
const Product = require('../models/Product');
const User = require('../models/User');

describe('Products API', () => {
  let token;
  let product;

  beforeEach(async () => {
    // Create test user and login
    const user = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      isAdmin: true
    });

    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'password123'
      });

    token = loginResponse.body.token;

    // Create test product
    product = await Product.create({
      name: 'Test Product',
      description: 'Test Description',
      price: 99.99,
      category: 'Electronics',
      stock: 10
    });
  });

  test('Get all products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    expect(Array.isArray(response.body)).toBeTruthy();
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('Get single product', async () => {
    const response = await request(app)
      .get(`/api/products/${product._id}`)
      .expect(200);

    expect(response.body.name).toBe('Test Product');
    expect(response.body.price).toBe(99.99);
  });

  test('Create new product (admin)', async () => {
    const newProduct = {
      name: 'New Product',
      description: 'New Description',
      price: 49.99,
      category: 'Books',
      stock: 25
    };

    const response = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send(newProduct)
      .expect(201);

    expect(response.body.name).toBe('New Product');
    expect(response.body.price).toBe(49.99);
  });

  test('Unauthorized product creation', async () => {
    // Try to create product without authentication
    await request(app)
      .post('/api/products')
      .send({
        name: 'Unauthorized Product',
        price: 50,
        category: 'Test',
        stock: 5
      })
      .expect(401); // Should fail authorization due to missing auth token
  });
});
