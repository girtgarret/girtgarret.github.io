// Daily chicken tasks are saved in this browser using localStorage.
const STORAGE_KEY = "myChickenWikiDailyTasks";

const checkboxes = Array.from(document.querySelectorAll("[data-task]"));
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const resetButton = document.getElementById("resetTasks");
const saveStatus = document.getElementById("saveStatus");

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    checkboxes.forEach(function(checkbox) {
      checkbox.checked = savedTasks[checkbox.dataset.task] === true;
    });
  } catch (error) {
    // If saved data cannot be read, start with an unchecked checklist.
    console.warn("Could not load saved chicken tasks:", error);
  }
  updateProgress();
}

function saveTasks() {
  const taskStates = {};
  checkboxes.forEach(function(checkbox) {
    taskStates[checkbox.dataset.task] = checkbox.checked;
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(taskStates));
    saveStatus.textContent = "Saved in this browser";
  } catch (error) {
    saveStatus.textContent = "Could not save in this browser";
    console.warn("Could not save chicken tasks:", error);
  }

  updateProgress();
}

function updateProgress() {
  const completed = checkboxes.filter(function(checkbox) {
    return checkbox.checked;
  }).length;
  const total = checkboxes.length;
  const percent = total === 0 ? 0 : (completed / total) * 100;

  progressText.textContent = completed + " of " + total + " completed";
  progressFill.style.width = percent + "%";
  progressBar.setAttribute("aria-valuenow", completed);
}

checkboxes.forEach(function(checkbox) {
  checkbox.addEventListener("change", saveTasks);
});

resetButton.addEventListener("click", function() {
  checkboxes.forEach(function(checkbox) {
    checkbox.checked = false;
  });
  saveTasks();
});

loadTasks();
