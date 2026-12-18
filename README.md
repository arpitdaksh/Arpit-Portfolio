# Arpit Daksh — Portfolio

[![CI](https://github.com/arpitdaksh/Arpit-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/arpitdaksh/Arpit-Portfolio/actions/workflows/ci.yml)

A responsive personal portfolio for **Arpit Daksh**, a full stack developer focused on generative AI and web applications. The site presents selected projects, skills, education, experience, achievements, and contact options in a single-page experience.

> **Live site:** [arpit-daksh-portfolio.vercel.app](https://arpit-daksh-portfolio.vercel.app/)

## Overview

The portfolio includes:

- Animated introduction and navigation with responsive mobile menu.
- About, skills, project, education, experience, achievement, and leadership sections.
- Resume preview and download modal.
- Contact form integrated with Web3Forms, with submission status feedback.
- Responsive styling and motion effects for desktop and mobile.

## Tech stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 14 App Router, React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Motion and icons | Framer Motion, Lucide React |
| Contact delivery | Web3Forms |
| Hosting | Vercel (recommended) |

## Getting started

### Requirements

- Node.js 20 or later
- npm

### Install and run

```bash
git clone https://github.com/arpitdaksh/Arpit-Portfolio.git
cd Arpit-Portfolio
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Configuration

The contact form needs a Web3Forms access key. Copy `.env.example` to `.env.local` and add your Web3Forms access key:

```dotenv
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

Set the same variable in the deployment provider's environment settings. The key is used by the browser to submit directly to Web3Forms, so use a key intended for client-side form integrations and configure the provider's allowed domains where supported.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server on port 3000. |
| `npm run lint` | Run Next.js ESLint checks. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build locally. |

## Deployment

The production site is live at [arpit-daksh-portfolio.vercel.app](https://arpit-daksh-portfolio.vercel.app/). The GitHub repository is connected to Vercel for production deployments from `main` and preview deployments for pull requests.

The deployed site currently has no Web3Forms key configured, so its message form is disabled and directs visitors to the direct email link. To enable it, add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the Vercel project environment settings and redeploy. For local development, copy `.env.example` to `.env.local` and enter the key there.

The CI workflow runs lint and production build checks for pushes and pull requests.

## Project structure
```text
app/                    Next.js app router, global styles, metadata
components/layout/      Site navigation and footer
components/sections/    Portfolio page sections
components/ui/          Resume viewer and other reusable UI
lib/data.ts             Portfolio content
public/                 Static assets, profile image, and resume
```

## Contact

- GitHub: [arpitdaksh](https://github.com/arpitdaksh)
- LinkedIn: [Arpit Daksh](https://www.linkedin.com/in/arpit-daksh-6750362b5)
- Email: [arpit19411@gmail.com](mailto:arpit19411@gmail.com)



