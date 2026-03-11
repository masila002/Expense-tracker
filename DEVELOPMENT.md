# Development Guide

## Quick Start

### 1. Install MongoDB
- **Windows**: Download from https://www.mongodb.com/try/download/community
- **Or use MongoDB Atlas** (cloud): https://www.mongodb.com/cloud/atlas

### 2. Backend Development

```bash
cd server
npm install
npm run dev
```

The server will watch for changes and auto-reload with nodemon.

### 3. Frontend Development

```bash
cd client
npm install
npm start
```

The app will open at `http://localhost:3000` with hot reload enabled.

## API Testing

Use Postman or cURL to test endpoints:

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Add Expense (requires token)
```bash
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "description": "Lunch",
    "amount": 15.50,
    "category": "Food",
    "date": "2024-03-11"
  }'
```

## Common Issues & Solutions

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env matches your setup
- For MongoDB Atlas, use full connection string with credentials

### Port Already in Use
```bash
# Windows: Find process on port 5000
netstat -ano | findstr :5000
# Kill it: taskkill /PID <PID> /F

# macOS/Linux: Find and kill
lsof -ti:5000 | xargs kill -9
```

### CORS Errors
- Frontend should proxy to backend (configured in package.json)
- Backend CORS is configured for `*` in development

### JWT Token Expired
- Tokens expire after 7 days
- User needs to login again to get a new token
- On frontend, logout and redirect to login page

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_secret_key_at_least_32_characters_long
PORT=5000
NODE_ENV=development
```

### Frontend
Update API endpoint in files if deploying to different backend URL:
- Change `fetch('/api/...')` to `fetch('http://your-backend.com/api/...')`

## Code Style

### Backend
- Use arrow functions
- Use async/await for async operations
- Handle errors with try/catch
- Validate input before processing

### Frontend
- Use functional components with hooks
- Use camelCase for variable names
- Split components by feature
- Use CSS modules or separate CSS files

## Testing

### Manual Testing Checklist
- [ ] Register new user
- [ ] Login with credentials
- [ ] Add expense
- [ ] Edit expense
- [ ] Delete expense
- [ ] View dashboard with charts
- [ ] Filter expenses by date
- [ ] Generate reports
- [ ] Logout

## Performance Tips

1. **Database Queries**
   - Use indexes on frequently queried fields
   - Limit returned fields with select()
   - Implement pagination for large datasets

2. **Frontend**
   - Lazy load components
   - Memoize expensive calculations
   - Optimize chart rendering

3. **API**
   - Use request/response compression
   - Implement caching headers
   - Use pagination for list endpoints

## Debugging

### Backend
```javascript
// Add console logs
console.log('Debug info:', data);

// Use MongoDB Compass for database inspection
// Download: https://www.mongodb.com/products/compass
```

### Frontend
- Use React Developer Tools Chrome extension
- Use Network tab in DevTools to inspect API calls
- Use Console for JavaScript errors

## Deployment Checklist

- [ ] Update JWT_SECRET to strong random string
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas connection
- [ ] Update CORS origins for production domain
- [ ] Set secure cookie options (if using cookies)
- [ ] Enable HTTPS
- [ ] Set up environment variables on hosting platform
- [ ] Test all features on production
- [ ] Set up monitoring/logging
- [ ] Set up database backups

