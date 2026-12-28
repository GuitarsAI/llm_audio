# Introduction to MCP for Audio: course website guidelines

Instructions for Claude to build the course website, page by page.

## 1. The course

- A standalone course: `index.html` and one page per topic (28 pages).
- It is built around one notebook, `notebook/ask_your_music.ipynb`: a local LLM agent that uses MCP tools to search and play music.
- Language: English. Audience: students who program in Python and are new to LLMs, MCP and audio models.
- No exercise pages and no practical pages (troubleshooting, glossary and so on).

## 2. How we work

1. Write **one page at a time**, then wait for the author's review.
2. Start with the shared files (`style.css`, `main.js`), then one model page as the sample, then the rest, then `index.html` last.
3. The author may supply an HTML template for a page. Take its layout and elements, and keep the shared style.
4. Ask when something is unclear. Do not invent content.

## 3. Project structure

```
mcp-audio-course/
├── index.html
├── .nojekyll
├── README.md
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/ams_group_tui.png        (supplied by the author)
├── pages/
│   └── 01_big_picture.html ... 28_gradio_chat.html
└── notebook/
    └── ask_your_music.ipynb
```

### It must run from disk and on GitHub Pages

- Relative paths only. From a page: `../assets/css/style.css`, `../index.html`, `02_mcp.html`. From the index: `assets/...`, `pages/...`.
- Ordinary `<link>` and `<script src>` tags. No JavaScript modules, no `fetch`, no build step, no server.
- File and folder names in lower case with underscores (except `README.md` and `.nojekyll`). Links must match the case exactly.
- Google Fonts is the only external resource. Every font has a fallback.

### Addresses (the author supplies these later)

- `{{REPO_URL}}`: GitHub repository
- `{{PAGES_URL}}`: GitHub Pages address, without a final slash

## 4. Design

The look follows the author's templates: dark, IBM Plex, 860 px content column.

```css
:root {
  --bg: #0d0f14;  --surface: #161a22;  --border: #252b38;
  --text: #d8dce6;  --heading: #f0f2f7;
  --muted: #8b93a7;   /* lighter than in the templates, for readable small text */
  --accent: #4f9cf9;  --accent2: #a78bfa;
  --green: #34d399;  --orange: #fb923c;  --teal: #2dd4bf;
  --mono: 'IBM Plex Mono', ui-monospace, monospace;
  --sans: 'IBM Plex Sans', system-ui, sans-serif;
}
```

- All CSS is in `style.css`. No `<style>` blocks or `style=` attributes in pages (SVG attributes are fine).
- It must work on a phone: wide tables, code and diagrams scroll inside their own box.
- Visible keyboard focus, `alt` text on images, no information given by color alone.

## 5. The frame of a page

Every page has this frame. What goes inside `.nb-content` is free: length, order and elements depend on the topic.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>PAGE TITLE | Introduction to MCP for Audio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body data-page="02_mcp.html">
  <header>...</header>
  <nav class="breadcrumb"></nav>        <!-- filled by main.js -->
  <main>
    <div class="nb-content">
      ...
      <nav class="chapter-nav"></nav>   <!-- filled by main.js -->
    </div>
  </main>
  <footer>...</footer>
  <script src="../assets/js/main.js"></script>
