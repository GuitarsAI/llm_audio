# Ask Your Music: An Introduction to the Model Context Protocol for Audio and Music
## Tutorial guidelines

Instructions for Claude to build the tutorial, one topic at a time.

## 1. The tutorial

- A **The Sound Travels** tutorial by Renato Fera P.
- A tutorial and a demo. It presents content. It is not a course, a lesson or a research paper.
- 32 topics: 5 HTML pages and 27 Colab notebooks, plus `index.html`.
- Built around `notebook/ask_your_music.ipynb`: an LLM agent that uses MCP tools to search audio beyond metadata such as key or BPM.
- The demo notebook works with 1 to 30 demo songs (the 10 starter songs are picked first) or the reader's own recordings. It asks for Google Drive access or an upload at the start, and only when the settings need it.
- Language: English. Readers program in Python and may be new to LLMs, MCP and audio models.
- Everything in the demo notebook is covered by at least one topic.

## 2. How we work

1. Discuss first when the author asks to discuss. Change nothing until asked.
2. Write **one topic at a time**, then wait for the author's review.
3. Follow the author's templates for HTML pages and notebooks.
4. Give changed files one by one for download. No zip unless asked.
5. Ask when something is unclear. Do not invent content.

## 3. Tone

- Technical and friendly. Present how things work.
- No learning outcomes, tasks, exercises, "after this you will be able to" or "what you now know".
- Simple, direct sentences. Explain a term the first time it appears.
- Full name in titles: "Model Context Protocol". "MCP" is used in running text and code after the first mention.
- No development history, bug fixes or old versions.
- No fixed query categories. Queries are examples and may combine several properties.

## 4. Branding

- Left logo: `assets/img/ask-your-music-logo.png`. Links to the index when it exists.
- Right logo: `assets/img/the-sound-travels-logo.png`. Links to the YouTube channel.
- The author supplies the full-quality files under these names.
- No university, institute, AMS Group or supervisor anywhere.

Links:

- Renato LinkedIn: https://www.linkedin.com/in/renato-profeta/
- The Sound Travels YouTube: https://www.youtube.com/@the-sound-travels
- The Sound Travels LinkedIn: https://www.linkedin.com/company/the-sound-travels/
- `{{REPO_URL}}` and `{{PAGES_URL}}`: supplied later by the author.

**Header:** left logo; full title; page title; "Renato Fera P." with LinkedIn badge; below it "The Sound Travels" with YouTube and LinkedIn badges; right logo. Both logos sit on white boxes.

**Footer:** tutorial title, then in **one line**:

`Renato Fera P. [LinkedIn] - The Sound Travels [YouTube] [LinkedIn]`

then the repository link. The line may wrap on a phone.

## 5. Project structure

```
mcp-audio-tutorial/
├── index.html
├── .nojekyll
├── README.md
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/
├── pages/          (HTML topics)
├── notebook/       (demo notebook and topic notebooks)
└── code/           (Python used by the topic notebooks)
    ├── audio_server.py
    ├── demo_logging.py
    ├── demo_songs.json
    ├── index_sections.py
    ├── index_song.py
    └── music/
```

File and folder names are lower case with underscores. Exceptions: `README.md`, `.nojekyll` and the two logo files.

## 6. HTML pages

- Must work from disk and on GitHub Pages: **relative links only**.
- Ordinary `<link>` and `<script src>` tags. No modules, `fetch`, build step or server.
- Google Fonts is the only external resource, with a fallback font.
- Template layout: dark theme, IBM Plex, 860 px content column. Muted text color `#8b93a7`.
- All CSS in `style.css`. No `<style>` blocks or `style=` attributes in pages.
- `main.js` holds one `PAGES` list and builds the breadcrumb and previous/next links. Unwritten topics show as "coming soon".
- Links to notebook topics open them in Colab.
- Elements as needed: numbered sections, tables, code blocks, signal chains, SVG diagrams, info boxes, step boxes, link buttons.
- Readable on a phone and without JavaScript. Images have `alt` text. Keyboard focus is visible.

