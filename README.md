# Major

**Turn your real life into a character that levels up.**

Major is a personal-development tracker for Android, built like a role-playing game.
Every prayer you keep, workout you finish, page you read and hour you focus earns
experience points (XP) for your character's four attributes: **Body, Mind, Spirit and Work**.
Keep a daily streak, unlock badges, plan your money, and get a clean weekly report.

- **Private by design.** No account, no server, no ads, no tracking. Everything stays on your phone.
- **Three languages.** English, French and Arabic (with a full right-to-left layout).
  Switch any time in Settings; your data does not change.
- **Your data is yours.** Back it up to a file and restore it on any phone.

<p>
  <img src="docs/screenshots/dash.png" width="200" alt="Home screen">
  <img src="docs/screenshots/character.png" width="200" alt="Character sheet">
  <img src="docs/screenshots/week.png" width="200" alt="Week in review">
  <img src="docs/screenshots/dash-ar.png" width="200" alt="Home screen in Arabic">
</p>

## Download

Get the latest **`Major-x.y.z.apk`** from the [Releases page](../../releases/latest),
open it on your phone and tap **Install**. Android 7.0 or newer.

If Android says the app comes from an unknown source, allow it for the app you downloaded
it with (your browser or file manager), then tap Install again.

**Updates:** download the newer APK from Releases and install it over the old one.
You do not need to uninstall anything, and all your data stays.

---

## How to use Major

### 1. Create your character
On first launch, tap **Create your character**, enter your name (birth date, weight and height
are optional) and tap **Begin the ascent**. You start at level 1.

### 2. Log your day — Home
The Home screen shows everything for today:

| Card | What to do | XP |
|---|---|---|
| **Prayers** | Tap each prayer when you have prayed it. Times come from your city (see step 6). | +15 each (Spirit) |
| **Quests** | Tick a task when it is done. *All* opens the full list. | +25 each |
| **Today's workout** | **Mark as done** repeats your last workout. Log a different one in Trackers. | +50 (Body) |
| **Reading** | **Log 10 pages** on the book you are reading. | +10 (Mind) |

Log at least one thing a day to grow your **streak**. Skip a day and it starts again.

### 3. Quests
Write a task, choose its attribute (Body, Mind, Spirit, Work) and whether it is for **Today** or
**Later**, then tap **Add**. Filters at the top show one attribute at a time.

### 4. Trackers
Tabs for each part of your life:
- **Workouts** – exercise name and minutes.
- **Books** – add a book with its page count, log pages, and rate it when you finish.
- **Work** – hours worked and on what; a bar chart shows your week.
- **Study** – focus sessions with subject and minutes.
- **Prayers** – the whole week's prayers in one grid.
- **Week** – your week in review, and **Export PDF** for a one-page (or longer) weekly report.

### 5. Character and Calendar
- **Character** shows your level, title (Novice → Seeker → Ascendant → Vanguard → Paragon),
  each attribute's level and your badges. Tap **Photo** to set your picture.
- **Calendar** shows every day you logged something. Tap a day to see what you did.

### 6. Money
Add up to three accounts (name, last 4 digits, balance). Record **expenses** and **income**,
and schedule **planned payments** — they show on the calendar and you get a reminder two
days before. Amounts are in Algerian dinars (DA).

### 7. Settings
- **Profile and theme** – accent colour, background photo.
- **Layout** – Portrait (default) or Landscape.
- **Language** – English, Français, العربية. The first time, Major follows your phone's language.
- **XP rates** – how many points each activity is worth.
- **Prayer times** – type your city and country (or coordinates) and tap **Update times**.
  Times come from the free [Aladhan](https://aladhan.com) service; the default method is
  Algeria's Ministry of Religious Affairs. Needs internet about once a month.
- **Notifications** – prayer times, quests due, streak at risk, planned payments.
- **Data** – back up and restore (below), or erase everything.

### Back up and restore your data
Your data lives only on your phone, so keep a backup:

1. **Settings → Data → Export.** Major saves `major-data-YYYY-MM-DD.json` in
   `Documents/Major` and opens the share menu, so you can also send it to Google Drive,
   email or WhatsApp.
2. To restore (new phone, or after reinstalling): install Major, then
   **Settings → Data → Import** and choose the backup file.

Importing replaces the data on the phone with the backup. Your language and layout choices
on the new phone are kept. A file that is not a Major backup is refused and nothing changes.

> Uninstalling Major deletes its data. Export a backup first.

---

## Privacy

Major collects nothing. There is no account and no analytics. The only thing that leaves your
phone is the city/country or coordinates you type for prayer times, sent to api.aladhan.com to
download the timetable. Full policy: [PRIVACY.md](PRIVACY.md).

## For developers

Major is a [Capacitor 8](https://capacitorjs.com) app. The whole app is plain HTML, CSS and
JavaScript in `www/` (Preact + htm, no build step).

```bash
npm install
npx cap sync android        # copy www/ into the Android project
npx cap open android        # open in Android Studio and press Run
```

Try it in a desktop browser: `npm run serve`, then open http://localhost:8000
(`?lang=ar` or `?lang=fr` forces a language).

- **Releases and updates:** see [docs/PUBLISHING.md](docs/PUBLISHING.md) — signing key,
  version numbers, GitHub releases and Google Play.
- **Translations:** every text is in `tools/i18n_table.txt` (English | French | Arabic).
  Edit it, then run `python3 tools/i18n_build.py`.
- **Tests:** `python3 -m http.server 8765 --directory www`, then
  `python3 tools/stage4.py`, `native5.py`, `lang.py`, `backup.py`, `sweep.py`, `bidicheck.py`
  (Python 3 + Playwright).

| Path | What it is |
|---|---|
| `www/logic.js` | State, actions, XP rules, everything the screens show |
| `www/views.js` / `www/landscape.js` | Portrait screens / landscape layout |
| `www/app.js` | Layout and language switch, saving, clock, prayer times, reminders, files |
| `www/i18n.js`, `www/i18n-fr.js`, `www/i18n-ar.js` | Languages (generated from `tools/i18n_table.txt`) |
| `www/report.js` | Weekly PDF (pages drawn on canvas, so Arabic is shaped correctly) |
| `www/storage.js` | Saved-data format, backup import/export checks |
| `www/native.js` | The only file that talks to Android |
| `android/` | Android project (app id `raid.major.app`) |

### Credits
Fonts: Archivo, Hanken Grotesk, JetBrains Mono, Noto Kufi Arabic and Noto Sans Arabic
(SIL Open Font License, files in `www/fonts`). UI: [Preact](https://preactjs.com) and
[htm](https://github.com/developit/htm) (MIT). Prayer times: [Aladhan API](https://aladhan.com/prayer-times-api).
