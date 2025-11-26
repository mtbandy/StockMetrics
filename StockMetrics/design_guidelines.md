# Stock Watchlist Application - Design Guidelines

## Design Approach: Fintech Data System
**Selected Approach:** Modern fintech-inspired design system combining Material Design's data principles with contemporary financial dashboard patterns (inspired by platforms like Robinhood, Bloomberg Terminal, and Yahoo Finance).

**Core Principle:** Information clarity and rapid data scanning take precedence over decorative elements. Every visual decision serves data comprehension.

## Color Palette

### Dark Mode (Primary)
- **Background:** 
  - Primary: 15 8% 10% (deep charcoal)
  - Secondary: 15 8% 14% (elevated surfaces - cards, table headers)
  - Tertiary: 15 8% 18% (hover states)
  
- **Data Colors:**
  - Positive/Gain: 142 76% 45% (vibrant green)
  - Negative/Loss: 0 84% 60% (clear red)
  - Neutral/Unchanged: 220 9% 55% (muted slate)
  
- **Text:**
  - Primary: 0 0% 95% (main content)
  - Secondary: 220 9% 65% (labels, metadata)
  - Tertiary: 220 9% 45% (subtle text)

- **Accent:** 217 91% 60% (bright blue for interactive elements, CTAs)

### Light Mode
- **Background:**
  - Primary: 0 0% 98%
  - Secondary: 0 0% 100%
  - Tertiary: 220 13% 96%

- **Data Colors:** Same hue as dark mode, adjusted lightness for contrast
  - Positive: 142 71% 35%
  - Negative: 0 84% 50%

## Typography
**Font Stack:** 'Inter' (Google Fonts) for UI, 'JetBrains Mono' for numeric data

- **Heading (App Title):** 600 weight, 24px / 1.5rem
- **Table Headers:** 500 weight, 13px / 0.8125rem, uppercase, letter-spacing 0.5px
- **Stock Ticker:** 600 weight, 15px / 0.9375rem
- **Numeric Data:** 500 weight, 14px / 0.875rem (JetBrains Mono for tabular alignment)
- **Percentage Changes:** 500 weight, 13px / 0.8125rem
- **Labels/Metadata:** 400 weight, 12px / 0.75rem

## Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, and 16 for consistent rhythm
- Component padding: p-6 (cards/containers)
- Table cell padding: px-4 py-3
- Section gaps: gap-6 or gap-8
- Page margins: Container max-w-7xl with px-4 md:px-8

**Grid:** Single-column layout with full-width data table, compact header with add stock functionality

## Component Library

### Data Table
- **Structure:** Full-width responsive table with sticky header
- **Headers:** Secondary background, uppercase labels, right-aligned for numeric columns
- **Rows:** Zebra striping (subtle), hover state with tertiary background
- **Cells:** 
  - Left-aligned: Stock ticker, company name
  - Right-aligned: All numeric data
  - Monospace font for numbers to ensure vertical alignment
- **Visual Indicators:** 
  - Green background tint (10% opacity) for positive changes
  - Red background tint (10% opacity) for negative changes
  - Up/down arrow icons (Heroicons) next to percentage changes

### Input & Controls
- **Add Stock Input:** 
  - Grouped with "Add to Watchlist" button
  - Placeholder: "Enter ticker symbol (e.g., AAPL)"
  - Accent border on focus
  - Auto-uppercase ticker entry
  
- **Delete Action:** Small icon button (trash icon) in each row, appears on row hover
- **Sort Indicators:** Clickable column headers with up/down chevron icons

### Header Component
- **Layout:** Flex row with space-between
  - Left: App title + stock count badge ("12 stocks")
  - Right: Add stock controls (input + button)
- **Height:** py-6 with border-bottom separator

### Empty State
- **When no stocks:** Centered message with call-to-action
  - Large icon (chart icon from Heroicons)
  - "Your watchlist is empty"
  - "Add your first stock to start tracking"

## Responsive Behavior
- **Desktop (lg+):** Full table with all columns visible
- **Tablet (md):** Scrollable table horizontally, maintain all data
- **Mobile:** Card-based layout, stack data vertically with clear labels, prioritize: Ticker, Daily Change, YTD, 1Y changes

## Visual Enhancements
- **Number Formatting:** 
  - Prices: 2 decimal places ($142.50)
  - Percentages: 2 decimal places with + or - prefix (+3.42%)
  - P/E Ratios: 2 decimal places (24.56)
  
- **Loading States:** Skeleton loaders with shimmer effect for table rows
- **Micro-interactions:** Smooth 150ms transitions for hover states, row highlights
- **Data Refresh Indicator:** Small pulsing dot or timestamp showing last update

## Accessibility
- High contrast ratios maintained in both themes (WCAG AAA for text)
- Keyboard navigation support for table sorting and stock deletion
- Screen reader labels for icon-only buttons
- Focus indicators visible on all interactive elements
- Color-blind safe: Use icons + text, not color alone for gain/loss indication

## No Hero Images
This is a data utility application - no marketing imagery or hero sections required. Focus is entirely on efficient data presentation and interaction.