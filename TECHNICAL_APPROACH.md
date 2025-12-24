# Technical Approach Documentation

## AI-Powered Personal Finance & Investment Platform

**Core Goal:** 
An intelligent financial management platform that democratizes sophisticated investment tools by combining GPT-4 powered portfolio optimization with real-time stock trading capabilities. Users can automatically track expenses through OCR-based receipt scanning, receive personalized budget recommendations, and interact with an AI financial advisor chatbot. Built with React + TypeScript frontend and Node.js + MongoDB backend, the platform uses modern portfolio theory algorithms alongside AI insights to help users make informed financial decisions. The modular architecture supports both paper trading for learning and real-time market data integration, making professional-grade financial tools accessible to everyday users.

---

## 1. Architecture Pattern

### **Monolithic-to-Modular Architecture with Service-Oriented Components**

**Selected Pattern:** Modular Monolith with clear service boundaries

**Justification:**

- **Rapid Development:** For a hackathon-winning MVP, a monolithic architecture allows faster development and deployment cycles without the operational complexity of microservices.

- **Clear Module Boundaries:** The application is organized into distinct modules (Portfolio, Budget, Trading, AI Services) that can be extracted into microservices later if needed.

- **Single Deployment Unit:** Simplifies deployment, debugging, and state management while the application scales to initial user base.

- **RESTful API Layer:** Backend exposes clean REST endpoints that enable frontend flexibility and future mobile app integration.

- **Future-Ready:** The modular structure (separate route handlers, middleware, models) allows smooth transition to microservices when the application scales beyond 10K+ concurrent users.

**System Architecture Diagram:**
```
┌──────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (React + TypeScript)            │
│ ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌────────┐ ┌──────────┐  │
│ │Dashboard │ │Portfolio │ │ Trading │ │ Budget │ │ AI Chat  │  │
│ │Component │ │ Manager  │ │ Panel   │ │Tracker │ │ Assistant│  │
│ └──────────┘ └──────────┘ └─────────┘ └────────┘ └──────────┘  │
│    │              │             │           │           │        │
│    └──────────────┴─────────────┴───────────┴───────────┘        │
│                    Vite + Tailwind + Shadcn/UI                   │
└───────────────────────────────┬──────────────────────────────────┘
                                │
                          HTTPS/REST API
                          (JWT Bearer Token)
                                │
┌───────────────────────────────▼──────────────────────────────────┐
│                      API GATEWAY LAYER                           │
│                   (Express.js Middleware Stack)                  │
│  ┌─────────────┐  ┌─────────────┐  ┌────────────────────────┐  │
│  │ JWT Auth    │→ │ Rate Limiter│→ │ Input Validation       │  │
│  │ Middleware  │  │ 100/15min   │  │ (express-validator)    │  │
│  └─────────────┘  └─────────────┘  └────────────────────────┘  │
└─────────┬─────────┬──────────┬──────────┬──────────┬────────────┘
          │         │          │          │          │
    ┌─────▼────┐ ┌──▼─────┐ ┌─▼──────┐ ┌─▼──────┐ ┌▼──────────┐
    │   Auth   │ │ Stock  │ │ Budget │ │Receipt │ │    AI     │
    │  Routes  │ │Trading │ │Manager │ │Scanner │ │  Engine   │
    │ /api/auth│ │/stocks │ │/budget │ │/receipt│ │  (GPT-4)  │
    └─────┬────┘ └──┬─────┘ └─┬──────┘ └─┬──────┘ └┬──────────┘
          │         │          │          │         │
          │    ┌────▼──────────▼──────────▼─────────▼─────┐
          │    │         External APIs Layer              │
          │    │  ┌─────────────┐  ┌──────────────────┐  │
          │    │  │ Stock APIs  │  │                  │  │
          │    │  │ (Finnhub/   │  │  OCR Engine      │  │
          │    │  │ Alpha Vantage)  │  (eng.trained)   │  │
          │    │  └─────────────┘  └──────────────────┘  │
          │    └─────────────────────────────────────────┘
          │
    ┌─────▼───────────────────────────────────────────────────────┐
    │              DATA ACCESS LAYER (Mongoose ODM)               │
    │  ┌──────────┐ ┌───────────┐ ┌──────────┐ ┌──────────────┐ │
    │  │  Users   │ │Portfolios │ │ Budgets  │ │ Transactions │ │
    │  │  Model   │ │  Model    │ │  Model   │ │    Model     │ │
    │  └──────────┘ └───────────┘ └──────────┘ └──────────────┘ │
    └─────────────────────────────┬───────────────────────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │    MongoDB Atlas M10      │
                    │   (Replica Set: 3 nodes)  │
                    │  ┌──────────────────────┐ │
                    │  │ Collections:         │ │
                    │  │ • users              │ │
                    │  │ • portfolios         │ │
                    │  │ • transactions       │ │
                    │  │ • budgets            │ │
                    │  │ • savingsgoals       │ │
                    │  └──────────────────────┘ │
                    └───────────────────────────┘
```

