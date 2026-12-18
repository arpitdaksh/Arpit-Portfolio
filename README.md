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

## Featured projects

Only projects with public source code and a live deployment are included. Each project links to its repository and demo.

### AI Interview Preparation Platform

- **Problem solved:** Generic question banks do not reflect a candidate's background or target role.
- **Real-world use:** Candidates can prepare from a job description, rehearse technical and behavioral rounds, practice coding, and review feedback before applying.
- **Tech stack:** React, Node.js, Express, MongoDB, JWT, OpenRouter AI.
- **Links:** [Source](https://github.com/arpitdaksh/AI-Interview-Preparation-Platform) · [Live demo](https://ai-interview-preparation-platform-kappa.vercel.app/)

### Pathwise - Clinical Symptom Triage

- **Problem solved:** Organizes symptom information into ranked possibilities and safety-oriented next steps.
- **Real-world use:** Users can review a triage summary, symptom history, and nearby care options. This is a prototype, not a diagnosis or a substitute for professional care.
- **Tech stack:** Python, Flask, React, scikit-learn, pandas, SQLite, Mapbox.
- **Links:** [Source](https://github.com/arpitdaksh/pathwise-clinical-triage) · [Live demo](https://pathwise-clinical-triage.onrender.com/)

### Weather Dashboard

- **Problem solved:** Brings current conditions and forecasts for multiple cities into one view.
- **Real-world use:** Search a city or use browser location to review current weather, forecast details, and map temperatures.
- **Tech stack:** JavaScript, HTML, CSS, Leaflet, Open-Meteo API.
- **Links:** [Source](https://github.com/arpitdaksh/Weather-Dashboard) · [Live demo](https://arpitdaksh.github.io/Weather-Dashboard/)

### AeroGuard AI - Air Quality Monitoring

- **Problem solved:** Makes pollutant readings and air-quality forecasts easier to compare and use when planning outdoor activity.
- **Real-world use:** Check a city's AQI, compare CPCB and US EPA readings, explore forecasts and what-if scenarios, and review activity guidance.
- **Tech stack:** Python, Flask, scikit-learn, Open-Meteo API, Tailwind CSS, JavaScript, Gemini API.
- **Links:** [Source](https://github.com/arpitdaksh/AeroGuard-AQI) · [Live demo](https://aeroguard-aqi-app.onrender.com/)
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

The contact form uses the `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` environment variable, configured for the production deployment. For local development, copy `.env.example` to `.env.local` and add a Web3Forms access key.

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





