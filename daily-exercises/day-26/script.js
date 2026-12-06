// Day 26 TODO: select the form, input, and feedback element.
const lessonForm = document.getElementById("lesson-form");
const lessonInput = document.getElementById("lesson-input");
const feedback = document.getElementById("feedback");

// TODO: register a submit listener on the form, not only a click listener.
function handleSubmit(event) {
// TODO: prevent default submission; read and trim the current input value.
event.preventDefault();
console.log(lessonInput.value);
const trimInput = lessonInput.value.trim();

// TODO: give useful blank/whitespace feedback or a fictional greeting.
  if ( trimInput === "") {
    feedback.textContent = "Lesson must be entered";
    return;
  }
feedback.textContent = "We can learn: " + trimInput + " - ";
}

// TODO: use textContent for the visible result. No completed answer is supplied.
lessonForm.addEventListener( "submit", handleSubmit);