---

## 2. Tech Stack Selection

### **Frontend Stack**

**Framework:** React 18+ with TypeScript
- **Why React:** Component reusability, vast ecosystem, excellent performance with Virtual DOM
- **Why TypeScript:** Type safety reduces runtime errors, better IDE support, enhanced maintainability

**Build Tool:** Vite
- **Why:** 10-20x faster than Webpack for development builds, optimized HMR (Hot Module Replacement)
- **Bundle Size:** Tree-shaking and code-splitting out of the box

**UI Framework:** Shadcn/UI + Tailwind CSS
- **Why Shadcn:** Fully customizable components, no runtime overhead, copy-paste approach
- **Why Tailwind:** Utility-first CSS reduces bundle size, consistent design system, rapid prototyping

**State Management:** React Context API + Custom Hooks
- **Why:** For this scale, Context API with AppDataContext and AuthContext provides sufficient state management without Redux overhead
- **Trade-off:** If real-time updates increase, consider Zustand or Jotai for better performance

**Charting:** Recharts / Chart.js
- **Why:** Responsive, declarative API, excellent for financial data visualization (portfolio pie charts, stock trends)

### **Backend Stack**

**Runtime:** Node.js 18+ with Express.js
- **Why Node.js:** Non-blocking I/O perfect for real-time stock data, shared JavaScript/TypeScript codebase with frontend
- **Why Express:** Minimalist, flexible middleware system, extensive ecosystem

**Language:** JavaScript (ES6+)
- **Future Enhancement:** Migrate to TypeScript for type consistency across stack

**API Design:** RESTful with JSON
- **Endpoints Structure:**
  - `/api/auth/*` - Authentication & user management
  - `/api/portfolio/*` - Portfolio CRUD operations
  - `/api/stocks/*` - Real-time stock data
  - `/api/transactions/*` - Transaction management
  - `/api/budget/*` - Budget tracking
  - `/api/receipt/*` - OCR receipt scanning
  - `/api/savings/*` - Savings goals

### **Database Stack**

**Primary Database:** MongoDB (NoSQL)
- **Why:** 
  - Flexible schema for diverse financial data (transactions, budgets, portfolios)
  - Horizontal scaling through sharding when user base grows
  - Native JSON support reduces serialization overhead
  - Geospatial queries for future location-based features

**Schema Design:**
- **Users Collection:** Authentication credentials, profile data, preferences
- **Transactions Collection:** Timestamped financial transactions with categories
- **Portfolios Collection:** Holdings with nested stock positions
- **Budgets Collection:** Category-wise budget limits and actuals
- **SavingsGoals Collection:** Target amounts, deadlines, progress tracking

**ORM:** Mongoose
- **Why:** Schema validation, middleware hooks, population for relationships

### **External APIs & Services**

**AI/ML Services:**
- **OpenAI GPT-4:** Portfolio recommendations, chat assistant, budget insights
- **Custom ML Models:** Price prediction, risk analysis

**Financial Data:**
- **Stock APIs:** Alpha Vantage / Finnhub / Yahoo Finance API for real-time quotes
- **Market News:** News API for market sentiment analysis

### **Cloud Infrastructure**

**Hosting:** 
- **Frontend:** Vercel / Netlify (auto-deployment from Git, global CDN)
- **Backend:** Railway / Render / DigitalOcean (containerized deployment)

**Database Hosting:** MongoDB Atlas
- **Why:** Managed service, automatic backups, built-in monitoring, free tier for MVP

**CDN:** Cloudflare
- **Why:** DDoS protection, edge caching for static assets, SSL/TLS

---

## 3. Core Module Logic

### **Feature 1: AI Portfolio Analyzer & Recommendation Engine**

**Purpose:** Analyze user's current portfolio allocation and suggest optimizations using AI-driven insights.

