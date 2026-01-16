# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Basic installations on bash
npm create vite@latest job-portal -- --template react
cd job-portal
npm install

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

npm install @clerk/clerk-react
npm install @supabase/supabase-js

npm install react-router-dom axios

npm install react-hook-form zod @hookform/resolvers

npm install lucide-react

npm install -D tailwindcss-animate
npm install class-variance-authority clsx tailwind-merge
npx shadcn@latest init

npx shadcn@latest add button input form dialog select textarea card

shadcn/ui adds styles like this to index.css

folder tricks 
"./" means “from the same folder”
"../" means “go up one folder”