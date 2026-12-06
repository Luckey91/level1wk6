## Explain your own work

- Fictional activity and own element IDs: Vocal or Instrumental Lessons ID Lesson-Form & Lesson-Input
- Why read the current `.value` inside the handler? So that the handler understands the complete function given. The "lessonInput" is the value that needs the trim.
- Trace using your own names: `submit → preventDefault → trim → decision → textContent`: Lesson Search → preventDefault → trim → if (""-Lesson must be entered) → return textContent (We can learn "")
- One issue/repair/retest, or honest no-issue finding: feedback text not appearing after search lesson was clicked on/Added if/return to function so that the textContent would appear properly/retest run and using DevTools everything is running correctly.

## Ready for review

- [ ] Required behavior works in this day's own page.
- [ ] [TESTS.md](TESTS.md) contains actual observations, not prefilled claims.
- [ ] These explanations match your own element/function names and data.
- [ ] Intended changes are committed, pushed, and visible in your public repository.

[Back to root README](../../README.md). Submit only the root public repository URL to Moodle Assignment 1; do not submit a day-folder or live URL. Submit the same root URL separately to Assignment 2. See the complete assignment in the Week 6 student pack for the rubric.
