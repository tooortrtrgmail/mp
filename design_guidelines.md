# Design Guidelines: Mpumalanga CET College Website

## Design Approach

**Selected Approach**: Design System (Material Design principles) with institutional refinement
**Justification**: Educational institutions require trustworthy, accessible, and stable interfaces that prioritize information clarity and usability over visual trends. The content-heavy nature (profiles, policies, programmes, forms) demands systematic component design and clear information hierarchy.

**Key Design Principles**:
- Institutional Trust: Professional, stable design that conveys credibility
- Accessibility First: WCAG AA compliant with clear contrast and readable typography
- Information Clarity: Structured layouts that make complex information digestible
- Purposeful Interaction: Every element serves a clear functional purpose

---

## Core Design Elements

### A. Color Palette

**Primary Colors** (derived from existing college branding):
- **Primary Blue**: 210 85% 35% (Deep professional blue from logo)
- **Primary Blue Light**: 210 75% 50% (Interactive states)
- **Accent Orange**: 25 95% 55% (Call-to-action highlights from logo)

**Neutral Palette**:
- **Background**: 0 0% 98% (Light mode)
- **Surface**: 0 0% 100% (Cards, containers)
- **Text Primary**: 210 25% 15% (High contrast body text)
- **Text Secondary**: 210 15% 45% (Supporting text)
- **Border**: 210 20% 88% (Subtle divisions)

**Dark Mode** (optional for accessibility):
- **Background**: 210 20% 12%
- **Surface**: 210 18% 16%
- **Text Primary**: 0 0% 95%

**Semantic Colors**:
- **Success**: 145 65% 42% (Enrollment confirmations)
- **Warning**: 38 92% 50% (Important notices)
- **Error**: 0 72% 51% (Form validation)
- **Info**: 210 85% 50% (Educational content highlights)

### B. Typography

**Font Families** (Google Fonts):
- **Headings**: 'Inter', sans-serif (weights: 600, 700)
- **Body**: 'Inter', sans-serif (weights: 400, 500)
- **Accents/Stats**: 'Inter', sans-serif (weight: 700)

**Type Scale**:
- **Hero Heading**: text-5xl md:text-6xl, font-bold, leading-tight
- **Page Heading**: text-4xl md:text-5xl, font-bold
- **Section Heading**: text-3xl md:text-4xl, font-semibold
- **Card Heading**: text-xl md:text-2xl, font-semibold
- **Body Large**: text-lg, font-normal
- **Body**: text-base, font-normal
- **Small**: text-sm, font-medium
- **Caption**: text-xs, font-medium

### C. Layout System

**Container Strategy**:
- **Full Width Sections**: w-full with inner max-w-7xl mx-auto px-6 md:px-8
- **Content Sections**: max-w-6xl mx-auto
- **Prose Content**: max-w-4xl mx-auto (policies, programme details)
- **Forms**: max-w-2xl mx-auto

**Spacing Primitives** (Tailwind units):
- **Micro spacing**: 2, 3, 4 (buttons, form elements)
- **Component spacing**: 6, 8, 12 (card padding, element gaps)
- **Section spacing**: 16, 20, 24, 32 (vertical rhythm between sections)
- **Desktop**: py-20 to py-32 for sections
- **Mobile**: py-12 to py-16 for sections

**Grid Layouts**:
- **Centres Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6
- **Programme Cards**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-8
- **Profile Cards**: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4, gap-6
- **Two-Column Forms**: grid-cols-1 md:grid-cols-2, gap-6

### D. Component Library

**Navigation**:
- Sticky header with college logo, main navigation, search icon, and CTA
- Mega menu dropdowns for About, Centres, Programmes sections
- Mobile: Slide-in drawer navigation
- Footer: Multi-column with sitemap, contact, social links, newsletter signup

**Hero Section** (Homepage):
- Full-width background image of college campus/students learning
- Overlay gradient: from blue (60% opacity) to transparent
- Centered content with college tagline, primary CTA (Enrol Today), secondary CTA (Explore Programmes)
- Stats bar overlay: Total students, Programmes offered, Community centres

