<p align="center">
  <img src="assets/banner.svg" alt="Resonance — Local music, thoughtfully organised" width="100%">
</p>

<h1 align="center">Resonance</h1>

<p align="center">
  <strong>Local music, thoughtfully organised.</strong><br>
  A desktop FLAC &amp; MP3 player built around tactile hi-fi hardware systems, fast background indexing, a live 8192-point FFT spectrum analyser, and zero-cloud local playback.
</p>

<p align="center">
  <img alt="Version 0.13.0" src="https://img.shields.io/badge/Version-0.13.0-9bcab1?style=for-the-badge">
  <img alt="Electron 45" src="https://img.shields.io/badge/Electron-45.2-47848F?style=for-the-badge&logo=electron&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-24_LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img alt="Tests 22 passing" src="https://img.shields.io/badge/Tests-22_Passing-22c55e?style=for-the-badge">
  <img alt="License MIT" src="https://img.shields.io/badge/License-MIT-e8b66f?style=for-the-badge">
</p>

<p align="center">
  <a href="#why-resonance">Why Resonance</a> ·
  <a href="#audio-stack--listening-systems">Audio Stack</a> ·
  <a href="#core-features">Core Features</a> ·
  <a href="#themes--visual-customisation">Themes</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#release-history">Releases</a>
</p>

---

## Why Resonance

Modern desktop music players tend to split into two extremes: streaming clients bolted onto local file folders, or cluttered legacy utilities that freeze the interface while scanning large lossless collections.

**Resonance** is built from the ground up for local audio libraries:

- **Non-blocking library indexing** — folder discovery, tag parsing, and embedded cover extraction run in dedicated Node.js `worker_threads`, keeping the Electron UI responsive even across tens of thousands of tracks.
- **Tactile hi-fi listening views** — switch seamlessly between a library browser and a modular **Audio Stack** featuring a direct-drive turntable, 5-band graphic equalizer & spectrum analyser, digital receiver, 5-CD changer, and 2000s compact Hi-Fi with dual cassette decks.
- **Honest audiophile telemetry** — source format indicators reflect actual parsed file encoding and sample parameters (`FLAC`, `LOSSLESS`, `HI-RES`, `CD-SPEC`, `MP3`, `LOSSY`), without inventing decoder or hardware claims.
- **Sandboxed & privacy-first** — your audio files never leave your computer. Online lookups (optional LRCLIB lyrics and MusicBrainz / Wikidata artist portraits) send only metadata queries and can be disabled at any time.

---

## Audio Stack & Listening Systems

Open **Audio Stack** from the sidebar (or press **Full screen** for an uncluttered listening console) to use any of four dedicated views:

| System / Unit | Model | Capabilities |
| :--- | :--- | :--- |
| **Vintage Component Stack** | `SA-05` · `RX-03` · `FT-01` | Reorderable 3-unit rack with brushed graphite, silver, or walnut finish; live FFT analyser, L/R digital RMS meters, rotary volume & EQ knobs, and 5-slot CD changer |
| **Direct-Drive Turntable** | `TT-01` | Animated 33 ⅓ RPM platter and tracking tonearm synced to playback state, sleeve artwork display, dimmer control, and vinyl cabinet shortcut |
| **2000s Compact Hi-Fi** | `2000s Hi-Fi` | Silver compact stereo chassis with speaker grilles, recessed spectrum display, rotary volume knob, EQ toggle, and dual virtual cassette decks (`Play A` → `Play B`) |
| **Cover Flow Album Browser** | `Albums` / Cabinets | Click the CD or vinyl cabinet (or **Albums** in the stack toolbar) to browse covers with mouse drag, hover sweep, wheel, or arrow keys; double-click to play |
| **Dedicated Lyrics View** | `Lyrics` | Full-focus synchronised `.lrc` playback that centres the active line automatically, alongside plain-text fallback |

### Virtual Decks (`FT-01` 5-CD Changer & Dual Cassette)

- **5-Slot CD Changer (`FT-01`):** Load any five albums from your library into slots 1–5; Resonance queues and advances through loaded slots in order while skipping empty bays.
- **Dual Cassette Decks (`2000s Hi-Fi`):** Load albums into Deck A and Deck B; starting Deck A automatically continues into Deck B once A completes.
- Deck slot assignments persist across restarts and disable shuffle/repeat automatically when started so ordered album playback behaves predictably.

---

## Core Features

