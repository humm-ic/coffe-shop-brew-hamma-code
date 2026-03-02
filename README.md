# BrewHub - Modern Coffee Shop Management System

BrewHub is a full-stack web application for managing a modern coffee shop with online ordering, real-time order tracking, loyalty rewards, and more.

## 🌟 Features

- **Online Ordering**: Browse menu, customize drinks, and place orders
- **Real-time Order Tracking**: Track your order from preparation to ready for pickup
- **Loyalty Rewards Program**: Earn points on every purchase and redeem for free drinks
- **User Authentication**: Secure sign-up and login with Supabase
- **Payment Integration**: Accept credit card payments via Stripe
- **Admin Dashboard**: Manage menu items, orders, and store configuration
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Animations**: Smooth animations with Framer Motion
- **Real-time Notifications**: Get notified when your order is ready

## 📋 Prerequisites

- Node.js 18+ and npm 9+
- Supabase account (free at https://supabase.com)
- Stripe account (free at https://stripe.com)
- Git

## 🚀 Quick Start

### 1. Clone the Repository

    git clone <repository-url>
    cd brewhub

### 2. Install Dependencies

    npm install

### 3. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

    cp .env.example .env.local

Then edit `.env.local` with your actual values:

    # Supabase Configuration
    NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
    SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

    # Stripe Configuration
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
    STRIPE_SECRET_KEY=sk_test_...
    STRIPE_WEBHOOK_SECRET=whsec_...

### 4. Set Up Supabase Database

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Create a new query and copy the contents of `supabase/migrations/001_init.sql`
4. Execute the query to set up all tables

### 5. Run the Development Server

    npm run dev

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Create Test Data (Optional)

You can add sample menu items using the Supabase dashboard:

1. Go to your Supabase project
2. Navigate to the "menu_items" table
3. Insert sample items (coffee, tea, pastries, etc.)

## 📁 Project Structure

    brewhub/
    ├── src/
    │   ├── app/              # Next.js 14 App Router
    │   │   ├── page.tsx      # Home page
    │   │   ├── menu/         # Menu page
    │   │   ├── cart/         # Shopping cart
    │   │   ├── checkout/     # Checkout page
    │   │   ├── order/        # Order details
    │   │   ├── orders/       # Order history
    │   │   ├── login/        # Login page
    │   │   ├── register/     # Registration page
    │   │   └── layout.tsx    # Root layout
    │   ├── components/       # Reusable React components
    │   │   ├── Button.tsx
    │   │   ├── Card.tsx
    │   │   ├── Input.tsx
    │   │   ├── Header.tsx
    │   │   ├── MenuCard.tsx
    │   │   └── ...
    │   ├── hooks/            # Custom React hooks
    │   │   ├── useAuth.ts
    │   │   ├── useCart.ts
    │   │   ├── useMenu.ts
    │   │   ├── useOrder.ts
    │   │   └── ...
    │   ├── services/         # Business logic services
    │   │   ├── orderService.ts
    │   │   ├── menuService.ts
    │   │   ├── authService.ts
    │   │   ├── paymentService.ts
    │   │   └── ...
    │   ├── lib/              # Utility functions and configs
    │   │   ├── supabase.ts
    │   │   ├── stripe.ts
    │   │   └── ...
    │   ├── types/            # TypeScript type definitions
    │   │   └── index.ts
    │   └── styles/           # Global CSS
    │       └── globals.css
    ├── supabase/
    │   └── migrations/       # Database migrations
    │       └── 001_init.sql
    ├── public/               # Static assets
    ├── .env.example          # Environment variables template
    ├── tsconfig.json         # TypeScript configuration
    ├── tailwind.config.ts    # Tailwind CSS configuration
    ├── next.config.js        # Next.js configuration
    ├── package.json          # Dependencies and scripts
    └── README.md             # This file

## 🔐 Authentication

BrewHub uses Supabase Authentication for secure user management:

1. Users can sign up with email and password
2. Email verification is required (configured in Supabase)
3. Passwords are hashed securely
4. Authentication tokens are managed via Supabase Auth

### Sign Up Flow:

    POST /api/auth/register
    Body: { email, password, fullName }
    Response: { user, session }

### Sign In Flow:

    POST /api/auth/login
    Body: { email, password }
    Response: { user, session }

## 💳 Payment Processing

BrewHub integrates with Stripe for payment processing:

1. Users enter card details at checkout
2. Payment Intent is created via Stripe API
3. Client-side Stripe.js handles card validation
4. Webhook confirms payment and updates order status

### Payment Webhook:

    POST /api/webhook/stripe
    Event: payment_intent.succeeded
    Updates order payment_status to "completed"

## 🎁 Loyalty Program

The loyalty rewards system includes:

- **Earn Points**: 1 point per $1 spent
- **Tier Progression**: Bronze → Silver → Gold → Platinum
- **Benefits**: Discounts and free items at higher tiers
- **Redemption**: Redeem points for free drinks

### Tier Thresholds:

- Bronze: $0 (default)
- Silver: $500 lifetime spent
- Gold: $1,500 lifetime spent
- Platinum: $3,000 lifetime spent

## 🛒 Cart Management

The shopping cart is stored in browser localStorage and managed with Zustand:

- Items persist across browser sessions
- Automatic calculation of subtotal, tax, and total
- Support for quantity updates and item removal
- Promo code validation and discount application

## 📱 Responsive Design

BrewHub is fully responsive with breakpoints:

- Mobile: 320px and up
- Tablet: 768px and up
- Desktop: 1024px and up

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

    colors: {
      primary: { /* Coffee brown tones */ },
      secondary: { /* Green accent tones */ }
    }

### Fonts

Edit `src/app/layout.tsx` to change fonts:

    import { Inter, Playfair_Display } from 'next/font/google';

## 📊 Monitoring

Monitor your application with:

- **Supabase Dashboard**: View database usage, auth metrics
- **Stripe Dashboard**: Track payments and revenue
- **Next.js Analytics**: Performance metrics in deployment

## 🐛 Troubleshooting

### "Supabase environment variables not found"

Ensure `.env.local` contains `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### "Failed to connect to database"

1. Check Supabase project is active
2. Verify network connectivity
3. Check API keys in `.env.local`

### "Stripe payment failed"

1. Verify Stripe keys are correct
2. Check test card numbers in Stripe docs
3. Ensure webhook secret is set correctly

### "Cart items not persisting"

1. Check browser localStorage is enabled
2. Check browser console for errors
3. Verify `useCart` hook is properly initialized

## 🚢 Deployment

### Deploy to Vercel

    npm run build
    vercel deploy

### Environment Variables on Vercel

1. Go to Project Settings → Environment Variables
2. Add all variables from `.env.local`
3. Redeploy after adding variables

### Database Backups

Supabase automatically backs up your database daily. Access backups in the Supabase dashboard under Settings → Backups.

## 📚 API Routes

### Orders

- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details
- `PATCH /api/orders/[id]` - Update order
- `DELETE /api/orders/[id]` - Cancel order

### Menu

- `GET /api/menu` - Get all menu items
- `GET /api/menu/[id]` - Get menu item details
- `GET /api/menu/search` - Search menu items

### Authentication

- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in
- `POST /api/auth/logout` - Sign out
- `POST /api/auth/refresh` - Refresh token

### Payments

- `POST /api/payments` - Create payment
- `POST /api/webhook/stripe` - Stripe webhook

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 📞 Support

For issues, questions, or feedback:

- Open an issue on GitHub
- Email: support@brewhub.example.com
- Chat: Discord community (link)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) - React framework
- [Supabase](https://supabase.com) - Backend as a Service
- [Stripe](https://stripe.com) - Payment processing
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion) - Animation library
