# Abderrahmane Khalili — Engineering Portfolio

Responsive, dark-mode-first engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**.

## Sections

- **Hero & System Overview**: Personal bio, quick metrics (`>40%` Solarflow thermal efficiency, `8+` engineering projects, `ISO 50001 & 9001`, `150+` attendees led), and direct links.
- **About & Education**: Core engineering pillars and academic timeline from Al Khawarizmi High School to ENSA Berrechid.
- **Professional Experience**: Electrical maintenance, Siemens PLC/VFD automation, TGBT distribution, and electronics internships.
- **Filterable Projects Grid**: Filter across `All`, `Energy & Thermal`, `Automation & Electrical`, and `Software & AI`.
- **Skills**: Categorized grid covering Industrial Automation, Software & Tools, Energy & Environment, and Soft Skills.
- **Leadership & Activities**: Tabbed showcase of leadership roles, BDT+ events, Enactus, and EcoRise involvement.
- **Training & Certifications**: Badge grid covering AI, ISO 50001/9001, HVAC, solar thermal sizing, project management, and more.
- **Contact & Printable CV**: Direct clickable links (`mailto:`, `tel:`, LinkedIn, GitHub), copy-to-clipboard actions, front-end inquiry form with confirmation state, and a printable `/cv` page (`Print / Save as PDF`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npm run build
npm run lint
```

## Deploy to Vercel via GitHub

```bash
git branch -M main
git remote add origin https://github.com/Khalili-abderrahmane/portfolio.git
git push -u origin main
```

Then import the repository in [Vercel](https://vercel.com/new) and deploy with default Next.js settings.

## Deploy Directly with Vercel CLI

```bash
npx vercel --prod
```
