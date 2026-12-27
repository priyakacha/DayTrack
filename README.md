# DayTrack

DayTrack is an offline, browser-based habit tracker for building consistent daily routines. It lets you define habits, schedule when they should appear, record completions, and review progress without an account, backend, or external service.

## About DayTrack

DayTrack is designed around a simple local-first workflow: create the habits you want to maintain, complete them from the daily dashboard, and use the monthly and statistics views to understand your consistency over time. Habit definitions, schedules, and completion history remain in the browser that you use to open the application.

The application is a static web app and can be opened directly from `index.html`. It does not require installation, a development server, an account, or an internet connection.

## Screenshots

The following screenshots show the main DayTrack workflows.

### Dashboard — Daily habit tracking and progress

The Dashboard provides a quick view of today's scheduled habits, completion status, and overall progress.

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/dashboard.png" alt="DayTrack Dashboard showing daily habits and the progress ring" width="100%">

### Monthly Tracker — Monthly habit completion and consistency

The Monthly Tracker combines the day-by-day habit overview with the monthly consistency calendar.

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/monthly-tracker-1.png" alt="DayTrack Monthly Tracker showing monthly habit completion" width="100%">

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/monthly-tracker-2.png" alt="DayTrack Monthly Tracker consistency calendar" width="100%">

### Statistics & Analytics — Habit performance and historical progress

The Statistics page summarizes completion trends, habit performance, and progress over time.

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/statistics-1.png" alt="DayTrack Statistics page showing daily completion trends" width="100%">

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/statistics-2.png" alt="DayTrack Statistics page showing habit performance" width="100%">

### Add Habit — Custom habits and repeat schedules

The Add Habit dialog supports custom habit details, emojis, categories, and repeat schedules.

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/add-habit.png" alt="DayTrack Add Habit dialog with habit fields and repeat schedule options" width="100%">

### Backup & Restore — Export and restore personal data

The Backup & Restore dialog provides local JSON export and validated restoration of habit data.

<img src="/mnt/harddrive/Documents/Backup/priya_project/DayTrack/backup-restore.png" alt="DayTrack Backup and Restore dialog for exporting and restoring personal data" width="100%">

## Features

- Daily habit tracking with completion controls and a daily progress ring.
- Custom habits with names, descriptions, categories, and preset or custom emojis.
- Repeat schedules for every day, weekdays, weekends, one selected weekly day, or custom days.
- `Today's habits` and `All habits` dashboard filters. Habits outside today's schedule remain visible in the all-habits view but cannot be completed for an unscheduled day.
- Edit, archive, and permanently delete actions for habits.
- Archived habit management that keeps historical records until a habit is permanently deleted.
- Monthly Tracker with month navigation, schedule-aware completion statuses, totals, and historical editing for eligible dates.
- Monthly consistency calendar showing daily completion percentages.
- Statistics and Analytics with date filters, monthly navigation, summary metrics, daily completion trends, habit performance, and streak calculations.
- Daily motivational quotes selected from a local collection and kept consistent for the user's local calendar day.
- Backup and Restore with versioned JSON exports, validation, previews, confirmation before replacement, and rollback protection if restoration fails.
- Offline operation using local HTML, CSS, and JavaScript files.
- Monochrome dark interface with no theme or account setup required.

## Getting Started

### Download or clone

Download the repository as a ZIP and extract it, or clone it with Git using the repository URL:

```bash
git clone <repository-url>
cd DayTrack
```

### Open DayTrack

Open `index.html` directly in a compatible modern browser, including by double-clicking the file from the extracted project folder. No package installation, backend, build step, or user account is required.

## How to Use

1. Open the Dashboard and choose **Add Habit**.
2. Enter a habit name, optionally add a description, choose a category and emoji, and configure its repeat schedule.
3. Use **Today's habits** to focus on habits scheduled for the current local day. Switch to **All habits** when you want to edit or review active habits that are not scheduled today.
4. Complete a scheduled habit with its completion control. Today's progress and the progress ring update immediately.
5. Open a habit's three-dot menu to edit it, archive it, or permanently delete it. Use **Manage Archived Habits** to review archived habits and permanently remove them when needed.
6. Open **Monthly Tracker** to move between months, review daily statuses, correct eligible historical completions, and inspect the consistency calendar.
7. Open **Statistics** to choose a period or month and review completion rates, trends, habit performance, and streaks.

## Data Storage and Privacy

DayTrack stores data in the browser's `localStorage` on the device where the app is opened. Habit definitions are stored under `daytrack-habits-v1`; daily completion records use date-keyed entries with the `daytrack-completions-YYYY-MM-DD` prefix.

Because the data is local to the browser, it is not sent to a DayTrack server. Clearing site data, clearing browser storage, using a private browsing session, or changing browsers may remove or hide your habit history. Export a backup regularly if the records are important.

## Backup and Restore

### Export a backup

1. Select **Backup & Restore** at the bottom of the sidebar.
2. Choose **Export Backup**.
3. Save the generated JSON file. The filename includes the export date and time in the format `daytrack-backup-YYYY-MM-DD-HHmmss.json`.

The export contains the versioned backup schema, export timestamp, active and archived habit definitions, schedule history, and date-keyed completion records.

### Restore a backup

1. Open **Backup & Restore** and choose a JSON backup file.
2. Review the backup preview, including its export date, active habits, archived habits, and recorded days.
3. Confirm the replacement only if the preview is correct.

DayTrack validates the backup before changing current data. Restoring replaces the existing habit and completion data, so export the current data first if you may need it. The restore process keeps a temporary copy and rolls back when restoration fails. Older supported DayTrack backup files remain compatible.

## Technology Stack

- HTML5 for the application structure.
- CSS3 for the responsive layout, dark interface, forms, tables, calendars, and dialogs.
- Vanilla JavaScript for navigation, habit management, scheduling, calculations, SVG chart rendering, backup validation, and local persistence.
- Browser APIs including `localStorage`, file selection, Blob downloads, and SVG.

No external libraries, package manager, backend, or online API is required.

## Project Structure

```text
DayTrack/
├── index.html              # Application shell and page containers
├── css/
│   ├── style.css           # Main layout and component styles
│   └── nordic-slate.css    # Dark theme overrides
├── js/
│   ├── app.js              # Navigation, habits, schedules, charts, and persistence
│   └── quotes.js           # Local daily motivational quote collection
├── docs/
│   └── screenshots/        # GitHub screenshots
│       ├── dashboard.png
│       ├── monthly-tracker-1.png
│       ├── monthly-tracker-2.png
│       ├── statistics-1.png
│       ├── statistics-2.png
│       ├── add-habit.png
│       └── backup-restore.png
└── README.md
```
