# Authentication Frontend Project

A React-based frontend application that integrates with an external authentication API to provide secure user login, token management, and user data display functionality.

## 🚀 Live Demo

- **Deployment:** [https://authentication-api-iota.vercel.app/](https://authentication-api-iota.vercel.app/)
- **Repository:** [https://github.com/Rehmanafaiz/Authentication-API](https://github.com/Rehmanafaiz/Authentication-API)

## 📋 Project Overview


This project implements a complete authentication flow with the following features:

- **Secure Login Form** - User authentication with email/password
- **Forgot Password** - Send password reset email with OTP via API
- **JWT Token Management** - Automatic token storage and validation
- **User Data Display** - Decoded token information on welcome screen
- **Protected Routes** - Route protection based on authentication status
- **Logout Functionality** - Secure token cleanup and redirect
- **Responsive Design** - Mobile-friendly interface
- **Real-time Updates** - Live clock and token expiry countdown

## 🛠 Tech Stack

- **Frontend:** React 18 with Hooks
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios
- **JWT Handling:** jwt-decode
- **Styling:** Vanilla CSS with modern design
- **State Management:** React Context API + useReducer

## 🏗 Project Structure

```
src/
├── components/
│   ├── Login.jsx          # Login form component
│   ├── ForgotPassword.jsx # Forgot password/reset page
│   └── Welcome.jsx        # Welcome screen with user data
├── context/
│   └── AuthContext.js     # Authentication context and state management
├── services/
│   └── api.js            # API service layer
├── App.js                # Main app component with routing
├── index.js              # React app entry point
└── index.css             # Global styles
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone [your-repo-url]
   cd authentication-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🔐 Authentication Flow

### 1. Login Process
- User enters credentials (email/password)
- Frontend sends POST request to `https://os-project-server.vercel.app/auth/login`
- API returns JWT token on successful authentication
- Token is stored in localStorage and decoded
- User is redirected to welcome screen

### 2. Token Management
- JWT token is automatically attached to API requests via interceptors
- Token expiration is checked on app initialization
- Expired tokens are automatically removed
- Protected routes redirect to login if no valid token exists

### 3. User Data Display
- JWT token is decoded to extract user information
- Welcome screen displays:
  - User details (name, email, role, etc.)
  - Token metadata (issued time, expiry, etc.)
  - Real-time clock and countdown to expiry
  - Formatted token preview

### 4. Logout Process
- User confirms logout via confirmation dialog
- Token is removed from localStorage
- Authentication context is cleared
- User is redirected to login screen

## 🎯 API Integration

### Base URL
```
https://os-project-server.vercel.app/
```


### Endpoints Used
- `POST /auth/login` - User authentication
- `POST /auth/forgotpassword` - Send password reset email (OTP)
- `GET /auth/profile` - Get user profile (if available)
- `GET /auth/verify` - Token verification (if available)

### Request Format

```javascript
// Login Request
{
   "email": "user@example.com",
   "password": "userpassword"
}

// Forgot Password Request
{
   "email": "user@example.com"
}

// Expected Login Response
{
   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
   "user": { /* user data */ }
}

// Expected Forgot Password Response
{
   "message": "Reset email sent! Please check your inbox."
}
```

## 🧪 Testing the Application

### Test Credentials
Use the credentials provided by your API documentation or create a test account.


### Testing Steps

1. **Login Flow:**
   - Navigate to the app
   - Enter valid credentials
   - Verify successful redirect to welcome screen
   - Check that user data is displayed correctly

2. **Forgot Password Flow:**
   - On the login page, click "Forgot Password?"
   - Enter your email address
   - Submit the form
   - Check for a success message and verify you receive a reset email (if API is working)

3. **Token Management:**
   - Open browser DevTools → Application → Local Storage
   - Verify token is stored after login
   - Refresh the page and verify user stays logged in
   - Check token expiry countdown

4. **Logout Flow:**
   - Click logout button
   - Confirm in dialog
   - Verify redirect to login screen
   - Check that token is removed from localStorage

5. **Route Protection:**
   - Try accessing `/welcome` without login
   - Verify redirect to login screen
   - Login and try accessing login page
   - Verify redirect to welcome screen

## 🎨 UI/UX Features

- **Modern Design:** Clean, professional interface with gradient backgrounds
- **Responsive Layout:** Works seamlessly on desktop, tablet, and mobile
- **Loading States:** Visual feedback during authentication
- **Error Handling:** Clear error messages for failed requests
- **Form Validation:** Client-side validation with visual feedback
- **Accessibility:** Proper labels, keyboard navigation, and ARIA attributes

## 🔒 Security Features

- **JWT Token Security:** Secure token storage and automatic cleanup
- **Route Protection:** Authentication-based access control
- **Error Handling:** Graceful handling of authentication failures
- **Token Expiry:** Automatic logout on token expiration
- **HTTPS Only:** All API communications over secure connections

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile devices (< 768px)
- Tablets (768px - 1024px)
- Desktop (> 1024px)

## 🚀 Deployment

### Vercel Deployment

1. **Connect GitHub:**
   - Import project from GitHub to Vercel
   - Configure build settings (automatically detected)

2. **Environment Variables:**
   ```
   REACT_APP_API_URL=https://os-project-server.vercel.app
   ```

3. **Build Configuration:**
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

### Manual Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to hosting service:**
   - Upload `build` folder contents
   - Configure routing for SPA
   - Set up HTTPS

## 🐛 Troubleshooting

### Common Issues

1. **Login fails with CORS error:**
   - Check API endpoint URL
   - Verify API server is running
   - Check browser network tab for detailed error

2. **Token not persisting:**
   - Check localStorage in DevTools
   - Verify browser allows localStorage
   - Clear browser cache and try again

3. **Routes not working after refresh:**
   - Configure server for SPA routing
   - Check build configuration
   - Verify router setup

## 📞 Support

For issues or questions:
- Check the browser console for error messages
- Verify API server status
- Review network requests in DevTools
- Check this README for common solutions

## 🔄 Future Enhancements

- [ ] Registration functionality
- [x] Password reset feature (Forgot Password)
- [ ] Profile editing
- [ ] Remember me option
- [ ] Multi-factor authentication
- [ ] Social login integration
- [ ] Dark/light theme toggle
- [ ] Internationalization (i18n)

---

**Note:** Make sure to replace placeholder URLs and credentials with actual values before deployment.
