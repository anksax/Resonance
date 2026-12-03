# Resonance 0.13 — app themes

Settings > Appearance now has five app palettes: Studio, Midnight, Plum, Ember and Monochrome. Each supports dark and light interface mode. Choosing a palette sets its suggested accent colour, which can be changed afterwards. Existing stack material, LCD colour and display options remain independent; theme, mode and accent are saved on this computer. Reset appearance restores defaults.

## Validation

All 22 automated tests passed. Browser review checked palette switching, the light variant, custom-colour controls, and that the selected theme and mode persist after reload. The browser used a mock desktop bridge; the packaged Electron application still needs checking on Windows.

Extract into a new folder and run Start-Resonance.bat on Windows. The first start installs dependencies.

# Resonance 0.12 — working decks and on-device controls

- The 2000s system has two virtual cassette slots. Click a cassette window to choose an album, then click Play A or Play B. Playing A continues to B after A finishes when B is loaded. Eject clears a slot.
- The vintage transport has five virtual CD slots with the same load, play and eject actions. Loaded slots play in order, skipping empty slots. These are ways to arrange local album tracks; they do not read physical tapes or discs. Slot choices are saved on this computer. When a deck is started, shuffle and repeat are turned off so the deck plays in order; they can be turned back on manually.
- Drag the display dimmer on the receiver, turntable or Hi-Fi, or use its arrow keys. Brightness is saved and changes the display only. The receiver volume knob follows changes made by the bottom player and full-screen controls and can be dragged or controlled with arrow keys.
- Sound toggles the equalizer open and closed. The full-screen control bar has Hide controls and a Show controls button for bringing it back.
- Navigation icons and the top handle are centred. Toolbars wrap on narrower windows, scrolling is less prominent, and hardware labels use typefaces appropriate to their system. Content can still scroll when it cannot fit.

## Validation

22 automated tests passed, including ordered album slots and repeated albums. Browser testing with a mock desktop bridge and short audio files confirmed cassette A-to-B and CD 1-to-2 automatic advancement, slot persistence and ejection, on-device volume and brightness controls, Sound toggling, and hiding/restoring the full-screen bar. Native Windows Electron playback, physical devices and full-screen behavior still require testing on the target machine.

Extract into a new folder and run Start-Resonance.bat on Windows. The first start installs dependencies.

# Resonance 0.11 — moving Cover Flow and media cabinets

- In Audio Stack, click the CD cabinet beneath the vintage or 2000s system, or the vinyl cabinet beneath the turntable, to open Cover Flow. The cabinet graphics are decorative representations of a collection.
- Move the mouse across the covers or drag to browse; the covers move smoothly and settle on an album. Arrow buttons, arrow keys and the mouse wheel are also available. Double-click a cover to play that album, or use Play album or a track in the list. Search filters albums and artists.
- The receiver and the album browser have hardware-style playback controls connected to the actual queue. The vintage transport, turntable, Hi-Fi and fullscreen controls use the same player. The browser also offers shuffle and repeat.
- The 2000s Hi-Fi grows to fill the fullscreen view with the cabinet below. Its cassette-deck styling is decorative; it does not play or record tapes.
- The controls use a tactile, studio-inspired metal finish. Reduced-motion preferences disable the opening and carousel animations.

## Validation

All 20 existing automated tests passed. Browser testing with an eight-album synthetic library verified cabinet access, cover dragging, double-click playback, receiver and Hi-Fi track changes, play/pause, and fullscreen layout. The browser used a mock desktop bridge and test audio; real Windows Electron fullscreen, the local file handler, output devices, and real music libraries were not tested here.

Extract the archive into a new folder and run Start-Resonance.bat on Windows. The first start installs dependencies.

# Resonance 0.10 — full screen and Cover Flow

