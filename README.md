# Servi Travels Patna - Travel Agency Website

A fully responsive, production-ready travel agency website built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Fully Responsive Design** - Mobile-first approach with seamless experience across all devices
- **Modern UI/UX** - Clean, premium design with smooth animations using Framer Motion
- **SEO Optimized** - Meta tags, semantic HTML, and optimized for search engines
- **Performance Optimized** - Fast loading times and optimized images
- **Production Ready** - Ready for deployment on Vercel
- **Multiple Pages** - Home, About, Services, Fleet, Contact, and Booking pages
- **Interactive Forms** - Contact and booking forms with validation (stored in SQL database)
- **WhatsApp Integration** - Floating WhatsApp button for quick contact
- **Google Maps** - Embedded map showing business location

## 📁 Project Structure

```
travel/
├── app/
│   ├── about/
│   │   └── page.tsx          # About Us page
│   ├── booking/
│   │   └── page.tsx          # Booking form page
│   ├── contact/
│   │   └── page.tsx          # Contact page with form
│   ├── fleet/
│   │   └── page.tsx          # Fleet details page
│   ├── services/
│   │   └── page.tsx          # Services listing page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with Header/Footer
│   └── page.tsx              # Home page
├── components/
│   ├── sections/
│   │   ├── Hero.tsx          # Hero section
│   │   ├── ServicesOverview.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── FleetSection.tsx
│   │   ├── Testimonials.tsx
│   │   └── ContactCTA.tsx
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   └── WhatsAppButton.tsx    # Floating WhatsApp button
├── public/                   # Static assets
├── .gitignore
├── .eslintrc.json
├── next.config.js
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## 🛠️ Installation

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd travel
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up the database**
   Create a `.env` file in the root with:
   ```
   DATABASE_URL="file:./dev.db"
   ```
   Then run:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
   This creates the SQLite database and tables for bookings and contacts. Data is stored in `prisma/dev.db`.

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Database Tables

- **bookings** – Pickup/drop locations, date, time, vehicle, name, phone, message
- **contacts** – Name, phone, service type, message

### “Completed” = delete data

When you finish handling a booking/contact, delete it via the admin APIs:

- **List bookings**: `GET /api/admin/booking` (send header `x-admin-token: <ADMIN_TOKEN>`)
- **Delete booking (completed)**: `DELETE /api/admin/booking` with JSON `{ "id": "<bookingId>" }`
- **List contacts**: `GET /api/admin/contact` (send header `x-admin-token: <ADMIN_TOKEN>`)
- **Delete contact (completed)**: `DELETE /api/admin/contact` with JSON `{ "id": "<contactId>" }`

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 🚀 Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed)
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Deploy to production**
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via GitHub

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import project on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure settings
   - Click "Deploy"

### Option 3: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository or upload the project folder
4. Configure project settings (auto-detected for Next.js)
5. Click "Deploy"

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory for environment-specific variables:

```env
# Add your environment variables here if needed
# Example:
# NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key
# NEXT_PUBLIC_PHONE_NUMBER=917667514769
# NEXT_PUBLIC_WHATSAPP_NUMBER=917667514769
```

## 📝 Customization

### Update Contact Information

1. **Phone Number**: Update in `components/Header.tsx`, `components/Footer.tsx`, `components/WhatsAppButton.tsx`, and `app/contact/page.tsx`
2. **Email**: Update in `components/Footer.tsx` and `app/contact/page.tsx`
3. **WhatsApp Number**: Update in `components/WhatsAppButton.tsx` (line 6)

### Update Google Maps Location

Edit the iframe src in `app/contact/page.tsx` to point to your exact location.

### Update Colors

Modify the color scheme in `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#8B0000",  // Dark Red
    dark: "#6B0000",
    light: "#A00000",
  },
}
```

### Add Real Images

Replace placeholder images in:
- `components/sections/FleetSection.tsx`
- `app/fleet/page.tsx`

Update image URLs or add images to the `public/` folder and reference them.

## 🎨 Design Features

- **Color Scheme**: White + Dark Red (#8B0000)
- **Animations**: Framer Motion for smooth transitions
- **Typography**: Inter font family
- **Responsive Breakpoints**: Mobile-first with Tailwind CSS breakpoints
- **Icons**: React Icons (Feather Icons)

## 📱 Pages Overview

1. **Home** (`/`) - Hero, services overview, why choose us, fleet, testimonials, CTA
2. **About** (`/about`) - Company story, mission, vision, values
3. **Services** (`/services`) - Detailed service listings
4. **Fleet** (`/fleet`) - Vehicle details with images and features
5. **Contact** (`/contact`) - Contact form, info, and Google Maps
6. **Booking** (`/booking`) - Booking form with pickup/drop locations

## 🔒 Security Best Practices

- Form validation on client-side
- Environment variables for sensitive data
- HTTPS enforced on Vercel
- Input sanitization recommended for production (add server-side validation)

## 📊 Performance Optimization

- Image optimization with Next.js Image component
- Code splitting with Next.js App Router
- CSS optimization with Tailwind CSS
- Lazy loading for images and components
- Optimized fonts with next/font

## 🐛 Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

### Build errors
- Clear `.next` folder: `rm -rf .next`
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

## 📄 License

This project is created for Servi Travels Patna.

## 🤝 Support

For issues or questions, please contact the development team.

---

Built with ❤️ using Next.js, React, TypeScript, and Tailwind CSS
