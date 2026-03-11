# Expense Tracking Dashboard

A modern full-stack web application for tracking personal expenses with user authentication, categorization, visualizations, and comprehensive reporting features.

## 🚀 Features

### User Management
- User registration and login with JWT authentication
- Secure password hashing with bcrypt
- User profile management

### Expense Management
- Add, edit, and delete expenses
- Categorize expenses (Food, Transportation, Entertainment, Utilities, Healthcare, Shopping, Other)
- Track expense dates
- View all expenses in a clean table format

### Visualizations
- Monthly trend charts (Line chart showing expenses over months)
- Category breakdown charts (Pie chart showing distribution)
- Category statistics (Bar charts with detailed analytics)
- Real-time dashboard updates

### Reporting
- Summary reports with total expenses and transaction counts
- Category-wise expense breakdown with percentages
- Monthly trend analysis
- Date range filtering for custom reports
- Average expense calculations

## 📋 Tech Stack

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **PostgreSQL** with **Sequelize** - SQL database & ORM
- **JWT** - Authentication and authorization
- **Bcrypt** - Password encryption
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Chart.js** & **react-chartjs-2** - Data visualization
- **Axios** - HTTP client
- **CSS3** - Styling

## 📁 Project Structure

```
expense-tracking-dashboard/
├── server/                          # Backend
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js             # User schema
│   │   │   └── Expense.js          # Expense schema
│   │   ├── routes/
│   │   │   ├── auth.js             # Authentication routes
│   │   │   ├── expenses.js         # Expense CRUD routes
│   │   │   └── reports.js          # Reporting routes
│   │   ├── controllers/
│   │   │   ├── authController.js   # Auth logic
│   │   │   ├── expenseController.js # Expense logic
│   │   │   └── reportController.js # Report logic
│   │   ├── middleware/
│   │   │   └── auth.js             # JWT verification
│   │   └── server.js               # Entry point
│   ├── .env.example                # Environment variables template
│   └── package.json
│
└── client/                         # Frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js           # Navigation bar
    │   │   └── Navbar.css
    │   ├── pages/
    │   │   ├── Login.js            # Login page
    │   │   ├── Register.js         # Registration page
    │   │   ├── Dashboard.js        # Main dashboard
    │   │   ├── Expenses.js         # Expenses management
    │   │   ├── Reports.js          # Reports page
    │   │   └── [styles]
    │   ├── utils/
    │   ├── App.js                  # Main app component
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or Atlas connection string)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup PostgreSQL:**
   See [POSTGRESQL_SETUP.md](POSTGRESQL_SETUP.md) for detailed PostgreSQL installation and configuration

4. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=expense_tracker
   DB_USER=postgres
   DB_PASSWORD=your_password_here
   JWT_SECRET=your_secure_jwt_secret_key_here
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the server:**
   ```bash
   npm run dev        # Development mode with nodemon
   # or
   npm start         # Production mode
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   Frontend will open at `http://localhost:3000`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get current user profile (requires auth)

### Expenses
- `POST /api/expenses` - Create new expense (requires auth)
- `GET /api/expenses` - Get all user expenses (requires auth)
  - Query params: `startDate`, `endDate` for filtering
- `GET /api/expenses/:id` - Get specific expense (requires auth)
- `PUT /api/expenses/:id` - Update expense (requires auth)
- `DELETE /api/expenses/:id` - Delete expense (requires auth)

### Reports
- `GET /api/reports/summary` - Get expense summary (requires auth)
  - Query params: `startDate`, `endDate`
- `GET /api/reports/category-stats` - Get category statistics (requires auth)
  - Query params: `startDate`, `endDate`
- `GET /api/reports/monthly-trend` - Get monthly trends (requires auth)
  - Query params: `year`

## 📊 Expense Categories

- Food
- Transportation
- Entertainment
- Utilities
- Healthcare
- Shopping
- Other

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt with salt rounds
- **Protected Routes** - All expense and report endpoints require authentication
- **CORS Configuration** - Configured for cross-origin requests
- **Data Validation** - Input validation on both client and server

## 🎨 UI Features

- Clean, modern dashboard design
- Responsive layout (mobile-friendly)
- Real-time data updates
- Interactive charts and visualizations
- Modal dialogs for expense management
- Date range filtering
- Success/error notifications

## 📈 Charts & Visualizations

1. **Line Chart** - Monthly expense trends
2. **Pie Chart** - Expense distribution by category
3. **Bar Chart** - Detailed category comparison
4. **Summary Cards** - Key metrics at a glance

## 🚀 Deployment

### Backend (Node.js)
- Deploy to Heroku, Vercel, AWS, or similar
- Update MongoDB connection to cloud Atlas
- Set secure JWT_SECRET environment variable
- Update CORS origins

### Frontend (React)
- Build: `npm run build`
- Deploy to Vercel, Netlify, GitHub Pages, or AWS S3
- Update API endpoint to match backend URL

## 📝 Future Enhancements

- [ ] Recurring expenses
- [ ] Budget tracking and alerts
- [ ] Expense export (CSV/PDF)
- [ ] Multi-currency support
- [ ] Email notifications
- [ ] Data import from banks
- [ ] Expense sharing with family members
- [ ] Mobile app (React Native)
- [ ] Dark mode theme
- [ ] Advanced filters and search

## 🤝 Contributing

This is a demo project. Feel free to extend it with additional features!

## 📄 License

MIT License

## 📧 Support

For issues or questions, please open an issue in the repository.