- Choose Full screen in Audio Stack to expand the current system, hide the sidebar and normal miniplayer, and use the compact playback controls. Choose Exit full screen or press Escape. All four Audio Stack views remain available.
- Open Albums from Audio Stack for Cover Flow. Search albums or artists, use the arrows, arrow keys or mouse wheel to browse, click a cover to select it, then play the album or select a track. Double-clicking a cover also plays its album. Cover art comes from the indexed library.
- Settings > Appearance > Display brightness adjusts the virtual screens from 25% to 150% and saves the setting. It does not affect the sound.
- The sidebar collapse button is inside the sidebar. Use the small edge button to reopen it.

## Validation

The automated test suite and interaction checks passed. Browser testing with a synthetic music library verified fullscreen layout, multiple-album navigation, album playback, display brightness, and sidebar collapse and restore. Actual native fullscreen behavior and playback on Windows still need verification on the target computer.

Extract the archive and run Start-Resonance.bat to install dependencies and start the app on Windows.

# Resonance 0.9 — analyser and listening systems

- The spectrum uses an 8192-point FFT and logarithmic frequency bands, improving resolution in the bass range. The adaptive vertical range follows the signal in decibels, with a gradual release and a labelled top/bottom. The fixed range can be selected in Settings > Appearance. This is display scaling only: it never changes volume or EQ. Silent or absent frequencies remain dark; the analyser does not invent bass.
- Five hardware-style EQ knobs replace generic faders. Drag up/down or use arrow keys; Home/End select the limits. They control the same EQ as the separate EQ panel and saved profiles. Flat resets all bands.
- Audio Stack has a dedicated Lyrics selection. Lyrics-source settings and local/online behavior remain under Settings.
- The systems use larger faceplates, bevels, recessed screens, deeper shadows, and player-state lights. The stereo readout is a digital L/R RMS display instead of analogue needles. Green indicates playback, amber indicates pause, and red indicates playback error where available; other on-screen elements are not simulated hardware outputs.
- FLAC and lossless badges identify codec/encoding, not the subjective quality of the recording. A low-resolution FLAC is still lossless, so the LOSSLESS indicator remains on; HI-RES is omitted unless the configured source-format threshold is met. The app cannot determine whether a FLAC came from a lossy source. MP3 does not show FLAC or LOSSLESS.

## Validation

20 automated tests pass, including bass-bin resolution, quiet and silent signals, adaptive/fixed dB ranges, and format indicators. Browser QA played a generated 60 Hz + 1 kHz test signal, observed distinct low- and mid-frequency peaks and changing dB range, verified a rotary knob changes EQ, and confirmed MP3 shows LOSSY without FLAC/LOSSLESS badges. Dedicated Lyrics mode and layout were checked; online lyrics were unavailable in the test fixture. The previously confirmed browser playback does not constitute an end-to-end test of the Electron file handler or real Windows hardware. Live Windows playback, actual output routing, and online service responses still need checking on the user's system.

# Resonance 0.8 — appearance and compact stereo

## New

- A redesigned 2000s Hi-Fi view inspired by the user's silver compact stereo reference, with speaker grilles, a multi-part chassis, recessed digital screen, a live spectrum display, playback buttons and a working volume knob. Drag the knob vertically or use arrow keys. Sound opens the working equalizer.
- User-supplied rack-unit references inspired the addition of left/right digital RMS meters to the vintage receiver. They display relative signal level; they are not calibrated physical VU meters.
- Settings > Appearance: dark/light interface, custom accent colour, brushed graphite/silver/walnut stack finish, six vintage component orders, three display styles, custom display colour, and adaptive visualizer scaling. Options persist in browser storage. Stack finish and order affect the vintage stack; colour/style applies to the receiver and compact-system screens. This is a source-built UI, not a skin for external hardware.
- Adaptive spectrum scaling follows signal peaks gradually with a floor. It changes the visual meter only; it never changes audio gain or EQ. It can be disabled in Settings.
- The top bar auto-hides. Move the pointer to the top edge or use Ctrl+K to reveal search; keyboard focus also keeps it visible. Sidebar collapse, queue, output and EQ controls remain on the toolbar. Files, folders and rescan are in Settings > Music library.
- The artist-mix row appears while search is focused or a search / artist filter is active. The local badge and back/forward buttons are removed.

