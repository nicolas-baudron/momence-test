# Currency Exchange Rate Application

A modern, responsive currency exchange rate application built with React, TypeScript, and Vite. This application displays Czech National Bank (CNB) exchange rates and provides a currency converter for converting Czech Koruna (CZK) to other currencies.

## Features

- 📊 **Exchange Rates Dashboard** - View the latest daily exchange rates from the Czech National Bank
- 💱 **Currency Converter** - Convert CZK to any supported currency with live exchange rates
- 🔒 **Currency Locking** - Lock specific currencies in the rates table for focused viewing
- 🌓 **Dark/Light Mode** - Toggle between dark and light themes with persistent preference
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- ⚡ **Fast & Modern** - Built with Vite for lightning-fast development and builds
- 🔄 **Daily CNB Data** - Fetches the latest published CNB rates using TanStack Query with automatic caching
- 🧪 **Comprehensive Testing** - Unit and integration tests with Vitest and Testing Library

## Tech Stack

- **React 19.1.1** - Modern UI library with latest features
- **TypeScript 5.9.3** - Type safety and enhanced developer experience
- **Vite 7.1.7** - Next-generation build tool and dev server
- **React Router 7.9.4** - Client-side routing
- **TanStack Query 5.90.7** - Powerful data fetching, caching, and synchronization
- **PrimeReact 10.9.7** - Rich UI component library
- **Tailwind CSS 4.1.16** - Utility-first CSS framework with modern features
- **Vitest 3.2.4** - Fast unit testing framework
- **Testing Library** - React component testing utilities

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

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

- `npm start` - Start the development server with hot module replacement
- `npm run build` - Build for production (includes TypeScript type checking)
- `npm run preview` - Preview the production build locally
- `npm test` - Run tests with Vitest in watch mode
- `npm run lint` - Run ESLint with zero warnings policy
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run prettier` - Check code formatting
- `npm run prettier:fix` - Fix code formatting automatically

## Project Structure

```
src/
├── api/
│   └── exchangeRate/      # Exchange rate API client, mappings, and tests
│       ├── client.ts      # TanStack Query hooks and API client
│       ├── client.test.tsx
│       ├── mappings.ts    # Data transformation utilities
│       └── mappings.test.ts
├── assets/
│   └── svg/               # SVG logos and icons
├── components/
│   ├── common/           # Reusable common components
│   │   ├── layout/       # Layout components (Card, etc.)
│   │   ├── mode-toggle.tsx  # Theme toggle component
│   │   └── Skeleton.tsx  # Loading skeleton components
│   ├── navigation/       # Navigation components
│   ├── Convertor.tsx     # Currency converter component
│   ├── Convertor.test.tsx
│   ├── RatesTable.tsx    # Exchange rates table component
│   ├── RatesTable.test.tsx
│   ├── Page.tsx          # Page layout wrapper
│   └── ThemeProvider.tsx # Theme context provider
├── const/
│   └── router.ts         # Route constants
├── models/                # TypeScript type definitions
│   ├── ExchangeRate.ts
│   └── HistoryState.ts
├── pages/                 # Page components
│   ├── Dashboard.tsx     # Main dashboard page
│   └── Features.tsx      # Features page
├── test/
│   └── setup.ts          # Vitest test configuration
├── utils/                 # Utility functions
│   ├── string.ts         # String formatting utilities
│   └── string.test.ts
├── App.tsx                # Main application component
└── AppRoutes.tsx          # Route configuration
```

## API Integration

The application fetches exchange rate data from the Czech National Bank (CNB) API. The API endpoint is configured via a Vite proxy at `/api/cnb/daily.txt` which forwards requests to the CNB server. The API provides daily exchange rates (published once per business day) in a text format that is parsed and transformed into structured data.

### API Proxy Configuration

The development server includes a proxy configuration in `vite.config.ts` that forwards `/api/cnb` requests to the CNB server, handling CORS issues during development.

## Features in Detail

### Dashboard

- Displays all available exchange rates in a sortable table format
- Shows the last update date for the exchange rates
- Allows locking specific currencies for focused viewing (interacts with converter)
- Responsive layout that adapts to different screen sizes
- Loading states with skeleton components

### Currency Converter

- Input amount in CZK (Czech Koruna)
- Select target currency from a searchable dropdown
- Real-time conversion calculation based on current exchange rates
- Formatted currency display with proper number formatting
- Locking a currency from the converter highlights it in the rates table

### Theme Management

- Dark and light mode support
- Theme preference persisted in localStorage
- Smooth transitions between themes
- Accessible theme toggle component

## Testing

The project includes comprehensive test coverage using Vitest and Testing Library:

- **Unit Tests** - Testing utility functions and data transformations
- **Component Tests** - Testing React components with user interactions
- **Integration Tests** - Testing API clients and data flow

Run tests:

```bash
npm test
```

Test files are co-located with their source files using the `.test.ts` or `.test.tsx` extension.

## Development

### Code Quality

This project uses:

- **ESLint** - Code linting with custom configuration (`@nicolas-baudron/eslint-config`)
- **Prettier** - Code formatting with custom configuration (`@nicolas-baudron/prettier-config`)
- **TypeScript** - Static type checking with strict mode

Run linting and formatting checks:

```bash
npm run lint
npm run prettier
```

Fix issues automatically:

```bash
npm run lint:fix
npm run prettier:fix
```

### TypeScript Configuration

The project uses TypeScript with path aliases configured for cleaner imports. Paths are resolved using `vite-tsconfig-paths` plugin.

## License

This project is private and proprietary.

## Author

Nicolas Baudron
