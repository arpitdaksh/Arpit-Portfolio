# Arpit Daksh — Portfolio

[![CI](https://github.com/arpitdaksh/Arpit-Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/arpitdaksh/Arpit-Portfolio/actions/workflows/ci.yml)

A responsive personal portfolio for **Arpit Daksh**, a full stack developer focused on generative AI and web applications. The site presents selected projects, skills, education, experience, achievements, and contact options in a single-page experience.

> **Live site:** Deployment has not yet been configured for this repository. See [Deployment](#deployment) to publish it with Vercel; add the resulting production URL here once the first deployment is live.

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
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Configuration

The contact form needs a Web3Forms access key. Create `.env.local` in the project root:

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

This is a standard Next.js application and can be deployed on Vercel:

1. Import [the GitHub repository](https://github.com/arpitdaksh/Arpit-Portfolio) into Vercel.
2. Keep the detected Next.js build settings (`npm run build`).
3. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the project's environment variables.
4. Deploy, then add the production URL to the Live site link at the top of this README.

Vercel can create preview deployments for pull requests and production deployments from the configured production branch. The repository includes a GitHub Actions workflow that runs lint and build checks on pushes and pull requests.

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
