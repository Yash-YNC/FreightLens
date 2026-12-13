# FreightLens | Yash Chaudhari

FreightLens helps a logistics analyst explain where a trip lost margin and what it would take to recover it. Download and extract the project ZIP and open **index.html** in Chrome or Edge. The file also works by itself. No account, server or API key required.

## 60-second walkthrough
1. The five fictional projects earned ₹13,08,500 on ₹33,00,000 revenue. Three fall below 40%. The portfolio margin is 39.7%, weighted by revenue.
2. Select FL-104. Its ₹3,40,000 cost exceeds budget by ₹70,000. The ₹4,000 permits saving masks part of ₹74,000 in category overruns. Detention alone ran ₹45,000 over budget. Verify waiting logs and scope before promising savings.
3. Move the recovery slider from 50% to 55%. At 50% the margin is 39.4%. At 55% it reaches 40.1% rounded. These are scenarios. The recorded actuals and report remain unchanged.
4. Compare cutting costs by ₹40,000 with raising the quote by ₹66,667. The latter also increases the revenue denominator. For a separate future quote open Delay simulator and compare three versus four extra days.
5. Export the CSV and download the management report. Open the HTML report offline and use Print to save as PDF.

## Data contract
Open the CSV template panel or use sample.csv. Export a UTF-8 comma-separated file from Excel. Keep the header and use one line per unique project and category. Repeat revenue and route consistently. Use positive revenue and nonnegative costs in whole INR, up to nine digits. Start labels with letters or digits. Ordinary punctuation is supported, embedded newlines are excluded. Limit 2 MB and 3,000 rows. Failed imports retain the prior data. Refresh clears imports. Treat exported reports as sensitive when using private data. Never commit client data.

## Model
Commercial is estimated cost, budget is approved spend and actual is recorded cost. Profit is revenue less actual. Revenue counts once per project. Gross overruns sum positive actual less budget amounts at project/category level. Savings are the absolute sum of negative differences. Net variance equals overruns less savings. Potential leakage is a review flag, not proof of waste. The cost gap is actual cost above revenue times one minus target. Minimum revenue is actual divided by one minus target, rounded up. Displayed margins round to one decimal. Status uses exact values. Negative margins use a zero-length bar with the signed value visible.

## Architecture
```mermaid
flowchart TD
 A[Sample or local CSV] --> B[Validate rows]
 B --> C[Group by project]
 C --> D[Weighted portfolio metrics]
 C --> E[Category variances]
 D --> F[Dashboard and report]
 E --> F
 E --> G[Recovery scenario]
 G --> H[Projected margins]
```
The separate delay calculator uses model.js and simulator.html. Editing dashboard.html, app.js, portfolio.js, the calculator or sample.csv requires rebuilding index.html with **node build.js**. Only trusted project source belongs in the build. Import user CSV at runtime.

## Reproduce checks
Use Node 20+ and Python 3.11+ in a virtual environment.

```sh
node build.js
node test.js
node ui-test.js
node portfolio-test.js
python -m pip install playwright==1.51.0
python -m playwright install chromium
python browser_test.py
python dashboard_test.py
```

Set CHROME to a Chromium binary if using a separate install. See CODEX.md for the development record and .github/workflows/checks.yml for automation.