## 7. Notebooks

- Follow the author's notebook template: header table, numbered sections, footer.
- Header and footer follow section 4. Logos use their raw GitHub address.
- Each notebook is **independent**: open it in Colab, select "Run all", and no other notebook is needed.
- First cells: Colab badge, then setup. State the runtime (CPU or T4 GPU).
- Text and code alternate: a short explanation, a cell, what the output means.
- Install and download only what the notebook uses.
- No invented outputs. Outputs come from real runs.

### Shared code

Notebooks that need the demo tools download only `code/`, not the pages or assets:

```
!git clone --depth 1 --filter=blob:none --sparse {{REPO_URL}} /content/tutorial
!git -C /content/tutorial sparse-checkout set code
```

- Git also fetches the files at the top level of the repository.
- Notebooks that do not need the demo tools clone nothing.
- The demo notebook stays self-contained. A script generates `code/` from it, so both copies match.
- Once the tutorial is published, notebooks clone a fixed version tag.
- Before the first tool notebook, check that the server starts when only some models are installed. Adjust the setup if it does not.

### Demonstrations

- Tool notebooks call tools through the Model Context Protocol, **without the LLM**, and show the call, the returned data and the audio.
- The agent notebook adds the LLM.
- Comparisons use **more than one song**. Default: *Circle K*, *Let It In* and *Swimming in Turpentine*.

## 8. Topics

H = HTML page in `pages/`. N = notebook in `notebook/`.

### Overview

| File | Type | Must cover |
|---|---|---|
| `01_system_architecture` | H | search beyond metadata, components, path of a query, runtime. Written, awaiting review |
| `02_installation_setup` | H | Colab, GPU, the settings cell, Google Drive and upload at the start, two environments, pinned versions, logging, monitoring long commands, setup times (waiting for the reader is not counted) |
| `03_music_collection` | N | demo songs (1 to 30, starter songs first, list order kept), own recordings and upload, Google Drive folders, download, file tags, `OVERRIDES`, privacy |

### Model Context Protocol

| File | Type | Must cover |
|---|---|---|
| `04_model_context_protocol` | N | why MCP exists, a tiny server and client, real messages |
| `05_mcp_server` | N | `FastMCP`, `@tool`, names, types and docstrings, jobs, progress, stop, confidence labels, app-only tools |
| `06_mcp_client` | N | connecting, `list_tools`, `call_tool`, what is sent and received |

### Audio and models

| File | Type | Must cover |
|---|---|---|
| `07_audio_basics` | N | waveform, sample rate, spectrogram, windows (8 s, step 4 s), embeddings, text and sound similarity |
| `08_whisper` | N | faster-whisper `large-v3-turbo` |
| `09_muq_mulan` | N | `OpenMuQ/MuQ-MuLan-large` |
| `10_clap` | N | `laion/larger_clap_music` |
| `11_clap2` | N | `laion/clap2-medium-audioxl-s1B` |
| `12_ast_tagger` | N | `MIT/ast-finetuned-audioset-10-10-0.4593` |
| `13_songformer` | N | `ASLP-lab/SongFormer` |
| `14_demucs` | N | `htdemucs` |
| `15_beat_this` | N | Beat This! |
| `16_btc_chords` | N | BTC, large vocabulary |
| `17_torchcrepe` | N | torchcrepe |
| `18_minilm` | N | `paraphrase-multilingual-MiniLM-L12-v2` |

Each model notebook shows input, output, how the project calls it, which tools depend on it, limits and licence. Verify model IDs against the demo code.

### Indexing and tools

