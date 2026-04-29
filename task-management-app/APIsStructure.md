# Task Management App API Structure

## Base URL
`http://localhost:8000`

---

## Authentication Module (`/auth`)

| Method | Endpoint | Description | Request Body (DTO) | Auth Required |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/auth/register` | Register a new user | `{ email, password }` | No |
| **POST** | `/auth/login` | Login and get JWT token | `{ email, password }` | No |
| **POST** | `/auth/forgot-password` | Request password reset token | `{ email }` | No |
| **POST** | `/auth/reset-password` | Reset password using token | `{ token, newPassword }` | No |
| **GET** | `/auth/profile` | Get current user's profile | None | **Yes (Bearer Token)** |

---

## Users Module (`/users`)

| Method | Endpoint | Description | Auth Required | Role Required |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/users/me` | Get current logged-in user data | **Yes** | Any |
| **GET** | `/users/:id` | Get user by ID | **Yes** | **Admin** |

---

## Flow Recap

### 1. REGISTER
- **Flow**: `Request → RegisterDto → AuthController → AuthService → MongoDB`
- **Logic**: Validate email, check if exists, hash password with Bcrypt, save user.

### 2. LOGIN
- **Flow**: `Request → LoginDto → AuthController → AuthService → JWT → Response`
- **Logic**: Find user, match password using Bcrypt, generate JWT Access Token.

### 3. PROTECTED ROUTE
- **Flow**: `Request → JwtAuthGuard → JwtStrategy → Controller`
- **Logic**: Check if Bearer Token is valid and not expired.

### 4. FORGOT / RESET PASSWORD
- **Flow**: `Request → DTO → AuthService → MongoDB`
- **Logic**: 
    - **Forgot**: Generates a random crypto token valid for 1 hour.
    - **Reset**: Validates the token and updates the password with a new hash.