</body>
</html>
```

- **Header** (as in the templates): AMS logo; `h1` "Introduction to MCP for Audio"; `h2` the page title; "Institut für Medientechnik – AMS Group – Technische Universität Ilmenau" with the AMS Group link; "Fachgebietsleiter: Prof. Dr.-Ing. Gerald Schuller"; author line "Renato Fera P." with the LinkedIn badge (https://www.linkedin.com/in/renato-profeta/).
- **Footer:** course title, institute, "Page maintained by Renato Fera P.", LinkedIn, `{{REPO_URL}}`.

### main.js

- One array `PAGES` (file name, title, part) is the only list of pages.
- It builds the breadcrumb and the previous/next buttons from `data-page`.
- It highlights code blocks marked `language-python`, `language-json` and `language-bash`, with a small highlighter written in the file (no library). It must escape text safely.
- Page content is readable without JavaScript.

## 6. Elements to choose from

Use only what the topic needs. A new element gets its style in `style.css`, so other pages can reuse it.

| Element | Use it for |
|---|---|
| `<div class="nb-cell"><hr><h2 id="...">1. Title</h2>` | a numbered section |
| `<table>` | parameters, comparisons, tool references |
| `<pre><code class="language-python">` | code copied from the notebook |
| `<div class="signal-chain"><span class="node">A</span><span class="arrow">→</span>...` | simple data flow |
| `<figure><svg role="img" aria-label="...">...</svg><figcaption>` | diagrams that need more than a chain |
| `<div class="info-box">` | a key idea or a warning |
| `<div class="step-box"><div class="step-label">Step 1</div>` | a process in order |
| `<div class="demo-callout">` with `<span class="demo-badge">Try it</span>` | a chat question, the expected tool, what to look for |
| `<p class="pill-row"><a class="pill-link" target="_blank" rel="noopener">` | official documentation and papers |

## 7. Writing and accuracy

- Open each page with what the topic is and why this project uses it. The rest is free.
- Simple, direct sentences. Explain a term the first time it appears.
- Write for the student. No development history, bug fixes or old versions.
- **The notebook is the source** for code, names, settings and behaviour. Copy code exactly; mark omissions with `# ...`.
- Facts about a model or library (authors, training data, licence, how it works) come from its official page or paper, checked while writing and linked. If it cannot be checked, leave it out.
- No invented outputs, numbers, timings or screenshots. Ask the author for real ones.
- Say what a model or tool gets wrong or cannot do, and what its confidence label means.
- Model pages state the licence. Say clearly when it is non-commercial.

## 8. Pages

Code lives in the notebook's `music/` files.

### Foundations

| File | Must cover |
|---|---|
| `01_big_picture.html` | what the app does; chat, LLM, MCP client, MCP server, tools; setup in Colab, GPU, two environments, run time |
| `02_mcp.html` | why MCP exists; client and server; listing and calling tools; real message structure |
| `03_mcp_server.html` | `FastMCP`, `@tool`, how names, types and docstrings guide the model; jobs, progress, stop; confidence labels; app-only tools |
| `04_mcp_client.html` | connecting, `list_tools`, `call_tool`; what the app sends and receives |
| `05_ollama_qwen.html` | Ollama; Qwen3.5-9B (`qwen3.5:9b`); context length; tool calling |
| `06_audio_basics.html` | waveform, sample rate, spectrogram, windows (8 s, step 4 s), embeddings, comparing text with sound |

### Models (one page each)

Each covers: what it takes in and gives out, how this project calls it, which tools depend on it, limits, licence.

| File | Model |
|---|---|
| `07_whisper.html` | faster-whisper `large-v3-turbo` |
| `08_muq_mulan.html` | `OpenMuQ/MuQ-MuLan-large` |
| `09_clap.html` | `laion/larger_clap_music` |
| `10_clap2.html` | `laion/clap2-medium-audioxl-s1B` |
| `11_ast_tagger.html` | `MIT/ast-finetuned-audioset-10-10-0.4593` |
| `12_songformer.html` | `ASLP-lab/SongFormer`, and the librosa fallback |
| `13_demucs.html` | HT Demucs (`htdemucs`) |
| `14_beat_this.html` | Beat This! |
| `15_btc_chords.html` | BTC, large vocabulary |
| `16_torchcrepe.html` | torchcrepe |
| `17_minilm.html` | `paraphrase-multilingual-MiniLM-L12-v2` |

Verify each model ID against `music/models.py` and the file that loads it.

### Data

| File | Must cover |
|---|---|
| `18_indexing.html` | why analyze once; what is saved and how files are named; one process per song; rerunning; timing per song; `build_index`, `set_index` |

### Tool groups (one page each)

Each page explains every tool in the group: what to ask, parameters, what it returns, models used, confidence, limits.
`*` = not offered to the LLM; the app calls it or only code uses it.