**Cards**:
- **Programme Cards**: Image header, title, brief description, admission requirements summary, "Learn More" link, border-l-4 with accent color
- **Centre Cards**: Location pin icon, centre name, address, contact, offered programmes list, white background with subtle shadow
- **Profile Cards**: Circular profile photo, name, title, short bio, "View Full Profile" link
- **Vacancy Cards**: Job title, department, closing date, application requirements, "Apply Now" button

**Forms**:
- Labeled inputs with placeholders, focus:ring-2 ring-primary
- File upload zones with drag-and-drop, accepted formats display
- Multi-step forms for Student Registration (Progress indicator at top)
- Validation: Inline error messages in red below fields
- Success states: Green checkmark with confirmation message

**Data Display**:
- **Policy Repository**: Searchable table with document name, category, date, download icon
- **Tender Listings**: Accordion items with tender number, description, closing date, download documents button
- **Events**: Timeline layout with date badge, event title, location, "Register" CTA

**Buttons**:
- **Primary**: bg-primary text-white, hover:bg-primary-light, px-6 py-3, rounded-lg
- **Secondary**: border-2 border-primary text-primary, hover:bg-primary hover:text-white
- **Outline on Images**: bg-white/10 backdrop-blur-md border-2 border-white text-white (no additional hover states)
- **Icon Buttons**: Circular, p-3, hover:bg-surface

**Icons**: Heroicons (via CDN) - use outline style for navigation, solid for emphasis

### E. Animations

**Minimal, Purpose-Driven**:
- **Page Transitions**: Subtle fade-in for content sections (0.3s ease)
- **Hover States**: Scale cards slightly (scale-105) on hover for programme/centre cards
- **Form Feedback**: Shake animation for validation errors
- **Loading States**: Spinner for form submissions, skeleton loaders for data-heavy pages
- Avoid: Parallax, scroll-triggered animations, flashy transitions

---

## Page-Specific Guidelines

**Homepage**:
- Hero with campus image, overlay, CTAs
- Vision/Mission cards (3-column grid)
- Featured programmes carousel (4 visible at desktop)
- Latest news/events (2-column grid)
- Quick links section (Centres, Vacancies, Tenders)
- Stats section (students enrolled, centres, success rate)

**About Section**:
- Vision/Mission: Large typography with icon accents
- Profiles: Filterable grid by role (Management, Council, Academic Board, SRC)
- Policies: Searchable table with category filters and PDF download

**Centres Page**:
- Interactive map (optional: Google Maps embed)
- Filterable grid of centre cards by region/programme type
- Each card shows full details without requiring click-through

**Programmes**:
- Category navigation sidebar (sticky on desktop)
- Programme cards with expandable details
- Admission requirements highlighted in colored callout boxes

**Careers/Vacancies**:
- Filters: Department, Location, Closing Date
- Application form modal with document upload (CV, Qualifications, ID)

**Vendor Registration & Tenders**:
- Two-step registration form
- Document checklist with upload status indicators
- Tender listings with clear deadlines and download buttons

**Student Registration**:
- Multi-step form (Personal Info → Programme Selection → Documents → Review)
- Progress bar showing completion percentage
- Document requirements checklist

---

## Images

**Hero Image**: Large, high-quality photograph of students in a learning environment at the college. Should show diverse students engaged, bright natural lighting, modern classroom or outdoor campus setting. Place as full-width background spanning 80vh with gradient overlay (from 210 85% 35% at 60% opacity to transparent).

**Programme Cards**: Smaller (400x300px) representative images for each programme type - students in vocational training, adult learners in classrooms, skills workshops. Place as card headers.

**Profile Photos**: Circular headshots (200x200px minimum) for management, council members, academic board, SRC profiles.

**Centre Listings**: Optional small thumbnails (150x150px) of each centre building for visual recognition.

**About Section**: Optional banner image showing college campus or community engagement activities (1200x400px).