"use strict";

const dateElement = document.querySelector("#current-date");
const addHabitButton = document.querySelector("#add-habit-button");
const manageArchivedButton = document.querySelector("#manage-archived-button");
const habitsGrid = document.querySelector("#habits-grid");
const completedHabitsValue = document.querySelector("#completed-habits-value");
const dailyProgressValue = document.querySelector("#daily-progress-value");
const progressTrack = document.querySelector("#daily-progress-track");
const progressBar = document.querySelector(".progress-bar");
const habitCount = document.querySelector("#habit-count");
const currentStreakValue = document.querySelector("#current-streak-value");
const currentStreakDescription = document.querySelector("#current-streak-description");
const habitModal = document.querySelector("#habit-modal");
const habitForm = document.querySelector("#habit-form");
const habitModalTitle = document.querySelector("#habit-modal-title");
const habitSubmitButton = document.querySelector("#habit-submit-button");
const habitNameInput = document.querySelector("#habit-name");
const habitDescriptionInput = document.querySelector("#habit-description");
const habitCategoryInput = document.querySelector("#habit-category");
const emojiOptions = document.querySelector("#emoji-options");
const archiveModal = document.querySelector("#archive-modal");
const archiveModalCopy = document.querySelector("#archive-modal-copy");
const confirmArchiveButton = document.querySelector("#confirm-archive-button");
const archivedHabitsModal = document.querySelector("#archived-habits-modal");
const archivedHabitsList = document.querySelector("#archived-habits-list");
const deleteModal = document.querySelector("#delete-modal");
const deleteModalCopy = document.querySelector("#delete-modal-copy");
const confirmDeleteButton = document.querySelector("#confirm-delete-button");
const dashboardHeader = document.querySelector("#dashboard-header");
const dashboardView = document.querySelector("#dashboard-view");
const monthlyTrackerView = document.querySelector("#monthly-tracker-view");
const monthlyTableHead = document.querySelector("#monthly-table-head");
const monthlyTableBody = document.querySelector("#monthly-table-body");
const selectedMonthLabel = document.querySelector("#selected-month-label");
const monthlyRateValue = document.querySelector("#monthly-rate-value");
const monthlyRateDetail = document.querySelector("#monthly-rate-detail");
const perfectDaysValue = document.querySelector("#perfect-days-value");
const monthlyCompletionsValue = document.querySelector("#monthly-completions-value");
const monthlyCompletionsDetail = document.querySelector("#monthly-completions-detail");
const consistencyCalendar = document.querySelector("#consistency-calendar");
const previousMonthButton = document.querySelector("#previous-month-button");
const nextMonthButton = document.querySelector("#next-month-button");
const todayMonthButton = document.querySelector("#today-month-button");
const navigationItems = Array.from(document.querySelectorAll(".nav-item[data-view]"));

const COMPLETIONS_PREFIX = "daytrack-completions-";
const HABITS_STORAGE_KEY = "daytrack-habits-v1";
const EMOJI_CHOICES = ["🌱", "💪", "💧", "🚶", "📚", "🧠", "🧘", "🎯", "🥗", "✨"];
const LEGACY_HABITS = [
  ["wake-up-on-time", "Wake up on time", "Start the day with intention", "Morning", "🌅"],
  ["workout", "Workout", "Move your body for 30 minutes", "Morning", "💪"],
  ["water-goal", "Water goal", "Drink 8 glasses of water", "All day", "💧"],
  ["walk-6000-steps", "Walk 6,000 steps", "Get some fresh air and movement", "All day", "🚶"],
  ["read-a-book", "Read a book", "Read for at least 20 minutes", "Evening", "📚"],
  ["study", "Study", "Focus on learning something new", "Evening", "🧠"]
];

let habits = [];
let activeHabitInputs = [];
let editingHabitId = null;
let selectedEmoji = EMOJI_CHOICES[0];
let pendingArchiveId = null;
let pendingDeleteId = null;
let selectedMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readStorage(key) {
  try { return localStorage.getItem(key); } catch (error) { return null; }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    return false;
  }
}

function isValidDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function normalizeHabit(habit, fallback = {}) {
  if (!habit || typeof habit !== "object" || Array.isArray(habit)) return null;
  const id = typeof habit.id === "string" ? habit.id.trim() : "";
  const name = typeof habit.name === "string" ? habit.name.trim() : "";
  if (!id || !name) return null;

  return {
    id,
    name,
    description: typeof habit.description === "string" ? habit.description.trim() : "",
    category: typeof habit.category === "string" && habit.category.trim() ? habit.category.trim() : "Personal",
    emoji: typeof habit.emoji === "string" && habit.emoji ? habit.emoji : (fallback.emoji || "✨"),
    createdAt: isValidDateKey(habit.createdAt) ? habit.createdAt : (fallback.createdAt || getLocalDateKey()),
    archivedAt: habit.archivedAt === null || habit.archivedAt === ""
      ? null
      : (isValidDateKey(habit.archivedAt) ? habit.archivedAt : null)
  };
}

function getLegacyHabits() {
  const legacyCards = Array.from(document.querySelectorAll(".habit-card[data-habit-id]"));
  const source = legacyCards.length > 0
    ? legacyCards.map((card) => [
        card.dataset.habitId,
        card.querySelector("strong")?.textContent || "",
        card.querySelector("small")?.textContent || "",
        card.querySelector(".habit-time")?.textContent || "Personal",
        "✨"
      ])
    : LEGACY_HABITS;

  return source.map(([id, name, description, category, emoji]) => normalizeHabit({
    id, name, description, category, emoji, createdAt: getLocalDateKey(), archivedAt: null
  })).filter(Boolean);
}

