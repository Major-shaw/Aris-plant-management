# Aris Plant Operations — Mobile Prototype

## Overview
A mobile-first interactive prototype for monitoring concrete delivery operations across multiple RMC plants. Built as a coded web prototype with working timer animations, screen transitions, and real-time urgency escalation.

## How to Use
1. Open `index.html` in any browser (works best on mobile or Chrome DevTools mobile view)
2. **Dashboard** → Tap any plant card to see its orders
3. **Plant View** → Use filter tabs, tap any order card for details
4. **Order Detail** → See the live 90-minute countdown timer, tap "Track on Map"
5. **Map View** → See truck location with bottom sheet timer overlay
6. **Design Process** → Tap the "Process" tab in bottom nav for design rationale

## The 90-Minute Timer System
The timer is the hero element. It appears at every zoom level:
- **Dashboard**: Critical count badge on each plant card
- **Plant View**: Color-coded timer chips on each order card
- **Order Detail**: Large animated circular countdown ring
- **Map View**: Mini timer ring in bottom sheet

**Urgency States:**
- Safe (green) → >30 min remaining
- Watch (amber) → 15–30 min remaining  
- Critical (red, pulsing) → 5–15 min remaining
- Danger (deep red, fast pulse) → <5 min remaining

## Tech Stack
- Vanilla HTML, CSS, JavaScript (zero dependencies)
- SVG circular progress for timer animation
- CSS transforms for screen transitions
- Google Fonts (Inter)

## Files
- `index.html` — Single-page app shell
- `styles.css` — Full design system + component styles
- `app.js` — Data, navigation, timer logic, rendering

## Assumptions
1. Primary user is a single operations controller monitoring all plants via phone
2. 90-minute timer starts at dispatch (truck exits plant gate)
3. "Critical" threshold is <15 minutes remaining
4. User manages 2–5 plants with 50–200 active orders
5. Real-time GPS tracking provides live location and ETA
6. Push notifications for critical alerts exist but are out of prototype scope
7. "Delivery" is confirmed by customer sign-off at site
8. App is used in varied lighting including outdoors
9. Order lifecycle: Received → Batching → Weighing → Dispatched → In Transit → Delivered
10. System auto-sorts orders by urgency (critical first)