## Validation

16 existing automated tests pass. DOM interaction checks exercised playback wiring, navigation, mixing, appearance selection and saved mode, LCD colour/style, finish and component order. Browser QA visually inspected the compact stereo and Settings, including light mode; additional contrast fixes followed that inspection. The three earlier rack reference images informed meter styling. No reference photographs are bundled.

Live Windows playback, output-device routing, MusicBrainz and online lyrics remain unverified in this environment. Adaptive scaling has not been measured against a calibrated meter and the Web Audio digital RMS readout does not establish the DAC's signal level.

# Resonance 0.7

## Changes

- Synced lyrics scroll their active line toward the centre of the lyrics view. Plain text lyrics stay stationary. The lyrics display is simplified; Settings contains source choice and manual retry controls.
- Settings > Lyrics: Local first then online, Local only, Online only or Off. Online use sends artist/title and available album/duration to LRCLIB. Selection persists on this machine.
- The left navigation now has Playlists, Mashups & Remixes and Settings. Playlists are created and opened from the Playlists view.
- Clicking bottom album art expands it above the miniplayer and hides the small thumbnail. The Collapse control is outside the artwork.
- Turntable view has a square, direct-drive deck inspired by the provided reference, with an animated platter, tonearm, playback controls and separate sleeve artwork.
- Mashups & Remixes are separated from All tracks, but remain playable, queueable and available in album views. Detection uses explicit words (mashup, remix, bootleg, megamix, edit) in tags/title/filename and clearly delimited titles such as `Song A x Song B`. Explicit `Samples: Song A | Song B` comments can supply source names. These are guesses, not audio fingerprinting or verified sample identification.
- Right-click any track and choose Edit mix details to mark it as a normal track or mix and edit the list of included songs. These corrections are saved in the app's preferences; they do not rewrite audio files.
- Rescan folders to read filenames and comment metadata into the new index format. Scanning remains in a background worker.

## Validation

16 automated tests pass, including mix markers, title and filename splitting, metadata comments, playback byte ranges, and worker scanning. Browser review covered the square turntable and settings. DOM tests covered playlist/system navigation, mix separation and correction persistence, lyric fallback, output panels and artwork toggle with synthetic tracks. Live LRCLIB and native Windows playback remain unverified; source-song extraction depends on tags and names and may need manual correction.

# Resonance 0.6 — navigation and listening layout

## What changed

- Six sidebar destinations: Dashboard, Audio Stack, Albums, Artists, All tracks and Liked songs. The sidebar no longer scrolls and can be hidden using the top-left button. Playlists and artist groups live on Dashboard; file import and rescan are in the top bar.
- Choose Vintage stack, Turntable or 2000s Hi-Fi within Audio Stack. The vintage receiver sits above its equalizer and transport. The reference photos informed the turntable's dark finish and the black component-style stack; these are original CSS illustrations.
- The unused receiver EQ PANEL button was removed. The global EQ and output/profile panels use non-modal dialogs, so the rest of the player remains usable. Device discovery is performed when you choose Refresh devices; EQ profiles are created and applied manually.
- The bottom playback controls are centered; the current cover is larger. Click its thumbnail to expand the artwork; click the X to collapse it.
- Lyrics appear beneath the active listening system, or beneath the queue in the library views. On each track change the player checks for a same-name local LRC file, then automatically requests lyrics from LRCLIB if no local file exists. This online request sends the artist, track, and when available album and duration; matches can be missing or incorrect. Synced lyrics follow the current time.
- Artist pictures load automatically on artist pages and for visible artist cards. A serial queue and the MusicBrainz service's rate limits prevent bulk requests from overwhelming the app. The lookup uses MusicBrainz and related Wikidata / Wikimedia Commons entries; ambiguous names, unavailable images and network failures use the existing fallback artwork. Artist names are sent online; audio files are not uploaded.