### Library Management & Fast Discovery
- **Supported formats:** `FLAC`, `MP3`, `WAV`, `M4A`, `OGG`, and `OPUS` (actual decoding depends on Chromium/Electron codec support).
- **Smart grouping & sorting:** Groups albums by `Album Artist` + `Album` + `Year` with numeric disc and track ordering. Featured artist credits (`;`, `feat.`, `ft.`, `featuring`) are split cleanly while preserving band names containing `&` or commas.
- **Artist Mix & Saved Groups:** Build multi-artist mixes in **Any** (combine catalogues) or **All** (collaborations/shared tracks) mode, then save them as reusable Artist Groups.
- **Mashups & Remixes Separation:** Automatically detects mixes via explicit tags, filenames, and `Song A x Song B` delimiters without cluttering your **All tracks** view, with a right-click **Edit mix details** editor to refine classification and component tracks.
- **Playlists & M3U8 Export:** Create named playlists, toggle Likes, reorder or prune the active queue, and export playlists to `.m3u8`.
- **Paginated Performance:** Debounced search (`180 ms`), 80-item track/artist pages, 48-card album pages, and windowed queue rendering keep DOM updates fast on large libraries.

### DSP, Spectrum Analyser & Output Routing
- **5-Band Graphic Equalizer:** Real-time Web Audio `BiquadFilterNode` peaking stages at **60 Hz**, **250 Hz**, **1 kHz**, **4 kHz**, and **12 kHz** (`±12 dB`), controlled via rotary knobs, sliders, or arrow keys (`Home`/`End` for min/max), with user-named EQ profiles and one-click **Flat** reset.
- **8192-Point Log Spectrum Analyser:** `SA-05` renders 48 logarithmic frequency bands (`20 Hz – 20 kHz`) with bass-accurate bin resolution and either **Adaptive dB scaling** (gradual release tracking signal peaks) or a **Fixed** `-100 to 0 dB` scale. Display scaling never alters audio gain or EQ.
- **Output Device Selection:** Enumerate and switch available system audio outputs via `AudioContext.setSinkId` when exposed by Windows and Electron.

### Source Badges & Audio Transparency

Resonance inspects parsed track metadata to display honest encoding telemetry:

| Source Example | Displayed Indicators |
| :--- | :--- |
| FLAC · 24-bit / 96 kHz · Stereo | `FLAC` · `LOSSLESS` · `HI-RES` · `24 BIT` · `96 kHz` · bitrate · `STEREO` |
| FLAC · 16-bit / 44.1 kHz · Stereo | `FLAC` · `LOSSLESS` · `CD-SPEC` · `16 BIT` · `44.1 kHz` · bitrate · `STEREO` |
| MP3 · 320 kbps / 44.1 kHz · Stereo | `MP3` · `LOSSY` · `44.1 kHz` · `320 kbps` · `STEREO` |

> **Design principle:** `HI-RES` denotes lossless audio above 16-bit and 48 kHz. `ENGINE` reports the active Web Audio processing sample rate through the Windows system mixer (exclusive WASAPI/ASIO bit-perfect mode is not implemented).