**Technical Implementation:**

1. **Data Collection:**
   - User's current holdings fetched from `Portfolio` collection
   - Historical performance data retrieved from stock APIs
   - Risk profile from user preferences (Quiz responses stored in User model)

2. **Analysis Engine:**
   ```javascript
   // Pseudocode for AI Analysis
   async function analyzePortfolio(userId) {
     const portfolio = await Portfolio.findOne({ userId });
     const holdings = portfolio.stocks.map(stock => ({
       symbol: stock.symbol,
       quantity: stock.quantity,
       currentPrice: await fetchStockPrice(stock.symbol),
       allocation: calculateAllocation(stock, portfolio.totalValue)
     }));
     
     // Risk calculation using Modern Portfolio Theory
     const portfolioRisk = calculateRisk(holdings);
     const diversificationScore = calculateDiversification(holdings);
     
     // AI recommendation via OpenAI
     const recommendation = await generateAIRecommendation({
       currentAllocation: holdings,
       riskScore: portfolioRisk,
       userProfile: user.riskTolerance,
       marketConditions: await fetchMarketData()
     });
     
     return recommendation;
   }
   ```

3. **Recommendation Logic:**
   - **Asset Rebalancing:** Calculate optimal allocation using Mean-Variance Optimization
   - **Risk Assessment:** Standard deviation of returns, beta calculation against market index
   - **AI Enhancement:** OpenAI analyzes macro trends and suggests sector rotations
   - **Output:** Side-by-side pie charts (Current vs Recommended allocation)

4. **Data Validation:**
   - Ensure portfolio values are positive
   - Check API rate limits before bulk stock data fetches
   - Validate AI responses for malformed JSON

**Key Algorithms:**
- **Sharpe Ratio:** (Portfolio Return - Risk-Free Rate) / Portfolio Volatility
- **Diversification Index:** 1 - (Sum of squared weights)

### **Feature 2: Real-Time Stock Trading Interface**

**Purpose:** Enable users to buy/sell stocks with real-time price updates and portfolio sync.

**Technical Implementation:**

1. **Real-Time Price Feed:**
   ```javascript
   // Polling-based real-time updates (WebSocket upgrade planned)
   useEffect(() => {
     const interval = setInterval(async () => {
       const prices = await fetch('/api/stocks/prices', {
         method: 'POST',
         body: JSON.stringify({ symbols: watchlist })
       });
       setStockPrices(prices);
     }, 5000); // 5-second polling
     
     return () => clearInterval(interval);
   }, [watchlist]);
   ```

2. **Trade Execution Logic:**
   - **Paper Trading Mode:** Simulated trades stored in separate collection
   - **Real Trading Mode:** (Future) Integration with brokerage APIs (Alpaca, Interactive Brokers)
   
   ```javascript
   async function executeTrade(userId, trade) {
     const { symbol, quantity, type, mode } = trade;
     
     // Get current price
     const currentPrice = await fetchStockPrice(symbol);
     const totalCost = currentPrice * quantity;
     
     if (mode === 'paper') {
       // Update paper trading balance
       const user = await User.findById(userId);
       if (type === 'buy' && user.paperBalance < totalCost) {
         throw new Error('Insufficient paper balance');
       }
       
       // Create transaction
       await Transaction.create({
         userId,
         type,
         symbol,
         quantity,
         price: currentPrice,
         total: totalCost,
         mode: 'paper'
       });
       
       // Update portfolio
       await updatePortfolio(userId, symbol, quantity, type);
     }
     
     return { success: true, executionPrice: currentPrice };
   }
   ```

3. **Portfolio Synchronization:**
   - After each trade, recalculate portfolio total value
   - Update holdings array in Portfolio collection
   - Trigger portfolio analytics refresh

4. **Charting & Visualization:**
   - TradingView-style candlestick charts using Recharts
   - Technical indicators: SMA (20, 50 day), RSI, MACD
   - Historical data cached locally (1-hour TTL)

**Security Measures:**
- Trade confirmations require password re-entry for real trades
- Rate limiting: Max 10 trades per minute
- Transaction logs immutable for audit trail

---

## 4. Data Flow Pipeline

### **End-to-End Journey: Transaction to Budget Update**

**Stage 1: Input Stage (Client)**
1. User creates transaction manually in Dashboard
2. Frontend validates transaction data (amount, category, date)
3. Transaction data sent to backend via `POST /api/transactions`