## Validation

13 automated core tests pass. Browser checks exercised the six-item navigation, selection between systems, receiver ordering, and the ability to navigate while Output & EQ remains open. A DOM integration check exercised local-to-online lyrics fallback, automatic artist-photo request wiring, system selection, nonmodal settings, and album-art expand/collapse using mocked services. The previous FLAC/MP3 browser playback checks still apply to the unchanged audio engine.

Native Windows playback, real output-device selection, live MusicBrainz artist photos, and live LRCLIB responses were not verified here. Actual artist photos and lyrics require internet and depend on metadata and service availability. This is a source release, not a prebuilt installer.

# Resonance 0.5 — independent systems, lyrics and output profiles

## New in 0.5

- Three selectable views: **Vinyl** (moving platter, tonearm and current album sleeve), **Audio Stack** (spectrum, EQ, receiver and transport) and **2000s Hi-Fi** (separate silver compact system and speakers with working transport buttons).
- Collapse/reopen the sidebar with the top-left menu button; navigation labels are larger and vertically aligned.
- Right-click a song or album for Play now, Play next and Add to queue. Song menus also have Like and Add to playlist.
- **Output & EQ** lists audio output devices that the environment exposes and switches the Web Audio context when supported. If device names or switching are unavailable, use Windows Sound settings. No automatic headphone detection is claimed.
- Save, apply and delete user-named five-band EQ profiles, e.g. one for headphones and another for speakers. Values are user-entered, not calibrated manufacturer presets. Output and EQ settings are separate; profile selection is manual.
- Lyrics: load a same-name `.lrc` file next to the track, or request a match from LRCLIB. Timestamped LRC lines follow playback; plain text is also displayed. Online lookup sends track title and artist (plus album and duration when available) to LRCLIB and may return no result or an incorrect match.

## Using the new controls

1. Choose Vinyl, Audio Stack or 2000s Hi-Fi in the sidebar. Click the menu button in the upper-left corner to hide or restore it.
2. Click **Output & EQ**, refresh devices and choose an output when available. To create a profile, adjust the EQ, enter a name and click Save current EQ. Later choose the profile and click Apply profile.
3. Right-click a song row or album cover to open its queue menu.
4. Play a track and click **Lyrics**. Choose Load local .lrc or Find online.

## Validation and limits

The 13 existing automated tests pass. A synthetic 50,000-track DOM test exercised pagination, individual system views, sidebar toggle, right-click Play next, EQ and stack wiring. The Vinyl and 2000s Hi-Fi views and sidebar toggle were visually checked in a browser with synthetic audio. Native Windows output enumeration/switching, headphone availability, and live LRCLIB results were not verified here; availability depends on system permissions and Electron's AudioContext.setSinkId support. Output selection falls back to Windows settings when unavailable. Local and online lyrics loading were implemented but not tested against a real Windows library. User EQ profiles are stored in local browser storage; they are not tied automatically to a device.

## New in 0.4

- A turntable with a spinning record and moving tonearm that follow playback; the platter and transport buttons control playback.
- Receiver volume is adjusted directly on the knob: drag vertically, or focus it and use the arrow keys. The bottom player retains its own volume control.
- The existing live spectrum and five EQ faders remain on the equalizer component.
- Artist pages have an optional **Load artist photo** button. This sends the artist name to MusicBrainz, then follows its Wikidata link to a Wikimedia Commons photo if an unambiguous exact match is found. It requires internet; ambiguous matches and unavailable images fall back gracefully. Results are cached in memory for the session. Photo attribution/terms can be found on Wikimedia Commons. This is a direct integration, not the MusicBrainz Picard plugin.
- Library scanning, pagination and source-quality indicators from 0.3 are retained.

