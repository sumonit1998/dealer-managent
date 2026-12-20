# Revoo Electric Bike Dealer Management System

Vue 3 + Vite + Pinia + Firebase dealer dashboard for inventory, customers, bike sales, invoices and reports.

## Features

- Dealer administrator sign-in (no public registration).
- Bike inventory CRUD with required engine/motor and chassis numbers.
- Client-side duplicate checks plus Firestore security rules.
- Customer records created/updated during sale.
- Invoice creation with selling price, discount, paid amount and due amount.
- Firestore transaction marks the bike sold, creates invoice and advances invoice counter atomically.
- Sales history, dashboard totals and basic monthly report.
- Printable A4 invoice and PDF download.
- Currency formatting in BDT.

## 1. Requirements

Install Node.js 20 LTS or later and npm. Create a Firebase project at https://console.firebase.google.com.

In Firebase Console:
1. Add a Web App to the project.
2. Enable **Authentication > Sign-in method > Email/Password**.
3. Create a **Cloud Firestore** database.
4. Copy the Firebase web configuration values.

## 2. Install and configure

```bash
npm install
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Fill `.env` with your Firebase web app values:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Never put a Firebase service-account private key in this frontend project. The web config is not a service-account credential; secure access with Authentication and Firestore Rules.

## 3. Create the first dealer admin

Public registration is intentionally disabled. Create the first admin manually:

1. Firebase Console > Authentication > Users > Add user.
2. Create the dealer email and password.
3. Copy the new user's UID.
4. Firestore Database > Start collection `users`.
5. Set the document ID to exactly that UID.
6. Add these fields:

| Field | Type | Value |
|---|---|---|
| role | string | admin |
| active | boolean | true |
| name | string | Revoo Electric Bike Dealer |
| email | string | the dealer login email |

The login page will reject accounts without this admin profile.

## 4. Publish Firestore rules

Copy `firestore.rules` into Firebase Console > Firestore Database > Rules and publish.

The rules make all app data private to an authenticated, active admin. Only the app's admin account can read or change bikes, customers, invoices and settings. Invoice updates and deletes are disabled to preserve sales history.

**Important production note:** Firestore rules do not enforce uniqueness across arbitrary documents by themselves. This app checks engine and chassis numbers before saving, but simultaneous writes from multiple clients can race. For strict server-enforced uniqueness, add a trusted Cloud Function that reserves normalized engine/chassis keys in a transaction, and restrict direct bike creation/updates to that function. The atomic sale transaction does prevent a bike document from being sold twice.

## 5. Run

```bash
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

Production build:

```bash
npm run build
npm run preview
```

Deploy the `dist` folder to Firebase Hosting or another static host. For Firebase Hosting, configure the SPA rewrite to `/index.html`.

## 6. Workflow

1. Sign in as the dealer admin.
2. Open Bike Inventory and register each physical bike as its own record.
3. Enter the unique Engine/Motor No. and Chassis No. exactly as printed on the bike documents.
4. Open New Sale, select an available bike, enter customer and payment details.
5. Create invoice. The sale transaction updates the bike to `sold`, creates the invoice and increments the invoice counter in one transaction.
6. Open Sales Invoices to view, print or download an old invoice.

## 7. Dealer branding

To use your dealer logo, create a `public` folder in the project root, copy your logo into it as `revoo-logo.png`, then replace the R mark in `src/components/InvoiceDocument.vue` with `<img src="/revoo-logo.png" alt="Revoo dealer logo" class="h-14 w-14 object-contain" />`. Update dealer phone/address in `src/views/InvoiceDetails.vue` before issuing customer invoices.

## 8. Operational cautions

- This is a single-admin starter. Do not share the admin password with staff.
- Back up Firestore regularly.
- Invoice number generation uses a single counter document; the transaction guarantees counter updates are serialized.
- PDF export uses html2canvas. If a logo is added, keep it local or configure CORS on its image host.
- Tax/VAT, warranty terms, trade-in, refunds, installment schedules and stock purchase accounting are not included unless added to the workflow.
- Sales invoices are immutable in Firestore. If a correction is required, create a separate documented cancellation/credit-note workflow rather than editing the original invoice.
