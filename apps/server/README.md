# Doma Server

A TypeScript Express server for the Doma application.

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env
```

### Development

```bash
# Start development server with hot reload
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint

# Type checking
pnpm type-check
```

### Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Client Configuration
CLIENT_URL=http://localhost:3000
```

### API Endpoints

- `GET /health` - Health check endpoint
- `GET /api` - API information
- `GET /api/protected` - Example protected route

### Project Structure

```
src/
├── index.ts              # Main server entry point
├── middleware/           # Express middleware
│   ├── errorHandler.ts   # Global error handler
│   └── notFound.ts       # 404 handler
└── routes/              # API routes
    └── api.ts           # Main API routes
```
