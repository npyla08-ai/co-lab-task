// Starter JavaScript for Co-Lab Team Hub
// Teammates can add interactive features here (dark mode, search, todo list, etc.)

const welcomeButton = document.getElementById("welcome-btn");
const welcomeOutput = document.getElementById("welcome-output");
const teamGrid = document.getElementById("team-grid");
const memberCount = document.getElementById("member-count");

const greetings = [
  "Hello Team! Ready to push a PR?",
  "Branch created. Code written. Time to review!",
  "Merge conflicts are just Git asking us to talk.",
  "Ship small commits and clear PR descriptions!"
];

let greetingIndex = 0;

if (welcomeButton && welcomeOutput) {
  welcomeButton.addEventListener("click", () => {
    welcomeOutput.textContent = greetings[greetingIndex];
    greetingIndex = (greetingIndex + 1) % greetings.length;
  });
}

function updateMemberCount() {
  if (!teamGrid || !memberCount) return;
  const count = teamGrid.querySelectorAll(".member-card").length;
  memberCount.textContent = `${count} ${count === 1 ? "member" : "members"}`;
}

updateMemberCount();
