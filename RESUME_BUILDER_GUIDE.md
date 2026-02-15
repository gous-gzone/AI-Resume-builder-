# AI Resume Builder - Quick Reference

## Routes

### Main App Routes
- `/` - Home page with headline and CTA
- `/builder` - Two-column builder with form + live preview
- `/preview` - Full-page resume preview
- `/proof` - Proof/artifacts placeholder

### Build Track Routes (Project 3)
- `/rb/01-problem` through `/rb/08-ship` - 8-step build track
- `/rb/proof` - Build track proof page

## Features Implemented

### ✅ Home Page (/)
- Headline: "Build a Resume That Gets Read."
- CTA button: "Start Building" → navigates to /builder
- Clean, minimal design

### ✅ Builder Page (/builder)
**Two-Column Layout:**

**Left Panel (50%)** - Form sections:
- Personal Info (name, email, phone, location)
- Summary (textarea)
- Experience (add/remove multiple entries)
  - Company, Role, Duration, Description
- Projects (add/remove multiple entries)
  - Name, Technologies, Description
- Education (add/remove multiple entries)
  - School, Degree, Year, GPA
- Skills (comma-separated input)
- Links (GitHub, LinkedIn)
- "Load Sample Data" button

**Right Panel (50%)** - Live Preview:
- Real-time resume preview
- Updates as you type
- Premium black & white layout
- Professional typography

### ✅ Preview Page (/preview)
- Full-page clean resume layout
- Premium typography
- Minimal black + white design
- No colors
- Print-ready format

### ✅ Proof Page (/proof)
- Placeholder for artifacts
- Clean layout

### ✅ Navigation
Top nav bar on all pages (except home):
- AI Resume Builder (brand)
- Builder | Preview | Proof links
- Active state highlighting

## Data Storage
- All resume data stored in localStorage
- Key: `resume_data`
- Persists across sessions
- Sample data available via "Load Sample Data" button

## Design System
- **Colors**: Black (#000), White (#fff), Grays (#666, #999, #ddd, #e5e5e5, #f5f5f5, #fafafa)
- **Typography**: System fonts, clean hierarchy
- **Spacing**: Consistent padding and gaps
- **Layout**: Clean, minimal, professional

## What's NOT Implemented (As Requested)
- ❌ ATS scoring
- ❌ Export functionality
- ❌ Form validation
- ❌ Error handling
- ❌ Advanced features

## Tech Stack
- React 18
- React Router DOM 6
- Vite
- LocalStorage for persistence
- Custom hooks for state management

## Quick Start
```bash
npm install
npm run dev
```

Navigate to http://localhost:5173