**Stage 2: Processing Stage (Backend)**
1. **Authentication Middleware:** Verifies JWT token from request headers
2. **Validation Layer:** 
   - Checks for duplicate transactions
   - Verifies amount is reasonable
   - Confirms date is valid

**Stage 3: Storage Stage (Database)**
1. Transaction document created in MongoDB:
   ```json
   {
     "userId": "ObjectId",
     "category": "Groceries",
     "amount": 45.67,
     "description": "Grocery shopping",
     "date": "2025-12-21T10:30:00Z",
     "type": "expense"
   }
   ```
2. Budget collection updated:
   - Increment `spent` amount for matching category
   - Check if budget limit exceeded → trigger alert
3. User's transaction history updated

**Stage 4: UI Update (Frontend)**
1. Backend returns JSON response with transaction ID
2. Frontend optimistically updates transaction list
3. Budget chart re-renders with new spending data
4. Success notification shown to user

**Stage 5: Analytics & AI Processing (Async)**
1. Background job analyzes spending patterns
2. AI service generates budget recommendations if spending trends detected
3. Updates cached in AppDataContext for instant dashboard refresh

### **Complete Data Flow Diagram: Transaction Creation**
```
┌─────────────┐
│    USER     │
│ (Dashboard) │
└──────┬──────┘
       │ 1. Create transaction
       ▼
┌─────────────────────────────────────┐
│  FRONTEND (React Component)         │
│  ┌────────────────────────────┐    │
│  │ • Validate transaction     │    │
│  │ • Format data              │    │
│  └────────────────────────────┘    │
└──────────┬──────────────────────────┘
           │ 2. POST /api/transactions
           ▼
┌─────────────────────────────────────┐
│  BACKEND (Express.js + JWT Auth)    │
│  ┌────────────────────────────┐    │
│  │ • Verify JWT token         │    │
│  │ • Validate transaction     │    │
│  └────────────────────────────┘    │
└──────────┬──────────────────────────┘
           │ 3. Validated data
           ▼
┌─────────────────────────────────────┐
│  DATABASE OPERATIONS (MongoDB)      │
│  ┌────────────────────────────┐    │
│  │ Transaction.create({       │    │
│  │   userId, description,     │    │
│  │   amount, category, date   │    │
│  │ })                         │    │
│  │                            │    │
│  │ Budget.updateOne({         │    │
│  │   $inc: { spent: amount }  │    │
│  │ })                         │    │
│  │                            │    │
│  │ Check if budget exceeded   │    │
│  └────────────────────────────┘    │
└──────────┬──────────────────────────┘
           │ 6. DB write complete
           ▼
┌─────────────────────────────────────┐
│  RESPONSE TO CLIENT                 │
│  {                                  │
│    success: true,                   │
│    transaction: {...},              │
│    budgetAlert: false,              │
│    confidence: 0.92                 │
│  }                                  │
└──────────┬──────────────────────────┘
           │ 7. JSON response
           ▼
┌─────────────────────────────────────┐
│  FRONTEND STATE UPDATE              │
│  ┌────────────────────────────┐    │
│  │ • Update transaction list  │    │
│  │ • Refresh budget chart     │    │
│  │ • Show success toast       │    │
│  │ • Clear form               │    │
│  └────────────────────────────┘    │
└──────────┬──────────────────────────┘
           │
           ▼ 8. Background async job
┌─────────────────────────────────────┐
│  AI ANALYSIS ENGINE (Async)         │
│  ┌────────────────────────────┐    │
│  │ • Analyze spending patterns│    │
│  │ • Generate insights        │    │
│  │ • Update recommendations   │    │
│  │ • Cache in AppDataContext  │    │
│  └────────────────────────────┘    │
└─────────────────────────────────────┘
```

