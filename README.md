# KodNest Premium Build System - Project 3: AI Resume Builder

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open browser to the URL shown in terminal (typically http://localhost:5173)

## Project Structure

- **Routes**: `/rb/01-problem` through `/rb/08-ship` and `/rb/proof`
- **Gating System**: Each step requires artifact upload before proceeding
- **Artifact Storage**: Stored in localStorage as `rb_step_X_artifact`
- **Premium Layout**: Top bar, workspace (70%), build panel (30%)

## Features

- ✅ 8-step build track with sequential gating
- ✅ Artifact upload requirement per step
- ✅ Build panel with copy, build, and status tracking
- ✅ Proof page with step status and submission links
- ✅ No step skipping - must complete in order
- ✅ LocalStorage persistence

## Routes

- `/rb/01-problem` - Define the problem
- `/rb/02-market` - Market analysis
- `/rb/03-architecture` - System architecture
- `/rb/04-hld` - High-level design
- `/rb/05-lld` - Low-level design
- `/rb/06-build` - Build implementation
- `/rb/07-test` - Testing
- `/rb/08-ship` - Deployment
- `/rb/proof` - Final submission page
