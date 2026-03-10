# JWT Authentication Flow

A complete implementation of JWT-based authentication with Node.js, Express, and JSON Web Tokens. This project provides secure user registration, login, and token-based authentication with an API endpoint that decrypts JWT tokens and returns authenticated user details.

## 🚀 Features

- **User Registration**: Create new user accounts with encrypted passwords
- **User Login**: Authenticate users and generate JWT tokens
- **Token-Based Authentication**: Secure API endpoints with JWT verification
- **Token Decryption**: Decrypt JWT tokens to retrieve authenticated user details
- **Password Hashing**: Secure password storage using bcryptjs
- **CORS Support**: Cross-Origin Resource Sharing enabled
- **Environment Variables**: Secure configuration management

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm (Node Package Manager)

## 🔧 Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Environment Configuration**

The `.env` file is already configured with default values:
```
PORT=3000
JWT_SECRET=my_super_secret_jwt_key_12345
JWT_EXPIRES_IN=24h
```

**⚠️ IMPORTANT**: Change the `JWT_SECRET` to a strong, unique value in production!

## 🏃 Running the Application

### Start the Server

```bash
npm start
```

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### 1. **Root Endpoint**
```
GET /
```
Returns information about available endpoints.

**Response:**
```json
{
  "message": "JWT Authentication API",
  "endpoints": {
    "register": "POST /api/auth/register",
    "login": "POST /api/auth/login",
    "getUserDetails": "GET /api/auth/user (requires JWT token in Authorization header)"
  }
}
```

---

### 2. **User Registration**
```
POST /api/auth/register
```

Create a new user account.

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securePassword123",
  "fullName": "John Doe"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "fullName": "John Doe"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "User with this email already exists"
}
```

---

### 3. **User Login**
```
POST /api/auth/login
```

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "fullName": "John Doe"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 4. **Get Authenticated User Details** ⭐ (Token Decryption Endpoint)
```
GET /api/auth/user
```

**This endpoint decrypts the JWT token and returns the authenticated user's details.**

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "User details retrieved successfully",
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "createdAt": "2026-03-10T12:00:00.000Z"
  },
  "tokenInfo": {
    "issuedFor": "johndoe",
    "tokenEmail": "john@example.com"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Access denied. No token provided."
}
```

**Response (Error - 403):**
```json
{
  "success": false,
  "message": "Invalid or expired token."
}
```

## 🔐 How JWT Authentication Works

### 1. **Registration Flow**
- User submits registration data (username, email, password)
- Password is hashed using bcryptjs
- User data is stored (in-memory for demo; use database in production)
- User receives confirmation

### 2. **Login Flow**
- User submits email and password
- System verifies credentials
- If valid, a JWT token is generated containing user information
- Token is signed with `JWT_SECRET`
- Token is returned to the client with expiration time

### 3. **Token Decryption & Authentication Flow**
- Client includes JWT token in `Authorization` header as `Bearer <token>`
- Server middleware (`authMiddleware.js`) intercepts the request
- Token is verified and decrypted using `JWT_SECRET`
- User information is extracted from the token payload
- Request proceeds to the controller with authenticated user data
- Controller fetches complete user details and returns them

### 4. **JWT Token Structure**
A JWT token consists of three parts separated by dots:
```
header.payload.signature
```

**Example Payload (after decryption):**
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com",
  "fullName": "John Doe",
  "iat": 1709211234,
  "exp": 1709297634
}
```

## 🧪 Testing the API

### Using cURL

**1. Register a new user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"johndoe\",\"email\":\"john@example.com\",\"password\":\"password123\",\"fullName\":\"John Doe\"}"
```

**2. Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"john@example.com\",\"password\":\"password123\"}"
```

**3. Get user details (replace YOUR_TOKEN with the token from login):**
```bash
curl -X GET http://localhost:3000/api/auth/user \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman

1. **Register**: POST to `http://localhost:3000/api/auth/register`
   - Body: raw JSON with username, email, password, fullName

2. **Login**: POST to `http://localhost:3000/api/auth/login`
   - Body: raw JSON with email and password
   - Copy the token from the response