### **Authentication Flow Diagram**
```
┌────────────┐
│   CLIENT   │
└──────┬─────┘
       │ 1. POST /api/auth/login
       │    { email, password }
       ▼
┌──────────────────────────────────┐
│   LOGIN ENDPOINT                 │
│                                  │
│  ┌────────────────────────────┐ │
│  │ User.findOne({ email })    │ │
│  └────────────┬───────────────┘ │
│               │                  │
│  ┌────────────▼───────────────┐ │
│  │ bcrypt.compare(password,   │ │
│  │   user.passwordHash)       │ │
│  └────────────┬───────────────┘ │
│               │ Valid?           │
│      ┌────────┴────────┐        │
│      ├─NO──────► 401    │        │
│      │                          │
│  ┌───▼──────────────────────┐  │
│  │ Generate JWT Tokens:     │  │
│  │                          │  │
│  │ • accessToken (15min)    │  │
│  │   - userId               │  │
│  │   - email                │  │
│  │   - role                 │  │
│  │                          │  │
│  │ • refreshToken (7 days)  │  │
│  │   - userId only          │  │
│  └──────────┬───────────────┘  │
└─────────────┼───────────────────┘
              │
              ▼
┌──────────────────────────────────┐
│  SET SECURE COOKIE               │
│  ┌────────────────────────────┐ │
│  │ res.cookie('refreshToken', │ │
│  │   token, {                 │ │
│  │   httpOnly: true,          │ │
│  │   secure: true,            │ │
│  │   sameSite: 'strict'       │ │
│  │ })                         │ │
│  └────────────────────────────┘ │
└─────────────┬────────────────────┘
              │
              ▼
┌──────────────────────────────────┐
│  RESPONSE                        │
│  {                               │
│    accessToken: "eyJhbG...",     │
│    user: {                       │
│      id: "123",                  │
│      email: "user@example.com"   │
│    }                             │
│  }                               │
### **Scalability Evolution Diagram**
```
MVP STAGE (100-1K users)
┌──────────────────────────────────────────┐
│  Vercel                                  │
│  ┌────────────────┐                      │
│  │ React Frontend │                      │
│  └────────┬───────┘                      │
└───────────┼──────────────────────────────┘
            │ REST API
┌───────────▼──────────────────────────────┐
│  Railway/Render                          │
│  ┌────────────────┐                      │
│  │ Node.js Server │                      │
│  │ (Single Inst.) │                      │
│  └────────┬───────┘                      │
└───────────┼──────────────────────────────┘
            │
┌───────────▼──────────────────────────────┐
│  MongoDB Atlas M10                       │
│  (2GB RAM, 10GB Storage)                 │
└──────────────────────────────────────────┘

═══════════════════════════════════════════

GROWTH STAGE (10K+ users)
┌────────────────────────────────────────────────────────┐
│  CDN (Cloudflare)                                      │
│  ┌──────────────────────────────────────┐             │
│  │ Cached Static Assets (JS/CSS/Images) │             │
│  └────────────────┬─────────────────────┘             │
└───────────────────┼────────────────────────────────────┘
                    │
┌───────────────────▼────────────────────────────────────┐
│  Vercel Edge Network                                   │
│  ┌────────────────┐                                    │
│  │ React Frontend │ (Auto-scaled globally)             │
│  └────────┬───────┘                                    │
└───────────┼────────────────────────────────────────────┘
            │ REST API
┌───────────▼────────────────────────────────────────────┐
│  Load Balancer (AWS ALB / Nginx)                       │
└─────┬──────────┬──────────┬──────────┬─────────────────┘
      │          │          │          │
  ┌───▼───┐  ┌──▼───┐  ┌───▼───┐  ┌──▼───┐
  │Node.js│  │Node.js  │Node.js│  │Node.js
  │Server │  │Server │  │Server │  │Server │
  │  #1   │  │  #2   │  │  #3   │  │  #4   │
  └───┬───┘  └──┬───┘  └───┬───┘  └──┬───┘
      │         │          │         │
      └─────────┴──────────┴─────────┘
                │
    ┌───────────▼────────────┐
    │  Redis Cluster         │
    │  ┌──────────────────┐  │
    │  │ • Session cache  │  │
    │  │ • Stock prices   │  │
    │  │ • API responses  │  │
    │  └──────────────────┘  │
    └───────────┬────────────┘
                │
┌───────────────▼─────────────────────────────────────────┐
│  MongoDB Atlas M30+ (Replica Set)                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │  PRIMARY    │  │ SECONDARY-1 │  │ SECONDARY-2 │    │
│  │  (Writes)   │→ │  (Reads)    │  │  (Reads)    │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
│                                                         │
│  Sharding Strategy (if >1M users):                     │
│  • Shard Key: hashed(userId)                           │
│  • 3 Shards x 3 Replicas = 9 nodes                     │
└─────────────────────────────────────────────────────────┘

         ┌──────────────────────────┐
         │  Background Job Queue    │
         │  (Bull + Redis)          │
         │  ┌────────────────────┐  │
         │  │ • Receipt OCR      │  │
         │  │ • AI Analysis      │  │
         │  │ • Email Alerts     │  │
         │  └────────────────────┘  │
         └──────────────────────────┘
