# Astrologer CRM - Demo Video Guide

## Quick Start (5 minutes to recording)

### 1. Prepare the App

```bash
# Terminal 1: Start the server
cd server
npm run seed        # Seeds sample data
npm run dev         # Runs on http://localhost:5000/api

# Terminal 2: Start the client
cd client
npm run dev         # Runs on http://localhost:5173
```

**Verify**: Open browser, navigate to `http://localhost:5173`, test a few interactions.

---

## Recording Setup

### Hardware & Software
- **Screen Recorder**: OBS Studio (free) or ScreenFlow/Camtasia (paid)
- **Audio**: System audio + optional narration
- **Resolution**: 1920x1080 or 1280x720
- **FPS**: 30 fps
- **Duration**: 2-3 minutes

### Pre-Recording Checklist
- [ ] Clear desktop clutter
- [ ] Close notifications (Do Not Disturb enabled)
- [ ] Font size readable (browser zoom 125%+)
- [ ] Sample data seeded and visible
- [ ] Close unnecessary terminal/console windows
- [ ] Test microphone (if adding narration)
- [ ] Move mouse slowly and deliberately
- [ ] Prepare demo script (see below)

---

## Demo Script (2-3 Minutes)

### Scene 1: Intro (0:00 - 0:15) | 15 seconds

**What to show**: Dashboard landing page with stats

**Narration**:
> "Astrologer CRM is a lightweight web app designed for astrology practitioners to manage clients and consultations. It features automatic zodiac sign derivation, consultation tracking with follow-ups, and a dashboard overview."