# Earlier release notes

An original desktop FLAC/MP3 player. This update prioritises responsive folder scanning, direct local playback, and a 2000s hi-fi-inspired Audio Stack screen. Layout inspiration: Nuclear. No MusicBee/Nuclear application code or assets are bundled.

## Windows: start here

1. Close the earlier Resonance window. If it is frozen, end Resonance/Electron in Task Manager.
2. Extract this ZIP into a **new folder**. Do not copy the old node_modules folder.
3. Install Node.js 24 LTS from https://nodejs.org if needed.
4. Double-click **Start-Resonance.bat**. The launcher installs the smaller dependency set and explicitly downloads Electron on first launch. Leave that terminal open. Setup needs internet; library playback is local.
5. Click **Open files** and choose one or several FLAC/MP3 files. The selected files are indexed and playback starts. This is the quickest first playback check.
6. Choose **Audio Stack** in the sidebar for the hardware-style screen.
7. Add your full library using **Add music folder**. Watch the progress bar; Cancel stops the scan. Use Rescan folders after adding or retagging music.

The existing library and playlists are migrated automatically from the prior user-data location. No original audio files are changed or deleted. A cancelled scan discards that scan's new results and retains the previous in-memory library. The last fully written on-disk index is retained across restart.

If startup still fails, copy the terminal error. “Downloading Electron binary...” is a runtime download step, not a music scan. Do not use `npm audit fix --force` as a playback troubleshooting step.

## What changed for speed

- Folder enumeration and metadata parsing run in a worker thread, outside Electron's main process event loop.
- Scans no longer request full-file duration analysis or load embedded artwork while indexing. Some durations remain unknown until playback loads the file.
- Artwork is extracted by a separate worker, on demand for visible covers, with a bounded cache. Embedded images over 8 MiB are skipped.
- Scan progress reports discovery, tag reading, file counts and saving; cancellation is available.
- Track and album lookups are cached. Artist counts use one pass through the result set, rather than one full scan per artist.
- Track/artist pages contain at most 80 items; album pages contain at most 48 cards. Search is debounced 180 ms, and artist suggestions are capped at 80.
- Queue rendering is limited to 80 entries around the current track. Playback still traverses the full queue; the full queue is not rendered at once.
- Likes and playlist changes save a small preferences file instead of serialising the entire library.
- The index remains JSON-backed; startup and final index transfer still load the full library. SQLite, incremental IPC and automatic folder watching are future work.

## Audio Stack

Three components appear in one view:

**SA-05 analyser / equalizer:** live spectrum from the decoded audio, five working EQ bands at 60 Hz, 250 Hz, 1 kHz, 4 kHz and 12 kHz, ±12 dB sliders, and Flat reset. Spectrum drawing runs only while this view is active and playback is running, at approximately 30 fps. EQ boosts can clip; use flat or cuts when needed.

**RX-03 receiver:** track, artist, album, transport state, elapsed/total time, source format badges and engine sample rate. Master volume is adjustable with the slider underneath the decorative knob. Shuffle, repeat and EQ buttons are connected to playback.

**FT-01 transport:** Open/Load, previous, play/pause, stop and next. These control the same player as the bottom bar.

Source indicators use parsed metadata:

| Example source | Indicators |
| --- | --- |
| FLAC, 24-bit / 96 kHz, stereo | FLAC · LOSSLESS · HI-RES · 24 BIT · 96 kHz · bitrate · STEREO |
| FLAC, 16-bit / 44.1 kHz, stereo | FLAC · LOSSLESS · CD-SPEC · 16 BIT · 44.1 kHz · bitrate · STEREO |
| MP3, 320 kbps / 44.1 kHz, stereo | MP3 · LOSSY · 44.1 kHz · 320 kbps · STEREO |

