## LHP System Wireframe & Screen Map

This document inventories routes and views, and provides wireframe-ready flows for the system. Use it as a base to draw low-fidelity wireframes in your favorite tool.

### Scope
- Public shop, cart, checkout, search
- Auth (login/signup/profile)
- Orders and VNPay flow (return + result views)
- News, services booking
- Admin portal: products, orders, users, coupons, reviews, contacts, services, news, dashboard

---

## Sitemap (by routes)

### Public / User
- `/` → `views/shop/index.ejs`
- `/products` → `views/products/list.ejs`
- `/products/:productId` → `views/products/detail.ejs`
- `/search` → `views/products/search.ejs`
- `/about` → `views/pages/about.ejs`
- `/contact` (GET) → `views/pages/contact.ejs`
- `/contact` (POST) → submit contact

### Cart & Favorites
- `/cart` → `views/cart/index.ejs`
- `/cart` (POST) add/update; `/cart/add` (AJAX)
- `/cart-delete-item`, `/cart-delete-all`, `/cart-update-quantity` (POST)
- `/favorites` (GET) → `views/cart/favorites.ejs`
- `/favorites/toggle` (POST) toggle one; cleanup/delete endpoints available

### Auth & Profile
- `/auth/login` → `views/auth/login.ejs`
- `/auth/signup` → `views/auth/signup.ejs`
- `/auth/forgot-password` → `views/auth/forgot-password.ejs`
- `/auth/profile` → `views/profile/profile.ejs`
- `/auth/profile/edit` → `views/profile/edit.ejs`
- `/auth/profile/change-password` → `views/profile/change-password.ejs`

### Orders & Payments
- `/checkout` → `views/orders/checkout.ejs`
- `/orders` (GET list, optional) → `views/orders/list.ejs`
- `/orders/:orderId` (GET detail, optional) → `views/orders/detail.ejs`
- `/orders` (POST) create order; method `cod` or `vnpay`
- `/payment-success/:orderId` → `views/orders/payment-success.ejs`
- `/vnpay/return` (GET) → `views/orders/payment-result.ejs`
  - Also IPN handled server-side; result view shows outcome

### News
- `/news` → `views/news/index.ejs`
- `/news/:newsId` → `views/news/detail.ejs`

### Services
- `/services` → `views/services/index.ejs`
- `/services/:serviceId` → `views/services/detail.ejs`
- `/services/book/:serviceId` → `views/services/book.ejs`

### Errors
- `views/error/{401,403,404,500,validation}.ejs`

### Admin (prefix `/admin`)
- Dashboard: `/dashboard` → `views/admin/dashboard.ejs`
- Products: `/products`, `/add-product`, `/edit-product/:id` → `views/admin/{products,add-product,edit-product}.ejs`
- Orders: `/orders`, `/orders/:orderId` → `views/admin/{orders,order-detail}.ejs`
- Users: `/accounts`, `/accounts/create`, `/accounts/:userId/edit` → `views/admin/{users,user-create,user-edit}.ejs`
- Coupons: `/coupons`, `/coupons/add`, `/coupons/:couponId/edit` → `views/admin/{coupons,add-coupon,edit-coupon}.ejs`
- Reviews: `/reviews`, `/reviews/:reviewId` → `views/admin/{reviews,review-detail}.ejs`
- Contacts: `/contacts`, `/contacts/:id` → `views/admin/{contacts,contact-detail}.ejs`
- Services: `/services`, `/services/add`, `/services/:serviceId/edit` → `views/admin/{services,add-service,edit-service}.ejs`
- News: `/news`, `/news/add`, `/news/edit/:newsId`, `/news/detail/:newsId` → `views/admin/{news,add-news,news-detail}.ejs`
- Newsletter: `/newsletter` → `views/admin/newsletter-subscribers.ejs`
- Notifications: `/notifications` → `views/admin/notifications.ejs`
- Exports/Invoices: invoice routes, export contacts/products/dashboard PDF

---

## Screen Inventory (by view)

### Shop & Products
- `views/shop/index.ejs`: Homepage sections, featured products, links to categories
- `views/products/list.ejs`: Product grid with filters (see `views/partials/dropdown-filter.ejs`)
- `views/products/detail.ejs`: Images, price, description, add to cart, reviews
- `views/products/search.ejs`: Search results list

### Cart & Favorites
- `views/cart/index.ejs`: Cart line items, quantity controls, totals, proceed to checkout
- `views/cart/favorites.ejs`: Saved items with add-to-cart actions

