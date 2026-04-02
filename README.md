# README – Project by Liuvys Perez

## Overview

Galaxy Explorer is a reactive, data-driven frontend application that 
allows users to explore the Star Wars universe using the SWAPI public API.

The application is built with a custom state management system
and a unidirectional data flow architecture. It dynamically renders 
characters, planets, and other categories with real-time search, 
pagination, and detailed item views.

The goal of this project is to demonstrate modern frontend engineering 
principles without relying on frameworks like React, focusing instead 
on clean architecture, modular design, and predictable state updates.

---

## Features

- Category-based browsing (People, Planets, etc.)
- Real-time API data fetching from SWAPI
- Global reactive state management system
- Pagination with Next/Previous navigation
- Live search filtering by name
- Dynamic detail view for selected items
- Loading and error state handling
- Fully modular UI architecture (separated render, state, API, and logic layers)
- Responsive UI with card-based layout
- Animated starfield background for immersive experience

---

## Technical Notes

- Built with Vanilla JavaScript (ES Modules)
- Custom reactive store with pub/sub state management
- Centralized API service layer for all network requests
- Component-like UI rendering functions (no framework dependency)
- Separation of concerns across:
    state/ for global state management
    api/ for data fetching
    events/ for user interaction logic
    ui/ for rendering
    utils/ for reusable helpers
- SWAPI integration with server-side pagination (next/previous URLs)
- DOM updates triggered through state subscriptions (reactive pattern)

---

## How to Use

1. Landing Page
    - The application loads with the “People” category by default
    - Data is fetched automatically on initialization
2. Browsing Categories
    - Use navigation buttons to switch between categories
    - Data updates dynamically per selection
3. Searching
    - Use the search bar to filter results by name
    - Results update in real time
4. Pagination
    - Use “Previous” and “Next” buttons to navigate pages
    - Buttons disable automatically when no further pages exist
5. Item Details
    - Click any card to view detailed information
    - Close detail view with the close button or Escape key

---

## How to Run

1. Open index.html in a browser
    Or use a local development server (e.g., Live Server)

---

## File Structure
galaxy-explorer/
├── assets/
│   ├── css/
│   │   ├── styles.css      # Core application styles
│   │   └── tokens.css      # Design tokens (colors, spacing, etc.)
├── js/
│   ├── api/
│   │   └── swapiService.js # API communication logic
│   ├── events/
│   │   ├── handlers.js     # Main event handling logic
│   │   └── search.js       # Search-specific logic
│   ├── state/
│   │   └── store.js        # Centralized state management
│   ├── ui/
│   │   ├── renderDetail.js # Detail view rendering
│   │   ├── renderList.js   # List and pagination rendering
│   │   └── renderStatus.js # Loading/Error state rendering
│   ├── utils/
│   │   ├── dom.js          # DOM manipulation helpers
│   │   ├── formatters.js   # Data formatting utilities
│   │   └── starfield.js    # Canvas starfield animation
│   └── app.js              # Application entry point
├── index.html              # Main HTML structure
└── README.md               # Project documentation