| File | Tools |
|---|---|
| `19_tools_play_browse.html` | `play_song`, `play_clip`, `list_songs`*, `list_tracks`*, `collection`, `which_songs`, `more_results` |
| `20_tools_lyrics.html` | `get_lyrics`, `find_word`, `search_lyrics_meaning` |
| `21_tools_structure.html` | `get_sections`, `find_section`, `play_part`, `song_map`, `raw_timestamps`, `compare_sections`, `find_after` |
| `22_tools_sound_mood.html` | `search_sound`, `rank_by_description`, `find_similar`, `search_combined`, `find_together`, `find_moment` |
| `23_tools_instruments_stems.html` | `find_solo_instrument`, `find_tagged_sound`, `sounds_in_song`, `find_part_changes`, `who_plays_when`, `play_stem` |
| `24_tools_voice.html` | `find_voice`, `measure_singing`, `find_melody`* |
| `25_tools_rhythm_harmony.html` | `get_groove`, `rank_groove`, `find_density`, `get_chords`, `find_progression`, `find_key_changes`, `song_info`*, `find_dynamics` |
| `26_tools_song_overview.html` | `song_overview`, `whats_at` |

On the server page: `cancel_job`*, `job_state`*, `clear_cache`*.

Before writing pages 03 and 23, check which functions carry `@tool`. `find_solo_instrument` must be registered, and the helper `similar_neighbours` must not.

### Application

| File | Must cover |
|---|---|
| `27_agent.html` | system prompt, choosing and chaining tools, the step limit, memory and follow-ups, answers without a tool call, failures |
| `28_gradio_chat.html` | Gradio; the chat window; players; smart playback; buttons; humming; "more like this"; stop; log |

## 9. index.html

As in the template: header, a short course description, then numbered rows grouped by the parts above.

- First row: the notebook, with GitHub, Colab and nbview badges.
  - GitHub: `{{REPO_URL}}/blob/main/notebook/ask_your_music.ipynb`
  - Colab: `https://colab.research.google.com/github/OWNER/REPO/blob/main/notebook/ask_your_music.ipynb`
  - nbview: `https://nbview.org/github/OWNER/REPO/blob/main/notebook/ask_your_music.ipynb`
- One row per page: number, title, one-line description, **Read** badge.
- A short line crediting the music as in the notebook's "Music credits", noting that some songs and models are for non-commercial use.

## 10. Links from the notebook (after the pages exist)

Add one line to the markdown cell, with a full address:
`📖 [Read more](PAGES_URL/pages/FILE.html)` (several links where listed).

| Notebook heading | Pages |
|---|---|
| Title cell | `index.html` (address `PAGES_URL/index.html`) |
| 1. Install | 01 |
| 3. The MCP server | 03, 06 |
| Server core | 03 |
| Models | 07 to 17 |
| Clips and sections | 19, 21 |
| Words | 07, 20 |
| Sound search | 08, 09, 10, 22, 23 |
| Song structure | 12, 21 |
| Text and lyric lines | 17, 20 |
| Key and stems | 13, 25 |
| Mood and similarity | 22 |
| Time relations | 21, 25 |
| Lyrics and voices | 20, 24 |
| Sound models | 08, 09, 10 |
| Tags | 11, 23 |
| Singing and humming | 16, 24 |
| Beats and groove | 14, 25 |
| Chords | 15, 25 |
| Smart playback | 21, 23 |
| Indexing; 5. Build the index | 18 |
| Collection and song overview | 19, 26 |
| 6. Start the MCP server | 03 |
| 7. MCP client; What MCP actually sends | 02, 04 |
| 8. Load the agent LLM | 05 |
| 9. The agent | 27 |
| Chat sections ("Setup is finished here" and below) | 28 |

## 11. Checks before handing over a page

- [ ] Opens from disk with style and script; no errors in the browser console.
- [ ] Every relative link points to a file in the structure (pages not yet written are listed to the author).
- [ ] Readable on a narrow screen.
- [ ] Code, names and numbers match the notebook.
- [ ] External facts are linked to an official source.
- [ ] `PAGES` in `main.js` matches the file names.
