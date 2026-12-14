# Workshop finder — local: test record

Use your own planned query strings. Run both local and deployed checks; do not copy one set of observations into the other without testing.

**Browser/version:** safari (from iPhone Browser) and Microsoft Edge

**Date:** started running test 12/13/26 final testing 12/14/26

**Page/path tested:** file:///C:/Users/cluck/codex/level1-oct2026-week6/mini-project/index.html?

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Tested | Repair- had to fix my js for my first function. Changed the true symbol to .includes to run everything properly  | Retest and repaired
| One-match title fragment (record exact input): exactly the intended workshop. | Tested | Tested | "Static Shock, Voltage, 2000"
| Multiple-match title fragment (record exact input): at least two intended workshops. | Tested | "Superman, Flight, 1978" & "Batman, Martial Arts, 1966"|
| Mixed-case known query: same intended results. |  Tested | Used the word man and both superman and batman appeared |
| Known query with leading/trailing spaces: same intended results. | Tested | Superman appeared |
| No-match query after matching: no stale rows; helpful zero-result status. | Tested | "No results found" |
| Empty submit after filtering: all workshops return. | Tested | All arrays returned on the screen |
| Spaces-only submit after filtering: all workshops return. |Tested | All arrays shown |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged. | Tested |  |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update. | Tested | Both tab and enter keys work without the use of the mouse or keypad |
| Accessibility inspection: visible associated label and polite status are present. | Tested |  |
| 320 px: readable usable form/results; no horizontal scrolling. | Tested | Used both browers on hand and tested |
| 1280 px: readable usable form/results; no horizontal scrolling. | Tested |  |
| Browser Console through load/search/reset: no unexpected errors. | Tested | Repair-had error message on line 13 changed to .includes | Retested

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
The only big issue I had was my function on line 13 showing an error message and not returning any results for the arrays changed my for variable from === to also show .includes and everything ran smoothly after multiple retest.

## Deployed Pages checks — separate observations

**Actual live URL:** file:///C:/Users/cluck/codex/level1-oct2026-week6/mini-project/index.html?

**Browser/version and date:** Safari/Microsoft Edge

**Source-code commit deployed and tested (hash or URL):** git commit -m "finished project" file:///C:/Users/cluck/codex/level1-oct2026-week6/mini-project/index.html?

**Pages source verified:** TODO: `main`, `/ (root)`~/codex/level1-oct2026-week6 (main)

**Root landing → mini-project link works:** ran and checked 12/14/26

Test the actual live `/level1-week6/mini-project/` app after Pages succeeds. A local pass or successful push does not prove the live copy works. Record actual observations below. If code changes later, redeploy and rerun affected checks. Commit/push this record; documentation may create a later commit than the source-code deployment you tested.

| Deployed input/check and expected result | Actual deployed observation | Result / repair / retest |
| --- | --- | --- |
| Initial load: all three workshops show title plus at least two useful properties and accurate status. | Not yet tested | Not yet tested |
| One-match title fragment (record exact input): exactly the intended workshop. | Not yet tested | Not yet tested |
| Multiple-match title fragment (record exact input): at least two intended workshops. | Not yet tested | Not yet tested |
| Mixed-case known query: same intended results. | Not yet tested | Not yet tested |
| Known query with leading/trailing spaces: same intended results. | Not yet tested | Not yet tested |
| No-match query after matching: no stale rows; helpful zero-result status. | Not yet tested | Not yet tested |
| Empty submit after filtering: all workshops return. | Not yet tested | Not yet tested |
| Spaces-only submit after filtering: all workshops return. | Not yet tested | Not yet tested |
| Repeated match/no-match/reset: no duplicate rows; original three-object collection unchanged. | Not yet tested | Not yet tested |
| Keyboard Tab/Enter: visible focus, no reload, form/input remains usable after results update. | Not yet tested | Not yet tested |
| Accessibility inspection: visible associated label and polite status are present. | Not yet tested | Not yet tested |
| 320 px: readable usable form/results; no horizontal scrolling. | Not yet tested | Not yet tested |
| 1280 px: readable usable form/results; no horizontal scrolling. | Not yet tested | Not yet tested |
| Browser Console through load/search/reset: no unexpected errors. | Not yet tested | Not yet tested |

### Deployment follow-through

- Deployment failure and repair, or no deployment issue observed: TODO
- Final documentation pushed and latest Pages status/site checked: TODO
- Known remaining issue, or “no known remaining issue”: TODO