#!/bin/bash

echo "🚀 Setting up कायदा पंडित (Kaayda Pandit) Legal AI Assistant"
echo "============================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Copy environment files
echo "⚙️  Setting up environment files..."
if [ ! -f .env ]; then
    cp env.example .env
    echo "✅ Created .env file from template"
else
    echo "⚠️  .env file already exists, skipping..."
fi

if [ ! -f apps/web/.env.local ]; then
    cp apps/web/env.example apps/web/.env.local
    echo "✅ Created apps/web/.env.local file"
else
    echo "⚠️  apps/web/.env.local already exists, skipping..."
fi

if [ ! -f apps/api/.env ]; then
    cp apps/api/env.example apps/api/.env
    echo "✅ Created apps/api/.env file"
else
    echo "⚠️  apps/api/.env already exists, skipping..."
fi

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
npm run db:generate

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Update the .env files with your actual configuration values"
echo "2. Set up PostgreSQL database and update DATABASE_URL"
echo "3. Configure OAuth providers (Google) with your credentials"
echo "4. Run database migrations: npm run db:migrate"
echo "5. Start development servers: npm run dev"
echo ""
echo "🌐 Available applications:"
echo "   Web App: http://localhost:3000"
echo "   Mobile App: Expo development server"
echo "   API Server: http://localhost:3001"
echo "   API Docs: http://localhost:3001/api-docs"
echo ""
echo "📚 Documentation:"
echo "   README.md - Project overview and setup instructions"
echo "   apps/*/README.md - Individual app documentation"
echo ""
echo "Happy coding! 🎯"