```

### **Security Architecture Diagram**
```
┌──────────────────────────────────────────────────────────┐
│                    THREAT LAYERS                         │
└──────────────────────────────────────────────────────────┘

LAYER 1: Network Security
┌──────────────────────────────────────────────────────────┐
│  Cloudflare / WAF                                        │
│  ┌────────────────────────────────────────────────────┐ │
│  │ • DDoS Protection                                  │ │
│  │ • SSL/TLS Encryption                               │ │
│  │ • Bot Detection                                    │ │
│  │ • Geoblocking (if needed)                          │ │
│  └────────────────────────────────────────────────────┘ │
└────────────────────────┬─────────────────────────────────┘
                         │
LAYER 2: Application Gateway
┌────────────────────────▼─────────────────────────────────┐
│  API Gateway (Express.js)                                │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Middleware Chain:                                  │ │
│  │                                                    │ │
│  │  1. Helmet.js → Security Headers                  │ │
│  │     • X-Frame-Options: DENY                       │ │
│  │     • X-Content-Type-Options: nosniff             │ │
│  │     • X-XSS-Protection: 1; mode=block             │ │
│  │                                                    │ │
│  │  2. CORS → Origin Whitelist                       │ │
│  │     • Allow: https://financeapp.com               │ │
│  │     • Credentials: true                           │ │
│  │                                                    │ │
│  │  3. Rate Limiter → 100 req/15min per IP           │ │
│  │     • Redis-backed rate limiting                  │ │
│  │     • Return 429 if exceeded                      │ │
│  │                                                    │ │
│  │  4. Input Sanitization → express-validator        │ │
│  │     • Strip HTML tags                             │ │
│  │     • Validate types                              │ │
│  │     • SQL/NoSQL injection prevention              │ │
│  └────────────────────────────────────────────────────┘ │
└────────────────────────┬─────────────────────────────────┘
                         │
LAYER 3: Authentication & Authorization
┌────────────────────────▼─────────────────────────────────┐
│  JWT Authentication                                      │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Token Verification:                                │ │
│  │                                                    │ │
│  │  function requireAuth(req, res, next) {           │ │
│  │    const token = req.headers.authorization        │ │
│  │      ?.split(' ')[1];                             │ │
│  │                                                    │ │
│  │    if (!token) return 401;                        │ │
│  │                                                    │ │
│  │    try {                                          │ │
│  │      const decoded = jwt.verify(token,            │ │
│  │        process.env.JWT_SECRET);                   │ │
│  │                                                    │ │
│  │      // Check token blacklist (Redis)             │ │
│  │      if (await isBlacklisted(token))              │ │
│  │        return 401;                                │ │
│  │                                                    │ │
│  │      req.userId = decoded.userId;                 │ │
│  │      next();                                      │ │
│  │    } catch {                                      │ │
│  │      return 401;                                  │ │
│  │    }                                              │ │
│  │  }                                                │ │
│  └────────────────────────────────────────────────────┘ │
└────────────────────────┬─────────────────────────────────┘
                         │
LAYER 4: Data Access Control
┌────────────────────────▼─────────────────────────────────┐
│  Authorization Checks                                    │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Resource Ownership Validation:                     │ │
│  │                                                    │ │
│  │  // Ensure user can only access their own data    │ │
│  │  const portfolio = await Portfolio.findOne({      │ │
│  │    _id: portfolioId,                              │ │
│  │    userId: req.userId  // Attached by auth MW     │ │
│  │  });                                              │ │
│  │                                                    │ │
│  │  if (!portfolio) return 403;                      │ │
│  └────────────────────────────────────────────────────┘ │
└────────────────────────┬─────────────────────────────────┘
                         │
LAYER 5: Data Encryption
┌────────────────────────▼─────────────────────────────────┐
│  MongoDB (Encryption at Rest)                            │
│  ┌────────────────────────────────────────────────────┐ │
│  │ • TLS 1.2+ for connections                         │ │
│  │ • AES-256 encryption for sensitive fields:         │ │
│  │   - SSN                                            │ │
│  │   - Bank account numbers                           │ │
│  │   - API keys                                       │ │
│  │                                                    │ │
│  │ • Password hashing: bcrypt (12 rounds)             │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘

