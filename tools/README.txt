Test suites (optional). Need Python 3 + Playwright (pip install playwright; playwright install chromium).
Serve the app first:   python3 -m http.server 8765 --directory www
Then:  python3 tools/stage4.py    # 50 checks: dates, prayer times (mocked Aladhan), reminders, money, PDF, both layouts
       python3 tools/native5.py   # 24 checks: the Android code paths against simulated Capacitor plugins
Icon/splash art: tools/brand/render.py copies need www/fonts* next to art.html (cp www/fonts.css tools/brand/; cp -r www/fonts tools/brand/).
