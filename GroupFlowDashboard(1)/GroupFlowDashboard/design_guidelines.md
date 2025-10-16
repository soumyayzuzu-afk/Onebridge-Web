# Onebridge SaaS Dashboard - Design Guidelines

## Design Approach
**Selected Approach:** Hybrid system combining **Material Design** principles (for data-rich dashboard elements) with **reference inspiration from Linear** (clean, modern SaaS aesthetic) and **Brex** (professional financial/vendor management UX).

**Rationale:** This is a utility-focused, data-dense application requiring clarity, efficiency, and professional credibility. The design prioritizes information hierarchy and task completion over aesthetic experimentation.

---

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- **Teal Primary:** 188 100% 40% (Brand identity, CTAs, active states)
- **Teal Hover:** 188 100% 35% (Interactive feedback)
- **Teal Light:** 188 100% 95% (Backgrounds, subtle highlights)

**Accent & Status Colors:**
- **Success Green:** 122 39% 49% (Positive actions, growth indicators)
- **Error Red:** 0 84% 60% (Warnings, errors, destructive actions)
- **Warning Amber:** 38 92% 50% (Notifications, pending states)
- **Info Blue:** 217 91% 60% (Informational states)

**Neutral Grays:**
- **Gray 50:** 210 20% 98% (Sidebar, subtle backgrounds)
- **Gray 100:** 214 15% 91% (Borders, dividers)
- **Gray 600:** 215 16% 47% (Secondary text)
- **Gray 800:** 217 19% 27% (Primary text, headings)
- **White:** 0 0% 100% (Cards, primary backgrounds)

### B. Typography

**Font Family:** Inter (Google Fonts)
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

**Type Scale:**
- **H1 (Page Titles):** 36px/44px, Bold (text-4xl font-bold)
- **H2 (Section Headers):** 30px/36px, Semibold (text-3xl font-semibold)
- **H3 (Card Headers):** 20px/28px, Semibold (text-xl font-semibold)
- **Body Large:** 16px/24px, Regular (text-base)
- **Body:** 14px/20px, Regular (text-sm)
- **Caption/Labels:** 12px/16px, Medium (text-xs font-medium)
- **Numbers/KPIs:** 32px/40px, Bold (text-3xl lg:text-4xl font-bold)

**Text Colors:**
- Primary: Gray 800
- Secondary: Gray 600
- Disabled: Gray 400
- Links: Teal Primary (underline on hover)

### C. Layout System

**Spacing Primitives:** Tailwind units of **2, 4, 6, 8** (p-2, p-4, p-6, p-8, m-4, gap-6, etc.)

**Container Widths:**
- Full width sections: w-full
- Content max-width: max-w-7xl mx-auto
- Form cards: max-w-md to max-w-2xl (context-dependent)
- Sidebar: w-64 (fixed on desktop, full-width drawer on mobile)

**Grid Patterns:**
- KPI Grid: grid-cols-1 md:grid-cols-3 gap-6
- Quick Actions: grid-cols-1 md:grid-cols-3 gap-4
- Table Filters: grid-cols-1 md:grid-cols-4 gap-4
- Form Layouts: grid-cols-1 md:grid-cols-2 gap-6

