"use strict";

const dateElement = document.querySelector("#current-date");
const dailyQuoteElement = document.querySelector("#daily-quote");
const addHabitButton = document.querySelector("#add-habit-button");
const manageArchivedButton = document.querySelector("#manage-archived-button");
const habitsGrid = document.querySelector("#habits-grid");
const habitVisibilityFilters = document.querySelector("#habit-visibility-filters");
const completedHabitsValue = document.querySelector("#completed-habits-value");
const dailyProgressValue = document.querySelector("#daily-progress-value");
const progressTrack = document.querySelector("#daily-progress-track");
const progressRingValue = document.querySelector("#progress-ring-value");
const progressBar = document.querySelector(".progress-bar");
const habitCount = document.querySelector("#habit-count");
const currentStreakValue = document.querySelector("#current-streak-value");
const currentStreakDescription = document.querySelector("#current-streak-description");
const habitModal = document.querySelector("#habit-modal");
const habitForm = document.querySelector("#habit-form");
const habitModalTitle = document.querySelector("#habit-modal-title");
const habitModalSubtitle = document.querySelector("#habit-modal-subtitle");
const habitSubmitButton = document.querySelector("#habit-submit-button");
const habitNameInput = document.querySelector("#habit-name");
const habitDescriptionInput = document.querySelector("#habit-description");
const habitCategoryInput = document.querySelector("#habit-category");
const categoryButton = document.querySelector("#habit-category-button");
const categoryValue = document.querySelector("#habit-category-value");
const categoryOptions = document.querySelector("#habit-category-options");
const scheduleTypeInput = document.querySelector("#habit-schedule-type");
const weeklyDayInput = document.querySelector("#habit-weekly-day");
const weeklyDayControls = document.querySelector("#weekly-day-controls");
const customDayControls = document.querySelector("#custom-day-controls");
const scheduleDayButtons = document.querySelector("#schedule-day-buttons");
const scheduleSummary = document.querySelector("#schedule-summary");
const scheduleError = document.querySelector("#schedule-error");
const emojiOptions = document.querySelector("#emoji-options");
const customEmojiInput = document.querySelector("#custom-emoji-input");
const useCustomEmojiButton = document.querySelector("#use-custom-emoji");
const selectedEmojiPreview = document.querySelector("#selected-emoji-preview");
const customEmojiError = document.querySelector("#custom-emoji-error");
const archiveModal = document.querySelector("#archive-modal");
const archiveModalCopy = document.querySelector("#archive-modal-copy");
const confirmArchiveButton = document.querySelector("#confirm-archive-button");
const archivedHabitsModal = document.querySelector("#archived-habits-modal");
const archivedHabitsList = document.querySelector("#archived-habits-list");
const backupModal = document.querySelector("#backup-modal");
const openBackupButton = document.querySelector("#open-backup-button");
const exportBackupButton = document.querySelector("#export-backup-button");
const chooseBackupButton = document.querySelector("#choose-backup-button");
const backupFileInput = document.querySelector("#backup-file-input");
const backupFileName = document.querySelector("#backup-file-name");
const backupPreview = document.querySelector("#backup-preview");
const backupPreviewDate = document.querySelector("#backup-preview-date");
const backupPreviewActive = document.querySelector("#backup-preview-active");
const backupPreviewArchived = document.querySelector("#backup-preview-archived");
const backupPreviewDays = document.querySelector("#backup-preview-days");
const backupRestoreConfirm = document.querySelector("#backup-restore-confirm");
const restoreBackupButton = document.querySelector("#restore-backup-button");
const backupStatus = document.querySelector("#backup-status");
const deleteModal = document.querySelector("#delete-modal");
const deleteModalCopy = document.querySelector("#delete-modal-copy");
const confirmDeleteButton = document.querySelector("#confirm-delete-button");
const dashboardView = document.querySelector("#dashboard-view");
const monthlyTrackerView = document.querySelector("#monthly-tracker-view");
const monthlyTableHead = document.querySelector("#monthly-table-head");
const monthlyTableBody = document.querySelector("#monthly-table-body");
const selectedMonthLabel = document.querySelector("#selected-month-label");
const monthlyRateValue = document.querySelector("#monthly-rate-value");
const perfectDaysValue = document.querySelector("#perfect-days-value");
const monthlyCompletionsValue = document.querySelector("#monthly-completions-value");
const consistencyCalendar = document.querySelector("#consistency-calendar");
const statisticsView = document.querySelector("#statistics-view");
const statisticsFilters = document.querySelector("#statistics-filters");
const statsPreviousMonthButton = document.querySelector("#stats-previous-month-button");
const statsNextMonthButton = document.querySelector("#stats-next-month-button");
const statsThisMonthButton = document.querySelector("#stats-this-month-button");
const statisticsMonthNavigation = document.querySelector("#statistics-month-navigation");
const statsSelectedMonthLabel = document.querySelector("#stats-selected-month-label");
const statsRateValue = document.querySelector("#stats-rate-value");
const statsRateDetail = document.querySelector("#stats-rate-detail");
const statsCompletionsValue = document.querySelector("#stats-completions-value");
const statsCompletionsDetail = document.querySelector("#stats-completions-detail");
const statsCurrentStreakValue = document.querySelector("#stats-current-streak-value");
const statsCurrentStreakDetail = document.querySelector("#stats-current-streak-detail");
const statsLongestStreakValue = document.querySelector("#stats-longest-streak-value");
const statsLongestStreakDetail = document.querySelector("#stats-longest-streak-detail");
const statsTrendDetail = document.querySelector("#stats-trend-detail");
const statsChartStatus = document.querySelector("#stats-chart-status");
const statsTrendChart = document.querySelector("#stats-trend-chart");
const statsChartTooltip = document.querySelector("#stats-chart-tooltip");
const statsHabitList = document.querySelector("#stats-habit-list");
const previousMonthButton = document.querySelector("#previous-month-button");
const nextMonthButton = document.querySelector("#next-month-button");
const todayMonthButton = document.querySelector("#today-month-button");
const navigationItems = Array.from(document.querySelectorAll(".nav-item[data-view]"));

const COMPLETIONS_PREFIX = "daytrack-completions-";
const HABITS_STORAGE_KEY = "daytrack-habits-v1";
const EMOJI_CHOICES = ["🌱", "💪", "💧", "🚶", "📚", "🧠", "🧘", "🎯", "🥗", "✨"];
const WEEKDAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKDAY_FULL_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const ALL_WEEKDAYS = [0, 1, 2, 3, 4, 5, 6];
const SCHEDULE_TYPES = ["daily", "weekdays", "weekends", "weekly", "custom"];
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
let selectedHabitFilter = "today";
let editingHabitId = null;
let selectedEmoji = EMOJI_CHOICES[0];
let selectedCustomDays = new Set();
let activeCategoryIndex = 0;
let pendingArchiveId = null;
let pendingDeleteId = null;
let selectedMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedStatisticsRange = "month";
let selectedStatisticsMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let pendingBackup = null;
let displayedDateKey = getLocalDateKey();
let midnightRefreshTimer;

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

const BACKUP_SCHEMA = "daytrack-backup";
const BACKUP_SCHEMA_VERSION = 2;

function isRealDateKey(value) {
  return isValidDateKey(value) && getLocalDateKey(dateFromKey(value)) === value;
}

function fixedScheduleDays(type) {
  if (type === "daily") return ALL_WEEKDAYS;
  if (type === "weekdays") return ALL_WEEKDAYS.slice(0, 5);
  if (type === "weekends") return ALL_WEEKDAYS.slice(5);
  return null;
}

