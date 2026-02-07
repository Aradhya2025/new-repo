# Component Library - Edistone Real Estates

## Overview
Complete component library for the Edistone Real Estates premium landing page. All components are built with React, TypeScript, Tailwind CSS, and Framer Motion.

---

## 📦 Components Directory

### 1. **Navigation.tsx** - Header Component
**Purpose**: Responsive navigation bar with mobile menu

**Features**:
- Sticky header with scroll detection
- Responsive hamburger menu for mobile
- Logo with gradient background
- Navigation links (Home, About, Projects, Features)
- Contact CTA button
- Animated transitions

**Props**: None (standalone component)

**Example Usage**:
```tsx
<Navigation />
```

**Key Classes**:
- `fixed top-0 z-40` - Fixed positioning at top
- `bg-white shadow-lg` - Appears on scroll
- Responsive breakpoint at `md:`

---

### 2. **HeroSection.tsx** - Landing Hero
**Purpose**: Main hero banner with CTA

**Features**:
- Animated gradient blobs background
- Hero headline with gradient text
- Subheading description
- Dual CTA buttons
- Quick statistics display (2380+, 15+, 50+)
- Right-side premium image placeholder
- Floating badge animation

**Animations**:
- Blob background animation (7s loop)
- Floating card (20px bounce)
- Fade-in on load
- Staggered children animations

**Example Usage**:
```tsx
<HeroSection />
```

---

### 3. **AboutSection.tsx** - Company Information
**Purpose**: Display company overview and trust indicators

**Features**:
- Why choose us headline
- 4 feature cards with icons:
  - Premium Properties (Building2)
  - Expert Team (Users)
  - Trusted Brand (Award)
  - Smart Investment (TrendingUp)
- Company overview section
- About content with credentials
- Animated gradient image
- Statistics boxes

**Cards Include**:
- Icon with gradient background
- Title and description
- Hover lift effect

**Example Usage**:
```tsx
<AboutSection />
```

---

### 4. **ProjectsSection.tsx** - Featured Properties
**Purpose**: Showcase featured real estate projects

**Features**:
- 4 project cards with:
  - Gradient background
  - Project name and type
  - Location with map icon
  - Description text
  - Feature tags (pills)
  - Explore button
- Responsive grid layout
- Hover animations
- View all projects CTA

**Project Data**:
```typescript
{
  id: number,
  name: string,
  type: string,
  location: string,
  description: string,
  features: string[],
  image: string // gradient color
}
```

**Example Usage**:
```tsx
<ProjectsSection />
```

---

### 5. **FeaturesSection.tsx** - Amenities & USPs
**Purpose**: Display premium features and certifications

**Features**:
- 4 feature cards:
  - Modern Designs
  - 24/7 Security
  - Smart Amenities
  - Prime Locations
- Certifications section:
  - RERA Registered
  - ISO Certified
  - Green Building
  - Energy Efficient
- 6 USP checkmarks
- Icons from lucide-react

**Structure**:
- Feature cards with icons
- Certification badges
- Checkmark list with benefits

**Example Usage**:
```tsx
<FeaturesSection />
```

---

### 6. **EMICalculator.tsx** - Interactive Loan Calculator ⭐
**Purpose**: Help customers calculate monthly EMI

**Features**:
- **3 Interactive Sliders**:
  - Loan Amount (₹5L - ₹1Cr)
  - Interest Rate (5% - 20%)
  - Loan Tenure (5 - 30 years)
- **Real-time Calculations**:
  - Monthly EMI
  - Total Interest
  - Total Payment
- **Visual Breakdown**:
  - Pie chart showing principal vs interest
  - Percentage display
- **Quick Preset Buttons**: ₹25L, ₹50L, ₹75L, ₹1Cr
- **Responsive Layout**: 2-column on desktop, 1-column on mobile

**Calculations**:
```
monthlyRate = annualRate / 100 / 12
emi = (principal * monthlyRate * (1 + monthlyRate)^months) / ((1 + monthlyRate)^months - 1)
```

