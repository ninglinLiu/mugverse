# 🔐 Stripe Setup Instructions

## Quick Setup (5 minutes)

### Step 1: Get Your Stripe Test Keys

1. Go to https://dashboard.stripe.com/test/apikeys
2. Create a Stripe account if you don't have one (free)
3. Copy your **Publishable key** (starts with `pk_test_`)
4. Click "Reveal test key" to copy your **Secret key** (starts with `sk_test_`)

### Step 2: Create `.env.local` File

In your project root directory (same level as `package.json`), create a file named `.env.local`:

```bash
# Stripe Test Keys
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_YOUR_PUBLISHABLE_KEY_HERE

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Important:** Replace `YOUR_SECRET_KEY_HERE` and `YOUR_PUBLISHABLE_KEY_HERE` with your actual Stripe keys!

### Step 3: Restart Dev Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### Step 4: Test Checkout

1. Go to any product page: http://localhost:3000/en/product/1
2. Click "Checkout Now"
3. You'll be redirected to Stripe's checkout page
4. Use test card: `4242 4242 4242 4242`
5. Use any future expiry date and any 3-digit CVC
6. Complete the purchase

## Test Cards

| Card Number | Description |
|-------------|-------------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 9995` | Declined (insufficient funds) |
| `4000 0025 0000 3155` | Requires authentication (3D Secure) |

**Expiry:** Use any future date (e.g., 12/34)  
**CVC:** Use any 3 digits (e.g., 123)  
**ZIP:** Use any 5 digits (e.g., 12345)

## Production Setup

When ready to go live:

1. Switch to **Live mode** in Stripe Dashboard
2. Get your **live keys** (start with `pk_live_` and `sk_live_`)
3. Update `.env.local` or use environment variables in your hosting platform
4. Update `NEXT_PUBLIC_SITE_URL` to your production domain

## Security Notes

- ✅ `.env.local` is already in `.gitignore` - it won't be committed
- ✅ Never commit secret keys to GitHub
- ✅ Use test keys for development only
- ✅ Secret keys should only be used server-side (they are!)

## Need Help?

- Stripe Documentation: https://stripe.com/docs
- Stripe Test Cards: https://stripe.com/docs/testing
- Stripe Dashboard: https://dashboard.stripe.com

---

**Current Status:** Checkout will work once you add your Stripe keys to `.env.local`