function isValidScheduleHistory(history, createdAt) {
  if (!Array.isArray(history) || history.length === 0 || history[0]?.effectiveFrom !== createdAt) return false;
  let previousDate = "";
  return history.every((entry) => {
    if (!entry || !isRealDateKey(entry.effectiveFrom) || entry.effectiveFrom <= previousDate
      || !SCHEDULE_TYPES.includes(entry.type) || !Array.isArray(entry.days)) return false;
    const days = entry.days;
    if (days.length === 0 || days.some((day) => !Number.isInteger(day) || day < 0 || day > 6)
      || new Set(days).size !== days.length) return false;
    const fixed = fixedScheduleDays(entry.type);
    if (fixed && (days.length !== fixed.length || !fixed.every((day) => days.includes(day)))) return false;
    if (entry.type === "weekly" && days.length !== 1) return false;
    previousDate = entry.effectiveFrom;
    return true;
  });
}

function defaultScheduleHistory(createdAt) {
  return [{ effectiveFrom: createdAt, type: "daily", days: [...ALL_WEEKDAYS] }];
}

function scheduleOnDate(habit, dateKey) {
  const history = habit.scheduleHistory;
  for (let index = history.length - 1; index >= 0; index -= 1) {
    if (history[index].effectiveFrom <= dateKey) return history[index];
  }
  return null;
}

function isHabitScheduledOnDate(habit, dateKey) {
  if (!isHabitWithinLifetime(habit, dateKey)) return false;
  const schedule = scheduleOnDate(habit, dateKey);
  return schedule?.days.includes((dateFromKey(dateKey).getDay() + 6) % 7) === true;
}

function getScheduledHabits(dateKey) {
  return habits.filter((habit) => isHabitScheduledOnDate(habit, dateKey));
}

function scheduleLabel(schedule) {
  if (schedule.type === "daily") return "Every day";
  if (schedule.type === "weekdays") return "Weekdays";
  if (schedule.type === "weekends") return "Weekends";
  if (schedule.type === "weekly") return `Every ${WEEKDAY_FULL_NAMES[schedule.days[0]]}`;
  return schedule.days.map((day) => WEEKDAY_NAMES[day]).join(", ");
}

function collectCompletionRecords() {
  const completions = {};
  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key || !key.startsWith(COMPLETIONS_PREFIX)) continue;
      const dateKey = key.slice(COMPLETIONS_PREFIX.length);
      if (!isRealDateKey(dateKey)) continue;
      const saved = localStorage.getItem(key);
      if (!saved) continue;
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) continue;
      completions[dateKey] = Object.keys(parsed).reduce((record, habitId) => {
        if (typeof parsed[habitId] === "boolean") record[habitId] = parsed[habitId];
        return record;
      }, {});
    }
  } catch (error) {
    // Export the records collected before a storage read became unavailable.
  }
  return completions;
}

function createBackupPayload() {
  return {
    schema: BACKUP_SCHEMA,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    habits: habits.map((habit) => ({ ...habit, scheduleHistory: habit.scheduleHistory.map((entry) => ({ ...entry, days: [...entry.days] })) })),
    completions: collectCompletionRecords()
  };
}

function validateBackupPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return "The backup must be a JSON object.";
  if (payload.schema !== BACKUP_SCHEMA || ![1, BACKUP_SCHEMA_VERSION].includes(payload.schemaVersion)) return "This backup schema is unsupported.";
  if (typeof payload.exportedAt !== "string" || Number.isNaN(Date.parse(payload.exportedAt))) return "The backup export timestamp is invalid.";
  if (!Array.isArray(payload.habits) || !payload.completions || typeof payload.completions !== "object" || Array.isArray(payload.completions)) return "The backup is missing habit or completion data.";

  const habitIds = new Set();
  for (const habit of payload.habits) {
    if (!habit || typeof habit !== "object" || Array.isArray(habit)) return "A habit entry is invalid.";
    if (["id", "name", "description", "category", "emoji"].some((field) => typeof habit[field] !== "string")) return "A habit entry has invalid details.";
    if (!habit.id.trim() || !habit.name.trim() || habitIds.has(habit.id) || !isRealDateKey(habit.createdAt)) return "A habit entry has an invalid or duplicate ID/date.";
    if (habit.archivedAt !== null && !isRealDateKey(habit.archivedAt)) return "A habit archive date is invalid.";
    if (habit.archivedAt && habit.archivedAt < habit.createdAt) return "A habit archive date precedes its creation date.";
    if (payload.schemaVersion === 2 && !isValidScheduleHistory(habit.scheduleHistory, habit.createdAt)) return "A habit repeat schedule is invalid.";
    habitIds.add(habit.id);
  }

  for (const dateKey of Object.keys(payload.completions)) {
    if (!isRealDateKey(dateKey)) return "A completion date is invalid.";
    const record = payload.completions[dateKey];
    if (!record || typeof record !== "object" || Array.isArray(record)) return "A completion record is invalid.";
    for (const habitId of Object.keys(record)) {
      if (!habitIds.has(habitId) || typeof record[habitId] !== "boolean") return "A completion record references invalid habit data.";
    }
  }
  return null;
}

function setBackupStatus(message, type = "") {
  if (!backupStatus) return;
  backupStatus.textContent = message;
  backupStatus.className = `backup-status${type ? ` ${type}` : ""}`;
  backupStatus.hidden = !message;
}

function updateRestoreButton() {
  if (restoreBackupButton) restoreBackupButton.disabled = !pendingBackup || !backupRestoreConfirm.checked;
}

function renderBackupPreview(payload) {
  const activeCount = payload.habits.filter((habit) => !habit.archivedAt).length;
  const archivedCount = payload.habits.length - activeCount;
  backupPreviewDate.textContent = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(new Date(payload.exportedAt));
  backupPreviewActive.textContent = String(activeCount);
  backupPreviewArchived.textContent = String(archivedCount);
  backupPreviewDays.textContent = String(Object.keys(payload.completions).length);
  backupPreview.hidden = false;
  updateRestoreButton();
}

function clearBackupPreview() {
  pendingBackup = null;
  backupPreview.hidden = true;
  backupRestoreConfirm.checked = false;
  updateRestoreButton();
}

function openBackupModal() {
  clearBackupPreview();
  backupFileInput.value = "";
  backupFileName.textContent = "No file selected";
  setBackupStatus("");
  setModalVisibility(backupModal, true);
}

function closeBackupModal() {
  setModalVisibility(backupModal, false);
}

function getBackupFileStamp(date = new Date()) {
  return `${getLocalDateKey(date)}-${String(date.getHours()).padStart(2, "0")}${String(date.getMinutes()).padStart(2, "0")}${String(date.getSeconds()).padStart(2, "0")}`;
}