**Actions**:
- Load the app (http://localhost:5173)
- Let Dashboard load and settle
- Don't click anything yet

---

### Scene 2: Dashboard Overview (0:15 - 0:50) | 35 seconds

**What to show**: Dashboard stats and alerts

**Narration**:
> "The dashboard shows a quick overview. Here we have upcoming follow-ups - consultations that need attention. We can also see the total number of clients and their zodiac distribution."

**Actions**:
1. Hover over upcoming follow-ups section (slow, deliberate)
2. Hover over statistic cards to highlight them
3. Scroll down to see all stats
4. Point to key numbers

**Key Points**:
- Highlight "Upcoming Follow-ups" counter
- Show stat cards (Total Clients, Average Consultations, etc.)

---

### Scene 3: Client Management (0:50 - 2:00) | 70 seconds

**What to show**: Create, view, and edit clients

**Narration**:
> "Let's create a new client. I'll click the create client button and fill in their information."

**Actions**:
1. Navigate to Clients page (click "Clients" in nav)
2. Wait for page to load (show existing clients)
3. Click "Add Client" or create button
4. Fill in client form:
   - Name: "John Doe"
   - Email: "john.example@astrology.com"
   - Phone: "+1-234-567-8900"
   - DOB: "1990-04-15" (April Taurus)
   - Notes: "Interested in natal chart reading"
5. Submit form

**Narration** (while filling):
> "We enter the client's name, email, phone, and date of birth. Notice the zodiac sign automatically populates - in this case, Taurus. We can add notes about the client."

**Follow-up**:
6. Show the newly created client in the list
7. Click on the client to view their detail page
8. Point to their zodiac badge and consultation history (if any)

**Key Points**:
- Automatic zodiac derivation (big feature!)
- Quick client creation
- View client details and history

---

### Scene 4: Consultation Tracking (2:00 - 3:00) | 60 seconds

**What to show**: Create consultation and set follow-ups

**Narration**:
> "Now let's add a consultation for this client. We'll record the consultation type, date, and most importantly - set a follow-up date."

**Actions**:
1. On client detail page, find "Add Consultation" button
2. Click to open consultation form
3. Fill in consultation:
   - Type: "Natal" (dropdown)
   - Date: "2026-06-12" (today)
   - Summary: "Discussed birth chart insights and career path"
   - Follow-up Date: "2026-07-12" (30 days from now)
4. Submit form

**Narration** (while filling):
> "We select the consultation type - Natal, Transit, Synastry, or Solar Return. Add the date and a summary of what was discussed. Most importantly, we set a follow-up date. The app tracks these automatically to keep the astrologer organized."

**Follow-up**:
5. Show the newly created consultation in the timeline
6. Point to follow-up date highlighted in the console/dashboard

**Key Points**:
- Consultation types (predefined)
- Follow-up date tracking
- Timeline view of consultations

---

### Scene 5: Search & Navigation (3:00 - 3:15) | 15 seconds

**What to show**: Search functionality

**Narration**:
> "You can easily search for clients by name or email. The app caches data for fast performance."

**Actions**:
1. Go back to Clients page
2. Use the search bar (top of client list)
3. Type a partial name to filter
4. Show results update in real-time

---

### Scene 6: Outro (3:15 - 3:30) | 15 seconds

**What to show**: End screen (can be just the Dashboard)

**Narration**:
> "Astrologer CRM - built with React, Express, and MongoDB. A clean, intuitive tool for managing your astrology practice. Find the source code on GitHub."

**Actions**:
- Let dashboard settle
- Maybe show GitHub link in corner (text overlay in editing)

---

## Recording with OBS Studio

### Installation & Setup
1. Download: https://obsproject.com/download
2. Install and launch OBS

### Configure Scene
1. **New Scene** → Name: "Astrologer CRM Demo"
2. **Add Source** → Display Capture (select your monitor)
3. **Settings**:
   - Canvas: 1920x1080
   - Output: Scaled to 1280x720 (smaller file)
   - FPS: 30
   - Bitrate: 5000 Kbps (Settings → Output → Recording)

### Record
1. Click "Start Recording"
2. Follow the demo script above
3. Click "Stop Recording"
4. Video saved to: `~/Videos/` (configurable in Settings)

---

## Post-Recording: Editing (Optional)

### Trimming & Cleanup (DaVinci Resolve - Free)

```bash
# Install DaVinci Resolve (free community edition)
# https://www.blackmagicdesign.com/products/davinciresolve/

# Or use ffmpeg (command line)
ffmpeg -i obs-recording.mkv -ss 00:00:05 -to 00:03:30 -c copy demo.mp4
```

### Edits to Consider
- [ ] Trim intro/outro silence (first 2-3 sec, last 2-3 sec)
- [ ] Cut out long pauses or mistakes (delete 1-2 sec gaps)
- [ ] Add title card (1-3 sec graphic with app name/logo)
- [ ] Add text overlays ("Creating a client", "Setting follow-up date", etc.)
- [ ] Speed up slow parts like form submission (1.5x speed)
- [ ] Add fade transitions between major features

### Narration (Optional)

If recording just screen (no voice):

```bash
# Record voiceover separately
# Use: Audacity (free), Voice Memos (phone), or QuickTime

# Mix audio with video using ffmpeg:
ffmpeg -i demo.mp4 -i narration.mp3 -c:v copy -c:a aac -map 0:v:0 -map 1:a:0 demo-with-audio.mp4
```

### Background Music

- Source: Pixabay, YouTube Audio Library, Epidemic Sound
- Volume: 10-15% (narration clearly audible at 100%)

---

## Publishing

### YouTube Upload
1. Go to https://www.youtube.com/studio/
2. Upload video
3. Title: "Astrologer CRM - Client & Consultation Management"
4. Description:
   ```
   Astrologer CRM - A lightweight web application for managing clients and consultations.

   Features:
   ✓ Auto-derived zodiac signs from date of birth
   ✓ Consultation tracking with follow-up dates
   ✓ Dashboard overview of upcoming follow-ups
   ✓ Built with React, Express, and MongoDB

   GitHub: https://github.com/[your-repo]
   ```
5. Tags: astrology, crm, client management, web app, react
6. Visibility: Unlisted (share via link) or Public (if you want SEO)
7. Publish

### Embed in README
```markdown
## Demo

[![Astrologer CRM Demo](https://img.youtube.com/vi/VIDEO_ID/0.jpg)](https://www.youtube.com/watch?v=VIDEO_ID)
```

### Share via Loom (Quicker Alternative)
1. Go to https://www.loom.com/
2. Record directly in browser (no extra tools)
3. Share link - easier for quick demos to stakeholders

---

## Timing Reference

| Section | Duration | Cumulative |
|---------|----------|-----------|
| Intro | 15 sec | 0:15 |
| Dashboard | 35 sec | 0:50 |
| Client Creation | 70 sec | 2:00 |
| Consultation | 60 sec | 3:00 |
| Search | 15 sec | 3:15 |
| Outro | 15 sec | 3:30 |

**Total: ~3.5 minutes** (Adjustable - cut or expand sections as needed)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Sample data not showing | Run `npm run seed` before recording |
| App slow to load | Ensure MongoDB is running; restart dev server |
| OBS shows black screen | Select correct display in Display Capture source |
| Audio too quiet | Check system volume; adjust OBS input levels |
| Video too large | Use 1280x720 resolution instead of 1920x1080 |
| Cursor invisible | Highlight cursor in OBS settings |

---

## Final Checklist Before Publishing

- [ ] Video duration is 2-4 minutes
- [ ] Audio is clear and narration is at normal speed
- [ ] No long pauses or awkward silences
- [ ] Key features are demonstrated (zodiac auto-fill, follow-ups, search)
- [ ] Transitions are smooth
- [ ] Title and outro are visible
- [ ] Video is exported as MP4 (compatible with all platforms)
- [ ] File size is reasonable (<200 MB for upload)
- [ ] YouTube/Loom description has links and context
- [ ] Video has a thumbnail (YouTube auto-generates or upload custom)