function loadHabits() {
  const saved = readStorage(HABITS_STORAGE_KEY);
  if (saved === null) {
    const migrated = getLegacyHabits();
    writeStorage(HABITS_STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  }

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Habit storage is not an array");
    const ids = new Set();
    return parsed.map((habit) => normalizeHabit(habit)).filter((habit) => {
      if (!habit || ids.has(habit.id)) return false;
      ids.add(habit.id);
      return true;
    });
  } catch (error) {
    const fallback = getLegacyHabits();
    writeStorage(HABITS_STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}

function saveHabits() { writeStorage(HABITS_STORAGE_KEY, JSON.stringify(habits)); }
function getActiveHabits() { return habits.filter((habit) => !habit.archivedAt); }

function getStoredCompletionRecord(dateKey) {
  const saved = readStorage(`${COMPLETIONS_PREFIX}${dateKey}`);
  if (!saved) return {};
  try {
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.keys(parsed).reduce((record, id) => {
      if (parsed[id] === true) record[id] = true;
      return record;
    }, {});
  } catch (error) {
    return {};
  }
}

function readSavedCompletions(dateKey) {
  const activeIds = new Set(getActiveHabits().map((habit) => habit.id));
  const record = getStoredCompletionRecord(dateKey);
  return Object.keys(record).reduce((completions, id) => {
    if (activeIds.has(id)) completions[id] = true;
    return completions;
  }, {});
}

function saveCompletions(dateKey) {
  const record = getStoredCompletionRecord(dateKey);
  activeHabitInputs.forEach((input) => {
    if (input.checked) record[input.dataset.habitId] = true;
    else delete record[input.dataset.habitId];
  });
  writeStorage(`${COMPLETIONS_PREFIX}${dateKey}`, JSON.stringify(record));
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function closeMenus() {
  document.querySelectorAll(".habit-menu-button[aria-expanded='true']").forEach((button) => button.setAttribute("aria-expanded", "false"));
  document.querySelectorAll(".habit-menu-list:not([hidden])").forEach((menu) => { menu.hidden = true; });
}

function createHabitActionMenu(habit, { includeArchive = false } = {}) {
  const menuButton = createElement("button", "habit-menu-button", "•••");
  menuButton.type = "button";
  menuButton.setAttribute("aria-label", `Actions for ${habit.name}`);
  menuButton.setAttribute("aria-expanded", "false");
  const menuList = createElement("div", "habit-menu-list");
  menuList.hidden = true;

  const editButton = createElement("button", "", "Edit Habit");
  editButton.type = "button";
  editButton.addEventListener("click", () => {
    closeMenus();
    openHabitModal(habit.id);
  });
  menuList.append(editButton);

  if (includeArchive && !habit.archivedAt) {
    const archiveButton = createElement("button", "archive-action", "Archive Habit");
    archiveButton.type = "button";
    archiveButton.addEventListener("click", () => {
      closeMenus();
      openArchiveModal(habit.id);
    });
    menuList.append(archiveButton);
  }

  const deleteButton = createElement("button", "delete-action");
  deleteButton.type = "button";
  deleteButton.append(createElement("span", "trash-icon", "🗑"), document.createTextNode("Delete Permanently"));
  deleteButton.addEventListener("click", () => {
    closeMenus();
    openDeleteModal(habit.id);
  });
  menuList.append(deleteButton);

  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    closeMenus();
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuList.hidden = isOpen;
  });
  menu.append(menuButton, menuList);
  return menu;
}

function renderHabits() {
  if (!habitsGrid) return;
  habitsGrid.replaceChildren();
  activeHabitInputs = [];
  const activeHabits = getActiveHabits();

  if (activeHabits.length === 0) {
    const emptyState = createElement("div", "empty-state");
    emptyState.append(createElement("strong", "", "No active habits yet."));
    emptyState.append(createElement("p", "", "Add a habit to start building your daily rhythm."));
    habitsGrid.append(emptyState);
  } else {
    const savedCompletions = readSavedCompletions(getLocalDateKey());
    activeHabits.forEach((habit) => {
      const card = createElement("article", "habit-card");
      card.dataset.habitId = habit.id;
      const label = createElement("label", "habit-check");
      const input = createElement("input");
      input.id = `habit-${habit.id}`;
      input.type = "checkbox";
      input.dataset.habitId = habit.id;
      input.checked = savedCompletions[habit.id] === true;
      const checkbox = createElement("span", "custom-checkbox");
      checkbox.setAttribute("aria-hidden", "true");
      const copy = createElement("span", "habit-copy");
      copy.append(createElement("strong", "", `${habit.emoji} ${habit.name}`));
      copy.append(createElement("small", "", habit.description || "No description"));
      label.append(input, checkbox, copy);
      activeHabitInputs.push(input);

      const category = createElement("span", "habit-time", habit.category);
      input.addEventListener("change", handleHabitChange);
      card.append(label, category, createHabitActionMenu(habit, { includeArchive: true }));
      habitsGrid.append(card);
    });
  }
  updateSummary();
  updateCurrentStreak(getLocalDateKey());
}

function renderArchivedHabits() {
  if (!archivedHabitsList) return;
  archivedHabitsList.replaceChildren();
  const archivedHabits = habits.filter((habit) => habit.archivedAt);
  if (archivedHabits.length === 0) {
    const emptyState = createElement("div", "archived-empty-state", "No archived habits.");
    archivedHabitsList.append(emptyState);
    return;
  }

  archivedHabits.forEach((habit) => {
    const item = createElement("div", "archived-habit-item");
    const identity = createElement("div", "archived-habit-identity");
    identity.append(createElement("strong", "", `${habit.emoji} ${habit.name}`));
    identity.append(createElement("small", "", `Archived ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(dateFromKey(habit.archivedAt))}`));
    const deleteButton = createElement("button", "danger-button archived-delete-button");
    deleteButton.type = "button";
    deleteButton.append(createElement("span", "trash-icon", "🗑"), document.createTextNode("Delete Permanently"));
    deleteButton.addEventListener("click", () => openDeleteModal(habit.id));
    item.append(identity, deleteButton);
    archivedHabitsList.append(item);
  });
}

function openArchivedHabitsModal() {
  renderArchivedHabits();
  setModalVisibility(archivedHabitsModal, true);
}

function closeArchivedHabitsModal() {
  setModalVisibility(archivedHabitsModal, false);
}

function updateSummary() {
  const totalHabits = activeHabitInputs.length;
  const completedHabits = activeHabitInputs.filter((input) => input.checked).length;
  const percentage = totalHabits === 0 ? 0 : Math.round((completedHabits / totalHabits) * 100);
  if (completedHabitsValue) completedHabitsValue.innerHTML = `${completedHabits} <small>/ ${totalHabits}</small>`;
  if (dailyProgressValue) dailyProgressValue.textContent = `${percentage}%`;
  if (progressBar) progressBar.style.width = `${percentage}%`;
  if (progressTrack) progressTrack.setAttribute("aria-label", `Daily progress: ${percentage} percent`);
  if (habitCount) habitCount.textContent = `${totalHabits} ${totalHabits === 1 ? "habit" : "habits"}`;
}

function dateFromKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getPreviousDateKey(dateKey) {
  const date = dateFromKey(dateKey);
  date.setDate(date.getDate() - 1);
  return getLocalDateKey(date);
}

function isFullyCompleted(dateKey) {
  const activeIds = getActiveHabits().map((habit) => habit.id);
  const completions = readSavedCompletions(dateKey);
  return activeIds.length > 0 && activeIds.every((id) => completions[id] === true);
}

function updateCurrentStreak(todayKey) {
  let streak = 0;
  let dateKey = todayKey;
  while (isFullyCompleted(dateKey)) {
    streak += 1;
    dateKey = getPreviousDateKey(dateKey);
  }
  if (currentStreakValue) currentStreakValue.innerHTML = `${streak} <small>days</small>`;
  if (currentStreakDescription) currentStreakDescription.textContent = streak === 0
    ? "Complete all habits to start a streak" : "Keep going to grow your streak";
}

function handleHabitChange() {
  saveCompletions(getLocalDateKey());
  updateSummary();
  updateCurrentStreak(getLocalDateKey());
}

function setModalVisibility(modal, isVisible) {
  if (!modal) return;
  modal.hidden = !isVisible;
  const anyModalVisible = [habitModal, archiveModal, archivedHabitsModal, deleteModal]
    .some((currentModal) => currentModal && !currentModal.hidden);
  document.body.classList.toggle("modal-open", anyModalVisible);
}

function renderEmojiOptions() {
  if (!emojiOptions) return;
  emojiOptions.replaceChildren();
  EMOJI_CHOICES.forEach((emoji) => {
    const button = createElement("button", "emoji-option", emoji);
    button.type = "button";
    button.setAttribute("aria-label", `Choose ${emoji}`);
    button.setAttribute("aria-pressed", String(emoji === selectedEmoji));
    button.addEventListener("click", () => { selectedEmoji = emoji; renderEmojiOptions(); });
    emojiOptions.append(button);
  });
}

function openHabitModal(habitId = null) {
  editingHabitId = habitId;
  const habit = habits.find((item) => item.id === habitId);
  if (habit) {
    habitModalTitle.textContent = "Edit Habit";
    habitSubmitButton.textContent = "Save Changes";
    habitNameInput.value = habit.name;
    habitDescriptionInput.value = habit.description;
    habitCategoryInput.value = habit.category;
    selectedEmoji = EMOJI_CHOICES.includes(habit.emoji) ? habit.emoji : EMOJI_CHOICES[0];
  } else {
    habitModalTitle.textContent = "Add Habit";
    habitSubmitButton.textContent = "Add Habit";
    habitForm.reset();
    selectedEmoji = EMOJI_CHOICES[0];
  }
  renderEmojiOptions();
  setModalVisibility(habitModal, true);
  window.setTimeout(() => habitNameInput.focus(), 0);
}

function closeHabitModal() {
  setModalVisibility(habitModal, false);
  editingHabitId = null;
}

function createHabitId() {
  let id = `habit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  while (habits.some((habit) => habit.id === id)) id = `habit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  return id;
}

function handleHabitSubmit(event) {
  event.preventDefault();
  if (!habitForm.reportValidity()) return;
  const values = {
    name: habitNameInput.value.trim(),
    description: habitDescriptionInput.value.trim(),
    category: habitCategoryInput.value,
    emoji: selectedEmoji
  };
  if (!values.name) return;
  if (editingHabitId) {
    const habit = habits.find((item) => item.id === editingHabitId);
    if (habit) Object.assign(habit, values);
  } else {
    habits.push({ id: createHabitId(), ...values, createdAt: getLocalDateKey(), archivedAt: null });
  }
  saveHabits();
  closeHabitModal();
  renderHabits();
  renderMonthlyTracker();
}

function openArchiveModal(habitId) {
  const habit = habits.find((item) => item.id === habitId);
  if (!habit) return;
  pendingArchiveId = habitId;
  archiveModalCopy.textContent = `“${habit.name}” will leave your daily dashboard. Its completion history will be kept.`;
  setModalVisibility(archiveModal, true);
  window.setTimeout(() => confirmArchiveButton.focus(), 0);
}

function closeArchiveModal() {
  setModalVisibility(archiveModal, false);
  pendingArchiveId = null;
}

function archivePendingHabit() {
  const habit = habits.find((item) => item.id === pendingArchiveId);
  if (!habit) return closeArchiveModal();
  habit.archivedAt = getLocalDateKey();
  saveHabits();
  closeArchiveModal();
  renderHabits();
  renderArchivedHabits();
  renderMonthlyTracker();
}

function removeHabitCompletionHistory(habitId) {
  try {
    for (let index = localStorage.length - 1; index >= 0; index -= 1) {
      const key = localStorage.key(index);
      if (!key || !key.startsWith(COMPLETIONS_PREFIX)) continue;

      const saved = localStorage.getItem(key);
      if (!saved) continue;
      const record = JSON.parse(saved);
      if (!record || typeof record !== "object" || Array.isArray(record) || !Object.prototype.hasOwnProperty.call(record, habitId)) continue;

      delete record[habitId];
      if (Object.keys(record).length === 0) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(record));
    }
  } catch (error) {
    // Keep the app usable if browser storage becomes unavailable during cleanup.
  }
}

