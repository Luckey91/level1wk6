# Day 26: test record



**Browser/version:** Microsoft Edge

**Date:** 12/4/26-12/6/26

**Page/path tested: file:///C:/Users/cluck/codex/level1-oct2026-week6/daily-exercises/day-26/index.html

Run the page in a browser. Replace every “Not yet tested” with what you actually observed and a result such as pass, fail, or fixed/retested. The expected column is a target, not proof. If you fix something, name the source file, the change, and the observed retest. Do not claim a pass before running the check.

| Input or check and expected result | Actual observation | Result / repair / retest |
| tested | --- | --- |
| Initial page: visible input label and instructions; no unexpected error. | tested | Repair feedback message not showing; if/return missing | retested works without error in devtools
| Submit empty input: helpful feedback, no page reload. | tested | works perfectly |
| Submit only spaces: helpful feedback, no page reload. |tested | feedback message shown "Lesson needs to be entered" as instructed in js |
| Submit `  Sky  `: greeting uses `Sky` without surrounding spaces. | tested | we can learn "sky" |
| Submit `<b>Sky</b>`: literal text appears; no HTML interpretation. | tested | sky shows but no space due to trim  |
| Tab/Enter: focus is visible; Enter in the input submits and the input stays usable. | tested | still runs as if mouse was used |
| 320 px and 1280 px: readable content and usable controls without horizontal scrolling. | tested | 320 px as a better look to fit the requirements in the instructions |
| Console through load/submissions: no unexpected JavaScript errors. | tested | shows in devtools for the html |

## One finding

TODO: Describe one real issue and repair/retest. If no issue was found, state that honestly and explain which check gave you confidence. Leave unresolved issues visible rather than inventing results.
The biggest issue was my feedback context message was not showing up and after multiple test runs the if/ return was missing but also my css was not showing up as entered. Once I ran the test and multiple refreshes remembered there was not period needed in css if I'm using the elements as they are in html.
