# Quick Start Guide

## Medical Dashboard Setup

### 1. Prerequisites
- Node.js 16+ and npm installed
- PostgreSQL database running
- Git installed

### 2. Initial Setup

```bash
cd medical-dashboard

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local
```

### 3. Configure Environment

Edit `.env.local`:
```
NEXTAUTH_SECRET=<generate-with-: openssl rand -base64 32>
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL=postgresql://user:password@localhost:5432/medical_dashboard
```

### 4. Database Setup

```bash
# Generate Prisma Client
npx prisma generate

# Create/migrate database
npx prisma migrate dev --name init

# (Optional) View database
npx prisma studio
```

### 5. Development

```bash
# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### 6. Create Test Account

1. Click "Sign Up"
2. Fill in details:
   - Name: e.g., "John Doe"
   - Email: e.g., "john@example.com"
   - Role: Select "Patient" or "Doctor"
   - Password: Enter secure password
3. Click "Sign Up"
4. You'll be redirected to Sign In
5. Enter your credentials to sign in

### 7. Explore Features

- **Dashboard**: View your profile and stats
- **Medical Records**: Upload and manage documents
- **Appointments**: Book consultations
- **Doctor Portal**: (if signed as doctor) View patients
- **Admin Panel**: (if admin) Manage users

## Useful Commands

```bash
npm run dev          # Development server
npm run build        # Production build
npm start            # Start production server
npm run lint         # Run ESLint
npx prisma studio   # Open database UI
npx prisma reset    # Reset database (dev only)
```

## Project Structure

- `src/pages/` - Next.js pages and API routes
- `src/components/` - React components
- `src/lib/` - Configuration (Prisma, Auth)
- `src/types/` - TypeScript types
- `src/hooks/` - Custom React hooks
- `src/utils/` - Utilities and validators
- `src/styles/` - CSS styling
- `prisma/` - Database schema

## Next Steps

1. Set up your PostgreSQL database
2. Configure environment variables
3. Run migrations to create tables
4. Start the development server
5. Create a user account and explore

## Troubleshooting

**Database connection error:**
- Verify PostgreSQL is running
- Check DATABASE_URL is correct
- Ensure database exists

**NextAuth error:**
- Generate new NEXTAUTH_SECRET: `openssl rand -base64 32`
- Verify NEXTAUTH_URL matches localhost

**Build error:**
- Clear .next folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Support

For detailed documentation, see README.md
