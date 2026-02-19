# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Before Going Live

### Update Contact Information

1. **Phone Number**: Search and replace `+917667514769` in:
   - `components/Header.tsx`
   - `components/Footer.tsx`
   - `components/WhatsAppButton.tsx`
   - `app/contact/page.tsx`

2. **WhatsApp Number**: Update in `components/WhatsAppButton.tsx` (line 6)

3. **Email**: Update `hr040792@gmail.com` in:
   - `components/Footer.tsx`
   - `app/contact/page.tsx`

4. **Google Maps**: Update the iframe src in `app/contact/page.tsx` with your exact location coordinates

5. **Domain**: Update `app/sitemap.ts` and `app/robots.ts` with your actual domain name

### Add Real Images

Replace placeholder images in:
- `components/sections/FleetSection.tsx`
- `app/fleet/page.tsx`

You can:
- Add images to `public/images/` folder
- Use Next.js Image component: `<Image src="/images/vehicle.jpg" ... />`
- Or update URLs to your image hosting service

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to change the color scheme

### Content
All text content is in the component files - easy to edit!

## 🚀 Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy (auto-detects Next.js)

That's it! Your site will be live in minutes.