AUDIT & MONITORING
┌──────────────────────────────────────────────────────────┐
│  • Winston Logger → All requests logged                  │
│  • Failed login attempts → Alert after 5 failures        │
│  • Sensitive operations → Audit trail in DB              │
│  • Anomaly detection → Unusual transaction patterns      │
└──────────────────────────────────────────────────────────┘
```

└─────────────┬────────────────────┘
              │
              ▼
┌──────────────────────────────────┐
│  CLIENT STORES ACCESS TOKEN      │
│  • localStorage (for persistence)│
│  • AuthContext state             │
│  • Automatic header injection:   │
│    Authorization: Bearer <token> │
└─────────────┬────────────────────┘
              │
              ▼ Subsequent requests
┌──────────────────────────────────┐
│  PROTECTED ROUTE MIDDLEWARE      │
│  ┌────────────────────────────┐ │
│  │ 1. Extract token from      │ │
│  │    Authorization header    │ │
│  │                            │ │
│  │ 2. jwt.verify(token,       │ │
│  │      JWT_SECRET)           │ │
│  │                            │ │
│  │ 3. If expired → 401        │ │
│  │    Client refreshes token  │ │
│  │                            │ │
│  │ 4. Attach userId to req    │ │
│  │                            │ │
│  │ 5. next() → Route handler  │ │
│  └────────────────────────────┘ │
└──────────────────────────────────┘
```

---

## 5. Security & Scalability

### **Authentication & Authorization**

**Strategy:** JWT (JSON Web Tokens) with Refresh Token Rotation

**Implementation:**
```javascript
// Authentication Flow
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // 1. Find user
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  
  // 2. Verify password (bcrypt)
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });
  
  // 3. Generate tokens
  const accessToken = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' }
  );
  
  // 4. Store refresh token (httpOnly cookie)
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true, // HTTPS only
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  
  res.json({ accessToken, user: { id: user._id, email } });
});
```

**Security Measures:**

1. **Password Security:**
   - bcrypt hashing with salt rounds = 12
   - Password complexity requirements (8+ chars, uppercase, number, special char)
   - Account lockout after 5 failed attempts (15-minute cooldown)

2. **Token Management:**
   - Access tokens short-lived (15 minutes)
   - Refresh tokens rotated on each use
   - Token blacklist for logout (Redis cache)

3. **API Protection:**
   - Rate limiting: 100 requests/15min per IP (express-rate-limit)
   - CORS configured for specific origins only
   - Helmet.js for security headers (XSS, clickjacking protection)
   - Input sanitization via express-validator

4. **Data Protection:**
   - Sensitive fields (SSN, bank accounts) encrypted at rest (AES-256)
   - MongoDB connection over TLS
   - Environment variables for secrets (never commit .env)

5. **Authorization Middleware:**
   ```javascript
   function requireAuth(req, res, next) {
     const token = req.headers.authorization?.split(' ')[1];
     if (!token) return res.status(401).json({ error: 'No token provided' });
     
     try {
       const decoded = jwt.verify(token, process.env.JWT_SECRET);
       req.userId = decoded.userId;
       next();
     } catch (error) {
       return res.status(401).json({ error: 'Invalid token' });
     }
   }
   ```

### **Scalability Strategy**

**Current State (MVP - 100-1K users):**
- Single Node.js server instance
- MongoDB Atlas M10 cluster (2GB RAM)
- Vercel frontend hosting (auto-scales)

**Scaling to 10K+ Users:**

1. **Horizontal Scaling (Application Layer):**
   - Deploy multiple Node.js instances behind load balancer (Nginx/AWS ALB)
   - Stateless design enables easy horizontal scaling
   - PM2 cluster mode for multi-core utilization

2. **Database Scaling:**
   - **Read Replicas:** MongoDB replica set (1 primary, 2 secondaries)
   - **Connection Pooling:** Max 100 connections per instance
   - **Indexing Strategy:**
     - Compound index on `(userId, date)` for transaction queries
     - Index on `symbol` for portfolio lookups
     - TTL index on session data (auto-cleanup)
   - **Sharding:** If >1M users, shard by `userId` hash

3. **Caching Layer (Redis):**
   - **Stock prices:** 30-second TTL (reduce API calls by 90%)
   - **User sessions:** Store JWT blacklist
   - **Portfolio summaries:** 5-minute TTL
   - **Market news:** 15-minute TTL

