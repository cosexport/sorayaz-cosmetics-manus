# Soraya'z Cosmetics - Static Website

A modern, responsive, and fully static website for Soraya'z Cosmetics - Premium Moroccan Natural Beauty Products.

## Project Overview

This is a **100% frontend-only** website built with:
- **React 19** with Vite
- **Tailwind CSS 4** for styling
- **React Router** for navigation
- **TypeScript** for type safety
- **Responsive Design** (mobile-first)
- **SEO-optimized** structure

## Features

- **5 Main Pages**: Home, About Us, Products, Private Label/Wholesale, Contact
- **Modern Design**: Premium, elegant, feminine aesthetic with Moroccan heritage
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **No Backend Required**: Pure static site, ready for Vercel deployment
- **SEO-Friendly**: Meta tags, semantic HTML, clean structure
- **Fast Loading**: Optimized assets and minimal dependencies

## Project Structure

```
sorayaz_cosmetics/
├── client/
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── App.tsx         # Main app router
│   │   ├── main.tsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── public/             # Static assets
│   └── index.html          # HTML template
├── dist/                   # Build output (generated)
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Development

### Running Locally

```bash
pnpm dev
```

The site will be available at `http://localhost:3000`

### Building

```bash
pnpm build
```

This generates a production-ready build in the `dist/` folder.

## Deployment on Vercel

### Option 1: GitHub + Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Vercel will auto-detect Vite configuration
6. Click "Deploy"

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Vercel Configuration

The project is ready for Vercel with these defaults:
- **Build Command**: `pnpm build`
- **Output Directory**: `dist`
- **Install Command**: `pnpm install`

No additional configuration needed!

## Pages

### Home
- Hero section with brand headline
- Brand story and highlights
- Call-to-action buttons

### About Us
- Brand philosophy and values
- Moroccan heritage and natural ingredients
- Company mission

### Products
- Organized by category (Skincare, Haircare, Traditional)
- Product cards with descriptions and benefits
- Quality and safety information

### Private Label / Wholesale
- White label services explanation
- Process overview
- Benefits and features
- Contact CTA

### Contact
- Contact information (email, WhatsApp, phone)
- Contact form (UI only, no backend)
- Business hours

## Styling

The site uses **Tailwind CSS 4** with a premium color palette:
- **Primary Colors**: Beige, Nude, Soft Brown
- **Accent**: Gold
- **Typography**: Playfair Display (headings), Lora (body serif), Inter (body sans-serif)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size: ~545 kB (gzipped: ~149 kB)
- Fast page loads with Vite
- Responsive images and lazy loading ready
- SEO-optimized structure

## Customization

### Colors
Edit Tailwind theme in `client/src/index.css`

### Content
Update page content in `client/src/pages/`

### Components
Add new components in `client/src/components/`

### Fonts
Modify Google Fonts import in `client/src/index.css`

## Environment Variables

**No environment variables required!** This is a fully static site.

## License

MIT License - see LICENSE file for details

## Support

For questions or issues, contact: sales@sorayazcosmetics.com

---

**Built with ❤️ for Soraya'z Cosmetics**
