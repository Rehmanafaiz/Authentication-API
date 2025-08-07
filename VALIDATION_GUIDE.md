# Email aur Password Validation Guide

یہ گائیڈ آپ کو authentication system میں email اور password کی validation اور error handling کے بارے میں بتاتی ہے۔

## Email Validation

### Valid Email Format:
- ✅ user@example.com
- ✅ test.user@domain.co.uk  
- ✅ admin123@company.org

### Invalid Email Format:
- ❌ user@domain (missing .com/.org etc.)
- ❌ @domain.com (missing username)
- ❌ user.domain.com (missing @)
- ❌ user @domain.com (spaces not allowed)

### Error Messages:
- "Email is required" - جب email field خالی ہو
- "Please enter a valid email address" - جب email format غلط ہو

## Password Validation

### Requirements:
- کم از کم 6 characters لمبا ہونا چاہیے
- Special characters, numbers، اور letters استعمال کر سکتے ہیں

### Valid Passwords:
- ✅ password123
- ✅ myPass@2024
- ✅ 123456
- ✅ secretkey

### Invalid Passwords:
- ❌ 12345 (too short - less than 6 characters)
- ❌ "" (empty password)

### Error Messages:
- "Password is required" - جب password field خالی ہو
- "Password must be at least 6 characters long" - جب password 6 سے کم characters ہو

## API Errors

### Common API Error Messages:

1. **Invalid Credentials (401 Error):**
   - Message: "Invalid email or password. Please check your credentials and try again."
   - Reason: غلط email یا password

2. **User Not Found (404 Error):**
   - Message: "User not found. Please check your email address."
   - Reason: یہ email database میں موجود نہیں

3. **Too Many Attempts (429 Error):**
   - Message: "Too many login attempts. Please try again later."
   - Reason: بہت زیادہ غلط attempts

4. **Server Error (500+ Errors):**
   - Message: "Server error. Please try again later."
   - Reason: Server کی طرف سے مسئلہ

5. **Network Error:**
   - Message: "Network error. Please check your internet connection and try again."
   - Reason: Internet connection کا مسئلہ

## Testing the System

### Test کرنے کے لیے:

1. **صحیح credentials:**
   - Email: API documentation سے test credentials استعمال کریں
   - Password: API documentation سے test password استعمال کریں

2. **غلط credentials test کریں:**
   - Wrong email: wrongemail@test.com
   - Wrong password: wrongpassword

3. **Validation test کریں:**
   - Empty fields چھوڑیں
   - Invalid email format ڈالیں
   - Short password ڈالیں

## Features

### Real-time Validation:
- جیسے ہی آپ type کرتے ہیں، errors clear ہو جاتے ہیں
- Field سے باہر click کرنے پر validation چیک ہوتی ہے
- Submit کرنے سے پہلے complete form validation ہوتی ہے

### Visual Indicators:
- ❌ Red border اور background جب field میں error ہو
- ⚠ Warning icon error message کے ساتھ
- Loading spinner جب login process چل رہی ہو
- Button disable ہو جاتا ہے جب errors موجود ہوں

### Security Features:
- Password show/hide toggle
- Automatic token storage
- Secure API communication
- Error messages user-friendly ہیں

## Troubleshooting

### اگر login نہیں ہو رہا:

1. **Check Email Format:**
   - @ symbol موجود ہے؟
   - .com/.org domain extension موجود ہے؟

2. **Check Password:**
   - کم از کم 6 characters ہیں؟
   - Correct password type کیا ہے؟

3. **Check Network:**
   - Internet connection working ہے؟
   - API server accessible ہے؟

4. **Check API Response:**
   - Browser console میں errors دیکھیں
   - Network tab میں API calls check کریں

### Developer Tools میں Debugging:
1. F12 دبائیں browser میں
2. Console tab دیکھیں errors کے لیے
3. Network tab میں API calls monitor کریں
4. Application tab میں localStorage check کریں

یہ system automatically handle کرتا ہے تمام common errors اور user کو clear messages دیتا ہے کہ کیا غلط ہے اور کیسے fix کرنا ہے۔