4. **API Optimization:**
   - GraphQL migration for flexible queries (reduce over-fetching)
   - Pagination for transaction lists (limit 50 per page)
   - Lazy loading for historical chart data

5. **CDN & Static Assets:**
   - CloudFront/Cloudflare for image delivery
   - Aggressive caching for JS/CSS bundles (1-year expiry with hash versioning)

6. **Async Processing:**
   - Bull queue for background jobs (receipt processing, AI analysis)
   - Separate worker processes for CPU-intensive tasks
   - Email notifications via SendGrid (async)

7. **Monitoring & Auto-Scaling:**
   - **APM:** New Relic / Datadog for performance monitoring
   - **Metrics:** Track response times, error rates, CPU usage
   - **Auto-scaling rules:**
     - Scale up if CPU >70% for 5 minutes
     - Scale down if CPU <30% for 15 minutes
   - **Alerts:** PagerDuty for critical errors

8. **Database Query Optimization:**
   ```javascript
   // Bad: N+1 query problem
   for (const transaction of transactions) {
     const user = await User.findById(transaction.userId);
   }
   
   // Good: Single aggregation query
   const transactions = await Transaction.aggregate([
     { $match: { date: { $gte: startDate } } },
     { $lookup: {
         from: 'users',
         localField: 'userId',
         foreignField: '_id',
         as: 'user'
       }
     },
     { $project: { user: 1, amount: 1, category: 1 } }
   ]);
   ```

**Performance Targets:**
- API response time: <200ms (p95)
- Page load time: <2s (First Contentful Paint)
- Time to Interactive: <3.5s
- Database query time: <50ms (p99)
- Stock price update latency: <5s

---

## 6. AI/ML Integration Architecture

### **AI Services Integration**

**OpenAI GPT-4 Integration:**
```javascript
// src/utils/openaiService.js
async function getPortfolioRecommendation(portfolioData) {
  const prompt = `
    Analyze this investment portfolio and provide recommendations:
    ${JSON.stringify(portfolioData)}
    
    Provide:
    1. Risk assessment (1-10 scale)
    2. Diversification score
    3. Recommended allocation adjustments
    4. Rationale for each recommendation
  `;
  
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You are a financial advisor AI' },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    max_tokens: 1000
  });
  
  return parseAIResponse(response.choices[0].message.content);
}
```

**AI Features:**
1. **Portfolio Optimizer:** Suggests rebalancing based on risk tolerance
2. **Budget Assistant:** Predicts future expenses, recommends savings
3. **Chatbot:** Answers financial questions via RAG (Retrieval-Augmented Generation)
4. **Market Sentiment:** Analyzes news headlines for trading signals

**Cost Optimization:**
- Cache AI responses for similar queries (Redis)
- Use GPT-3.5-turbo for simple queries (5x cheaper)
- Batch API requests where possible

---

## 7. Testing & Quality Assurance

**Testing Strategy:**

1. **Unit Tests:** Jest for utility functions (portfolio calculations, parsers)
2. **Integration Tests:** Supertest for API endpoint testing
3. **E2E Tests:** Playwright for critical user flows (login, trade execution)
4. **Load Testing:** k6 for simulating 1000 concurrent users

**Coverage Goals:**
- Critical paths: 90%+ coverage
- Business logic: 80%+ coverage
- UI components: 70%+ coverage

---

## 8. Deployment Pipeline

**CI/CD Workflow (GitHub Actions):**
```yaml
name: Deploy Pipeline
on: push
jobs:
  build:
    - npm install
    - npm run build
    - npm test
  deploy:
    - Deploy frontend to Vercel
    - Deploy backend to Railway
    - Run database migrations
    - Smoke tests
```

**Environments:**
- **Development:** Local dev servers
- **Staging:** Pre-production with test data
- **Production:** Live environment with monitoring

---

## Conclusion

This technical architecture provides a solid foundation for the AI-Powered Personal Finance Platform. The modular monolithic approach enables rapid development while maintaining clear separation of concerns for future scalability. The selected tech stack balances performance, developer experience, and operational simplicity, making it ideal for a hackathon-winning project transitioning to production.

**Next Steps:**
1. Implement comprehensive logging (Winston/Pino)
2. Add WebSocket support for real-time stock updates
3. Integrate third-party brokerage APIs for real trading
4. Develop mobile applications (React Native)
5. Implement advanced ML models for price prediction