**Responsive Breakpoints:**
- Mobile: Base (< 768px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Wide: xl (1280px+)

### D. Component Library

**1. Navigation Components**

*Header (Global):*
- Fixed top bar: h-16, bg-white, shadow-md, z-50
- Logo: Text "Onebridge" with group icon (Heroicons), teal, text-xl font-bold
- Search bar: Centered, max-w-md, rounded-lg, border focus:border-teal-500
- Notification bell: Badge with count (bg-red-500, rounded-full, -top-1, -right-1)
- Avatar dropdown: rounded-full, border-2 border-gray-200

*Sidebar (Global):*
- Desktop: Fixed left, w-64, bg-gray-50, h-screen, pt-20 (below header)
- Mobile: Hidden, revealed via hamburger (slide-in drawer with backdrop)
- Nav items: p-3 rounded-md, hover:bg-gray-100, active state: bg-teal-50 text-teal-600 border-l-4 border-teal-500
- Icons: Heroicons (w-5 h-5, mr-3)

**2. Form Elements**

*Input Fields:*
- Standard: w-full p-3 border border-gray-300 rounded-md focus:border-teal-500 focus:ring-2 focus:ring-teal-200
- Error state: border-red-500, text-red-600 error message below
- Labels: text-sm font-medium text-gray-700 mb-2
- Help text: text-xs text-gray-500 mt-1

*Buttons:*
- Primary: bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md font-medium shadow-sm
- Secondary: border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-md
- Destructive: bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md
- Icon buttons: p-2 rounded-md hover:bg-gray-100

*Dropdowns/Selects:*
- Same styling as inputs
- Chevron icon (Heroicons) on right

**3. Data Display Components**

*Cards:*
- Container: bg-white rounded-lg shadow-md p-6
- KPI Cards: Additional gradient border-l-4 (teal/green based on metric)
- Hover state: shadow-lg transition-shadow duration-200

*Tables:*
- Container: overflow-x-auto rounded-lg border border-gray-200
- Header: bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider p-4
- Rows: hover:bg-gray-50 p-4 border-b border-gray-100
- Sortable headers: Cursor pointer with chevron icon
- Status badges: Inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium (bg-green-100 text-green-800 for active)

*Charts (Chart.js):*
- Line charts: Teal stroke (#00A8CC), gradient fill to transparent
- Bar charts: Teal bars with gray-200 background grid
- Mini charts (KPIs): h-20, no axes, minimal padding
- Legend: Bottom aligned, text-sm text-gray-600

**4. Overlay Components**

*Modals:*
- Backdrop: fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40
- Container: Centered, max-w-md to max-w-2xl, bg-white rounded-lg shadow-xl p-6 z-50
- Header: text-xl font-semibold text-gray-800 mb-4
- Success modal: Green checkmark icon (Heroicons), centered
- Close button: Absolute top-4 right-4, text-gray-400 hover:text-gray-600

*Dropdowns (Notifications, Avatar):*
- Absolute positioned, mt-2, bg-white rounded-lg shadow-lg border border-gray-200
- Max height: max-h-96 overflow-y-auto
- Items: p-3 hover:bg-gray-50 cursor-pointer

**5. Progress & Feedback**

*Progress Bars:*
- Container: w-full h-2 bg-gray-200 rounded-full
- Fill: bg-teal-500 h-full rounded-full (transition-all duration-300)
- With label: Percentage text-sm text-gray-600 above bar

*Loading States:*
- Spinner: Animate-spin rounded-full border-4 border-gray-200 border-t-teal-500 (w-8 h-8)
- Skeleton: bg-gray-200 animate-pulse rounded (matching element shape)

*Badges & Pills:*
- Rounded-full px-3 py-1 text-xs font-medium
- Notification: bg-red-500 text-white
- Status: Contextual colors (green-100/green-800, amber-100/amber-800)

### E. Page-Specific Layouts

**Landing/Login Page:**
- Full viewport hero: bg-gradient-to-br from-primary to-chart-3
- Login card: Centered (max-w-md mx-auto mt-20), bg-white rounded-lg shadow-xl p-8
- Form spacing: mb-6 between fields
- Footer text: text-sm text-gray-500 mt-4 text-center

**Dashboard Page:**
- Main content: ml-0 md:ml-64 p-5 md:p-8
- KPI grid: mb-8, cards with h-full for equal height
- Quick actions: mb-8, cards with centered content and icon above text
- Activity table: Full width card with overflow-x-auto

**Registration Forms:**
- Multi-step indicator: Flex justify-between mb-8 (circles connected by lines)
- Form sections: Space-y-6 for field groups
- QR Code display: Centered in success modal (size-32)

**Settings Page:**
- Tab navigation: border-b border-gray-200 mb-6
- Tab buttons: px-4 py-2 border-b-2 (active: border-teal-500 text-teal-600)
- Content panels: Fade in with Framer Motion

### F. Animations & Interactions

**Framer Motion Patterns:**
- Page transitions: Fade in, initial={{ opacity: 0 }}, animate={{ opacity: 1 }}, duration: 0.5s
- Modals: Scale + fade, initial={{ opacity: 0, scale: 0.95 }}, animate={{ opacity: 1, scale: 1 }}
- Lists: Stagger children with 0.05s delay

**Micro-interactions:**
- Button hover: Scale slightly (scale-105) + shadow increase
- Card hover: Shadow elevation (shadow-md → shadow-lg)
- Input focus: Ring-2 ring-teal-200 + border-teal-500
- Notification bell: Wiggle animation on new notification

**Transitions:**
- All interactive elements: transition-all duration-200
- Charts: Animate data changes over 300ms
- Sidebar toggle: Slide transition duration-300

### G. Responsive Behavior

**Mobile (< 768px):**
- Sidebar: Hidden, hamburger menu in header (top-left)
- KPI grid: Single column (grid-cols-1)
- Tables: Horizontal scroll with sticky first column
- Search bar: Full width below header or hidden in dropdown

**Tablet (768px - 1023px):**
- Sidebar: Visible, fixed
- KPI grid: 2 columns (grid-cols-2)
- Forms: Single column layouts

**Desktop (1024px+):**
- Sidebar: Visible, w-64
- Full grid layouts (3-4 columns)
- Hover states active for all interactive elements

---

## Accessibility & Quality Standards

- **Color Contrast:** All text meets WCAG AA (4.5:1 minimum)
- **Focus States:** Visible ring-2 on all interactive elements
- **ARIA Labels:** On icon-only buttons and status indicators
- **Keyboard Navigation:** Tab order follows visual flow, Enter/Space for actions
- **Screen Reader:** Semantic HTML (nav, main, article), descriptive button text

---

## Demo Data Visual Treatment

- **Groups:** Display as cards with gradient backgrounds (teal variations)
- **Vendors:** Table rows with color-coded status dots
- **Logs:** Timeline with connecting lines and icon indicators
- **Charts:** Use October 10-15, 2025 date range, show upward trends with green highlights

This design creates a professional, data-dense SaaS dashboard that prioritizes usability and clarity while maintaining visual appeal through strategic use of color, whitespace, and modern UI patterns.