function permanentlyDeleteHabit(habitId) {
  const habitExists = habits.some((habit) => habit.id === habitId);
  if (!habitExists) return;

  habits = habits.filter((habit) => habit.id !== habitId);
  saveHabits();
  removeHabitCompletionHistory(habitId);
  closeDeleteModal();
  renderHabits();
  renderArchivedHabits();
  renderMonthlyTracker();
}

function openDeleteModal(habitId) {
  const habit = habits.find((item) => item.id === habitId);
  if (!habit) return;
  pendingDeleteId = habitId;
  deleteModalCopy.textContent = `“${habit.name}” and all of its historical completion records will be permanently removed. This action cannot be undone.`;
  setModalVisibility(deleteModal, true);
  window.setTimeout(() => confirmDeleteButton.focus(), 0);
}

function closeDeleteModal() {
  setModalVisibility(deleteModal, false);
  pendingDeleteId = null;
}

function deletePendingHabit() {
  if (!pendingDeleteId) return closeDeleteModal();
  permanentlyDeleteHabit(pendingDeleteId);
}

function getDaysInMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

function getMonthDateKey(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function isHabitWithinLifetime(habit, dateKey) {
  return dateKey >= habit.createdAt && (!habit.archivedAt || dateKey <= habit.archivedAt);
}

function getHabitsForMonth(year, monthIndex, daysInMonth) {
  return habits.filter((habit) => {
    for (let day = 1; day <= daysInMonth; day += 1) {
      if (isHabitWithinLifetime(habit, getMonthDateKey(year, monthIndex, day))) return true;
    }
    return false;
  });
}

function setCompletionForDate(habitId, dateKey, isComplete) {
  const record = getStoredCompletionRecord(dateKey);
  if (isComplete) record[habitId] = true;
  else delete record[habitId];
  writeStorage(`${COMPLETIONS_PREFIX}${dateKey}`, JSON.stringify(record));
}

function toggleMonthlyCompletion(habitId, dateKey) {
  const habit = habits.find((item) => item.id === habitId);
  const todayKey = getLocalDateKey();
  if (!habit || dateKey > todayKey || !isHabitWithinLifetime(habit, dateKey)) return;

  const record = getStoredCompletionRecord(dateKey);
  setCompletionForDate(habitId, dateKey, record[habitId] !== true);
  renderMonthlyTracker();
}

function createMonthlyCell(habit, dateKey, todayKey, record) {
  const cell = createElement("td", "day-cell");
  const isFuture = dateKey > todayKey;
  const isEligible = isHabitWithinLifetime(habit, dateKey) && !isFuture;
  const isComplete = record[habit.id] === true;
  const isToday = dateKey === todayKey;

  if (isToday) cell.classList.add("today-column");
  if (isFuture) cell.classList.add("future-cell");
  else if (!isHabitWithinLifetime(habit, dateKey)) cell.classList.add("ineligible-cell");
  else {
    cell.classList.add("eligible-cell");
    if (isComplete) cell.classList.add("complete-cell");
    else if (isToday) cell.classList.add("today-incomplete-cell");
    else cell.classList.add("missed-cell");
  }

  cell.setAttribute("aria-label", `${habit.name}, ${dateKey}: ${isComplete ? "completed" : "incomplete"}`);
  if (isEligible) {
    cell.tabIndex = 0;
    cell.setAttribute("role", "button");
    cell.addEventListener("click", () => toggleMonthlyCompletion(habit.id, dateKey));
    cell.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMonthlyCompletion(habit.id, dateKey);
      }
    });
  } else {
    cell.setAttribute("aria-disabled", "true");
  }
  return cell;
}

