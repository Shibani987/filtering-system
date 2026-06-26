# Filtering System

A responsive product filtering system built with HTML, CSS, and JavaScript. It lets users search products, apply multiple filters, sort results, and reset the catalogue.

## Features

- Live product search
- Category filter chips
- Maximum price slider
- Minimum rating dropdown
- In-stock only filter
- On-sale filter
- Sort by featured, price, or rating
- Active filter tags
- Empty state when no product matches
- Responsive layout for desktop and mobile

## Technologies Used

- HTML
- CSS
- JavaScript

## Project Structure

```text
filtering system/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How To Run

Open `index.html` directly in your browser.

No installation or server is required.

## How It Works

The products are stored in an array inside `script.js`. When a user changes any filter, the JavaScript updates the filter state, finds matching products, sorts them, and renders the updated product cards on the page.
