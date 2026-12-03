// Small, accessible interactions for the resources page.
const checklist = document.querySelector("#posting-checklist");
if (checklist) {
  const boxes = [...checklist.querySelectorAll('input[type="checkbox"]')];
  const count = document.querySelector("#count");
  const feedback = document.querySelector("#feedback");

  function updateChecklist() {
    const completed = boxes.filter(box => box.checked).length;
    count.textContent = `${completed} / ${boxes.length}`;
    feedback.textContent = completed === boxes.length
      ? "All checks complete. You have taken a thoughtful pause before posting."
      : `${boxes.length - completed} check${boxes.length - completed === 1 ? "" : "s"} remaining. Take your time before sharing.`;
  }
  boxes.forEach(box => box.addEventListener("change", updateChecklist));
}

const options = document.querySelectorAll(".scenario-option");
const result = document.querySelector("#scenario-result");
if (options.length && result) {
  options.forEach(option => {
    option.addEventListener("click", () => {
      options.forEach(item => {
        item.classList.remove("correct", "incorrect");
        item.disabled = true;
      });
      const correct = option.dataset.correct === "true";
      option.classList.add(correct ? "correct" : "incorrect");
      result.textContent = correct
        ? "Correct. Confirming through official channels helps prevent the spread of unverified information."
        : "Not quite. A message being popular does not make it accurate. Check an official school or local government source first.";
    });
  });
}
