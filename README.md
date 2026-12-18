# Medical Dashboard

A full-stack medical dashboard web application built with **Next.js 16**, **React 19**, **TypeScript**, **Prisma (MongoDB)**, **NextAuth.js**, **Tailwind CSS**, and **Zustand**.

## Features

- **Role-Based Dashboards**: Dedicated views and workflows for **Patients (Users)**, **Doctors**, and **Administrators** (`/dashboard/user`, `/dashboard/doctor`, `/dashboard/admin`).
- **Authentication & Authorization**: Secure sign-in and sign-up powered by NextAuth.js and `bcryptjs`.
- **Appointment Booking**: Patients can browse doctors, book appointments, and manage their schedules; doctors can view and manage consultations and prescriptions.
- **Medical Records**: Upload, view, and manage medical records and files (`/medical-records`).
- **AI Health Chat**: Interactive chat interface for preliminary symptom/diagnosis assistance (`/chat`).
- **Admin Controls**: User management, doctor verification, system statistics, and analytics.

## Tech Stack

- **Framework**: Next.js 16 (Pages Router, Turbopack)
- **Language**: TypeScript
- **Database & ORM**: MongoDB with Prisma (`@prisma/client`)
- **Authentication**: NextAuth.js v4
- **Styling**: Tailwind CSS v4 & CSS Modules
- **State & Forms**: Zustand, React Hook Form, Zod, Axios

## Getting Started

### Prerequisites

- Node.js 18+ (or 20+ recommended)
- MongoDB instance (local or MongoDB Atlas)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

Required variables:
- `DATABASE_URL`: Your MongoDB connection string.
- `NEXTAUTH_URL`: Application URL (e.g., `http://localhost:3000`).
- `NEXTAUTH_SECRET`: A secure random string for signing NextAuth sessions.
- `NEXT_PUBLIC_API_URL`: Base API URL (e.g., `http://localhost:3000/api`).

### 3. Set Up Prisma

Generate the Prisma client and push the schema to MongoDB:

```bash
npx prisma generate
npx prisma db push
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build the production application
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
