# Install & Run Guide

## Prerequisites
- Node.js 18+
- MongoDB 6+ (local or Atlas URI)

## 1) Clone & Install
```bash
npm install
```

## 2) Configure Environment
- Copy `docs/ENV.example` or project root `.env` example to `.env`
- Fill these keys:
  - `MONGODB_URI`
  - `SESSION_SECRET`
  - `VNPAY_TMN_CODE`, `VNPAY_HASH_SECRET`, `VNPAY_RETURN_URL`
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`

## 3) Prepare Database & Upload Dirs
```bash
node scripts/setup-database.js
node scripts/setup-upload-dirs.js
```

## 4) Seed Sample Data (optional)
```bash
node scripts/seed-categories.js
node scripts/seed-news.js
node scripts/seed-database.js
```

## 5) Run Dev Server
```bash
npm run dev
```

## 6) Build Assets (if applicable)
```bash
npm run build
```

## Troubleshooting
- Check logs in `logs/` (access/app/debug/error)
- Verify MongoDB URI and VNPay credentials
- On Windows, run PowerShell as Admin if permission errors on `public/uploads`
