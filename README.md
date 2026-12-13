# FreightLens | Yash Chaudhari
An offline freight quote simulator built with Codex. Extract the ZIP and open index.html in a browser. Run node test.js for seven model checks. No installation or network needed.

## Demo
At ₹5 lakh revenue and ₹2.7 lakh base cost, three days at ₹10,000/day leave exactly 40% gross margin. Change delay to four days. Margin drops to 38%. Saving ₹10,000 restores target, but increasing revenue requires ₹16,667 because the margin denominator also changes.

## Architecture
```mermaid
flowchart TD
 A[Quote inputs] --> B[Validate whole numbers]
 B --> C[Trip cost and profit]
 C --> D[Margin and recovery options]
 B --> E[Maximum delay at target]
 D --> F[Live results]
 E --> F
```
Minimum quote equals cost divided by one minus target fraction, rounded up to a whole rupee. The model assumes constant daily costs and excludes tax and financing. Fictional figures only. This is a new build with tests written before the model. No Shop Ledger fixes are claimed.

## Run and review
Download the source ZIP from the release, extract the entire folder and open index.html in Edge, Firefox or Chrome. Keep model.js beside it. No account or server required. Use the scenario buttons to compare the selected delay with up to four earlier days. The first five days appear for small delays. Orange indicates a shortfall.

For model and interface logic checks run `node test.js` and `node ui-test.js` with Node 20 or later. For browser tests install Python 3.11+, run `python -m pip install playwright==1.51.0`, then `python -m playwright install chromium` and `python browser_test.py`. See CODEX.md for development evidence and test limitations.

The displayed percentages are rounded. Shortfalls use unrounded values. The app has no storage, external API or embedded AI. Reloading restores sample inputs.
