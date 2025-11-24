# Ops Enclave Landing Page

A Next.js landing page for Ops Enclave - a smart operations hub for contractors and cleaning companies.

## Features

- **Hero Section** with compelling value proposition
- **Feature Showcase** for CRM, Estimate Builder, and Document Tracker
- **Waitlist Form** with validation
- **Responsive Design** optimized for mobile and desktop
- **Professional Styling** with TailwindCSS

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- TailwindCSS
- React Hook Form + Zod validation
- Lucide React icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is optimized for deployment on Vercel. Simply connect your GitHub repository to Vercel for automatic deployments.

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
public/
└── images/
    └── logo.png
```

## Environment Variables

For production, you may want to configure:
- Email service integration for waitlist form
- Analytics tracking
- Custom domain settings