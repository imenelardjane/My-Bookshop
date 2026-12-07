# My Bookshop

A responsive front-end bookshop website selling North African literature. Built with plain HTML, CSS and JavaScript (no frameworks).

## Features
- Book listing page with responsive two-column layout
- Basket stored in `sessionStorage` (add / remove items, running total)
- Payment page with client-side validation (card number, CVV, expiry date)
- Card details sent to the payment API; confirmation page shows last 4 digits
- Mobile-friendly layout with hamburger navigation

## Project structure
```
my-bookshop/
├── index.html      # Home / book listing
├── pay.html        # Order summary + payment form
├── success.html    # Payment confirmation
├── css/
│   └── index.css
├── js/
│   ├── basket.js     # Add/remove basket logic
│   ├── pay.js        # Payment validation + API call
│   ├── success.js    # Confirmation message
│   └── hamburger.js  # Mobile menu toggle
└── images/           # Logo, basket icons, book covers
```

## Running locally
Open `index.html` in a browser, or serve the folder:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Notes
- The payment form only accepts Mastercard numbers (starting 51–55).
- The payment API is a university-hosted endpoint and may only work from the university network.
