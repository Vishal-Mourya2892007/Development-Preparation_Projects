# Get Me A Chai

A Next.js creator support page with browser-local profiles and simulated payments.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). A profile is created automatically and saved in the current browser's `localStorage`. Edit its name and username in the dashboard and open its creator page from the navigation bar.

## Local storage and payments

- Profiles and simulated supporter payments are stored only in the current browser and device. Other visitors cannot see those local changes; clearing browser storage removes them.
- Checkout is simulated. It does not contact Razorpay, request payment details, or charge money.
- Razorpay credentials are not required and must not be stored in the browser.
