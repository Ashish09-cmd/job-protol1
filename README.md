# Broadway Jobs (`bi-jobs`)

A modern job portal web application built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5**, and **Tailwind CSS v4**. It provides a public job discovery experience, role-specific authentication and password recovery flows, and a comprehensive job seeker workspace.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
  - [Public Job Portal](#public-job-portal)
  - [Job Seeker Workspace](#job-seeker-workspace)
  - [Authentication & Onboarding](#authentication--onboarding)
  - [SEO & Structured Data](#seo--structured-data)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Available Scripts](#available-scripts)
- [Design System](#design-system)
- [Notes on Current Implementation](#notes-on-current-implementation)

---

## Overview

Broadway Jobs connects job seekers and employers through a clean, accessible interface:

- **Job Seekers** can search and filter opportunities, explore detailed job specifications, manage master and role-tailored profiles, track application stages, bookmark jobs, follow companies, and configure account/privacy preferences.
- **Employers** have dedicated registration (with multi-step company details and OTP verification), login, and password recovery portals.

---

## Features

### Public Job Portal

- **Landing Page (`/`)**:
  - Hero section with dynamic typewriter role highlights (`useTypewriter`) and live keyword search bar.
  - Featured vacancies tabbed by **All**, **Full-time**, and **Internships**.
  - Infinite dual-row placement partners showcase (`LogoMarquee`).
  - Tabbed **How It Works** walkthrough for job seekers and employers.
- **Category & Search (`/category`, `/search`)**:
  - Multi-facet filtering (job level, employment type, education level, industry) and sorting.
  - Autocomplete search suggestions API endpoint at `GET /api/search/suggestions?q=...`.
- **Job Details (`/[slug]`)**:
  - Full role summary, responsibilities, requirements, skills, company metadata, and sidebar actions.
  - Schema.org `JobPosting` JSON-LD injection and dynamic Open Graph metadata.
- **Support Pages (`/faq`, `/help-center`)**:
  - Audience-segmented, searchable FAQ browser with `FAQPage` JSON-LD structured data.
  - Help Center topic directory.

### Job Seeker Workspace

- **Overview (`/jobseeker`)**: KPI summary cards (*Applications sent*, *Profile views*, *Saved jobs*, *Companies followed*), profile completion ring (`ProgressRing`), application stage tracker, profile viewer insights, and job preferences summary.
- **Profile Management (`/jobseeker/me`)**:
  - **Master Profile**: About summary, work experience, education, skills, certifications, contact details, visibility controls, and employer interest metrics with modal editors.
  - **Job Profiles**: Role-specific tailored profiles.
- **Applications (`/jobseeker/applications`)**: Stage-filterable application tracker with status indicators and withdrawal support.
- **Saved Jobs (`/jobseeker/save-jobs`)**: Grid of bookmarked listings.
- **Followed Companies (`/jobseeker/company-follow`)**: Directory of followed organizations.
- **Workspace Search (`/jobseeker/search`)**: Paginated job and company search with match highlighting (`HighlightMatch`).
- **Settings (`/jobseeker/settings/*`)**: Modular settings for `/account`, `/profile`, `/notifications`, and `/privacy-visibility`, backed by `useSettingsForm` for dirty-state tracking and discard/save controls.

### Authentication & Onboarding

- **Job Seeker Flows**: Login (`/jobseeker/login`), registration (`/jobseeker/register`), and OTP-based password reset (`/jobseeker/forgot-password`).
- **Employer Flows**: Login (`/employer/login`), multi-step company registration with OTP verification (`/employer/register`), and OTP-based password reset (`/employer/forgot-password`).
- **Validation**: Schema-based form validation powered by **React Hook Form** and **Zod**.

### SEO & Structured Data

- Route-level `Metadata` and `generateMetadata` across public and dashboard pages.
- JSON-LD structured data helpers (`lib/utils/job-posting-schema.ts`, `lib/utils/faq-schema.ts`).
- `robots` `noindex, follow` directives on thin dynamic query result pages (`/search`, `/faq?q=...`).

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| Framework | [Next.js 16.3](https://nextjs.org/) (App Router) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) (`strict: true`) |
| UI Library | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) |
| Fonts | `Inter` and `Manrope` (`next/font/google`) |
| Icons | `@iconify/react`, `@iconify-icon/react` |
| Forms & Validation | `react-hook-form`, `@hookform/resolvers`, `zod` |
| Authentication | `next-auth` (v5 beta) |
| Class Utilities | `clsx`, `tailwind-merge` |
| Linting | ESLint 9 (`eslint-config-next`) |

---

## Project Structure

```text
bi-jobs/
├── app/
│   ├── (auth)/
│   │   ├── employer/               # Employer login, multi-step register, forgot-password
│   │   ├── jobseeker/              # Job seeker login, register, forgot-password
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   └── jobseeker/              # Workspace: overview, me, applications, save-jobs,
│   │                               # company-follow, search, settings/*
│   ├── (web)/                      # Public pages: home, [slug], category, search,
│   │                               # faq, help-center, employer-zone
│   ├── api/
│   │   └── search/suggestions/     # GET /api/search/suggestions
│   ├── styles/components/          # Component-specific CSS (header.css)
│   ├── globals.css                 # Tailwind v4 @theme tokens & base styles
│   ├── layout.tsx                  # Root layout & Google font setup
│   └── not-found.tsx               # Custom 404 page
├── components/
│   ├── auth/                       # Login, register, company registration & OTP reset flows
│   ├── clients-page/               # Public page sections (home, category, job-details, faq, help-center)
│   ├── dashboard/                  # Dashboard shell & jobseeker workspace components
│   ├── layout/                     # Header, Footer, NewsletterForm, SiteLayout
│   └── ui/                         # Reusable UI primitives (Button, Modal, Input, JobCard, etc.)
├── hooks/                          # useCountdown, useSettingsForm, useTypewriter
├── lib/
│   ├── api/                        # Client API wrappers (employer-auth, password-reset)
│   ├── config/                     # Site & navigation configuration
│   ├── constants/                  # Filter options, statuses, mock listings, static content
│   ├── data/                       # Data loaders for pages and dashboard views
│   ├── types/                      # TypeScript interfaces and domain types
│   ├── utils/                      # Filtering, sorting, formatting, search & JSON-LD builders
│   └── validation/                 # Zod schemas (auth, employer-auth, newsletter, password-reset)
├── public/                         # Static images, logos, and assets
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ recommended
- **npm** (or `pnpm` / `yarn`)

### Installation

```bash
git clone https://github.com/Ashish09-cmd/job-protol1.git
cd job-protol1
npm install
```

### Environment Variables

Create a `.env.local` file in the project root as needed:

```env
# Public base URL used for Schema.org JobPosting URLs in app/(web)/[slug]/page.tsx
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server at `http://localhost:3000` |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint across the codebase |

---

## Design System

Design tokens are defined centrally in `app/globals.css` using Tailwind CSS v4 `@theme`:

- **Brand & Semantic Colors**: Primary Blue (`#2563EB`), Success Green (`#16A34A`), Warning Amber (`#F59E0B`), Danger Red (`#DC2626`), plus neutral text and separator tokens.
- **Typography**: `Manrope` (`--font-manrope`) for headings and `Inter` (`--font-inter`) for body copy and controls.
- **Accessibility**: Semantic landmarks, `prefers-reduced-motion` support in custom animation hooks, and accessible interactive primitives under `components/ui/`.

---

## Notes on Current Implementation

- Job listings, dashboard metrics, FAQs, and auth/reset interactions are currently backed by mock data and data providers in `lib/constants/` and `lib/data/` ready to be swapped for backend APIs.
- The `/employer-zone` route currently contains a placeholder view pending full employer portal implementation.
