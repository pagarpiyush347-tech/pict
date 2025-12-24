# FinTech Investment Platform - Backend

## Backend Structure

The backend is a RESTful API built with Node.js, Express, and MongoDB.

### Setup Instructions

1. **Install backend dependencies:**
   ```bash
   npm run server:install
   ```

2. **Set up environment variables:**
   - Copy `server/.env.example` to `server/.env`
   - Update the MongoDB URI and JWT secret

3. **Install MongoDB:**
   - Install MongoDB locally or use MongoDB Atlas (cloud)
   - Default connection: `mongodb://localhost:27017/fintech-app`

4. **Run the application:**

   **Option 1: Run frontend and backend separately**
   ```bash
   # Terminal 1 - Frontend
   npm run dev

   # Terminal 2 - Backend
   npm run server
   ```

   **Option 2: Run both together**
   ```bash
   npm run start:all
   ```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `PUT /api/auth/profile` - Update user profile (requires auth)
- `PUT /api/auth/balance` - Update paper trading balance (requires auth)

#### Portfolio
- `GET /api/portfolio` - Get user portfolio (requires auth)
- `PUT /api/portfolio/positions` - Update portfolio positions (requires auth)
- `POST /api/portfolio/positions` - Add position (requires auth)
- `DELETE /api/portfolio/positions/:symbol` - Remove position (requires auth)

#### Transactions
- `GET /api/transactions` - Get user transactions (requires auth)
- `POST /api/transactions` - Create transaction (requires auth)
- `GET /api/transactions/stats` - Get transaction statistics (requires auth)
- `DELETE /api/transactions/:id` - Delete transaction (requires auth)

#### Budget
- `GET /api/budget` - Get user budget (requires auth)
- `PUT /api/budget` - Update budget (requires auth)
- `POST /api/budget/categories` - Add/update budget category (requires auth)
- `DELETE /api/budget/categories/:categoryId` - Delete category (requires auth)
- `GET /api/budget/history` - Get budget history (requires auth)

#### Savings Goals
- `GET /api/savings` - Get user savings goals (requires auth)
- `POST /api/savings` - Create savings goal (requires auth)
- `PUT /api/savings/:id` - Update savings goal (requires auth)
- `POST /api/savings/:id/contribute` - Add contribution (requires auth)
- `DELETE /api/savings/:id` - Delete savings goal (requires auth)
- `GET /api/savings/stats` - Get savings statistics (requires auth)

#### Stocks
- `GET /api/stocks` - Get stock list (requires auth)
- `GET /api/stocks/:symbol` - Get stock details (requires auth)
- `GET /api/stocks/:symbol/history` - Get stock historical data (requires auth)

### Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-token-here>
```

### Database Models

1. **User** - User accounts (investor/advisor)
2. **Portfolio** - User portfolio positions
3. **Transaction** - Trading transactions
4. **Budget** - Monthly budgets and categories
5. **SavingsGoal** - Savings goals and progress

### Frontend Integration

The frontend is configured to proxy API requests through Vite:
- Development: `http://localhost:3000/api` → `http://localhost:5000/api`
- Use the `src/lib/api.ts` utility for all API calls

### Production Deployment

1. Set `NODE_ENV=production` in your environment
2. Use a secure JWT_SECRET
3. Configure MongoDB connection string
4. Consider using PM2 for process management
5. Set up reverse proxy (nginx/Apache)

### Next Steps

1. Integrate real stock market APIs (Alpha Vantage, Finnhub, Yahoo Finance)
2. Add email verification
3. Implement password reset functionality
4. Add rate limiting and security middleware
5. Set up automated backups for database
6. Add WebSocket support for real-time stock updates
7. Implement comprehensive logging and monitoring
