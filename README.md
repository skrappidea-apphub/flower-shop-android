# Bloomify Android App

React Native (Expo) Android application for the Bloomify Flower Shop.

Connects to the **same backend** as the website.

## Features (Updated)
- Login / Register (Customer, Farmer, Admin)
- Browse products with filters
- Product detail with related products
- Wishlist
- Cart
- Farmer stock upload
- Admin alerts & analytics
- User profile with saved addresses
- Order history with delivery info
- WhatsApp order button
- Coupons support (via backend)
- Same API & data as the website

## Setup

1. Install dependencies:
```bash
npm install
```

2. Update API URL in `src/services/api.js`:
```js
const API_BASE = 'http://YOUR_COMPUTER_IP:5000/api';
```

3. Start the app:
```bash
npx expo start
```

4. Scan the QR code with **Expo Go** app on your Android phone, or run on emulator.

## Demo Accounts
- Admin: `admin@flowershop.com` / `admin123`
- Farmer: `farmer@flowershop.com` / `farmer123`

## Build APK (later)
```bash
npx expo build:android
```
or use EAS Build.

---

Backend must be running on the same network.