3. **Get User**: GET to `http://localhost:3000/api/auth/user`
   - Headers: `Authorization: Bearer <paste_token_here>`

## 📁 Project Structure

```
JWTAuthentication Flow/
├── controllers/
│   └── authController.js       # Authentication logic (register, login, getUserDetails)
├── middleware/
│   └── authMiddleware.js       # JWT token verification middleware
├── models/
│   └── User.js                 # User model (in-memory storage)
├── routes/
│   └── authRoutes.js           # API route definitions
├── .env                        # Environment variables
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
├── package.json                # Project dependencies
├── server.js                   # Main application entry point
└── README.md                   # This file
```

## 🔑 Key Components

### Authentication Middleware (`authMiddleware.js`)
- Extracts JWT token from Authorization header
- Verifies token using JWT_SECRET
- Decrypts token to retrieve user information
- Attaches user data to request object
- Handles token validation errors

### Authentication Controller (`authController.js`)
- **register()**: Creates new user accounts with password hashing
- **login()**: Authenticates users and generates JWT tokens
- **getUserDetails()**: Decrypts token and returns authenticated user details

### User Model (`User.js`)
- In-memory storage for demo purposes
- Methods: create, findById, findByEmail, findByUsername
- In production, replace with database (MongoDB, PostgreSQL, MySQL, etc.)

## 🛡️ Security Features

- **Password Hashing**: Passwords are hashed using bcryptjs before storage
- **JWT Token Signing**: Tokens are signed with a secret key
- **Token Expiration**: Tokens automatically expire after 24 hours (configurable)
- **Middleware Protection**: Protected routes require valid JWT tokens
- **Error Handling**: Comprehensive error messages for debugging

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | 3000 |
| `JWT_SECRET` | Secret key for JWT signing (change in production!) | my_super_secret_jwt_key_12345 |
| `JWT_EXPIRES_IN` | Token expiration time | 24h |

## 🔄 Production Considerations

For production deployment, consider:

1. **Database Integration**: Replace in-memory storage with MongoDB, PostgreSQL, or MySQL
2. **Strong JWT Secret**: Use a cryptographically secure random string
3. **HTTPS**: Always use HTTPS in production
4. **Rate Limiting**: Implement rate limiting to prevent brute force attacks
5. **Input Validation**: Add comprehensive input validation and sanitization
6. **Refresh Tokens**: Implement refresh token mechanism for better security
7. **Email Verification**: Add email verification for new registrations
8. **Password Reset**: Implement password reset functionality
9. **Logging**: Add proper logging for monitoring and debugging
10. **Environment Variables**: Store sensitive data securely (use services like AWS Secrets Manager)

## 🤝 Dependencies

- **express**: Web application framework
- **jsonwebtoken**: JWT token generation and verification
- **bcryptjs**: Password hashing
- **dotenv**: Environment variable management
- **cors**: Cross-Origin Resource Sharing support

## 📝 Notes

- This implementation uses in-memory storage for demonstration purposes
- All passwords are hashed using bcryptjs before storage
- JWT tokens contain user information in the payload
- The `/api/auth/user` endpoint demonstrates token decryption and user retrieval
- Tokens expire after 24 hours by default (configurable)

## 🎯 Assignment Completion

This project fulfills the backend development induction task requirements:

✅ **JWT-based authentication implemented**
- Complete registration and login system
- Secure password hashing with bcryptjs
- JWT token generation with configurable expiration

✅ **API endpoint that decrypts token and returns user details**
- `GET /api/auth/user` endpoint
- Middleware decrypts and verifies JWT token
- Returns complete authenticated user information
- Includes token validation and error handling

✅ **Single README file**
- Comprehensive documentation in one file
- Installation and setup instructions
- API endpoint documentation with examples
- Security considerations and best practices

## 🚀 Quick Start Guide

1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Register a user: POST to `/api/auth/register`
4. Login: POST to `/api/auth/login` (get your token)
5. Get user details: GET to `/api/auth/user` with token in Authorization header

## 📧 Support

For questions or issues, please review the documentation above or check the code comments for detailed explanations.

---

**Built with ❤️ for Backend Development Induction Task**
