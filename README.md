# BankHub

The interface of an internal banking tool, designed for banks in Saudi Arabia.

## Features

- Dashboard and customer list
- Documents and verification
- PDF and Excel tools
- Search, history, settings and admin pages

## Getting started

You need Node.js 20.19 or newer.

```bash
git clone https://github.com/0xzahed/Bank_Management.git
cd Bank_Management
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

## Good to know

- All data comes from `src/lib/mock-data.ts`. No real bank data is used.

## Built with

Next.js 14, React, TypeScript, Tailwind CSS, Recharts and Lucide icons.