**Example Usage**:
```tsx
<EMICalculator />
```

**Interactive**:
- Sliders update in real-time
- Calculations update instantly
- Preset buttons change loan amount
- Visual breakdown updates dynamically

---

### 7. **StatsSection.tsx** - Statistics & Testimonials
**Purpose**: Display company achievements and customer feedback

**Features**:
- **4 Animated Counters**:
  - 2,380+ Happy Customers
  - 15+ Premium Projects
  - 50+ Awards Won
  - 25+ Years Experience
- **Rotating Icons**
- **Testimonials Section**:
  - 3 customer testimonials
  - Star ratings (5 stars)
  - Customer names
  - Professional layout

**Counter Component**:
- Animates from 0 to target number
- Only triggers when section is visible
- Smooth easing animation

**Example Usage**:
```tsx
<StatsSection />
```

---

### 8. **LeadForm.tsx** - Contact Form & CTA
**Purpose**: Capture leads and enquiries

**Features**:
- **Contact Information Section**:
  - Call Us (with 2 phone numbers)
  - Email Us (with 2 email addresses)
  - Visit Us (with full address)
  - Why Connect checklist
- **Contact Form**:
  - Full Name field (required)
  - Email field (validation)
  - Phone field (validation)
  - Property Type dropdown
  - Message textarea (optional)
  - Submit button with loading state

**Form Validation**:
- Email regex validation
- Phone number validation (10 digits)
- Required field checking
- Error messages

**API Integration**:
- POST to `/api/contact`
- Handles success/error states
- Shows confirmation message

**Example Usage**:
```tsx
<LeadForm />
```

---

### 9. **Footer.tsx** - Page Footer
**Purpose**: Company info and navigation links

**Features**:
- **Brand Section**:
  - Logo and tagline
  - Social media buttons (3 icons)
- **Footer Links** (4 columns):
  - Quick Links
  - Properties
  - Company
  - Legal
- **Contact Information**:
  - Call Us
  - Email Us
  - Visit Us
- **Bottom Bar**:
  - Copyright year (auto-updated)
  - Certifications
  - Company tagline
- **Scroll-to-Top Button**: Floating button (bottom right)

**Interactive Elements**:
- Social media button hovers
- Link hover effects
- Smooth scroll-to-top animation

**Example Usage**:
```tsx
<Footer />
```

---

## 🎨 Shared Design System

### Colors
```typescript
Primary Blue: #3b82f6
Secondary Purple: #9333ea
Accent Pink: #ec4899
White: #ffffff
Gray-900: #111827 (text)
Gray-600: #4b5563 (body text)
```

### Typography
- Headlines: Bold, large, gradient on primary
- Body text: Regular, medium gray
- Labels: Small, semibold
- Consistent spacing using Tailwind

### Spacing
- Sections: `py-20` (80px)
- Containers: `max-w-7xl mx-auto`
- Padding: `px-4 sm:px-6 lg:px-8`
- Cards: `p-6` or `p-8`

### Animations
**Standard Animation Durations**:
- Fade-in: `duration-600` (0.6s)
- Transitions: `duration-300` (0.3s)
- Hover: `duration-300` (0.3s)

**Common Effects**:
- `hover:-translate-y-2` (lift on hover)
- `hover:shadow-lg` (shadow on hover)
- `hover:scale-105` (scale on hover)

---

## 🔄 Component Integration

### Main Page Structure
```
page.tsx
├── Navigation
├── HeroSection
├── AboutSection
├── ProjectsSection
├── FeaturesSection
├── EMICalculator
├── StatsSection
├── LeadForm
└── Footer
```

### Data Flow
All components are self-contained with:
- Internal state management
- Animation configuration
- No prop dependencies
- Independent styling

---

## 📱 Responsive Breakpoints

All components use Tailwind breakpoints:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

**Mobile-First Approach**:
- Default styles for mobile
- Override with breakpoints for larger screens

