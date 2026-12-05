# appealpropertytax.site

A plain-English guide and calculator for appealing your property tax assessment.

## What it is

A static site (no build step, no backend) that helps US homeowners figure out whether they're over-assessed and how to appeal.

- `/` — home page with the savings calculator
- `/how-to-appeal.html` — the general step-by-step process
- `/texas.html`, `/california.html`, `/florida.html` — state-specific guides

## Structure

```
appealpropertytax/
├── index.html
├── how-to-appeal.html
├── texas.html
├── california.html
├── florida.html
├── css/style.css
├── js/calculator.js
├── sitemap.xml
└── robots.txt
```

## Run locally

Open `index.html` in a browser. No dependencies.

## The calculator

`js/calculator.js` takes three inputs:

1. Assessed home value
2. Effective tax rate (with per-state presets as rough starting points)
3. Expected reduction %

It outputs current tax, tax after reduction, annual savings, and 10-year savings. The state rates are averages and labeled as estimates.

## Disclaimer

Nothing here is legal or tax advice. Deadlines and rules vary by county.
