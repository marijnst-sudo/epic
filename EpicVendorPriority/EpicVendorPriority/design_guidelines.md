# EPIC Vendor Management System - Design Guidelines

## Design Approach

**Selected Approach:** Design System - Ant Design
**Justification:** EPIC is a data-heavy enterprise application requiring efficient information display, complex tables, and professional dashboard components. Ant Design excels at enterprise interfaces with robust data table components, clear visual hierarchy for metrics, and established patterns for productivity tools.

**Design Principles:**
- Information clarity over visual flourish
- Efficient data scanning and comprehension
- Professional, trustworthy aesthetic for B2B context
- Consistent patterns for reduced cognitive load

---

## Typography System

**Primary Font:** Inter (via Google Fonts)
**Secondary Font:** JetBrains Mono (for data/metrics display)

**Hierarchy:**
- **Page Titles:** Inter, 32px (2xl), 700 weight, -0.02em tracking
- **Section Headers:** Inter, 24px (xl), 600 weight
- **Card Headers:** Inter, 18px (lg), 600 weight
- **Table Headers:** Inter, 14px (sm), 600 weight, uppercase, 0.05em tracking
- **Body Text:** Inter, 16px (base), 400 weight
- **Data/Metrics:** JetBrains Mono, 14-20px, 500 weight (for KPI values, scores, percentages)
- **Labels/Captions:** Inter, 14px (sm), 500 weight
- **Micro Text:** Inter, 12px (xs), 400 weight

---

## Layout System

**Spacing Scale:** Use Tailwind units of **2, 3, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Card margins: m-4 or m-6
- Table cell padding: p-3
- Dashboard grid gaps: gap-6

**Grid Structure:**
- Main container: max-w-7xl with px-6
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 for KPI overview
- Data tables: Full-width within container
- Sidebar navigation: Fixed 240px width on desktop, collapsible on mobile

---

## Component Library

### Navigation
**Top Navigation Bar:**
- Fixed height: h-16
- Logo placement: Left aligned with pl-6
- Main nav items: Horizontal spacing gap-8
- User profile: Right aligned with pr-6
- Subtle border-bottom for definition

**Sidebar (Optional Secondary Nav):**
- Carrier categories/filters
- Quick actions panel
- Collapsible sections with smooth transitions

### Dashboard Components

**KPI Summary Cards:**
- Grid layout: 4 cards on desktop (grid-cols-4)
- Card structure: p-6, rounded-lg border
- Metric value: Large monospace font (text-4xl)
- Label: Small caps above metric
- Trend indicator: Arrow icon with percentage change
- Subtle icon in top-right corner

**Carrier Table:**
- Zebra striping for row distinction
- Fixed header on scroll
- Column structure: Carrier Name (flex-1), Distribution Type (120px), Market (100px), Score (80px), KPI columns (80-100px each)
- Sortable headers with chevron indicators
- Action column: Right-aligned with 3-dot menu
- Row hover state for interactivity
- Pagination: Bottom-aligned, showing "X-Y of Z carriers"

**Status Badges:**
- Pill-shaped: rounded-full, px-3, py-1
- Segment indicators: "Tier 1", "Tier 2", "Tier 3"
- Metric status: "Compliant", "At Risk", "Non-Compliant"
- Small text (text-xs), 600 weight

### Forms & Inputs

**Add/Edit Carrier Form:**
- Two-column layout on desktop: grid-cols-2 gap-6
- Label positioning: Above input with mb-2
- Input fields: h-10, px-3, rounded border
- Dropdown selects: Chevron-down icon, same height as inputs
- Number inputs: Right-aligned text for metrics
- Required field indicator: Asterisk in label

**Search & Filters:**
- Search bar: Prominent placement (w-64), magnifying glass icon prefix
- Filter dropdowns: Inline with search, gap-3
- Active filter chips: Dismissible tags below filter bar
- Clear filters button: Ghost style, right-aligned

### Data Visualization

**Priority Distribution Chart:**
- Donut or bar chart showing carrier segmentation
- Legend: Right-side or below chart
- Interactive tooltips on hover
- Compact container: h-64 to h-80

**KPI Trend Graphs:**
- Line charts for performance over time
- Sparklines in table cells for quick trends
- Minimal gridlines, clear axis labels
- Responsive: Collapse to single metric on mobile

### Action Components

**Buttons:**
- Primary CTA: px-6, h-10, rounded, 600 weight
- Secondary: Border style, same dimensions
- Icon buttons: Square (w-10 h-10), rounded
- Button groups: gap-3 spacing

**Modal Dialogs:**
- Carrier detail view overlay
- Edit carrier: max-w-2xl centered modal
- Confirmation dialogs: max-w-md
- Backdrop: Semi-transparent overlay
- Close button: Top-right corner (w-8 h-8)

### Status & Feedback

**Empty States:**
- Centered content: Icon + heading + description
- Illustration or icon: w-32 h-32
- Primary action button below description

**Loading States:**
- Skeleton screens for tables (8 rows minimum)
- Spinner for card metrics
- Progress bar for bulk operations

**Toast Notifications:**
- Fixed position: top-right, z-50
- Auto-dismiss after 4s
- Action link for undo operations
- Success/error/warning variants

---

## Responsive Strategy

**Breakpoints:**
- Mobile: Base styles (stack cards, full-width tables with horizontal scroll)
- Tablet (md:): 2-column KPI cards, simplified table columns
- Desktop (lg:): Full 4-column dashboard, all table columns visible

**Mobile Optimizations:**
- Bottom tab navigation replaces top nav
- Carrier cards replace table view
- Swipe actions for edit/delete
- Collapsible KPI sections with accordions

---

## Animations

**Minimal & Purposeful:**
- Table row hover: Subtle background transition (duration-150)
- Modal entry/exit: Fade + scale (duration-200)
- Dropdown menus: Slide down with fade (duration-150)
- No scroll animations or parallax effects

---

## Images

This application requires **minimal imagery**:
- **Logo**: Company logo in top navigation (h-8, auto width)
- **Icons**: Use Heroicons throughout for consistency (outline style for navigation, solid for status indicators)
- **Empty state illustrations**: Simple, professional line art (not photos) for "No carriers found" states
- **No hero image** - this is a data application, not marketing content