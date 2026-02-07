# Edistone Real Estates - Premium Landing Page

A ultra-premium, high-fidelity real estate landing page built for Edistone Real Estates Private Limited using React, Next.js, Tailwind CSS, Lucide Icons, and Framer Motion.

## 🎯 Project Overview

This is a production-ready, pixel-perfect landing page showcasing luxury residential and commercial properties. The site features:

- **Ultra HD Design**: Optimized for large screens and premium viewing experience
- **Premium Animations**: Smooth transitions and interactive elements using Framer Motion
- **Interactive Components**: EMI Calculator, Lead Generation Forms, Dynamic Statistics
- **Responsive Design**: Fully responsive from mobile to ultra-wide displays
- **SEO Optimized**: Proper metadata, structured content, and fast loading
- **Lead Capture**: Integrated contact form with email validation

## 🚀 Key Features

### 1. **Premium Hero Section**
- Animated gradient background with floating blobs
- Call-to-action buttons with hover effects
- Quick statistics display
- Responsive layout

### 2. **Navigation**
- Sticky header with scroll detection
- Mobile-responsive hamburger menu
- Smooth navigation links

### 3. **About Section**
- Company overview with trust indicators
- Feature highlights (4 key points)
- Premium visual content

### 4. **Projects Showcase**
- 4 featured properties with cards
- Project details and amenities
- Gradient backgrounds with animations

### 5. **Features & Amenities**
- Premium features grid
- Industry certifications
- USP list with checkmarks

### 6. **Interactive EMI Calculator**
- Real-time EMI calculations
- Loan amount, interest rate, and tenure sliders
- Payment breakdown visualization
- Quick preset buttons

### 7. **Statistics Section**
- Animated counters
- Customer testimonials
- Social proof with ratings

### 8. **Lead Capture Form**
- Multi-field contact form
- Email validation
- Property type selection
- Success/Error messages
- Direct integration ready for ops@rigteq.com

### 9. **Premium Footer**
- Company information
- Quick links
- Contact details
- Social media links
- Scroll-to-top button

## 📋 Technical Stack

- **Framework**: Next.js 16 with App Router
- **React**: v19.2.3
- **Styling**: Tailwind CSS v4 with PostCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **API**: Next.js API Routes

## 🎨 Design Specifications

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Purple (#9333ea)
- **Accent**: Pink (#ec4899)
- **Background**: White to Light Slate

### Typography
- Clean, modern sans-serif fonts
- Responsive font sizes
- Proper hierarchy and spacing

### Animations
- Smooth fade-in transitions
- Staggered animations for list items
- Hover effects on interactive elements
- Continuous background animations

## 📁 Project Structure

```
newrepo/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── page.tsx                  # Main landing page
│   ├── layout.tsx                # Root layout with metadata
│   └── globals.css               # Global styles and animations
├── components/
│   ├── Navigation.tsx            # Header with navigation
│   ├── HeroSection.tsx           # Hero section with CTA
│   ├── AboutSection.tsx          # Company overview
│   ├── ProjectsSection.tsx       # Featured properties
│   ├── FeaturesSection.tsx       # Amenities & USPs
│   ├── EMICalculator.tsx         # Interactive calculator
│   ├── StatsSection.tsx          # Stats & testimonials
│   ├── LeadForm.tsx              # Contact form
│   └── Footer.tsx                # Footer with links
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── eslint.config.mjs
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Install additional packages
npm install lucide-react framer-motion
```

### Development

```bash
# Start development server
npm run dev

# Open browser at http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📧 Contact Form Integration

The contact form is ready to send leads to `ops@rigteq.com`. Currently, the API endpoint logs submissions. To enable email delivery:

**Update** `/app/api/contact/route.ts` with your email service:

```typescript
// Example with SendGrid, AWS SES, or Nodemailer
const emailResponse = await fetch('your-email-service-endpoint', {
  method: 'POST',
  body: JSON.stringify({
    to: 'ops@rigteq.com',
    subject: `New Property Inquiry - ${propertyType}`,
    html: emailContent,
  }),
});
```

## 🎯 Debug Mode

Toggle debug information by pressing `Ctrl+D` on the page. Shows:
- Components loaded status
- Animations active status
- Responsive design status
- Email form readiness

## 📱 Responsive Design

Optimized breakpoints:
- **Mobile**: 320px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px - 2560px
- **Ultra HD**: 2560px+

## ⚡ Performance Optimizations

- Code splitting with Next.js
- Image optimization (gradient placeholders)
- Lazy loading for sections
- Minimal JavaScript bundle
- CSS optimization with Tailwind

## 🔍 SEO Features

- Proper meta tags and descriptions
- Structured content hierarchy
- Fast page load times
- Mobile-friendly design
- Open Graph tags

## 📊 Key Metrics

- **Sections**: 9 major sections
- **Components**: 9 reusable React components
- **Forms**: 1 lead capture form
- **Animations**: 20+ animation effects
- **Testimonials**: 3 customer reviews
- **Properties**: 4 featured projects

## 🎁 Special Features

✨ **Premium Touches**:
- Animated blob background
- Floating card animations
- Smooth counter animations
- Interactive EMI calculator with visual breakdown
- Responsive hover effects
- Loading states
- Error handling
- Success confirmations

## 🔐 Security

- Input validation on contact form
- Email format validation
- Phone number validation
- CSRF protection ready
- No external tracking by default

## 📝 Content

All content is:
- SEO-optimized
- Focused on Edistone Real Estates
- No competitor references
- Professional tone
- Trust-building language

## 🚀 Deployment

Ready for deployment to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Self-hosted servers

## 📞 Support

For inquiries, visit the contact form or call the numbers provided on the page.

---

**Built with** ❤️ **for Edistone Real Estates Private Limited**

*Premium Real Estate Solutions | Trusted by 2,380+ Customers | 15+ Award-Winning Projects*
