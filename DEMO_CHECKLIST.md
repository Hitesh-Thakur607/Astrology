# Demo Video Recording Checklist

## Pre-Recording Setup (Do This First)

- [ ] MongoDB is running
- [ ] Server running: `cd server && npm run seed && npm run dev`
- [ ] Client running: `cd client && npm run dev`
- [ ] Browser open to `http://localhost:5173`
- [ ] All app features tested and working
- [ ] Notifications disabled (Do Not Disturb mode ON)
- [ ] Desktop is clean (no clutter visible)
- [ ] Font size: browser zoomed to 125% or more for readability
- [ ] OBS or screen recorder installed and configured
- [ ] Microphone tested (if recording voice)
- [ ] Recording destination folder created/verified

---

## Recording Session

### Before You Hit "Record"
- [ ] Close all non-essential windows
- [ ] Arrange browser window to fill screen
- [ ] Review demo script (see DEMO_VIDEO.md)
- [ ] Take a deep breath - you're about to nail this
- [ ] Hit recording start

### During Recording - Follow This Sequence

**SCENE 1: Intro & Dashboard (0:00 - 0:50)**
- [ ] Let app load
- [ ] Hover over stats cards slowly
- [ ] Show upcoming follow-ups section
- [ ] Scroll to see all info

**SCENE 2: Create Client (0:50 - 2:00)**
- [ ] Navigate to Clients page
- [ ] Click Add/Create Client button
- [ ] Fill form with sample client:
  - [ ] Name: "John Doe"
  - [ ] Email: "john.example@astrology.com"
  - [ ] Phone: "+1-234-567-8900"
  - [ ] DOB: "1990-04-15"
  - [ ] Notes: "Interested in natal chart reading"
- [ ] Submit (watch zodiac auto-populate!)
- [ ] Click new client to view detail page

**SCENE 3: Create Consultation (2:00 - 3:00)**
- [ ] On client detail page, click Add Consultation
- [ ] Fill consultation form:
  - [ ] Type: "Natal"
  - [ ] Date: "2026-06-12"
  - [ ] Summary: "Discussed birth chart insights and career path"
  - [ ] Follow-up Date: "2026-07-12"
- [ ] Submit and view in timeline

**SCENE 4: Search & Navigation (3:00 - 3:15)**
- [ ] Go back to Clients page
- [ ] Use search bar to filter by name
- [ ] Show filtered results

**SCENE 5: Outro (3:15 - 3:30)**
- [ ] Let dashboard settle and visible
- [ ] End recording

---

## Post-Recording

- [ ] Stop recording in OBS
- [ ] Locate video file (~/Videos/ by default)
- [ ] Check video plays without errors
- [ ] Check audio is audible (if recorded)
- [ ] Note any parts to trim in editing

---

## Editing Checklist (If Doing Post-Production)

- [ ] Trim intro silence (0-2 sec)
- [ ] Trim outro silence (last 2-3 sec)
- [ ] Remove long pauses (>2 sec gaps)
- [ ] Add title card (1-3 sec, "Astrologer CRM")
- [ ] Add text overlays for key actions
- [ ] Speed up slow parts to 1.5x
- [ ] Add fade transitions
- [ ] Add background music (volume 10-15%)
- [ ] Export as MP4 (H.264 codec)
- [ ] Final file size is <200 MB

---

## Publishing Checklist

- [ ] YouTube account ready or Loom account created
- [ ] Video title prepared: "Astrologer CRM - Demo"
- [ ] Description written (include links, features)
- [ ] Tags set: astrology, crm, client management, react
- [ ] Thumbnail selected or custom thumbnail uploaded
- [ ] Video visibility set (Public or Unlisted)
- [ ] Upload complete and ready to share
- [ ] Link added to README.md or project docs

---

## Quick Reference: Demo Script Timeline

```
0:00 - 0:15  │ Intro (app overview)
0:15 - 0:50  │ Dashboard (stats & follow-ups)
0:50 - 2:00  │ Create Client (zodiac auto-fill!)
2:00 - 3:00  │ Create Consultation (follow-up dates)
3:00 - 3:15  │ Search features
3:15 - 3:30  │ Outro
─────────────────────────────────────────
Total: ~3.5 minutes (flexible)
```

---

## Pro Tips

✓ **Move slowly** — Screen recording captures quick movements as blur. Deliberate motion looks better.

✓ **Pause after actions** — Let the UI settle for 1-2 sec after clicking. Emphasizes the response.

✓ **Narrate clearly** — Speak at normal pace, articulate well. No rushing.

✓ **Highlight features** — Hover over buttons/stats to draw attention. Use mouse pointer deliberately.

✓ **Use consistent demo data** — Same client/consultation each time so it's predictable.

✓ **One feature at a time** — Don't click too many things. Focus on the feature you're demoing.

✓ **Test the recording** — Do a quick 30-sec test run first to check audio, lighting, resolution.

---

## Troubleshooting Quick Fixes

| Problem | Quick Fix |
|---------|-----------|
| App won't load | Restart: `npm run dev` in both terminals |
| No sample data | Run: `npm run seed` in server directory |
| OBS shows black | Select display: Settings → Output → select correct monitor |
| Audio quiet | Check volume: OBS → Mixer → input levels |
| Cursor invisible | Settings → Appearance → check "Highlight cursor" |
| Recording stutters | Lower FPS to 24 or resolution to 1280x720 |

---

Good luck! You've got this. 🎬
