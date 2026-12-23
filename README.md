# Md. Shajalal — Portfolio

[![Professional Electrician Booking project preview](https://s.wordpress.com/mshots/v1/https%3A%2F%2Fprofessional-electrician-booking.vercel.app/?w=1200)](https://professional-electrician-booking.vercel.app/)

A responsive personal portfolio built with React and Vite. It presents my background, skills, education, project work, coding profiles, and services, with navigation between dedicated pages and a theme toggle.

## Features

- Responsive navigation with desktop links and a mobile menu
- Home page with portfolio sections and contact form
- Dedicated pages for About, Skills, Projects, Education, Experience, Coding, Services, and Contact
- Project category filters and project links for GitHub code and live demos when available
- Light and dark theme toggle
- Responsive layouts styled with Tailwind CSS and DaisyUI

## Pages

| Route | Description |
| --- | --- |
| `/` | Portfolio overview and featured sections |
| `/about` | Background and interests |
| `/skills` | Technical skills and tools |
| `/projects` | Selected projects with category filters |
| `/education` | Academic background and coursework |
| `/experience` | Project experience |
| `/coding` | Coding and professional platform profiles |
| `/services` | Web development services |
| `/contact` | Contact details and message form |

## Tech Stack

- React 19
- Vite
- React Router
- Tailwind CSS 4 and DaisyUI
- React Icons
- Inter font via Fontsource

## Getting Started

### Requirements

- Node.js and npm

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal, usually `http://localhost:5173/`. If Vite reports that another dev server is already running, open that URL in your browser instead of starting a second server.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Project Structure

```text
src/
  assets/       Images and bundled assets
  components/   Navbar, footer, banner, and shared navigation
  pages/        Route pages and home page sections
  App.jsx       App shell, theme state, and route definitions
  main.jsx      React entry point
  index.css     Tailwind and shared project styles
public/         Static public assets
```

## Contact Form

The Contact page submits messages through FormSubmit's AJAX endpoint. The endpoint is configured in `src/pages/Contact.jsx`.
