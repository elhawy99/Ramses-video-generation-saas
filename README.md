# 🎬 Ramses Video Generation SaaS Platform

## High-Definition Video Generation Tool with AI

A complete SaaS platform for generating professional-grade videos with subscription tiers, payment integration, and AI-powered features.

### ✨ Features
- 🎯 **HD Video Generation** with AI algorithms
- 💳 **PayPal Payment Integration** - Ready to process payments
- 📊 **Subscription Management** - Free, Pro, Enterprise tiers
- 👥 **User Authentication & Dashboard** - Full user system
- 🤖 **AI Bot Integration** - Video generation engine
- 📈 **Admin Control Panel** - Manage everything
- 🔐 **Secure Payment Processing** - Enterprise-grade security
- 📧 **Email Support System** - Customer support
- 🌐 **Responsive Design** - Works on all devices
- © **Copyright Protection** - Full legal pages

### 💰 Subscription Plans

| Plan | Price | Credits | Features |
|------|-------|---------|----------|
| **Free** | Free | 150/month | Basic video generation, Standard quality |
| **Pro** | $19/month | Unlimited | HD quality, Priority support, API access |
| **Enterprise** | $149/month | Unlimited | 4K quality, Custom branding, Dedicated support |

### 🚀 Quick Start

#### Local Development
```bash
# Clone repository
git clone https://github.com/elhawy99/Ramses-video-generation-saas.git
cd Ramses-video-generation-saas

# Install and run (see INSTALLATION.md for detailed steps)
cd frontend && npm install && npm run dev
# In another terminal
cd backend && npm install && npm run dev
```

Visit: `http://localhost:3000`

### 📁 Project Structure

```
Ramses-video-generation-saas/
├── frontend/                 # React/Next.js application
│   ├── pages/               # All website pages
│   │   ├── index.tsx        # Landing page
│   │   ├── login.tsx        # Login page
│   │   ├── signup.tsx       # Sign up page
│   │   ├── dashboard.tsx    # User dashboard
│   │   ├── support.tsx      # Support page
│   │   └── copyright.tsx    # Copyright page
│   ├── package.json
│   └── next.config.js
├── backend/                  # Node.js/Express API
│   ├── src/
│   │   ├── server.js        # Main server file
│   │   ├── models/          # Database models
│   │   │   ├── User.js      # User schema
│   │   │   └── Video.js     # Video schema
│   │   └── routes/          # API endpoints
│   │       ├── auth.js      # Auth endpoints
│   │       ├── videos.js    # Video endpoints
│   │       ├── payments.js  # PayPal integration
│   │       └── users.js     # User endpoints
│   └── package.json
├── .env.example             # Environment variables template
├── INSTALLATION.md          # Local setup guide
├── DEPLOYMENT.md            # Production deployment guide
└── README.md                # This file
```

### 🔑 Key Features Explained

#### User Authentication
- Sign up with email and password
- Secure JWT token authentication
- Password hashing with bcrypt
- Automatic user profile creation

#### Subscription System
- **Free Plan**: 150 credits/month (standard quality)
- **Pro Plan**: Unlimited credits/month (HD quality)
- **Enterprise Plan**: Unlimited credits/month (4K quality)
- One-click upgrade from dashboard
- Cancel anytime with no penalties

#### Payment Integration
- **PayPal** ready for payment processing
- Sandbox mode for testing
- Live mode for production
- Secure payment flow
- Automatic invoice generation
- Payment history tracking

#### Video Generation
- Create videos with AI
- Track video status (processing/completed/failed)
- Multiple quality options (Standard/HD/4K)
- Credit-based system
- Video library management

#### Admin Dashboard
- View user statistics
- Monitor subscription plans
- Track revenue and payments
- Manage support tickets
- System health monitoring

### 🛠️ Technology Stack

**Frontend:**
- Next.js 14 (React framework)
- Tailwind CSS (styling)
- Axios (API calls)
- Zustand (state management)

**Backend:**
- Node.js + Express (server)
- MongoDB (database)
- JWT (authentication)
- PayPal SDK (payments)
- Bcrypt (password hashing)

**Hosting:**
- Vercel (frontend)
- Railway/Heroku (backend)
- MongoDB Atlas (database)

### 📋 Company Information

**Ramses Video Generation**
- 📧 **Support Email**: ma9933151@gmail.com
- 📱 **Phone**: +201143628812
- 📍 **Address**: Cairo, Egypt
- 🔗 **PayPal Account**: https://www.paypal.com/ncp/payment/Z5ELPJAM6QN7L

### 📚 Documentation

- **[INSTALLATION.md](./INSTALLATION.md)** - Local development setup
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment guide

### 🎯 What's Included

✅ Complete frontend (pages, auth, dashboard)
✅ Complete backend (APIs, database, payments)
✅ PayPal integration (sandbox ready)
✅ User authentication system
✅ Subscription management
✅ Video generation system
✅ Admin dashboard
✅ Support pages
✅ Copyright/Legal pages
✅ Deployment guides
✅ Installation instructions

### 🚀 Next Steps to Launch

1. **Local Testing** (See INSTALLATION.md)
   - Install dependencies
   - Set up MongoDB
   - Configure PayPal sandbox
   - Test all features locally

2. **Production Deployment** (See DEPLOYMENT.md)
   - Deploy frontend to Vercel
   - Deploy backend to Railway/Heroku
   - Set up MongoDB Atlas
   - Configure PayPal live mode
   - Connect custom domain

3. **Customization**
   - Update branding/colors
   - Modify pricing
   - Add custom features
   - Configure email system

### 💡 Key Endpoints

**Authentication:**
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

**Videos:**
- `GET /api/videos/:userId` - Get user videos
- `POST /api/videos` - Create video

**Payments:**
- `POST /api/payments/create` - Create payment
- `GET /api/payments/execute` - Execute payment

**Subscriptions:**
- `GET /api/subscriptions/:userId` - Get subscription
- `POST /api/subscriptions/:userId/upgrade` - Upgrade plan

### ⚙️ Environment Variables Required

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_id

MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
PAYPAL_CLIENT_ID=your_paypal_id
PAYPAL_CLIENT_SECRET=your_paypal_secret
OPENAI_API_KEY=your_openai_key
```

### 📞 Support

For questions or support:
- 📧 Email: ma9933151@gmail.com
- 📱 Phone: +201143628812
- 🌐 Website: (your domain)

### 📄 License

© 2024 Ramses Video Generation. All rights reserved.

---

**Ready to launch?** Follow the [DEPLOYMENT.md](./DEPLOYMENT.md) guide to go live! 🚀
