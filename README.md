# Hirrd - Job Portal (Practice Project)

![Project Banner](public/hirex.jpg)  


This is my personal **practice / learning project** — a full-stack **Job Portal** application I'm building while following the excellent tutorial by **RoadsideCoder** (Piyush Agarwal).

**Tutorial Link**:  
[Full Stack React JS Project (Job Portal) - with Tailwind, Supabase, Clerk, Shadcn UI](https://www.youtube.com/watch?v=2XF-HgauItk)

Original source code repo from the tutorial (for reference):  
https://github.com/piyush-eon/job-portal

## Project Status
**Ongoing / In Progress**  
I'm following the tutorial step-by-step to learn modern full-stack development.  
Not all features are complete yet — still implementing job posting, listings, authentication flows, saved jobs, etc.

## Tech Stack
- **Frontend**: React.js (Vite) + React Router  
- **Styling**: Tailwind CSS + Shadcn UI components  
- **Authentication**: Clerk  
- **Backend/Database**: Supabase (PostgreSQL + Auth integration)  
- **Other**: React Hook Form, Lucide Icons, etc.

## Features Implemented So Far
- Landing page with hero section, companies carousel, FAQs  
- Basic layout & theme setup (dark/light mode via theme-provider)  
- Header / Navigation with Clerk auth  
- Job listing page skeleton  
- UI components (Button, Card, Input, Accordion, etc.) from Shadcn  
- Supabase client setup in utils/supabase.js  
- Some static data (companies, FAQs)

## Features Still To Do (following the tutorial)
- Full Clerk authentication flow (sign-in, sign-up, protected routes)  
- Post a job form & functionality  
- My Jobs / Saved Jobs pages  
- Onboarding flow  
- Search & filtering on job listings  
- Supabase database tables & real-time queries  
- Deployment (Vercel/Netlify + Supabase)

## Setup Instructions (for my local dev)
1. Clone this repo  
   ```bash
   git clone https://github.com/Prashantstack-com/job-portal.git
   cd job-portal