HI-RES in this app means a lossless source with bit depth above 16 and sample rate above 48 kHz. CD-SPEC describes 16-bit/44.1 kHz source parameters, not proof of CD provenance. Lossless describes encoding, not proof that a file was never transcoded from lossy audio. Missing metadata is omitted. MP3 decoded sample depth is not presented as a source-quality badge. Channel count does not imply a verified speaker layout or surround codec.

No Dolby, DTS or other decoder badges are invented. ENGINE is the Web Audio processing sample rate, not an independently measured DAC output rate. Audio uses the system mixer; no bit-perfect, WASAPI exclusive or ASIO mode is implemented.

## Library features retained

- Albums and artist discographies, guest appearances and tagged singles/EPs.
- Artist Mix: Any combines selected catalogues; All finds tracks crediting all selected artists.
- Saved artist groups, text search, likes, named playlists and M3U8 export.
- Album grouping by Album Artist + album + year; numeric disc and track sorting.
- Back/forward navigation; compact Nuclear-inspired sidebar, central library, queue and bottom transport.

Multiple artist fields and explicit semicolon / feat. / ft. / featuring separators are recognised. Ampersands and commas are preserved as possible parts of band names. Album Artist metadata should be consistent across an album.

Playlist + creates a playlist. A track's ⋯ button adds it to a new or existing playlist by name. Individual playlist-entry removal is not implemented yet. Queue entries can be moved and removed. Saving an existing artist-group name replaces its selection.

## Dependencies and the npm warnings

The old rimraf, inflight, glob and boolean warnings originated in the installer-building toolchain. Electron-builder is no longer installed for normal playback. The 0.3 lockfile contains 25 dependency entries rather than 295; its npm audit reported **0 known vulnerabilities at the time of testing**. This is a point-in-time result, not a security guarantee.

Installer tooling is fetched only by the optional Build-Windows.bat / `npm run build:win` command. That separate tooling may still emit warnings. The default Start launcher does not need electron-winstaller or its script approval.

## Validation performed

- 13 automated tests pass, including source badges, HTTP byte ranges for seeking, correct partial bytes/MIME/CORS, and worker scanning.
- A real 30-file WAV scan completed in the worker while the parent event loop continued ticking and received progress events.
- A synthetic 50,000-track DOM test rendered only 80 track rows; observed first-render time was approximately 171 ms in the test environment. Artist pagination, stack rendering, direct-file playback wiring, badge display, EQ gain binding, Flat reset and Stop were checked. This is not a benchmark of the user's Windows machine or disk.
- Generated 24-bit/96 kHz FLAC and 320 kbps MP3 samples played in browser QA through the same renderer/Web Audio code. Spectrum activity, advancing playback time, EQ controls, reset and pause were observed. The QA harness mapped media URLs to local HTTP samples; it did not test Electron's custom media scheme end to end.
- The Electron media handler has unit coverage for ranges and CORS, and now registers its custom scheme with `corsEnabled: true`.
- Native Windows startup, actual speaker/DAC output and installer execution still need verification on Windows. Browser tests cannot establish Windows-specific playback or performance.

## Remaining limits

No streaming service, cloud sync, tag editor, ReplayGain, guaranteed gapless playback, lyrics service, automatic folder watcher or exclusive output. The app scans WAV, M4A, Ogg and Opus too, but actual decoding depends on codec support. Extremely large libraries can still incur initial index load/transfer costs. Corrupt or slow-to-read files can stall the worker; Cancel is available. Missing files are retained in the index, and duplicate editions sharing the same album grouping fields can merge. Queue, volume and EQ settings reset on restart.

## Development

```
npm ci
npm test
npm start
```

Optional installer build on Windows: `npm run build:win` (downloads additional build tooling). No compiled installer is included.

Application code is MIT; see LICENSE. Dependencies retain their own licenses. Project source: Electron host and sandboxed preload, background scanner/artwork workers, range-aware local media handler, and an HTML/CSS/JavaScript interface. No songs are included.
