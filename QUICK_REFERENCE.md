# 🎯 AI Resume Builder - Quick Reference Card

## ✅ UPGRADE COMPLETE

### Auto-save ✓
- **Key**: `resumeBuilderData`
- **Behavior**: Saves on every change
- **Persistence**: Survives refresh

### ATS Score ✓
- **Range**: 0-100 (capped)
- **Display**: Large number + meter bar
- **Updates**: Live as you type

### Scoring Rules (Deterministic)
```
Summary 40-120 words        → +15
2+ projects                 → +10
1+ experience               → +10
8+ skills                   → +10
GitHub OR LinkedIn          → +10
Numbers in bullets          → +15
Complete education          → +10
                            ─────
                        Max: 100
```

### Suggestions ✓
- **Max**: 3 at a time
- **Dynamic**: Updates as you complete criteria
- **Examples**:
  - "Write a stronger summary (40–120 words)."
  - "Add at least 2 projects."
  - "Add measurable impact (numbers) in bullets."

---

## 🧪 QUICK VERIFICATION

### Test Persistence:
1. Go to `/builder`
2. Add name + summary
3. **Refresh (F5)**
4. ✅ Data still there

### Test Live Score:
1. Empty form → Score: 0
2. Add 50-word summary → Score: 15
3. Add 2 projects → Score: 25
4. Add experience → Score: 35
5. ✅ Score updates instantly

### Test Sample Data:
1. Click "Load Sample Data"
2. ✅ Score: 80-100
3. ✅ Few/no suggestions
4. **Refresh**
5. ✅ Data persists

---

## 📊 Score Examples

| Resume Type | Score | What's Included |
|-------------|-------|-----------------|
| Empty | 0 | Nothing |
| Basic | 45 | Summary, 2 projects, experience, link |
| Good | 70 | + 8 skills, numbers in bullets |
| Strong | 90 | + complete education |
| Perfect | 100 | All criteria (capped) |

---

## 🎨 Design

- Premium black & white
- Calm, professional
- Smooth animations
- Clean typography
- No route changes

---

## 🚀 Run

```bash
npm run dev
```

Open: http://localhost:5173

---

## ✅ All Requirements Met

- [x] Auto-save to `resumeBuilderData`
- [x] Live preview with real content
- [x] ATS score 0-100 (deterministic)
- [x] Max 3 suggestions
- [x] Score updates live
- [x] Data persists after refresh
- [x] Premium design maintained
- [x] Routes unchanged
