# SolarKit — Rooftop Solar That Pays For Itself

**Live:** https://abhiramunni.github.io/solarkit/

Size your rooftop solar from your electricity bill, work out the PM Surya Ghar subsidy, monthly saving, loan EMI and payback — in plain words. Free, no signup, everything stays in your browser (localStorage).

## What it does
- **Bill-first sizing** — slide your monthly units; SolarKit recommends a system size using ~120 units/kW/month, adjusted for your city's sunshine.
- **PM Surya Ghar subsidy** — Rs 30,000/kW for the first 2 kW + Rs 18,000 for the 3rd, capped at Rs 78,000 (Rs 85,800 in special-category states). Scheme runs to 31 March 2027.
- **Honest money maths** — system price (editable per-kW quote), subsidy, net cost, monthly saving, payback years, 25-year gain with 0.7%/yr panel degradation.
- **Size comparison** — 1 / 2 / 3 / 5 kW side by side, your size highlighted.
- **Roof planner** — panel count (540 W panels), roof area, direction/shade adjustment.
- **Loan check** — EMI vs monthly saving.
- **Apply checklist** — six PM Surya Ghar steps, ticked off and remembered.
- **Generation diary** — log monthly units after installation; total and rupee worth tracked.
- **Six plain-words guides** — net metering, the 3 kW sweet spot, on-grid vs hybrid, reading quotes, cleaning, warranties.

## Example (hand-verified)
350 units/month, Kochi, Rs 7/unit, Rs 60,000/kW: 3 kW system makes ~360 units, price Rs 1,80,000, subsidy Rs 78,000, you pay Rs 1,02,000, save Rs 2,450/month, payback 3.5 years, 6 panels, ~270 sq ft. EMI at 7% over 5 years: Rs 2,020.

## Tech
One self-contained `index.html` (plus two photos). No backend, no build step. QA: 28/28 headless jsdom assertions, `node --check` clean, zero uncaught JS errors.

## Disclaimer
Estimates only. Actual generation depends on roof, shade and weather; subsidy rules can change. Confirm on pmsuryaghar.gov.in before committing.

MIT licensed. Built by [Abhiram Unni](https://github.com/abhiramunni).
