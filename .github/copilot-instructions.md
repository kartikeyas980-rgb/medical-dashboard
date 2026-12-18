# Medical Dashboard Development Instructions

## Project Overview
Medical Dashboard is a comprehensive Next.js healthcare platform featuring:
- Multi-role authentication (Patient, Doctor, Admin)
- Medical record management
- Appointment scheduling
- AI chat interface
- Role-based dashboards
- Admin analytics and user management

## Technology Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, CSS Modules
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js
- **Validation**: Zod
- **HTTP**: Axios

## Setup Checklist

- [x] Project scaffolded with create-next-app
- [x] Dependencies installed (next-auth, prisma, bcryptjs, axios, react-hook-form, zod)
- [x] Directory structure created
- [x] Prisma schema defined
- [x] Type definitions added
- [x] Utility functions implemented
- [x] Custom hooks created
- [x] Common components built
- [x] Layout components implemented
- [x] API routes created
- [x] Authentication pages setup
- [x] Dashboard pages created
- [x] CSS styling implemented
- [x] Environment files configured

## Database Setup

1. **Create PostgreSQL database**
   ```bash
   createdb medical_dashboard
   ```

2. **Configure DATABASE_URL in .env.local**
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/medical_dashboard"
   ```

3. **Run Prisma migrations**
   ```bash
   npx prisma migrate dev --name init
   ```

4. **View database in Prisma Studio**
   ```bash
   npx prisma studio
   ```

## Authentication Setup

1. **Generate NextAuth secret**
   ```bash
   openssl rand -base64 32
   ```

2. **Update .env.local with NEXTAUTH_SECRET**
   ```
   NEXTAUTH_SECRET=<generated-secret>
   NEXTAUTH_URL=http://localhost:3000
   ```

## Running the Project

1. **Start development server**
   ```bash
   npm run dev
   ```

2. **Access the application**
   - Open http://localhost:3000
   - Navigate to /auth/signup to create an account
   - Sign in and access role-specific dashboards

## Key Features

### Authentication
- Credential-based login with email/password
- JWT session management
- Role-based access control
- Protected routes with useAuth hook

### Medical Records
- Upload and manage documents
- Support for multiple file types
- User-specific record access

### Appointments
- Book consultations with verified doctors
- Status tracking (Pending, Confirmed, Completed)
- Doctor and patient views

### Admin Features
- User management
- Doctor verification
- System analytics
- Activity monitoring

## Project Structure

```
src/
├── components/          # React components by domain
├── pages/              # Next.js pages and API routes
├── lib/                # Configuration (Prisma, Auth)
├── types/              # TypeScript definitions
├── hooks/              # Custom React hooks
├── utils/              # Helpers and validators
└── styles/             # CSS modules
```

## Common Development Tasks

### Adding a new API endpoint
1. Create file in `src/pages/api/`
2. Handle HTTP methods
3. Add authentication checks if needed
4. Use Prisma for database operations

### Adding a new page
1. Create file in `src/pages/`
2. Wrap with appropriate layout
3. Add authentication if needed
4. Style with CSS modules

### Adding a new component
1. Create in `src/components/<feature>/`
2. Define TypeScript types
3. Import and use in pages

### Database changes
1. Update `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name <description>`
3. Regenerate Prisma Client

## Notes for Future Development

- Implement AI chat integration (OpenAI API)
- Add file upload handling (AWS S3 or similar)
- Implement real-time notifications
- Add video consultation feature
- Integrate payment processing
- Add email notifications
- Implement advanced analytics
- Add multi-language support

## Troubleshooting

**Database connection issues**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env.local
- Test connection: `npx prisma db execute --stdin < query.sql`

**NextAuth errors**
- Ensure NEXTAUTH_SECRET is set
- Verify NEXTAUTH_URL matches current environment
- Check session configuration

**TypeScript errors**
- Run `npm run build` to check full project
- Ensure all types are properly imported
- Check tsconfig.json paths configuration

## Performance Optimization Tips

- Enable React Compiler in next.config.js
- Use Turbopack for faster builds
- Implement dynamic imports for large components
- Cache API responses appropriately
- Optimize database queries with Prisma
