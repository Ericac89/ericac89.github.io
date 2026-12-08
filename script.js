// Toggle the page theme using the HTML DOM.
const theme = document.getElementById("theme");
theme.addEventListener("click", function () {
  const dark = document.body.classList.toggle("dark");
  theme.textContent = dark ? "Light mode" : "Dark mode";
  theme.setAttribute("aria-pressed", String(dark));
});

// Store project elements in an array and filter or sort them.
const list = document.getElementById("project-list");
const projects = Array.from(list.querySelectorAll("article"));
const filter = document.getElementById("filter");
const sort = document.getElementById("sort");
let alphabetical = false;
function showProjects() {
  const ordered = projects.slice();
  if (alphabetical) {
    ordered.sort((a, b) => a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent));
  }
  let visible = 0;
  for (const project of ordered) {
    project.hidden = filter.value !== "all" && project.dataset.category !== filter.value;
    if (!project.hidden) visible++;
    list.appendChild(project);
  }
  document.getElementById("count").textContent = visible + " project(s) displayed";
}
filter.addEventListener("change", showProjects);
sort.addEventListener("click", function () {
  alphabetical = !alphabetical;
  sort.textContent = alphabetical ? "Original order" : "Sort A–Z";
  showProjects();
});
showProjects();

// Validate form entries without sending or storing personal information.
const form = document.getElementById("contact-form");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("status");
  if (!name || !message) {
    status.textContent = "Please enter your name and a message.";
    return;
  }
  status.textContent = "Thank you, " + name + "! Your entries are valid. No message was sent.";
  form.reset();
});
document.getElementById("year").textContent = new Date().getFullYear();
