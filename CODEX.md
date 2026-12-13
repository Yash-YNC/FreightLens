# Codex evidence | FreightLens

Individual workshop project prepared with OpenAI Codex in ChatGPT Work Mode. Codex generated the implementation, tests and documentation. The participant supplied the workshop brief and form. This record summarizes the work without including private conversation content. The exact model version and reasoning setting were unavailable. No other model was deliberately selected for this project.

## Eight stages

1. **Understand.** A delay can turn a profitable quote into a job below its target. Read the existing quote function and trace the input order before extending it. The workshop's Shop Ledger sample is separate.
2. **Plan.** Keep all numbers local, reuse one calculation for every scenario and show both quote increases and cost savings. Keep the five-day comparison within 0 to 3650 days.
3. **Build.** Codex wrote the JavaScript model, HTML interface and scenario selector. See git log for the original build and follow-up changes.
4. **Test.** Seven model assertions passed. Before the comparison feature, node ui-test.js passed the 38% and 40% baseline and failed on the absent list. After implementation it passed selection, upper-bound and invalid-input checks. This uses a simulated DOM. Local Chromium was unavailable so browser results remain unverified.
5. **Review.** Checked the revenue denominator, integer quote rounding and zero daily cost. A ₹10,000 cost reduction at 40% target is equivalent to raising revenue by ₹16,667 rounded up. Reviewed changes with git diff and whitespace checks. Browser tests now use the Playwright-managed browser.
6. **Document.** README covers setup, architecture, assumptions and demo. AGENTS.md records project conventions.
7. **Ship.** A Git bundle preserves history. The release candidate runs directly from the extracted source archive. Verify public access separately after publication.
8. **Automate.** GitHub Actions runs Node and Chromium tests on push, pull request or manual dispatch. Check the Actions tab for actual execution results.

## Reproduction prompts
These are reconstructed prompts for reviewers, not verbatim transcripts.

- Read model.js and index.html without editing. Explain the difference between the cost gap and the required price increase.
- Record current behavior at three and four days. Add a failing test for switching to zero delay.
- Reuse quote for five selectable delays. Clear stale results on invalid input. Run the tests and report any untested behavior.

## Capabilities and tools
Codex used local file inspection, shell commands, Git feature-branch commits, Node assertions, a simulated DOM and Python Playwright test authoring. No employer data, customer records, private prompts or credentials are needed.

## Portfolio upgrade | local verification

The earlier browser limitation was resolved with a separate Chromium 133 executable. The project uses fictional examples only. The participant requested a management dashboard, commercial versus budget versus actual analysis, CSV workflow, project comparison, overrun flags, reports and explainable recovery options. Codex inspected the simulator, ran its baseline tests, added portfolio tests before implementation and kept the original calculator isolated.

- Plan and build: one portable index.html, no remote calls. Use integer INR, group by project, show gross overruns separately from savings and use a weighted margin.
- Reproduce: the portfolio test initially failed on the missing module. The new slider test failed before adding the control. Both passed after implementation. A test expecting a 51% project to miss a 50% target was corrected to use the 42.5% project.
- Review: FL-104 needs ₹40,000 lower costs at unchanged revenue, or ₹66,667 higher revenue at unchanged cost. Scenarios never write back to actuals. Category flags require human review.
- Verify: seven quote assertions, simulated interface checks and 21 portfolio assertions passed. Python Playwright tested the calculator at 360 and 1280 pixels and the dashboard at 375 and 1440 pixels, including CSV rejection, export and reimport, custom loss data, selection, sorting, slider, targets, reset, simulator and report downloads. Local results do not certify the hosted workflow or other browser engines.
- Document and ship: README provides a reproducible demo, formulas and setup. The local archive is a candidate for publication. The workflow builds the portable file, checks for drift and runs Node and browser suites.