function renderConsistencyCalendar(year, monthIndex, daysInMonth, todayKey, monthHabits) {
  if (!consistencyCalendar) return;
  consistencyCalendar.replaceChildren();
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((weekday) => {
    const heading = createElement("div", "calendar-weekday", weekday);
    heading.setAttribute("role", "columnheader");
    consistencyCalendar.append(heading);
  });

  const firstDay = new Date(year, monthIndex, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const calendarCellCount = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;

  for (let index = 0; index < calendarCellCount; index += 1) {
    const day = index - mondayOffset + 1;
    if (day < 1 || day > daysInMonth) {
      const emptyCell = createElement("div", "calendar-cell calendar-empty");
      emptyCell.setAttribute("aria-hidden", "true");
      consistencyCalendar.append(emptyCell);
      continue;
    }

    const dateKey = getMonthDateKey(year, monthIndex, day);
    const isFuture = dateKey > todayKey;
    const isToday = dateKey === todayKey;
    const eligibleHabits = monthHabits.filter((habit) => isHabitWithinLifetime(habit, dateKey));
    const record = getStoredCompletionRecord(dateKey);
    const completed = eligibleHabits.filter((habit) => record[habit.id] === true).length;
    const hasEligibleHabits = eligibleHabits.length > 0 && !isFuture;
    const percentage = hasEligibleHabits ? Math.round((completed / eligibleHabits.length) * 100) : null;
    const cell = createElement("div", "calendar-cell");
    const dateText = createElement("span", "calendar-date", String(day));
    const percentText = createElement("span", "calendar-percent", percentage === null ? "—" : `${percentage}%`);
    cell.append(dateText, percentText);
    cell.setAttribute("role", "gridcell");
    cell.setAttribute("aria-label", `${dateKey}: ${percentage === null ? "no eligible habits" : `${percentage}% complete`}`);

    if (isFuture) cell.classList.add("calendar-future");
    else if (!hasEligibleHabits) cell.classList.add("calendar-no-habits");
    else if (percentage === 100) cell.classList.add("calendar-complete");
    else if (percentage > 0) cell.classList.add("calendar-partial");
    else if (!isToday) cell.classList.add("calendar-missed");
    else cell.classList.add("calendar-neutral");
    if (isToday) cell.classList.add("calendar-today");
    consistencyCalendar.append(cell);
  }
}

function renderMonthlyTracker() {
  if (!monthlyTrackerView || !monthlyTableHead || !monthlyTableBody) return;
  const year = selectedMonth.getFullYear();
  const monthIndex = selectedMonth.getMonth();
  const daysInMonth = getDaysInMonth(selectedMonth);
  const todayKey = getLocalDateKey();
  const monthHabits = getHabitsForMonth(year, monthIndex, daysInMonth);
  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(selectedMonth);
  selectedMonthLabel.textContent = monthLabel;
  monthlyTableHead.replaceChildren();
  monthlyTableBody.replaceChildren();

  const headerRow = createElement("tr");
  headerRow.append(createElement("th", "habit-name-column", "Habit"));
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = getMonthDateKey(year, monthIndex, day);
    const header = createElement("th", "day-column");
    if (dateKey === todayKey) header.classList.add("today-column");
    const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(new Date(year, monthIndex, day));
    header.append(createElement("span", "day-number", String(day)));
    header.append(createElement("small", "day-weekday", weekday.slice(0, 2)));
    header.title = dateKey;
    headerRow.append(header);
  }
  headerRow.append(createElement("th", "total-column", "Total"));
  monthlyTableHead.append(headerRow);

  let totalCompleted = 0;
  let totalEligible = 0;
  let perfectDays = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = getMonthDateKey(year, monthIndex, day);
    if (dateKey > todayKey) continue;
    const eligibleHabits = monthHabits.filter((habit) => isHabitWithinLifetime(habit, dateKey));
    if (eligibleHabits.length === 0) continue;
    const record = getStoredCompletionRecord(dateKey);
    const completedForDay = eligibleHabits.filter((habit) => record[habit.id] === true).length;
    totalCompleted += completedForDay;
    totalEligible += eligibleHabits.length;
    if (completedForDay === eligibleHabits.length) perfectDays += 1;
  }

  monthHabits.forEach((habit) => {
    const row = createElement("tr");
    const nameCell = createElement("td", "habit-name-cell");
    const identity = createElement("div", "monthly-habit-identity");
    identity.append(createElement("strong", "", `${habit.emoji} ${habit.name}`));
    identity.append(createElement("small", "", habit.category));
    nameCell.append(identity);
    row.append(nameCell);

    let completed = 0;
    let eligibleElapsed = 0;
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = getMonthDateKey(year, monthIndex, day);
      const record = getStoredCompletionRecord(dateKey);
      const isEligibleElapsed = isHabitWithinLifetime(habit, dateKey) && dateKey <= todayKey;
      if (isEligibleElapsed) {
        eligibleElapsed += 1;
        if (record[habit.id] === true) completed += 1;
      }
      row.append(createMonthlyCell(habit, dateKey, todayKey, record));
    }
    const totalCell = createElement("td", "total-cell", `${completed} / ${eligibleElapsed}`);
    totalCell.title = `${completed} completed out of ${eligibleElapsed} eligible elapsed days`;
    row.append(totalCell);
    monthlyTableBody.append(row);
  });

  if (monthHabits.length === 0) {
    const row = createElement("tr", "monthly-empty-row");
    const cell = createElement("td", "monthly-empty-row", "No habits were active during this month.");
    cell.colSpan = daysInMonth + 2;
    row.append(cell);
    monthlyTableBody.append(row);
  }

  const monthlyRate = totalEligible === 0 ? 0 : Math.round((totalCompleted / totalEligible) * 100);
  monthlyRateValue.textContent = `${monthlyRate}%`;
  monthlyRateDetail.textContent = totalEligible === 0 ? "No eligible elapsed habit days" : `${totalCompleted} of ${totalEligible} habit-days completed`;
  perfectDaysValue.innerHTML = `${perfectDays} <small>days</small>`;
  monthlyCompletionsValue.textContent = String(totalCompleted);
  monthlyCompletionsDetail.textContent = totalCompleted === 1 ? "Completed habit day" : "Completed habit days";
  renderConsistencyCalendar(year, monthIndex, daysInMonth, todayKey, monthHabits);
}

