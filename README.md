# MERN E-Commerce Application

A full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- Product catalog with images
- User authentication (planned)
- Shopping cart functionality (planned)
- Payment integration (planned)
- Order management (planned)
- Admin dashboard (planned)

## Project Structure

```
ecommerce-app/
├── backend/          # Node.js/Express backend
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   ├── middleware/   # Custom middleware
│   ├── controllers/  # Route controllers
│   └── uploads/      # File uploads directory
└── frontend/         # React frontend
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   └── context/     # React context
    └── public/
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following:
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_here
   PORT=5000
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## Running the Application

1. Start MongoDB service (if running locally)
2. Start the backend server (runs on http://localhost:5000)
3. Start the frontend server (runs on http://localhost:3000)

The React app will proxy API requests to the backend server.

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (Admin only)

### Authentication (Planned)
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Orders (Planned)
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- bcryptjs for password hashing
- jsonwebtoken for authentication
- multer for file uploads
- cors for cross-origin requests

### Frontend
- React
- React Router for routing
- Axios for API calls
- React Bootstrap for UI components
- Font Awesome for icons

## Development

To run the application in development mode:

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `cd frontend && npm start`

The backend will restart automatically on file changes thanks to nodemon.

## Deployment

### Backend Deployment
- Deploy to services like Heroku, Railway, or Vercel
- Set environment variables for production
- Ensure MongoDB connection string is properly configured

### Frontend Deployment
- Build the app: `npm run build`
- Deploy the `build` folder to services like Netlify, Vercel, or Firebase Hosting

## Future Features

- User authentication and authorization
- Shopping cart functionality
- Payment processing with Stripe/PayPal
- Order tracking and history
- Product reviews and ratings
- Admin dashboard for product management
- Search and filtering capabilities
- User profiles
- Email notifications

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
# ecommerce2