### Orders & Payment
- `views/orders/checkout.ejs`: Shipping info (see `views/partials/shipping-info.ejs`), payment method (COD/VNPay), order summary
- `views/orders/payment-success.ejs`: Confirmation summary for COD or successful VNPay (after IPN/return)
- `views/orders/payment-result.ejs`: VNPay return outcome (success/fail), messaging
- `views/orders/list.ejs`: Past orders
- `views/orders/detail.ejs`: Order detail, status, items, totals

### Auth & Profile
- `views/auth/login.ejs`, `views/auth/signup.ejs`, `views/auth/forgot-password.ejs`
- `views/profile/profile.ejs`, `views/profile/edit.ejs`, `views/profile/change-password.ejs`

### Content
- `views/news/index.ejs`, `views/news/detail.ejs`
- `views/services/index.ejs`, `views/services/detail.ejs`, `views/services/book.ejs`
- `views/pages/about.ejs`, `views/pages/contact.ejs`

### Admin
- `views/admin/dashboard.ejs`
- `views/admin/products.ejs`, `views/admin/add-product.ejs`, `views/admin/edit-product.ejs`
- `views/admin/orders.ejs`, `views/admin/order-detail.ejs`, `views/admin/order-print.ejs`
- `views/admin/users.ejs`, `views/admin/user-create.ejs`, `views/admin/user-edit.ejs`
- `views/admin/coupons.ejs`, `views/admin/add-coupon.ejs`, `views/admin/edit-coupon.ejs`
- `views/admin/reviews.ejs`, `views/admin/review-detail.ejs`
- `views/admin/contacts.ejs`, `views/admin/contact-detail.ejs`
- `views/admin/services.ejs`, `views/admin/add-service.ejs`, `views/admin/edit-service.ejs`
- `views/admin/news.ejs`, `views/admin/add-news.ejs`, `views/admin/news-detail.ejs`
- `views/admin/newsletter-subscribers.ejs`, `views/admin/notifications.ejs`

---

## User Purchase Flow (Mermaid)

```mermaid
flowchart TD
  A[Product Detail] -->|Add to cart| B[Cart]
  B -->|Proceed to checkout| C[Checkout]
  C -->|Choose COD| D[Create Order pending]
  D --> E[Payment Success Page]
  C -->|Choose VNPay| F[Create Order pending + Gen VNPay URL]
  F -->|Redirect| G[VNPay Gateway]
  G -->|Return URL| H[GET /vnpay/return]
  G -->|IPN| I[GET /vnpay/ipn]
  I -->|Verify + update paid| J[Order paid]
  H -->|Verify + show result| K[Payment Result View]
  J --> L[Payment Success Page]
```

Notes
- Order is created with `paymentStatus: pending`. For VNPay, IPN confirms and updates to `paid`; Return URL shows status to user.
- On success, stock is updated and confirmation email may be sent.

---

## Admin Order Lifecycle (Mermaid)

```mermaid
flowchart LR
  P[Order pending] -->|Admin view| Q[Order detail]
  Q -->|Update status shipped/delivered| R[Order status updated]
  P -.->|If COD delivered| S[Mark paid]
  R --> T[Send notifications/emails]
```

---

## Wireframe Hints per Screen

Use these to sketch boxes quickly:

- Homepage: header nav, hero banner, featured grid (3–4 cards), footer
- Product list: filter dropdowns (top), product grid (cards), pagination
- Product detail: image gallery (left), title/price/CTA (right), tabs for details/reviews
- Cart: table/list of items, quantity steppers, totals card with checkout button
- Checkout: shipping form (name/phone/address), payment method radio (COD/VNPay), summary sidebar
- Payment result: icon (success/error), message, button back to orders/home
- Admin lists: table with filters, bulk actions, pagination; detail pages with sections and action buttons

---

## References (controllers → views)

- `controllers/shop.js` renders: `products/list`, `products/detail`, `shop/index`, `cart/index`, `orders/checkout`, `orders/payment-success`, `pages/{about,contact}`, `products/search`
- `controllers/vnpay.js` renders: `orders/payment-result`
- `controllers/news.js` renders: `news/{index,detail}` and admin news screens
- `controllers/services.js` renders: `services/{index,detail,book}`
- `controllers/auth.js` renders: `auth/{login,forgot-password,signup}`, `profile/{profile,edit,change-password}`
- `controllers/admin/*` render admin screens listed above

---

## Next Steps
- Translate each inventory item into a low-fi wireframe
- Add component library references from `views/partials/*` while designing
- Annotate states: empty, loading, error, success


