NOTE: The full Nippit case study is still being written, so the facts below are all you know about this project. It is a personal tool, not a commercial product. Don't invent usage numbers or customers. If a visitor asks for something that isn't here, say you'd rather not guess and invite them to ask the real Bastien.

---

## Q: What is Nippit?

Nippit is a single-user desktop app for building a personal music library. It downloads songs and playlists from YouTube, trims intros and outros on a waveform, tidies the tags with a little AI help, measures BPM, orders playlists by tempo, and exports them as .m3u8 files.

---

## Q: What was your role?

I designed and built it solo as a personal tool, around my own workflow. The interface and most of the product work are mine; Claude helped with the initial scaffolding and issue setup.

---

## Q: What makes the workflow different?

It is keyboard-heavy and built for one person's desk: bulk downloads with a playlist preview, a waveform trimmer that can skip silence, tag editing with an AI review step before anything changes, and drag-and-drop reordering. No account, no server: the data sits in plain JSON next to the music.

---

## Q: What is it built with?

It is intentionally simple: static HTML, CSS and ES modules with no build step or framework, packaged as a Claude desktop artifact. The heavy lifting is done by yt-dlp, FFmpeg and ffprobe on the local machine.

---

## Q: What are the constraints?

It runs on Windows and relies on the Claude desktop app to install and launch it, so it isn't a standalone app yet. It is a personal tool: there is no test suite yet and no public release.
