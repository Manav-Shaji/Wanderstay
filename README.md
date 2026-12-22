# Wanderstay

Wanderstay is a React hotel discovery and booking assignment. Search and combine
filters to explore a supplied set of stays, view property details, and try a
booking form with room choices and coupon codes. It also includes local account
profiles, stay management, a dashboard, featured properties, and a theme toggle.

> **Simulated bookings only.** No real reservation is made, and this app is not
> connected to hotel inventory or payments.

## Run the project

```bash
npm install
npm run dev
```

To make a production build:

```bash
npm run build
```

## Folder structure

```text
wanderstay/
├── index.html
├── package.json
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── data/
│   │   └── hotels.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── AccountPage.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── HotelEditor.jsx
│   │   ├── HotelList.jsx
│   │   ├── HotelCard.jsx
│   │   ├── SearchPanel.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── ListingStats.jsx
│   │   ├── HotelDetails.jsx
│   │   ├── BookingForm.jsx
│   │   ├── BookingSummary.jsx
│   │   ├── BookingConfirmation.jsx
│   │   ├── MyBookings.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── UserDashboard.jsx
│   │   └── EmptyState.jsx
│   └── utils/
│       ├── localStorage.js
│       ├── pricing.js
│       ├── dates.js
│       └── format.js
└── vite.config.js
```

## How nights and the total are worked out

The check-in and check-out dates are turned into JavaScript dates. The number of
nights is the rounded-up difference between them in days. A check-in before
today or a check-out on or before check-in is invalid, so the booking button
stays disabled until the dates are valid.

The price calculator starts with the nightly hotel price, multiplies it by the
selected room type and the number of nights, then applies a coupon discount.
The 12% simulated tax and fee is calculated after that discount. The amount
before tax plus this fee is the total. Each displayed amount is rounded to a
whole rupee. Room multipliers are labelled simulated because the dataset does
not include different room prices.

For example, Palm Grove Resort costs ₹6,500 per night. Three nights in a Deluxe
room use a simulated 1.25 multiplier: ₹6,500 × 1.25 × 3 = ₹24,375. With no
coupon, the 12% fee is ₹2,925, so the simulated total is ₹27,300.

## How state and filters work

React `useState` keeps the current search text, each filter, the dates, favourite
hotel ids and the saved simulated bookings. When a filter input changes, its
value is saved in state. During the next render, the hotel data is filtered
again using all selected values together, then sorted and limited to the number
of cards currently shown. The filtered list is calculated for display; it is
not stored as a second copy of the hotel data.

Favourites and simulated bookings are saved in this browser's `localStorage`,
so they can appear again after a refresh. This is only local demo data. It does
not create a real reservation or protect data like an account or server would.

Hotel changes, account profiles, the active account, and the selected theme are
also saved in this browser. The first registered account receives the
administrator role; later registrations are guests. Account credentials and
roles are stored in browser storage, which is editable and not secure. Do not
use real or reused passwords in this learning project. These account screens do
not provide real identity verification or access control.