function showView(viewName) {
  const showMonthly = viewName === "monthly-tracker";
  if (dashboardHeader) dashboardHeader.hidden = showMonthly;
  if (dashboardView) dashboardView.hidden = showMonthly;
  if (monthlyTrackerView) monthlyTrackerView.hidden = !showMonthly;
  navigationItems.forEach((item) => {
    const isActive = item.dataset.view === (showMonthly ? "monthly-tracker" : "dashboard");
    item.classList.toggle("active", isActive);
    if (isActive) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  if (showMonthly) renderMonthlyTracker();
  else renderHabits();
}

function changeSelectedMonth(offset) {
  selectedMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + offset, 1);
  renderMonthlyTracker();
}

if (dateElement) {
  dateElement.textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric"
  }).format(new Date());
}

habits = loadHabits();
renderEmojiOptions();
renderHabits();
renderArchivedHabits();

addHabitButton?.addEventListener("click", () => openHabitModal());
manageArchivedButton?.addEventListener("click", openArchivedHabitsModal);
habitForm?.addEventListener("submit", handleHabitSubmit);
confirmArchiveButton?.addEventListener("click", archivePendingHabit);
confirmDeleteButton?.addEventListener("click", deletePendingHabit);
document.querySelectorAll("[data-close-habit-modal]").forEach((button) => button.addEventListener("click", closeHabitModal));
document.querySelectorAll("[data-close-archive-modal]").forEach((button) => button.addEventListener("click", closeArchiveModal));
document.querySelectorAll("[data-close-delete-modal]").forEach((button) => button.addEventListener("click", closeDeleteModal));
document.querySelectorAll("[data-close-archived-habits-modal]").forEach((button) => button.addEventListener("click", closeArchivedHabitsModal));

