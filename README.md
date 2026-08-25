# Vendor360

A demo-quality Vendor Relationship Management prototype built for Verisk. Vendor360's
differentiator over a conventional VMS is that it preserves the *history and context*
behind a vendor relationship — why a vendor was selected, what was conceded during
negotiation, which commitments live outside the signed contract — so a new relationship
owner can get oriented in minutes instead of digging through email and institutional
memory.

This is a prototype for demonstration purposes, not production software. There is no
backend, no database, and no real authentication.

## Installation

```bash
npm install
```

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You'll land on the login screen —
click **Continue as David Chen** (the only user in this demo) to enter the app.

## Data & reset

All data is seeded from TypeScript modules under `lib/seed/` and lives in a Zustand
store persisted to your browser's `localStorage` (key `vendor360:v1`). Nothing is sent
to a server. Any change you make in the app (logging an activity, adding or editing a
negotiation, adding a vendor, generating a handover brief) is saved to that local store
and will survive a page refresh.

To reset the demo back to its original seeded state, open the user menu in the top-right
corner (David Chen's name) and choose **Reset Demo Data**. This restores every record —
including any activities, negotiations, or vendors you've added — to the original seed
data.

## Demo walkthrough (~8–10 minutes)

The scenario: **David Chen** recently inherited ownership of **Northstar Risk Data**, a
strategically important catastrophe-data vendor, from **Sarah Mitchell**. He needs to
understand the relationship's full history before Northstar's Year 3 price escalation
and eventual renewal.

1. **Dashboard** — portfolio spend, high-risk vendors, upcoming renewals, and recent
   cross-portfolio activity.
2. **Vendors → Northstar Risk Data** — open the Vendor 360 profile. Note the header:
   category, relationship health, risk, business/procurement owners, and renewal
   countdown.
3. **Overview tab** — "What Verisk buys" and "Relationship context" explain why
   Northstar was selected despite being the more expensive option. The contracting
   lifecycle stepper shows the deal's full path from need identification to execution,
   plus the ownership transition noted in the Active stage.
4. **Timeline tab** — 18+ interconnected activities in reverse-chronological order,
   including the RFI, evaluation meetings, the security finding, contract execution,
   and the **ownership-change event** from Sarah Mitchell to David Chen.
5. **Negotiations tab** — 9 tracked negotiation items. Open **Annual price escalation**
   to see the concession-comparison view: Verisk's initial position, Northstar's initial
   position, and the final outcome, with each side's concession called out explicitly.
6. Back on the Negotiations list, note **Historical-data refresh frequency** — a
   commitment Northstar made *outside* the signed contract.
7. **Risks & Obligations tab** — the open **termination data-export** risk (no
   contractual exit terms exist today) and the SOC 2 evidence obligation.
8. Click **Generate Relationship Brief** (top-right of the Vendor 360 header). Watch the
   simulated generation, then review the 12-section brief — every material claim is
   backed by a clickable citation.
9. Click any citation pill (e.g. a Negotiation or Decision reference) to jump straight to
   the underlying record, which highlights briefly so it's easy to spot.

## What's deep vs. shallow

Northstar Risk Data is fully populated per the scenario above. The other four seeded
vendors (ClearMetric Cloud, ApexBridge Consulting, SentinelArc Security, Nimbus Compute
Services) each have a contract, a handful of activities, one negotiation, and one risk —
enough to make the portfolio views (Dashboard, Vendor list, Contracts, Tasks & Risks)
feel real, without the same depth as the flagship story.

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Lucide icons · Recharts ·
React Hook Form + Zod · Zustand (with localStorage persistence, no backend).

## Checks

```bash
npx tsc --noEmit   # type-check
npx eslint .       # lint
npm run build      # production build
```
