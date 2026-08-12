# कायदा पंडित (Kaayda Pandit)

A comprehensive legal AI assistant application built with modern web technologies.

## 🏗️ Architecture

This is a monorepo containing:

- **Web App** (`apps/web`) - Next.js with TailwindCSS
- **Mobile App** (`apps/mobile`) - React Native with Expo
- **Backend API** (`apps/api`) - Node.js with Express/NestJS
- **Shared Packages** (`packages/`) - Common utilities and types

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+
- PostgreSQL
- Expo CLI (for mobile development)

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Start development servers
npm run dev
```

## 📁 Project Structure

```
kaayda-pandit/
├── apps/
│   ├── web/          # Next.js web application
│   ├── mobile/       # React Native mobile app
│   └── api/          # Backend API server
├── packages/
│   ├── ui/           # Shared UI components
│   ├── types/        # Shared TypeScript types
│   ├── utils/        # Common utilities
│   └── database/     # Database schema and client
└── docs/             # Documentation
```

## 🛠️ Available Scripts

- `npm run dev` - Start all development servers
- `npm run build` - Build all applications
- `npm run lint` - Lint all packages
- `npm run test` - Run tests across all packages
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push database schema
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## 🌐 Features

- **Multi-platform**: Web and mobile applications
- **Authentication**: JWT + OAuth (Google)
- **Internationalization**: Hindi and English support
- **Theming**: Dark/light mode support
- **Database**: PostgreSQL with Prisma ORM
- **Type Safety**: Full TypeScript support

## 📱 Development

### Web Development
```bash
cd apps/web
npm run dev
```

### Mobile Development
```bash
cd apps/mobile
npm run start
```

### API Development
```bash
cd apps/api
npm run dev
```

## 🔧 Configuration

Environment variables are managed through `.env.local` files in each app directory. See individual app READMEs for specific configuration requirements.

## 📐 Strategy & Roadmap

Product planning docs live in [`docs/`](./docs/):

- [Current state assessment](./docs/CURRENT_STATE.md) — what’s implemented (web / mobile / API)
- [Mobile strategy](./docs/MOBILE_STRATEGY.md) — React Native (Expo) plan; Flutter not recommended
- [Product rollout canvas](./docs/PRODUCT_ROLLOUT_CANVAS.md) — GTM/GDM parameters (CAC, LTV, payback), pricing, and phased feature roadmap

## 📄 License

MIT License - see LICENSE file for details.
