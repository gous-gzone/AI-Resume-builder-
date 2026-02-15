# 🎨 AI Resume Builder - Color Palette & UI Guide

## COLOR SYSTEM

### Primary Colors (Black & White)
```
#000000 - Pure Black
├─ Active tabs
├─ Primary buttons
├─ Resume text (headers, titles)
└─ Section borders (Classic, Modern)

#FFFFFF - Pure White
├─ Background (paper, cards)
├─ Inactive tab text
└─ Button text on black
```

### Gray Scale (Neutral Hierarchy)
```
#333333 - Dark Gray
└─ Body text on resume

#666666 - Medium Gray
├─ Labels (ATS Score, Template)
├─ Section subtitles
├─ Contact info
└─ Minimal template section titles

#999999 - Light Gray
├─ Empty state text
├─ Remove buttons
└─ Placeholder hints

#DDDDDD - Border Gray
├─ Input borders
├─ Card borders
└─ Inactive tab borders

#E5E5E5 - Divider Gray
├─ Section dividers
├─ Card borders
└─ Minimal template header border

#F5F5F5 - Background Gray
├─ Preview panel background
└─ Page backgrounds

#FAFAFA - Panel Gray
├─ Form panel background
├─ Score card background
└─ Improvement panel background
```

### Accent Colors (Subtle, Purposeful)
```
#3B82F6 - Blue (Trust, Progress)
├─ Improvement panel badges (1, 2, 3)
└─ Used sparingly for numbered indicators

#F59E0B - Amber (Warning, Guidance)
├─ Bullet guidance suggestions (💡)
└─ Inline hints for improvement

#10B981 - Green (Success, Complete)
├─ Success message ("✓ Your resume looks great!")
└─ Completion indicators
```

---

## UI COMPONENT COLORS

### Navigation Bar
```
Background: #FFFFFF
Border: #E5E5E5
Brand Text: #000000
Link (inactive): #666666
Link (active): #000000 (bold)
```

### Template Tabs
```
Inactive:
  Background: #FFFFFF
  Border: #DDDDDD
  Text: #666666

Active:
  Background: #000000
  Border: #000000
  Text: #FFFFFF
```

### ATS Score Card
```
Background: #FAFAFA
Border: #E5E5E5
Label: #666666 (uppercase)
Score Number: #000000 (or #666666 if low)
Meter Background: #E5E5E5
Meter Fill: #000000
Suggestions: #666666
```

### Improvement Panel
```
Background: #FAFAFA
Border: #E5E5E5
Title: #666666 (uppercase)
Badge Background: #3B82F6
Badge Text: #FFFFFF
Improvement Text: #333333
Success Text: #10B981
```

### Bullet Guidance
```
Icon: 💡 (emoji)
Text: #F59E0B (amber)
Style: Italic, 11px
```

### Form Inputs
```
Background: #FFFFFF
Border: #DDDDDD
Text: #000000
Placeholder: #999999
Focus Border: #000000
```

### Buttons
```
Primary (Load Sample):
  Background: #000000
  Text: #FFFFFF
  Border: none

Secondary (Add):
  Background: #FFFFFF
  Text: #666666
  Border: #DDDDDD

Remove:
  Background: transparent
  Text: #999999
  Border: none
```

### Resume Preview
```
Paper Background: #FFFFFF
Container Background: #F5F5F5
Shadow: rgba(0,0,0,0.1) - rgba(0,0,0,0.15)

Text Colors:
  Name: #000000
  Headers: #000000
  Body: #333333
  Dates: #666666
  Subtitles: #666666
```

---

## TEMPLATE-SPECIFIC COLORS

### Classic Template
```
Name: #000000
Header Border: 2px solid #000000
Section Titles: #000000
Shadow: 0 1px 3px rgba(0,0,0,0.1)
```

### Modern Template
```
Name: #000000
Header Border: 3px solid #000000
Section Titles: #000000
Section Accent: 4px solid #000000 (left border)
Shadow: 0 2px 8px rgba(0,0,0,0.15)
```

### Minimal Template
```
Name: #000000
Header Border: 1px solid #DDDDDD
Section Titles: #666666
Shadow: 0 1px 2px rgba(0,0,0,0.05)
```

---

## COLOR USAGE RULES

### ✅ DO USE
- Black (#000) for primary actions and emphasis
- White (#fff) for backgrounds and contrast
- Grays for hierarchy and subtle elements
- Blue (#3b82f6) for numbered badges only
- Amber (#f59e0b) for guidance hints only
- Green (#10b981) for success states only

### ❌ DON'T USE
- Bright, saturated colors
- Multiple accent colors in same component
- Colored backgrounds (except subtle grays)
- Gradients
- Flashy effects
- Neon or vibrant tones

---

## ACCESSIBILITY

### Contrast Ratios (WCAG AA)
```
#000000 on #FFFFFF → 21:1 ✅ (Excellent)
#333333 on #FFFFFF → 12.6:1 ✅ (Excellent)
#666666 on #FFFFFF → 5.7:1 ✅ (Good)
#3B82F6 on #FFFFFF → 3.1:1 ⚠️ (Use for non-text)
#F59E0B on #FFFFFF → 2.2:1 ⚠️ (Use for hints only)
```

### Color Blindness Safe
- Primary UI uses black/white/gray (safe for all)
- Accent colors used sparingly
- Information not conveyed by color alone
- Text labels accompany all colored elements

---

## DESIGN PRINCIPLES

### Premium & Calm
- Predominantly black, white, gray
- Minimal use of color
- Color serves purpose (not decoration)
- Clean, professional aesthetic

### Hierarchy
- Black = Primary importance
- Dark gray = Secondary content
- Medium gray = Tertiary/metadata
- Light gray = Backgrounds/dividers

### Consistency
- Same colors for same purposes
- Predictable patterns
- No surprises
- Calm, stable feel

---

## COMPONENT EXAMPLES

### Score Card
```
┌─────────────────────────────┐
│ ATS READINESS SCORE      45 │ ← #666 label, #000 score
│ ████████░░░░░░░░░░░░░░░░░░ │ ← #000 fill, #e5e5e5 bg
│                             │
│ • Add at least 2 projects.  │ ← #666 text
│ • Add more skills...        │
└─────────────────────────────┘
Background: #fafafa
Border: #e5e5e5
```

### Improvement Panel
```
┌─────────────────────────────┐
│ TOP 3 IMPROVEMENTS          │ ← #666 uppercase
│                             │
│ ① Add more projects...      │ ← #3b82f6 badge
│ ② Include measurable...     │
│ ③ Expand your summary...    │
└─────────────────────────────┘
Background: #fafafa
Border: #e5e5e5
Text: #333
```

### Bullet Guidance
```
┌─────────────────────────────┐
│ [Description textarea]      │
│                             │
│ 💡 Start with action verb.  │ ← #f59e0b italic
│ 💡 Add measurable impact.   │
└─────────────────────────────┘
```

---

## SUMMARY

**Total Colors Used: 11**
- 2 Primary (black, white)
- 6 Grays (hierarchy)
- 3 Accents (blue, amber, green)

**Philosophy:**
- Less is more
- Purpose over decoration
- Calm over flashy
- Professional over trendy

**Result:**
- Premium, clean aesthetic
- Easy to scan and read
- Accessible and inclusive
- Timeless design

✅ **Color system complete and consistent!**