[habitModal, archiveModal, archivedHabitsModal, deleteModal].forEach((modal) => modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    if (modal === habitModal) closeHabitModal();
    else if (modal === archiveModal) closeArchiveModal();
    else if (modal === archivedHabitsModal) closeArchivedHabitsModal();
    else closeDeleteModal();
  }
}));

previousMonthButton?.addEventListener("click", () => changeSelectedMonth(-1));
nextMonthButton?.addEventListener("click", () => changeSelectedMonth(1));
todayMonthButton?.addEventListener("click", () => {
  const today = new Date();
  selectedMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  renderMonthlyTracker();
});

navigationItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    const view = item.dataset.view;
    if (view === "dashboard" || view === "monthly-tracker") {
      event.preventDefault();
      window.location.hash = view === "dashboard" ? "dashboard" : "monthly-tracker";
      showView(view);
    }
  });
});

window.addEventListener("hashchange", () => {
  showView(window.location.hash.slice(1) === "monthly-tracker" ? "monthly-tracker" : "dashboard");
});

document.addEventListener("click", closeMenus);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenus();
    if (!habitModal.hidden) closeHabitModal();
    if (!archiveModal.hidden) closeArchiveModal();
    if (!archivedHabitsModal.hidden) closeArchivedHabitsModal();
    if (!deleteModal.hidden) closeDeleteModal();
  }
});

showView(window.location.hash.slice(1) === "monthly-tracker" ? "monthly-tracker" : "dashboard");
