# Celesta Glow - PRD

## Problem Statement
Build app from https://github.com/shadnazar/Cg10.git (existing codebase import).

## Overview
Celesta Glow is an Indian D2C anti-aging skincare e-commerce platform with:
- Product catalog (serums, creams, combos)
- Checkout w/ COD + Razorpay, coupon, referral & discount flows
- AI skin analyzer (image-based)
- Admin dashboard (orders, analytics, blog gen, landing pages, employees)
- Auto SEO blog generator, location pages, consultation flow
- WhatsApp integration, Delhivery shipping, push notifications

## Tech Stack
- Backend: FastAPI + MongoDB (motor), Razorpay, Emergent Integrations (AI)
- Frontend: React 19 + CRACO + Tailwind + shadcn/ui + react-router-dom v7

## Status
- ✅ Repo cloned from shadnazar/Cg10, copied into /app
- ✅ Backend deps installed (requirements.txt)
- ✅ Frontend deps installed (yarn)
- ✅ Supervisor restarted; backend responds on /api/; homepage loads

## Notes
- Many 3rd-party integrations (Razorpay, SMTP, WhatsApp, Delhivery) require env keys. Currently not configured — app runs with graceful fallbacks (e.g., Razorpay disabled, COD works).
- Admin password defaults to 'celestaglow2024' (ADMIN_PASSWORD env).

## Next Action Items
- Provide production keys (RAZORPAY, SMTP, WHATSAPP, DELHIVERY, EMERGENT_LLM_KEY) if needed.
- User to confirm any feature changes beyond initial import.