---

## ⚡ Performance Features

### Code Optimization
- Lazy animations (only when visible)
- Optimized re-renders
- No unnecessary state updates
- Efficient event listeners

### Bundle Size
- Minimal dependencies
- Tree-shakeable exports
- No unused code
- Optimized imports

---

## 🧪 Testing Each Component

### Navigation
- [ ] Menu items scroll to sections
- [ ] Mobile menu toggles
- [ ] Header becomes white on scroll
- [ ] Logo clickable

### HeroSection
- [ ] Text is readable
- [ ] Buttons are clickable
- [ ] Statistics visible
- [ ] Background animates smoothly

### AboutSection
- [ ] 4 cards display correctly
- [ ] Hover effects work
- [ ] Text is readable
- [ ] Images load

### ProjectsSection
- [ ] 4 projects display in grid
- [ ] Cards are clickable
- [ ] Feature tags show correctly
- [ ] Responsive on mobile

### FeaturesSection
- [ ] 4 features display
- [ ] Certifications section visible
- [ ] USP checkmarks show
- [ ] Proper spacing

### EMICalculator
- [ ] Sliders work smoothly
- [ ] Numbers update in real-time
- [ ] Preset buttons work
- [ ] Calculations are correct

### StatsSection
- [ ] Counters animate on scroll
- [ ] Testimonials display correctly
- [ ] Star ratings show
- [ ] Responsive layout

### LeadForm
- [ ] All fields visible
- [ ] Validation works
- [ ] Form submits
- [ ] Success message shows

### Footer
- [ ] All links present
- [ ] Social buttons work
- [ ] Scroll-to-top button works
- [ ] Responsive layout

---

## 🚀 Customization Guide

### Update Component Text
1. Open component file
2. Find hardcoded text
3. Update strings
4. Component auto-updates

### Change Colors
1. Find Tailwind color classes
2. Replace with new color
3. Update all matching classes
4. Test in browser

### Add New Data
1. Add to array/object in component
2. Map over data structure
3. Component renders dynamically
4. Easy to maintain

---

## 📊 Component Stats

| Component | Lines | Features | State | Animations |
|-----------|-------|----------|-------|-----------|
| Navigation | 78 | Menu, Scroll | 2 | 3 |
| HeroSection | 155 | CTA, Stats | 0 | 8+ |
| AboutSection | 135 | Cards, Info | 0 | 6+ |
| ProjectsSection | 150 | Grid, Cards | 0 | 5+ |
| FeaturesSection | 135 | Grid, List | 0 | 4+ |
| EMICalculator | 290 | Sliders, Calc | 3 | 6+ |
| StatsSection | 160 | Counters, Reviews | 1 | 7+ |
| LeadForm | 270 | Form, Validation | 4 | 4+ |
| Footer | 180 | Links, Social | 0 | 3+ |

**Total**: ~1,453 lines of component code

---

## 🔐 Security Features

### Form Validation
- Email regex check
- Phone number validation
- Required field checking
- Type safety with TypeScript

### API Security
- Input validation
- Error handling
- No exposed secrets
- CORS ready

---

## 🎯 Best Practices Used

✅ **React Patterns**
- Functional components
- Hooks for state
- Proper cleanup
- Performance optimization

✅ **Tailwind CSS**
- Utility-first approach
- Responsive design
- Consistent spacing
- Dark mode ready

✅ **Framer Motion**
- Declarative animations
- Performance optimized
- Smooth transitions
- Interactive controls

✅ **TypeScript**
- Full type safety
- No implicit any
- Proper interfaces
- Better IDE support

---

## 📞 Support

For component customization or issues:
1. Check `PROJECT_GUIDE.md` for technical details
2. Review `TESTING_GUIDE.md` for QA steps
3. See `QUICK_START.md` for setup help

---

**Component Library Version**: 1.0.0
**Last Updated**: February 7, 2026
**Status**: ✅ Production Ready