| File | Type | Must cover |
|---|---|---|
| `19_indexing` | N | several songs, what is saved, file names, rerunning, timing, `build_index`, `set_index`, comparisons with and without the index |
| `20_tools_play_browse` | N | `play_song`, `play_clip`, `list_songs`*, `list_tracks`*, `collection`, `which_songs`, `more_results` |
| `21_tools_lyrics` | N | `get_lyrics`, `find_word`, `search_lyrics_meaning` |
| `22_tools_structure` | N | `get_sections`, `find_section`, `play_part`, `song_map`, `raw_timestamps`, `compare_sections`, `find_after` |
| `23_tools_sound_mood` | N | `search_sound`, `rank_by_description`, `find_similar`, `search_combined`, `find_together`, `find_moment` |
| `24_tools_instruments_stems` | N | `find_solo_instrument`, `find_tagged_sound`, `sounds_in_song`, `find_part_changes`, `who_plays_when`, `play_stem` |
| `25_tools_voice` | N | `find_voice`, `measure_singing`, `find_melody`* |
| `26_tools_rhythm_harmony` | N | `get_groove`, `rank_groove`, `find_density`, `get_chords`, `find_progression`, `find_key_changes`, `song_info`*, `find_dynamics` |
| `27_tools_song_overview` | N | `song_overview`, `whats_at` |

`*` = not offered to the LLM. `cancel_job`*, `job_state`* and `clear_cache`* belong to topic 05.

For every tool: what to ask, parameters, return value, models used, confidence and limits.

### Agent and application

| File | Type | Must cover |
|---|---|---|
| `28_ollama_qwen` | N | Ollama, `qwen3.5:9b`, context length, tool calling |
| `29_agent` | N | system prompt, choosing and chaining tools, step limit, memory, follow-ups, safeguards, failures |
| `30_gradio_interface` | H | server start and watchdog, chat window, players, smart playback, buttons, humming, similarity search, stop, restart, log |

### Reference

| File | Type | Must cover |
|---|---|---|
| `31_troubleshooting_limitations` | H | troubleshooting table, "What can go wrong" |
| `32_references_licences_credits` | H | references, model licences, music credits |

## 9. index.html

- Header and footer as in section 4, and a short description of the tutorial.
- First row: the demo notebook, with GitHub, Colab and nbview badges.
- One row per topic, grouped as in section 8: number, title, one line, **Read** (HTML) or **Colab** (notebook).
- A short music credit, noting that some songs and models are for non-commercial use.

## 10. Accuracy

- The demo notebook is the source for code, names, settings and behavior. Copy code exactly and mark omissions with `# ...`.
- Facts about a model or library come from its official page or paper, checked while writing and linked.
- No invented numbers, timings or screenshots.
- State what each model or tool gets wrong and what its confidence label means.
- State every licence, and say clearly when it is non-commercial.

## 11. Links from the demo notebook

After a topic exists, add `📖 [Read more](FULL_ADDRESS)` to the matching cell.

| Demo notebook part | Topics |
|---|---|
| Title and introduction | index, 01 |
| Timing; 1. Setup; measured times | 02 |
| 2. Collection | 03 |
| 3. MCP server and audio tools | 04, 05, 07 |
| Models table; 4. Model download | 08 to 18, 28 |
| Clips and sections | 20, 22 |
| Lyrics; lyric meaning; lyrics and voices | 21, 25 |
| Sound search; model ensemble; audio tagging | 23, 24 |
| Song structure; temporal relations | 22, 26 |
| Key, tempo and stems; beats; chords | 24, 26 |
| Mood and similarity | 23 |
| Singing and humming | 25 |
| Smart playback | 22, 24 |
| 5. Index construction; indexing tools | 19 |
| Collection and song overview | 20, 27 |
| 6. MCP server start | 05, 30 |
| 7. MCP client; message exchange | 04, 06 |
| 8. Agent LLM | 28 |
| 9. Agent | 29 |
| 10. Chat interface | 30 |
| Troubleshooting; What can go wrong | 31 |
| References; licences; music credits | 32 |

## 12. Checks before handing over

- [ ] HTML opens from disk with style and script, and every relative link resolves.
- [ ] HTML is readable on a narrow screen.
- [ ] Notebook runs from a fresh Colab session. If it could not be run, say so.
- [ ] Code, names and numbers match the demo notebook.
- [ ] External facts are linked to an official source.
- [ ] `PAGES` in `main.js` matches the file names.
