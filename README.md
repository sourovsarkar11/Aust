# AUST Architecture Smart Routine Assistant
Spring 2026 · 1st Year 2nd Semester · Section B

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run `python3 -m http.server 8080`.
4. Open `http://localhost:8080`.

## Main sections
- **Overview** — live class status, next-class countdown, free-time detector, today's agenda, routine Q&A, class-conflict report, study tasks and reminders.
- **Weekly Calendar** — Sunday–Thursday grid using the exact 11 supplied time slots; class blocks span consecutive slots.
- **Class Details** — searchable/filterable class table, edit/delete, CSV export.
- **Subjects & Teachers** — the exact 8 subject reference records.

## Smart features
- Live status and countdown use Bangladesh time (`Asia/Dhaka`) regardless of the device timezone.
- Free-time detector calculates the current free window and total available gaps inside the timetable window (8:00 AM–5:10 PM).
- Conflict detection checks overlapping time intervals; adjacent classes that meet exactly at the end/start time are not treated as conflicts. Saving an overlapping class is blocked with a warning.
- Routine Q&A understands common Bangla and English questions locally, including today's classes, a weekday's schedule, next class, live class, free time, course teacher, room, and timetable conflicts.
- Browser reminders can notify 10 minutes before a class while this website is open and notifications are permitted.
- Study tasks are stored in this browser and can be checked off or deleted.
- Class edits and tasks persist in the current browser using localStorage.

## Limitations to understand
- Q&A is a local rule-based routine assistant, not a connected Gemini/ChatGPT model. It does not send your routine to an external AI service.
- Browser notifications work while the page is open; this static website does not run background push notifications after the browser is closed.
- Data is saved only in the current browser/device. It is not shared or synchronized automatically with Google Sheets or other devices.
- The supplied semester routine has weekdays and times, but no semester start/end dates. The calendar is therefore a recurring weekly timetable, not a date-specific semester calendar.

## Original data
The website starts with all 13 supplied class entries and the exact 8 subject reference records. The original data can be restored from Class Details.