function exportBackup() {
  const payload = createBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = `daytrack-backup-${getBackupFileStamp()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
  setBackupStatus("Backup exported successfully.", "success");
}

async function handleBackupFile(event) {
  const file = event.target.files?.[0];
  clearBackupPreview();
  if (!file) {
    backupFileName.textContent = "No file selected";
    setBackupStatus("");
    return;
  }
  backupFileName.textContent = file.name;
  try {
    const payload = JSON.parse(await file.text());
    const validationError = validateBackupPayload(payload);
    if (validationError) throw new Error(validationError);
    pendingBackup = payload;
    renderBackupPreview(payload);
    setBackupStatus("Backup validated. Review the preview before restoring.", "success");
  } catch (error) {
    setBackupStatus(`Backup rejected: ${error.message || "The file could not be read."}`, "error");
  }
}

function replaceStoredBackupData(payload) {
  const completionKeys = [];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key?.startsWith(COMPLETIONS_PREFIX)) completionKeys.push(key);
  }
  localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(payload.habits.map((habit) => normalizeHabit(habit))));
  completionKeys.forEach((key) => localStorage.removeItem(key));
  Object.entries(payload.completions).forEach(([dateKey, record]) => {
    localStorage.setItem(`${COMPLETIONS_PREFIX}${dateKey}`, JSON.stringify(record));
  });
}

function refreshAllViews() {
  habits = loadHabits();
  renderHabits();
  renderArchivedHabits();
  renderMonthlyTracker();
  renderStatistics();
}

function restoreBackup() {
  if (!pendingBackup || !backupRestoreConfirm.checked) return;
  const rollbackPayload = createBackupPayload();
  try {
    replaceStoredBackupData(pendingBackup);
    refreshAllViews();
    clearBackupPreview();
    setBackupStatus("Backup restored successfully. All views have been refreshed.", "success");
    backupFileName.textContent = "Backup restored";
  } catch (error) {
    try {
      replaceStoredBackupData(rollbackPayload);
      refreshAllViews();
    } catch (rollbackError) {
      setBackupStatus("Restore failed and automatic rollback also failed. Do not close this page; your data may need manual recovery.", "error");
      return;
    }
    setBackupStatus(`Restore failed. Existing data was rolled back: ${error.message || "storage error"}`, "error");
  }
}

function normalizeHabit(habit, fallback = {}) {
  if (!habit || typeof habit !== "object" || Array.isArray(habit)) return null;
  const id = typeof habit.id === "string" ? habit.id.trim() : "";
  const name = typeof habit.name === "string" ? habit.name.trim() : "";
  if (!id || !name) return null;

  const createdAt = isValidDateKey(habit.createdAt) ? habit.createdAt : (fallback.createdAt || getLocalDateKey());
  return {
    id,
    name,
    description: typeof habit.description === "string" ? habit.description.trim() : "",
    category: typeof habit.category === "string" && habit.category.trim() ? habit.category.trim() : "Personal",
    emoji: typeof habit.emoji === "string" && habit.emoji ? habit.emoji : (fallback.emoji || "✨"),
    createdAt,
    archivedAt: habit.archivedAt === null || habit.archivedAt === ""
      ? null
      : (isValidDateKey(habit.archivedAt) ? habit.archivedAt : null),
    scheduleHistory: isValidScheduleHistory(habit.scheduleHistory, createdAt)
      ? habit.scheduleHistory.map((entry) => ({ effectiveFrom: entry.effectiveFrom, type: entry.type, days: [...entry.days].sort((a, b) => a - b) }))
      : defaultScheduleHistory(createdAt)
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
    const normalized = parsed.map((habit) => normalizeHabit(habit)).filter((habit) => {
      if (!habit || ids.has(habit.id)) return false;
      ids.add(habit.id);
      return true;
    });
    if (parsed.some((habit) => habit && !isValidScheduleHistory(habit.scheduleHistory, habit.createdAt))) {
      writeStorage(HABITS_STORAGE_KEY, JSON.stringify(normalized));
    }
    return normalized;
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

function createOutlineIcon(name) {
  const paths = {
    edit: "M14 5l5 5M4 20l4-1L20 7a2 2 0 0 0-4-4L4 15z",
    archive: "M3 4h18v4H3zM5 8v12h14V8M9 12h6",
    trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7",
    close: "M6 6l12 12M18 6L6 18",
    repeat: "M4 7h14l-3-3M20 17H6l3 3M20 7v4M4 17v-4",
    check: "M5 12l4 4L19 6",
    circle: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
    sunrise: "M3 18h18M6 14a6 6 0 0 1 12 0M12 2v3M3 7l2 2M21 7l-2 2M1 14h3M20 14h3",
    sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
    moon: "M20 15a8 8 0 0 1-11-11A8 8 0 1 0 20 15Z",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2",
    heart: "M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6Z",
    leaf: "M20 3C9 2 3 6 4 13s12 9 16-10ZM4 21l11-12",
    task: "M9 4H4v16h16V9M9 11l4 4L21 4",
    person: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-2a8 8 0 0 1 16 0v2",
    tag: "M3 3h8l10 10-8 8L3 11ZM7 7h.01"
  };
  const icon = createSvgElement("svg", { viewBox: "0 0 24 24", class: "outline-icon", "aria-hidden": "true", focusable: "false" });
  icon.append(createSvgElement("path", { d: paths[name] }));
  return icon;
}

function createHabitCategoryIcon(category) {
  const icons = {
    morning: "sunrise", afternoon: "sun", evening: "moon", "all day": "clock",
    health: "heart", mindfulness: "leaf", productivity: "task", personal: "person"
  };
  return createOutlineIcon(icons[category.toLowerCase().trim()] || "tag");
}

function createHabitActionMenu(habit, { includeArchive = false } = {}) {
  const menu = createElement("div", "habit-menu");
  const menuButton = createElement("button", "habit-menu-button", "⋮");
  menuButton.type = "button";
  menuButton.setAttribute("aria-label", `Actions for ${habit.name}`);
  menuButton.setAttribute("aria-expanded", "false");
  const menuList = createElement("div", "habit-menu-list");
  menuList.hidden = true;

  const editButton = createElement("button", "edit-action", "Edit Habit");
  editButton.type = "button";
  editButton.prepend(createOutlineIcon("edit"));
  editButton.addEventListener("click", () => {
    closeMenus();
    openHabitModal(habit.id);
  });
  menuList.append(editButton);

  if (includeArchive && !habit.archivedAt) {
    const archiveButton = createElement("button", "archive-action", "Archive Habit");
    archiveButton.type = "button";
    archiveButton.prepend(createOutlineIcon("archive"));
    archiveButton.addEventListener("click", () => {
      closeMenus();
      openArchiveModal(habit.id);
    });
    menuList.append(archiveButton);
  }

  const deleteButton = createElement("button", "delete-action");
  deleteButton.type = "button";
  deleteButton.append(createOutlineIcon("trash"), document.createTextNode("Delete Permanently"));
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
  const todayKey = getLocalDateKey();
  const allActiveHabits = getActiveHabits();
  const activeHabits = selectedHabitFilter === "all"
    ? allActiveHabits
    : allActiveHabits.filter((habit) => isHabitScheduledOnDate(habit, todayKey));

  if (activeHabits.length === 0) {
    const emptyState = createElement("div", "empty-state");
    emptyState.append(createElement("strong", "", selectedHabitFilter === "today" && allActiveHabits.length ? "No habits scheduled today." : "No active habits yet."));
    emptyState.append(createElement("p", "", selectedHabitFilter === "today" && allActiveHabits.length ? "Your rituals will appear on their scheduled days." : "Add a habit to start building your daily rhythm."));
    habitsGrid.append(emptyState);
  } else {
    const savedCompletions = readSavedCompletions(getLocalDateKey());
    activeHabits.forEach((habit) => {
      const isScheduledToday = isHabitScheduledOnDate(habit, todayKey);
      const card = createElement("article", "habit-card");
      card.dataset.habitId = habit.id;
      const footer = createElement("div", "habit-card-status");
      const input = createElement("input");
      input.id = `habit-${habit.id}`;
      input.type = "checkbox";
      input.dataset.habitId = habit.id;
      input.hidden = true;
      input.tabIndex = -1;
      input.disabled = !isScheduledToday;
      input.checked = isScheduledToday && savedCompletions[habit.id] === true;
      const icon = createElement("span", "habit-emoji", habit.emoji);
      icon.setAttribute("aria-hidden", "true");
      const copy = createElement("div", "habit-copy");
      const name = createElement("strong", "", habit.name);
      name.title = habit.name;
      const category = createElement("small", "habit-category");
      category.title = habit.category;
      category.append(createHabitCategoryIcon(habit.category), createElement("span", "", habit.category));
      copy.append(name, category);
      const schedule = scheduleLabel(scheduleOnDate(habit, todayKey));
      const scheduleText = createElement("small", "habit-schedule-label");
      scheduleText.title = schedule;
      scheduleText.append(createOutlineIcon("repeat"), createElement("span", "", schedule));
      copy.append(scheduleText);
      if (habit.description) {
        const description = createElement("small", "habit-description", habit.description);
        description.title = habit.description;
        copy.append(description);
      }
      if (isScheduledToday) {
        const completionButton = createElement("button", "habit-completion-button");
        completionButton.type = "button";
        const status = createElement("span", "habit-status-label");
        const updateCompletionControl = () => {
          status.textContent = input.checked ? "Completed" : "Pending";
          completionButton.setAttribute("aria-pressed", String(input.checked));
          completionButton.setAttribute("aria-label", `${habit.name}: ${status.textContent}`);
          completionButton.replaceChildren(createOutlineIcon(input.checked ? "check" : "circle"), status);
          card.classList.toggle("is-complete", input.checked);
        };
        updateCompletionControl();
        completionButton.addEventListener("click", () => {
          input.checked = !input.checked;
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });
        footer.append(input, completionButton);
        activeHabitInputs.push(input);
      } else {
        card.classList.add("is-unscheduled");
        const unavailable = createElement("span", "habit-unscheduled-status", "Not scheduled today");
        unavailable.setAttribute("role", "status");
        unavailable.setAttribute("aria-disabled", "true");
        unavailable.setAttribute("aria-label", `${habit.name}: Not scheduled today`);
        footer.append(unavailable);
      }
      const top = createElement("div", "habit-card-top");
      top.append(icon, createHabitActionMenu(habit, { includeArchive: true }));

      if (isScheduledToday) input.addEventListener("change", () => handleHabitChange());
      card.append(top, copy, footer);
      habitsGrid.append(card);
    });
  }
  updateSummary();
  updateCurrentStreak(getLocalDateKey());
}

function setHabitVisibilityFilter(filter) {
  if (filter !== "today" && filter !== "all") return;
  selectedHabitFilter = filter;
  habitVisibilityFilters?.querySelectorAll("[data-habit-filter]").forEach((button) => {
    const isSelected = button.dataset.habitFilter === filter;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  renderHabits();
}

function renderArchivedHabits() {
  if (!archivedHabitsList) return;
  archivedHabitsList.replaceChildren();
  const archivedHabits = habits.filter((habit) => habit.archivedAt);
  if (archivedHabits.length === 0) {
    const emptyState = createElement("div", "archived-empty-state");
    emptyState.append(createElement("span", "archive-empty-icon", "▤"));
    emptyState.append(createElement("strong", "", "No archived rituals."));
    emptyState.append(createElement("p", "", "Archived habits will appear here."));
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
  const todayKey = getLocalDateKey();
  const scheduledHabits = getScheduledHabits(todayKey);
  const savedCompletions = readSavedCompletions(todayKey);
  const totalHabits = scheduledHabits.length;
  const completedHabits = scheduledHabits.filter((habit) => savedCompletions[habit.id] === true).length;
  const percentage = totalHabits === 0 ? 0 : Math.round((completedHabits / totalHabits) * 100);
  if (completedHabitsValue) completedHabitsValue.textContent = `${completedHabits} of ${totalHabits}`;
  if (dailyProgressValue) dailyProgressValue.textContent = `${percentage}%`;
  if (progressRingValue) {
    const circumference = 2 * Math.PI * Number(progressRingValue.getAttribute("r"));
    progressRingValue.style.strokeDasharray = `${circumference}`;
    progressRingValue.style.strokeDashoffset = `${circumference * (1 - percentage / 100)}`;
  }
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

function getStatisticsDateKeys(range) {
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  let startDate;
  let endDate = today;

  if (range === "month") {
    startDate = new Date(selectedStatisticsMonth.getFullYear(), selectedStatisticsMonth.getMonth(), 1);
    endDate = new Date(selectedStatisticsMonth.getFullYear(), selectedStatisticsMonth.getMonth() + 1, 0);
  } else if (range === "last-month") {
    startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    endDate = new Date(today.getFullYear(), today.getMonth(), 0);
  } else if (range === "all-time") {
    const createdDates = habits.map((habit) => habit.createdAt).filter(isValidDateKey).sort();
    if (createdDates.length === 0) return [];
    startDate = dateFromKey(createdDates[0]);
  } else {
    const numberOfDays = range === "7" ? 7 : 30;
    startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - numberOfDays + 1);
  }

  const dateKeys = [];
  for (const date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
    const dateKey = getLocalDateKey(date);
    if (dateKey <= todayKey) dateKeys.push(dateKey);
  }
  return dateKeys;
}

function getStatisticsRangeLabel(range) {
  if (range === "month") {
    return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(selectedStatisticsMonth);
  }
  return {
    "7": "Last 7 days",
    "30": "Last 30 days",
    "last-month": "Last month",
    "all-time": "All time"
  }[range] || "Last 30 days";
}

function buildStatisticsModel(range) {
  const dateKeys = getStatisticsDateKeys(range);
  const records = new Map(dateKeys.map((dateKey) => [dateKey, getStoredCompletionRecord(dateKey)]));
  const daily = dateKeys.map((dateKey) => {
    const eligibleHabits = getScheduledHabits(dateKey);
    const record = records.get(dateKey);
    const completed = eligibleHabits.filter((habit) => record[habit.id] === true).length;
    return {
      dateKey,
      eligible: eligibleHabits.length,
      completed,
      percentage: eligibleHabits.length === 0 ? null : Math.round((completed / eligibleHabits.length) * 100)
    };
  });

  const eligibleDays = daily.reduce((total, day) => total + day.eligible, 0);
  const completions = daily.reduce((total, day) => total + day.completed, 0);
  let currentPerfectStreak = 0;
  let longestPerfectStreak = 0;
  let runningPerfectStreak = 0;
  daily.forEach((day) => {
    if (day.eligible === 0) return;
    if (day.eligible > 0 && day.completed === day.eligible) {
      runningPerfectStreak += 1;
      longestPerfectStreak = Math.max(longestPerfectStreak, runningPerfectStreak);
    } else {
      runningPerfectStreak = 0;
    }
  });
  currentPerfectStreak = runningPerfectStreak;

  const habitPerformance = habits.map((habit) => {
    let eligible = 0;
    let completed = 0;
    let runningStreak = 0;
    let longestStreak = 0;
    dateKeys.forEach((dateKey) => {
      if (!isHabitWithinLifetime(habit, dateKey)) {
        runningStreak = 0;
        return;
      }
      if (!isHabitScheduledOnDate(habit, dateKey)) return;
      eligible += 1;
      if (records.get(dateKey)[habit.id] === true) {
        completed += 1;
        runningStreak += 1;
        longestStreak = Math.max(longestStreak, runningStreak);
      } else {
        runningStreak = 0;
      }
    });
    return {
      habit,
      completed,
      eligible,
      percentage: eligible === 0 ? 0 : Math.round((completed / eligible) * 100),
      currentStreak: runningStreak,
      longestStreak
    };
  }).filter((item) => item.eligible > 0).sort((first, second) => {
    if (second.percentage !== first.percentage) return second.percentage - first.percentage;
    return first.habit.name.localeCompare(second.habit.name);
  });

  return { dateKeys, daily, eligibleDays, completions, currentPerfectStreak, longestPerfectStreak, habitPerformance };
}

function createSvgElement(tag, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function renderStatisticsChart(model) {
  if (!statsTrendChart) return;
  statsTrendChart.replaceChildren();
  if (statsChartTooltip) statsChartTooltip.hidden = true;
  const width = 960;
  const height = 300;
  const margin = { top: 18, right: 22, bottom: 38, left: 45 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;
  const eligiblePoints = model.daily.filter((day) => day.percentage !== null);

  [0, 50, 100].forEach((value) => {
    const y = margin.top + chartHeight - (value / 100) * chartHeight;
    statsTrendChart.append(createSvgElement("line", { x1: margin.left, y1: y, x2: width - margin.right, y2: y, class: "chart-grid-line" }));
    const label = createSvgElement("text", { x: margin.left - 10, y: y + 4, class: "chart-axis-label", "text-anchor": "end" });
    label.textContent = `${value}%`;
    statsTrendChart.append(label);
  });

  if (eligiblePoints.length === 0) {
    const emptyText = createSvgElement("text", { x: width / 2, y: height / 2, class: "chart-empty-text", "text-anchor": "middle" });
    emptyText.textContent = "No eligible habit-days in this range";
    statsTrendChart.append(emptyText);
    return;
  }

  const xForIndex = (index) => model.daily.length <= 1
    ? margin.left + chartWidth / 2
    : margin.left + (index / (model.daily.length - 1)) * chartWidth;
  const yForPercentage = (percentage) => margin.top + chartHeight - (percentage / 100) * chartHeight;
  const segments = [];
  let segment = [];
  model.daily.forEach((day, index) => {
    if (day.percentage === null) {
      if (segment.length > 0) segments.push(segment);
      segment = [];
    } else {
      segment.push({ ...day, index, x: xForIndex(index), y: yForPercentage(day.percentage) });
    }
  });
  if (segment.length > 0) segments.push(segment);

  segments.forEach((points) => {
    if (points.length > 1) {
      const baseline = margin.top + chartHeight;
      statsTrendChart.append(createSvgElement("polygon", {
        points: `${points[0].x},${baseline} ${points.map((point) => `${point.x},${point.y}`).join(" ")} ${points[points.length - 1].x},${baseline}`,
        class: "chart-trend-area"
      }));
    }
    statsTrendChart.append(createSvgElement("polyline", {
      points: points.map((point) => `${point.x},${point.y}`).join(" "),
      class: "chart-trend-line"
    }));
  });

  const labelStep = Math.max(1, Math.ceil(model.daily.length / 6));
  model.daily.forEach((day, index) => {
    if (day.percentage === null) return;
    const x = xForIndex(index);
    const y = yForPercentage(day.percentage);
    const point = createSvgElement("circle", { cx: x, cy: y, r: 4, class: "chart-point", tabindex: 0 });
    const tooltipText = `${day.dateKey}: ${day.percentage}% (${day.completed} completed of ${day.eligible} eligible)`;
    point.setAttribute("aria-label", tooltipText);
    const showTooltip = (event) => {
      if (!statsChartTooltip) return;
      const wrap = statsTrendChart.closest(".stats-trend-section");
      const wrapRect = wrap.getBoundingClientRect();
      const pointRect = point.getBoundingClientRect();
      const clientX = event.clientX ?? pointRect.left + pointRect.width / 2;
      statsChartTooltip.textContent = tooltipText;
      statsChartTooltip.hidden = false;
      statsChartTooltip.style.left = `${Math.max(70, Math.min(clientX - wrapRect.left, wrapRect.width - 70))}px`;
      statsChartTooltip.style.top = `${Math.max(8, pointRect.top - wrapRect.top - 12)}px`;
    };
    point.addEventListener("pointerenter", showTooltip);
    point.addEventListener("pointermove", showTooltip);
    point.addEventListener("pointerleave", () => { if (statsChartTooltip) statsChartTooltip.hidden = true; });
    point.addEventListener("focus", showTooltip);
    point.addEventListener("blur", () => { if (statsChartTooltip) statsChartTooltip.hidden = true; });
    statsTrendChart.append(point);
    if (index % labelStep === 0 || index === model.daily.length - 1) {
      const dateLabel = createSvgElement("text", { x, y: height - 12, class: "chart-date-label", "text-anchor": "middle" });
      dateLabel.textContent = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(dateFromKey(day.dateKey));
      statsTrendChart.append(dateLabel);
    }
  });
}

function renderStatisticsHabitList(performance) {
  if (!statsHabitList) return;
  statsHabitList.replaceChildren();
  if (performance.length === 0) {
    statsHabitList.append(createElement("div", "stats-empty-state", "No habits had eligible days in this range."));
    return;
  }
  performance.forEach((item) => {
    const row = createElement("article", "stats-habit-row");
    const heading = createElement("div", "stats-habit-heading");
    const identity = createElement("div", "stats-habit-identity");
    identity.append(createElement("span", "stats-habit-icon", item.habit.emoji));
    identity.append(createElement("strong", "", item.habit.name));
    heading.append(identity, createElement("strong", "stats-habit-percentage", `${item.percentage}%`));
    const detail = createElement("div", "stats-habit-detail");
    detail.append(createElement("span", "", `${item.completed} completed ${item.completed === 1 ? "day" : "days"} · ${item.eligible} eligible ${item.eligible === 1 ? "day" : "days"}`));
    detail.append(createElement("span", "", `Current ${item.currentStreak} ${item.currentStreak === 1 ? "day" : "days"} · Longest ${item.longestStreak} ${item.longestStreak === 1 ? "day" : "days"}`));
    const progressTrack = createElement("div", "stats-habit-progress");
    const progressBar = createElement("span", "stats-habit-progress-bar");
    progressBar.style.width = `${item.percentage}%`;
    progressTrack.append(progressBar);
    row.append(heading, detail, progressTrack);
    statsHabitList.append(row);
  });
}

function renderStatistics() {
  if (!statisticsView) return;
  if (statisticsMonthNavigation) statisticsMonthNavigation.hidden = selectedStatisticsRange !== "month";
  const model = buildStatisticsModel(selectedStatisticsRange);
  const rangeLabel = getStatisticsRangeLabel(selectedStatisticsRange);
  if (statsSelectedMonthLabel) {
    statsSelectedMonthLabel.textContent = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(selectedStatisticsMonth);
  }
  if (statsNextMonthButton) {
    const today = new Date();
    const isCurrentMonth = selectedStatisticsMonth.getFullYear() === today.getFullYear()
      && selectedStatisticsMonth.getMonth() === today.getMonth();
    statsNextMonthButton.disabled = isCurrentMonth;
  }
  const rate = model.eligibleDays === 0 ? 0 : Math.round((model.completions / model.eligibleDays) * 100);
  statsRateValue.textContent = `${rate}%`;
  statsRateDetail.textContent = model.eligibleDays === 0 ? "No eligible habit-days in this range" : `${model.completions} of ${model.eligibleDays} eligible habit-days`;
  statsCompletionsValue.textContent = String(model.completions);
  statsCompletionsDetail.textContent = model.eligibleDays === 0 ? "No eligible habit-days in this range" : `${rangeLabel} completions`;
  statsCurrentStreakValue.innerHTML = `${model.currentPerfectStreak} <small>${model.currentPerfectStreak === 1 ? "day" : "days"}</small>`;
  statsCurrentStreakDetail.textContent = model.currentPerfectStreak === 0 ? "No current streak in period" : "Consecutive perfect days in period";
  statsLongestStreakValue.innerHTML = `${model.longestPerfectStreak} <small>${model.longestPerfectStreak === 1 ? "day" : "days"}</small>`;
  statsLongestStreakDetail.textContent = model.longestPerfectStreak === 0 ? "No perfect days in period" : "Best run in selected period";
  statsTrendDetail.textContent = `${rangeLabel} completion percentage by eligible habit-day.`;
  statsChartStatus.textContent = model.eligibleDays === 0 ? "No eligible data" : `${model.dateKeys.length} days`;
  renderStatisticsChart(model);
  renderStatisticsHabitList(model.habitPerformance);
  statisticsFilters?.querySelectorAll("[data-range]").forEach((button) => {
    button.classList.toggle("active", button.dataset.range === selectedStatisticsRange);
  });
}

function changeStatisticsMonth(offset) {
  const today = new Date();
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const nextMonth = new Date(selectedStatisticsMonth.getFullYear(), selectedStatisticsMonth.getMonth() + offset, 1);
  if (nextMonth > currentMonth) return;
  selectedStatisticsMonth = nextMonth;
  selectedStatisticsRange = "month";
  renderStatistics();
}

function updateCurrentStreak(todayKey) {
  let streak = 0;
  let dateKey = todayKey;
  const firstDate = habits.map((habit) => habit.createdAt).filter(isRealDateKey).sort()[0];
  while (firstDate && dateKey >= firstDate) {
    const scheduled = getScheduledHabits(dateKey);
    if (scheduled.length === 0) {
      dateKey = getPreviousDateKey(dateKey);
      continue;
    }
    const record = getStoredCompletionRecord(dateKey);
    if (!scheduled.every((habit) => record[habit.id] === true)) break;
    streak += 1;
    dateKey = getPreviousDateKey(dateKey);
  }
  if (currentStreakValue) currentStreakValue.textContent = `${streak}-${streak === 1 ? "day" : "days"} streak`;
  if (currentStreakDescription) currentStreakDescription.textContent = streak === 0
    ? "Complete all habits to start a streak" : "Keep going to grow your streak";
}

function handleHabitChange() {
  saveCompletions(getLocalDateKey());
  updateSummary();
  updateCurrentStreak(getLocalDateKey());
  renderStatistics();
}

function setModalVisibility(modal, isVisible) {
  if (!modal) return;
  modal.hidden = !isVisible;
  const anyModalVisible = [habitModal, archiveModal, archivedHabitsModal, deleteModal, backupModal]
    .some((currentModal) => currentModal && !currentModal.hidden);
  document.body.classList.toggle("modal-open", anyModalVisible);
}

function closeCategoryDropdown() {
  if (!categoryOptions || !categoryButton) return;
  categoryOptions.hidden = true;
  categoryButton.setAttribute("aria-expanded", "false");
  categoryButton.removeAttribute("aria-activedescendant");
}

function highlightCategory(index) {
  const options = Array.from(categoryOptions.querySelectorAll("[role='option']"));
  if (options.length === 0) return;
  activeCategoryIndex = (index + options.length) % options.length;
  options.forEach((option, optionIndex) => option.classList.toggle("category-option-active", optionIndex === activeCategoryIndex));
  categoryButton.setAttribute("aria-activedescendant", options[activeCategoryIndex].id);
  options[activeCategoryIndex].scrollIntoView({ block: "nearest" });
}

function selectCategory(value) {
  habitCategoryInput.value = value;
  categoryValue.textContent = value;
  categoryOptions.querySelectorAll("[role='option']").forEach((option) => {
    option.setAttribute("aria-selected", String(option.dataset.value === value));
  });
  closeCategoryDropdown();
  categoryButton.focus();
}

function openCategoryDropdown() {
  categoryOptions.replaceChildren();
  Array.from(habitCategoryInput.options).forEach((sourceOption, index) => {
    const option = createElement("div", "category-option", sourceOption.textContent);
    option.id = `habit-category-option-${index}`;
    option.dataset.value = sourceOption.value;
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(sourceOption.value === habitCategoryInput.value));
    option.addEventListener("click", () => selectCategory(sourceOption.value));
    option.addEventListener("pointermove", () => highlightCategory(index));
    categoryOptions.append(option);
  });
  categoryOptions.hidden = false;
  categoryButton.setAttribute("aria-expanded", "true");
  highlightCategory(Math.max(0, Array.from(habitCategoryInput.options).findIndex((option) => option.value === habitCategoryInput.value)));
}

function isSingleEmoji(value) {
  const graphemes = Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value));
  return graphemes.length === 1 && (
    /\p{Extended_Pictographic}/u.test(value) ||
    /^\p{Regional_Indicator}{2}$/u.test(value) ||
    /^[0-9#*]\uFE0F?\u20E3$/u.test(value)
  );
}

function useCustomEmoji() {
  const emoji = customEmojiInput.value.trim();
  if (!isSingleEmoji(emoji)) {
    customEmojiError.textContent = "Enter one emoji, such as 🌻, 👍🏽, or 👩‍💻.";
    customEmojiError.hidden = false;
    customEmojiInput.setAttribute("aria-invalid", "true");
    customEmojiInput.focus();
    return;
  }
  customEmojiError.hidden = true;
  customEmojiInput.removeAttribute("aria-invalid");
  selectedEmoji = emoji;
  renderEmojiOptions();
}

function renderEmojiOptions() {
  if (!emojiOptions) return;
  emojiOptions.replaceChildren();
  EMOJI_CHOICES.forEach((emoji) => {
    const button = createElement("button", "emoji-option", emoji);
    button.type = "button";
    button.setAttribute("aria-label", `Choose ${emoji}`);
    button.setAttribute("aria-pressed", String(emoji === selectedEmoji));
    button.addEventListener("click", () => {
      selectedEmoji = emoji;
      customEmojiError.hidden = true;
      customEmojiInput.removeAttribute("aria-invalid");
      renderEmojiOptions();
    });
    emojiOptions.append(button);
  });
  selectedEmojiPreview.textContent = selectedEmoji;
  selectedEmojiPreview.setAttribute("aria-label", `Selected emoji: ${selectedEmoji}`);
}

function scheduleFromForm() {
  const type = scheduleTypeInput.value;
  const days = fixedScheduleDays(type)
    || (type === "weekly" ? [Number(weeklyDayInput.value)] : [...selectedCustomDays].sort((a, b) => a - b));
  return { type, days: [...days] };
}

function updateScheduleControls() {
  const type = scheduleTypeInput.value;
  weeklyDayControls.hidden = type !== "weekly";
  customDayControls.hidden = type !== "custom";
  scheduleDayButtons.querySelectorAll("[data-day]").forEach((button) => {
    button.setAttribute("aria-pressed", String(selectedCustomDays.has(Number(button.dataset.day))));
  });
  const schedule = scheduleFromForm();
  scheduleSummary.textContent = schedule.days.length ? scheduleLabel(schedule) : "Choose at least one day to repeat this habit.";
  scheduleError.hidden = true;
}

function openHabitModal(habitId = null) {
  editingHabitId = habitId;
  const habit = habits.find((item) => item.id === habitId);
  if (habit) {
    habitModalTitle.textContent = "Edit this ritual.";
    if (habitModalSubtitle) habitModalSubtitle.textContent = "Keep shaping something worth repeating.";
    habitSubmitButton.textContent = "Save Changes";
    habitNameInput.value = habit.name;
    habitDescriptionInput.value = habit.description;
    if (!Array.from(habitCategoryInput.options).some((option) => option.value === habit.category)) {
      habitCategoryInput.add(new Option(habit.category, habit.category));
    }
    habitCategoryInput.value = habit.category;
    selectedEmoji = habit.emoji;
    customEmojiInput.value = EMOJI_CHOICES.includes(habit.emoji) ? "" : habit.emoji;
    const schedule = scheduleOnDate(habit, getLocalDateKey()) || habit.scheduleHistory[0];
    scheduleTypeInput.value = schedule.type;
    weeklyDayInput.value = String(schedule.type === "weekly" ? schedule.days[0] : 0);
    selectedCustomDays = new Set(schedule.type === "custom" ? schedule.days : []);
  } else {
    habitModalTitle.textContent = "A new ritual.";
    if (habitModalSubtitle) habitModalSubtitle.textContent = "Start something worth repeating.";
    habitSubmitButton.textContent = "Add Habit";
    habitForm.reset();
    selectedEmoji = EMOJI_CHOICES[0];
    customEmojiInput.value = "";
    scheduleTypeInput.value = "daily";
    weeklyDayInput.value = "0";
    selectedCustomDays = new Set();
  }
  categoryValue.textContent = habitCategoryInput.value;
  closeCategoryDropdown();
  customEmojiError.hidden = true;
  customEmojiInput.removeAttribute("aria-invalid");
  renderEmojiOptions();
  updateScheduleControls();
  setModalVisibility(habitModal, true);
  window.setTimeout(() => habitNameInput.focus(), 0);
}

function closeHabitModal() {
  closeCategoryDropdown();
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
  const schedule = scheduleFromForm();
  if (!SCHEDULE_TYPES.includes(schedule.type) || schedule.days.length === 0) {
    scheduleError.hidden = false;
    (schedule.type === "custom" ? scheduleDayButtons.querySelector("button") : scheduleTypeInput).focus();
    return;
  }
  const values = {
    name: habitNameInput.value.trim(),
    description: habitDescriptionInput.value.trim(),
    category: habitCategoryInput.value,
    emoji: selectedEmoji
  };
  if (!values.name) return;
  if (editingHabitId) {
    const habit = habits.find((item) => item.id === editingHabitId);
    if (habit) {
      Object.assign(habit, values);
      const todayKey = getLocalDateKey();
      const effectiveFrom = todayKey < habit.createdAt ? habit.createdAt : todayKey;
      const current = scheduleOnDate(habit, effectiveFrom) || habit.scheduleHistory[0];
      if (current.type !== schedule.type || current.days.join(",") !== schedule.days.join(",")) {
        const entry = { effectiveFrom, ...schedule };
        habit.scheduleHistory = habit.scheduleHistory.filter((item) => item.effectiveFrom < effectiveFrom);
        habit.scheduleHistory.push(entry);
      }
    }
  } else {
    const createdAt = getLocalDateKey();
    habits.push({ id: createHabitId(), ...values, createdAt, archivedAt: null,
      scheduleHistory: [{ effectiveFrom: createdAt, ...schedule }] });
  }
  saveHabits();
  closeHabitModal();
  renderHabits();
  renderMonthlyTracker();
  renderStatistics();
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
  renderStatistics();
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
  renderStatistics();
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
      if (isHabitScheduledOnDate(habit, getMonthDateKey(year, monthIndex, day))) return true;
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
  if (!habit || dateKey > todayKey || !isHabitScheduledOnDate(habit, dateKey)) return;

  const record = getStoredCompletionRecord(dateKey);
  setCompletionForDate(habitId, dateKey, record[habitId] !== true);
  renderMonthlyTracker();
  if (dateKey === todayKey) renderHabits();
  renderStatistics();
}

function createMonthlyCell(habit, dateKey, todayKey, record) {
  const cell = createElement("td", "day-cell");
  const isFuture = dateKey > todayKey;
  const isEligible = isHabitScheduledOnDate(habit, dateKey) && !isFuture;
  const isComplete = record[habit.id] === true;
  const isToday = dateKey === todayKey;

  if (isToday) cell.classList.add("today-column");
  if (isFuture) cell.classList.add("future-cell");
  else if (!isHabitWithinLifetime(habit, dateKey)) cell.classList.add("ineligible-cell");
  else if (!isHabitScheduledOnDate(habit, dateKey)) cell.classList.add("unscheduled-cell");
  else {
    cell.classList.add("eligible-cell");
    if (isComplete) cell.classList.add("complete-cell");
    else if (isToday) cell.classList.add("today-incomplete-cell");
    else cell.classList.add("missed-cell");
  }

  cell.setAttribute("aria-label", `${habit.name}, ${dateKey}: ${isFuture ? "future" : !isHabitWithinLifetime(habit, dateKey) ? "inactive" : !isEligible ? "unscheduled" : isComplete ? "completed" : isToday ? "pending" : "missed"}`);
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
    const eligibleHabits = monthHabits.filter((habit) => isHabitScheduledOnDate(habit, dateKey));
    const record = getStoredCompletionRecord(dateKey);
    const completed = eligibleHabits.filter((habit) => record[habit.id] === true).length;
    const hasEligibleHabits = eligibleHabits.length > 0 && !isFuture;
    const completionRatio = hasEligibleHabits ? completed / eligibleHabits.length : null;
    const percentage = completionRatio === null ? null : Math.round(completionRatio * 100);
    const cell = createElement("div", "calendar-cell");
    const dateText = createElement("span", "calendar-date", String(day));
    const percentText = createElement("span", "calendar-percent", percentage === null ? "—" : `${percentage}%`);
    cell.append(dateText, percentText);
    cell.setAttribute("role", "gridcell");
    cell.setAttribute("aria-label", `${dateKey}: ${percentage === null ? "no eligible habits" : `${percentage}% complete`}`);

    if (isFuture) cell.classList.add("calendar-future");
    else if (!hasEligibleHabits) cell.classList.add("calendar-no-habits");
    else if (completionRatio === 1) cell.classList.add("calendar-complete");
    else if (completionRatio > 0) {
      cell.classList.add("calendar-partial");
      cell.classList.add(completionRatio >= .75 ? "calendar-high" : completionRatio >= .5 ? "calendar-medium" : "calendar-low");
    }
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
    const eligibleHabits = monthHabits.filter((habit) => isHabitScheduledOnDate(habit, dateKey));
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
    const habitIcon = createElement("span", "monthly-habit-icon", habit.emoji);
    habitIcon.setAttribute("aria-hidden", "true");
    const habitDetails = createElement("span", "monthly-habit-details");
    habitDetails.append(createElement("strong", "", habit.name));
    habitDetails.append(createElement("small", "", habit.category));
    identity.append(habitIcon, habitDetails);
    nameCell.append(identity);
    row.append(nameCell);

    let completed = 0;
    let eligibleElapsed = 0;
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = getMonthDateKey(year, monthIndex, day);
      const record = getStoredCompletionRecord(dateKey);
      const isEligibleElapsed = isHabitScheduledOnDate(habit, dateKey) && dateKey <= todayKey;
      if (isEligibleElapsed) {
        eligibleElapsed += 1;
        if (record[habit.id] === true) completed += 1;
      }
      row.append(createMonthlyCell(habit, dateKey, todayKey, record));
    }
    const totalCell = createElement("td", "total-cell", String(completed));
    totalCell.title = `${completed} completed out of ${eligibleElapsed} eligible elapsed days`;
    row.append(totalCell);
    monthlyTableBody.append(row);
  });

  if (monthHabits.length === 0) {
    const row = createElement("tr", "monthly-empty-row");
    const cell = createElement("td", "monthly-empty-row", "No habits were scheduled during this month.");
    cell.colSpan = daysInMonth + 2;
    row.append(cell);
    monthlyTableBody.append(row);
  }

  const monthlyRate = totalEligible === 0 ? 0 : Math.round((totalCompleted / totalEligible) * 100);
  monthlyRateValue.textContent = `${monthlyRate}%`;
  perfectDaysValue.textContent = `${perfectDays} ${perfectDays === 1 ? "day" : "days"}`;
  monthlyCompletionsValue.textContent = String(totalCompleted);
  renderConsistencyCalendar(year, monthIndex, daysInMonth, todayKey, monthHabits);
}

function showView(viewName) {
  const normalizedView = {
    "dashboard-view": "dashboard",
    "monthly-tracker-view": "monthly-tracker",
    "statistics-view": "statistics"
  }[viewName] || viewName;
  const showMonthly = normalizedView === "monthly-tracker";
  const showStatistics = normalizedView === "statistics";
  if (dashboardView) dashboardView.hidden = showMonthly || showStatistics;
  if (monthlyTrackerView) monthlyTrackerView.hidden = !showMonthly;
  if (statisticsView) statisticsView.hidden = !showStatistics;
  navigationItems.forEach((item) => {
    const activeView = showMonthly ? "monthly-tracker" : (showStatistics ? "statistics" : "dashboard");
    const isActive = item.dataset.view === activeView;
    item.classList.toggle("active", isActive);
    if (isActive) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  if (showMonthly) renderMonthlyTracker();
  else if (showStatistics) renderStatistics();
  else renderHabits();
}

function changeSelectedMonth(offset) {
  selectedMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + offset, 1);
  renderMonthlyTracker();
}

function renderDashboardHeader(date = new Date()) {
  if (dateElement) dateElement.textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric"
  }).format(date);
  if (dailyQuoteElement) dailyQuoteElement.textContent = getDailyQuote(date);
}

function refreshForNewLocalDate() {
  const now = new Date();
  const todayKey = getLocalDateKey(now);
  if (todayKey === displayedDateKey) return;
  displayedDateKey = todayKey;
  renderDashboardHeader(now);
  renderHabits();
  renderMonthlyTracker();
  renderStatistics();
}

function scheduleMidnightRefresh() {
  window.clearTimeout(midnightRefreshTimer);
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  midnightRefreshTimer = window.setTimeout(() => {
    refreshForNewLocalDate();
    scheduleMidnightRefresh();
  }, midnight.getTime() - now.getTime() + 50);
}

renderDashboardHeader();

habits = loadHabits();
document.querySelectorAll(".modal-close").forEach((button) => button.replaceChildren(createOutlineIcon("close")));
renderEmojiOptions();
renderHabits();
renderArchivedHabits();

addHabitButton?.addEventListener("click", () => openHabitModal());
habitVisibilityFilters?.querySelectorAll("[data-habit-filter]").forEach((button) => {
  button.addEventListener("click", () => setHabitVisibilityFilter(button.dataset.habitFilter));
});
scheduleTypeInput?.addEventListener("change", updateScheduleControls);
weeklyDayInput?.addEventListener("change", updateScheduleControls);
scheduleDayButtons?.querySelectorAll("[data-day]").forEach((button) => {
  button.addEventListener("click", () => {
    const day = Number(button.dataset.day);
    if (selectedCustomDays.has(day)) selectedCustomDays.delete(day);
    else selectedCustomDays.add(day);
    updateScheduleControls();
  });
});
categoryButton?.addEventListener("click", () => {
  if (categoryOptions.hidden) openCategoryDropdown();
  else closeCategoryDropdown();
});
categoryButton?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (categoryOptions.hidden) openCategoryDropdown();
    else highlightCategory(activeCategoryIndex + (event.key === "ArrowDown" ? 1 : -1));
  } else if (!categoryOptions.hidden && (event.key === "Home" || event.key === "End")) {
    event.preventDefault();
    highlightCategory(event.key === "Home" ? 0 : habitCategoryInput.options.length - 1);
  } else if (!categoryOptions.hidden && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    selectCategory(habitCategoryInput.options[activeCategoryIndex].value);
  } else if (event.key === "Tab") closeCategoryDropdown();
});
useCustomEmojiButton?.addEventListener("click", useCustomEmoji);
customEmojiInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    useCustomEmoji();
  }
});
customEmojiInput?.addEventListener("input", () => {
  customEmojiError.hidden = true;
  customEmojiInput.removeAttribute("aria-invalid");
});
manageArchivedButton?.addEventListener("click", openArchivedHabitsModal);
openBackupButton?.addEventListener("click", openBackupModal);
exportBackupButton?.addEventListener("click", exportBackup);
chooseBackupButton?.addEventListener("click", () => backupFileInput?.click());
backupFileInput?.addEventListener("change", handleBackupFile);
backupRestoreConfirm?.addEventListener("change", updateRestoreButton);
restoreBackupButton?.addEventListener("click", restoreBackup);
habitForm?.addEventListener("submit", handleHabitSubmit);
confirmArchiveButton?.addEventListener("click", archivePendingHabit);
confirmDeleteButton?.addEventListener("click", deletePendingHabit);
document.querySelectorAll("[data-close-habit-modal]").forEach((button) => button.addEventListener("click", closeHabitModal));
document.querySelectorAll("[data-close-archive-modal]").forEach((button) => button.addEventListener("click", closeArchiveModal));
document.querySelectorAll("[data-close-delete-modal]").forEach((button) => button.addEventListener("click", closeDeleteModal));
document.querySelectorAll("[data-close-archived-habits-modal]").forEach((button) => button.addEventListener("click", closeArchivedHabitsModal));
document.querySelectorAll("[data-close-backup-modal]").forEach((button) => button.addEventListener("click", closeBackupModal));

[habitModal, archiveModal, archivedHabitsModal, deleteModal, backupModal].forEach((modal) => modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    if (modal === habitModal) closeHabitModal();
    else if (modal === archiveModal) closeArchiveModal();
    else if (modal === archivedHabitsModal) closeArchivedHabitsModal();
    else if (modal === deleteModal) closeDeleteModal();
    else closeBackupModal();
  }
}));

previousMonthButton?.addEventListener("click", () => changeSelectedMonth(-1));
nextMonthButton?.addEventListener("click", () => changeSelectedMonth(1));
todayMonthButton?.addEventListener("click", () => {
  const today = new Date();
  selectedMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  renderMonthlyTracker();
});

statsPreviousMonthButton?.addEventListener("click", () => changeStatisticsMonth(-1));
statsNextMonthButton?.addEventListener("click", () => changeStatisticsMonth(1));
statsThisMonthButton?.addEventListener("click", () => {
  const today = new Date();
  selectedStatisticsMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  selectedStatisticsRange = "month";
  renderStatistics();
});

statisticsFilters?.querySelectorAll("[data-range]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedStatisticsRange = button.dataset.range;
    renderStatistics();
  });
});

navigationItems.forEach((item) => {
  item.addEventListener("click", (event) => {
    const view = item.dataset.view;
    if (view === "dashboard" || view === "monthly-tracker" || view === "statistics") {
      event.preventDefault();
      window.location.hash = item.getAttribute("href").slice(1);
      showView(view);
    }
  });
});

window.addEventListener("hashchange", () => {
  showView(window.location.hash.slice(1));
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    refreshForNewLocalDate();
    scheduleMidnightRefresh();
  }
});
window.setInterval(refreshForNewLocalDate, 60_000);
scheduleMidnightRefresh();

document.addEventListener("click", (event) => {
  closeMenus();
  if (!event.target.closest(".category-combobox")) closeCategoryDropdown();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (categoryOptions && !categoryOptions.hidden) {
      closeCategoryDropdown();
      categoryButton.focus();
      event.preventDefault();
      return;
    }
    closeMenus();
    if (!habitModal.hidden) closeHabitModal();
    if (!archiveModal.hidden) closeArchiveModal();
    if (!archivedHabitsModal.hidden) closeArchivedHabitsModal();
    if (!deleteModal.hidden) closeDeleteModal();
    if (!backupModal.hidden) closeBackupModal();
  }
  if (event.key !== "Tab") return;
  const visibleModal = [habitModal, archiveModal, archivedHabitsModal, deleteModal, backupModal]
    .find((modal) => modal && !modal.hidden);
  if (!visibleModal) return;
  const focusable = Array.from(visibleModal.querySelectorAll(
    "button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])"
  )).filter((element) => element.offsetParent !== null);
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const initialView = window.location.hash.slice(1);
showView(initialView);