### Lyrics & Artist Portraits
- **Lyrics modes:** Choose `Local first, then online`, `Local .lrc only`, `Online only`, or `Off` in **Settings**. Local mode reads same-name `.lrc` sidecar files; online mode queries [LRCLIB](https://lrclib.net/).
- **Artist photos:** Automatically resolves artist portraits via a rate-limited serial queue using **MusicBrainz**, **Wikidata**, and **Wikimedia Commons** (requires internet; falls back cleanly on ambiguous or missing entries).

---

## Themes & Visual Customisation

Under **Settings → Appearance**, every visual layer can be tailored independently without affecting audio output:

| Setting | Available Options |
| :--- | :--- |
| **App Palettes** | **Studio** (Warm graphite) · **Midnight** (Deep blue) · **Plum** (Muted violet) · **Ember** (Warm amber) · **Monochrome** (Neutral silver) |
| **Interface Mode** | `Dark` · `Light` · Custom accent colour picker |
| **Stack Material** | `Brushed graphite` · `Brushed silver` · `Walnut and black` |
| **Display Style & Colour** | `Vacuum fluorescent (VFD)` · `Dot matrix` · `Clean LCD` · Custom phosphor/LCD colour · Display dimmer (`25% – 150%`) |
| **Component Rack Order** | All 6 permutations of **Receiver**, **EQ**, and **Transport** |

---

## Keyboard & Hardware Controls

| Context | Control | Action |
| :--- | :--- | :--- |
| Global | `Ctrl + K` / `Cmd + K` | Reveal top bar & focus search |
| Global | `Space` | Play / pause (outside text inputs & open dialogs) |
| Global / Full Screen | `Escape` | Close Cover Flow, context menu, or exit full screen |
| Cover Flow | `←` / `→` / Wheel / Drag | Browse albums (`Double-click` or `Enter` to play) |
| EQ Knobs (`SA-05`) | Drag / `↑ ↓ ← →` / `Home` / `End` | Adjust band gain (`-12 dB` to `+12 dB`) |
| Receiver / Hi-Fi Volume | Drag / `↑ ↓ ← →` | Adjust master output volume |
| Display Dimmer | Drag / `↑ ↓ ← →` / `Home` / `End` | Adjust virtual screen brightness (`25% – 150%`) |
| Track / Album Row | `Right-click` | Play now, Play next, Add to queue, Like, Playlist, Edit mix details |

---

## Architecture

Resonance separates UI rendering, background file indexing, artwork extraction, and range-aware media streaming across isolated processes with a strict Content Security Policy (`default-src 'self'`, `connect-src 'none'` in the renderer):

```mermaid
flowchart LR
    subgraph Renderer ["Sandboxed Renderer (contextIsolation: true)"]
        UI["UI · Themes · Cover Flow · Audio Stack"]
        WA["Web Audio API (5-Band EQ + 8192-pt FFT + L/R RMS)"]
        UI <--> WA
    end

    Preload["preload.cjs (contextBridge)"]

    subgraph Main ["Electron Main Process"]
        IPC["IPC Handlers & Safe Prefs (preferences.json / tracks.json)"]
        Proto["resonance:// Protocol (media.cjs · HTTP 206 Byte Ranges)"]
        Scan["scanner.cjs (Worker Thread · music-metadata)"]
        Art["artwork.cjs (Worker Thread · 8 MiB cap · 80-item LRU)"]
        Ext["Optional Metadata Lookups (LRCLIB / MusicBrainz)"]
    end

    UI <--> Preload <--> IPC
    WA -->|"resonance://audio/<id>"| Proto
    UI -->|"resonance://cover/<id>"| Proto
    IPC --> Scan
    IPC --> Art
    IPC --> Ext
```

### Project Layout

```text
resonance/
├── assets/
│   └── banner.svg          # Repository header graphic
├── app/
│   ├── main.cjs            # Electron host, IPC, resonance:// scheme, workers
│   ├── preload.cjs         # Sandboxed contextBridge API
│   ├── scanner.cjs         # Background worker-thread library indexer
│   ├── artwork.cjs         # Background embedded cover-art extractor
│   ├── media.cjs           # Range-aware HTTP 206 local audio streamer
│   ├── artist-photo.cjs    # Rate-limited MusicBrainz / Wikidata photo lookup
│   ├── core.cjs / core.js  # Library grouping, Artist Mix, badges, mix detection
│   ├── spectrum.js         # Log-frequency band peaks & adaptive dB math
│   ├── decks.js            # Virtual CD/cassette slot queue planner
│   ├── appearance.js       # 5 app palettes, modes, stack finishes & layout state
│   ├── renderer.js         # Audio engine, Audio Stack, Cover Flow & library views
│   ├── index.html          # CSP-locked application shell
│   └── style.css           # Hardware stack, theme tokens & responsive styles
├── test/
│   ├── core.test.cjs       # Library, mix detection & metadata badge tests
│   ├── decks.test.cjs      # Ordered deck slot queue tests
│   ├── media.test.cjs      # Byte-range seeking & worker scanner tests
│   └── spectrum.test.cjs   # Log-FFT resolution & adaptive dB range tests
├── Build-Windows.bat       # Windows NSIS installer build helper
├── Start-Resonance.bat     # Zero-config Windows launcher
└── package.json
```

---

## Quick Start

### Windows (One-Click Launcher)

1. Install **Node.js 24 LTS** from [nodejs.org](https://nodejs.org) if not already installed.
2. Clone or download this repository, then double-click **`Start-Resonance.bat`**.
   - On first launch, the script installs npm dependencies (`npm ci`) and downloads the Electron runtime binary (requires internet for initial setup; playback is 100% local).
3. Click **Open files** for instant playback or **Add music folder** to index your collection. Your original audio files are never modified or deleted.

### Developer Setup

```bash
git clone https://github.com/anksax/Resonance.git
cd Resonance
npm ci
npm test
npm start
```

Optional Windows NSIS installer build (`dist/`):

```bash
npm run build:win
```

*(Or run **`Build-Windows.bat`**, which runs `npm ci`, `npm test`, and packages the NSIS x64 installer via `electron-builder`.)*

---

## Testing & Verification

Resonance ships with a fast, zero-external-runner automated test suite built on Node's native test runner (`node --test`):

```bash
npm test
```

All **22 automated unit & integration tests** cover:
- Artist Mix (`ANY` / `ALL`) set logic, case-insensitive selection, and explicit featuring-credit splitting
- Numeric disc/track sorting and album grouping preservation
- Mashup/remix detection (`x` delimiters, keywords, `Samples:` comments)
- Virtual deck slot queue planning and repeated-album slot handling
- Byte-range media streaming (`206 Partial Content`, suffix ranges, invalid offsets, MIME/CORS headers)
- Non-blocking worker-thread WAV scanning with live heartbeat & progress ticks
- 8192-point logarithmic FFT bass resolution and adaptive/fixed dB scaling math

---

## Release History

<details>
<summary><strong>v0.4.0 → v0.13.0 Changelog</strong> (all versions tagged in Git)</summary>

- **v0.13.0 — App Themes:** Added 5 curated palettes (`Studio`, `Midnight`, `Plum`, `Ember`, `Monochrome`) with Dark/Light modes, suggested & custom accents, and persistent appearance reset.
- **v0.12.0 — Working Decks & On-Device Controls:** Added 2-slot cassette decks (`2000s Hi-Fi`), 5-slot CD changer (`FT-01`), draggable/keyboard display dimmer, synchronised receiver volume knob, `Sound` EQ toggle, and hideable full-screen controls.
- **v0.11.0 — Moving Cover Flow & Media Cabinets:** Interactive Cover Flow triggered from CD/vinyl cabinets with pointer sweep/drag, keyboard/wheel navigation, double-click playback, and studio-metal tactile controls.
- **v0.10.0 — Full Screen & Cover Flow:** Added full-screen Audio Stack mode, album Cover Flow browser, display brightness (`25%–150%`), and collapsible sidebar edge restore.
- **v0.9.0 — Analyser & Listening Systems:** Upgraded spectrum to 8192-pt FFT with logarithmic bands and adaptive dB range, 5 rotary EQ knobs, dedicated Lyrics view, digital L/R RMS meters, and strict lossless/hi-res source indicators.
- **v0.8.0 — Appearance & Compact Stereo:** Added 2000s Hi-Fi view, receiver L/R RMS meters, stack materials/component ordering/VFD styles, and auto-hiding top bar (`Ctrl+K`).
- **v0.7.0 — Lyrics, Turntable & Mixes:** Square direct-drive turntable, centred scrolling synced lyrics, LRCLIB settings, Mashups & Remixes view + Mix Details editor, and expandable album art.
- **v0.6.0 — Navigation & Listening Layout:** Six-item sidebar layout, non-modal EQ & Output dialogs, automatic local→online lyrics fallback, and rate-limited MusicBrainz artist portraits.
- **v0.5.0 — Independent Systems, Lyrics & Output Profiles:** Separate Vinyl/Audio Stack/2000s Hi-Fi views, context menus (`Play now`, `Play next`, `Add to queue`), user EQ profiles, `setSinkId` output switching, and `.lrc`/LRCLIB lyrics.
- **v0.4.0 — Local Player & Audio Stack:** Background worker-thread scanner, on-demand artwork worker, range-aware `resonance://` audio handler, turntable, 5-band EQ, and live spectrum.

</details>

---

## Scope & Limitations

- **Local-first by design:** No streaming service integration, cloud library sync, tag editor, ReplayGain, or automatic filesystem watcher (use **Rescan folders** after adding or retagging files).
- **Audio output:** Uses Web Audio through the OS mixer; bit-perfect WASAPI exclusive / ASIO output and guaranteed gapless playback are not implemented.

---

## License

Application source code is licensed under the **[MIT License](LICENSE)** · Copyright © Ankur Saxena.  
Third-party packages retain their respective licenses. No audio files are bundled in this repository.
