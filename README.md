# Currency Exchange Rate Application

A modern, responsive currency exchange rate application built with React, TypeScript, and Vite. This application displays Czech National Bank (CNB) exchange rates and provides a currency converter for converting Czech Koruna (CZK) to other currencies.

## Features

- 📊 **Exchange Rates Dashboard** - View real-time exchange rates from the Czech National Bank
- 💱 **Currency Converter** - Convert CZK to any supported currency with live exchange rates
- 🌓 **Dark/Light Mode** - Toggle between dark and light themes
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- ⚡ **Fast & Modern** - Built with Vite for lightning-fast development and builds
- 🔄 **Real-time Data** - Fetches latest exchange rates using React Query

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TanStack Query (React Query)** - Data fetching and caching
- **PrimeReact** - UI component library
- **Tailwind CSS** - Utility-first CSS framework
- **Vitest** - Testing framework

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd momence-test
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm start` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run prettier` - Check code formatting
- `npm run prettier:fix` - Fix code formatting automatically

## Project Structure

```
src/
├── api/
│   └── exchangeRate/      # Exchange rate API client and mappings
├── assets/                 # Static assets (SVG logos, etc.)
├── components/            # React components
│   ├── common/           # Reusable common components
│   └── navigation/       # Navigation components
├── const/                 # Constants (routes, etc.)
├── models/                # TypeScript type definitions
├── pages/                 # Page components
├── utils/                 # Utility functions
└── App.tsx                # Main application component
```

## API Integration

The application fetches exchange rate data from the Czech National Bank (CNB) API. The API endpoint is configured at `/api/cnb/daily.txt` and provides daily exchange rates in a text format that is parsed and transformed into structured data.

## Features in Detail

### Dashboard

- Displays all available exchange rates in a table format
- Shows the last update date
- Allows locking specific currencies for focused viewing

### Currency Converter

- Input amount in CZK (Czech Koruna)
- Select target currency from a searchable dropdown
- Real-time conversion calculation
- Formatted currency display

## Development

### Code Quality

This project uses:

- **ESLint** - Code linting with custom configuration
- **Prettier** - Code formatting with custom configuration
- **TypeScript** - Static type checking

Run linting and formatting checks:

```bash
npm run lint
npm run prettier
```

## License

This project is private and proprietary.

## Author

Nicolas Baudron
