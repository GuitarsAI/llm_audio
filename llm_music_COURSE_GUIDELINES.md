# Ask Your Music: An Introduction to the Model Context Protocol for Audio and Music
## Tutorial guidelines

Instructions for Claude to build the tutorial, one topic at a time.

## 1. The tutorial

- A **The Sound Travels** tutorial by Renato Fera P.
- A tutorial and a demo. It presents content. It is not a course, a lesson or a research paper.
- 33 topics: 5 HTML pages and 28 Colab notebooks, plus `index.html`.
- Built around `notebook/ask_your_music.ipynb`: an LLM agent that uses MCP tools to search audio beyond metadata such as key or BPM. It can also show song information and cover art from MusicBrainz.
- The demo notebook works with 1 to 30 demo songs (the 10 starter songs are picked first) or the reader's own recordings. It asks for Google Drive access or an upload at the start, and only when the settings need it.
- Each model and each audio source gives its own list of results. Scores are never combined (section 10).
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
- Favicon: `assets/img/ask-your-music-favicon.png`. Used by the chat interface of the demo notebook.
- The author supplies the full-quality files under these names.
- No university, institute, AMS Group or supervisor anywhere.

Links:

- Renato LinkedIn: https://www.linkedin.com/in/renato-profeta/
- The Sound Travels YouTube: https://www.youtube.com/@the-sound-travels
- The Sound Travels LinkedIn: https://www.linkedin.com/company/the-sound-travels/
- Repository (`{{REPO_URL}}`): https://github.com/GuitarsAI/llm_audio
- Pages (`{{PAGES_URL}}`): https://guitarsai.github.io/llm_audio/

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
    ├── index_musicbrainz.py
    ├── index_sections.py
    ├── index_song.py
    └── music/
```

File and folder names are lower case with underscores. Exceptions: `README.md`, `.nojekyll`, the two logo files and the favicon.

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
- Notebooks that call `music_info` or `song_map` set `MUSICBRAINZ`, `MUSICBRAINZ_APP` ("The Sound Travels") and `MUSICBRAINZ_CONTACT` (the pages address) before the server starts. Without a name and contact, MusicBrainz stays off.
- Before the first tool notebook, check that the server starts when only some models are installed. Adjust the setup if it does not.

### Demonstrations

- Tool notebooks call tools through the Model Context Protocol, **without the LLM**, and show the call, the returned data and the audio.
- MusicBrainz data is edited by volunteers, so outputs can change between runs.
- The agent notebook adds the LLM.
- Searches that use models show **every list**, named by model and audio source. There is no joint ranking.
- Comparisons use **more than one song**. Default: *Circle K*, *Let It In* and *Swimming in Turpentine*.

## 8. Topics

H = HTML page in `pages/`. N = notebook in `notebook/`.

### Overview

| File | Type | Must cover |
|---|---|---|
| `01_system_architecture` | H | search beyond metadata, components (including the outside services MusicBrainz and Cover Art Archive), path of a query, runtime. Written, awaiting review |
| `02_installation_setup` | H | Colab, GPU, the settings cell (including the MusicBrainz switch, app name and contact), Google Drive and upload at the start, two environments, pinned versions, logging, monitoring long commands, setup times (waiting for the reader is not counted) |
| `03_music_collection` | N | demo songs (1 to 30, starter songs first, list order kept), own recordings and upload, Google Drive folders, download, file tags (including album), `OVERRIDES`, privacy (title, artist and album are sent to MusicBrainz when it is on) |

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

- Sound models (topics 09 to 11): CLAP2 is on by default, MuQ-MuLan and CLAP are off. Each one that is on answers on its own, on the full mix and on the separated vocals.
- Tagger (topic 12): it has its own lists, only for sounds in its labels. It has no duet class.

Each model notebook shows input, output, how the project calls it, which tools depend on it, limits and licence. Verify model IDs against the demo code.

### Indexing and tools

| File | Type | Must cover |
|---|---|---|
| `19_indexing` | N | several songs, what is saved, file names, rerunning, timing, `build_index`, `set_index`, comparisons with and without the index, the MusicBrainz step (`index_musicbrainz.py`; its saved answers are not switched off by `set_index`) |
| `20_tools_play_browse` | N | `play_song`, `play_clip`, `list_songs`*, `list_tracks`*, `collection`, `which_songs`, `more_results` |
| `21_tools_lyrics` | N | `get_lyrics`, `find_word`, `search_lyrics_meaning` |
| `22_tools_structure` | N | `get_sections`, `find_section`, `play_part`, `song_map`, `raw_timestamps`, `compare_sections`, `find_after`; `song_map` also shows the MusicBrainz information and cover (topic 28) |
| `23_tools_sound_mood` | N | `search_sound`, `rank_by_description`, `find_similar`, `search_combined`, `find_together`, `find_moment` |
| `24_tools_instruments_stems` | N | `find_solo_instrument`, `find_tagged_sound`, `sounds_in_song`, `find_part_changes`, `who_plays_when`, `play_stem` |
| `25_tools_voice` | N | `find_voice`, `measure_singing`, `find_melody`* |
| `26_tools_rhythm_harmony` | N | `get_groove`, `rank_groove`, `find_density`, `get_chords`, `find_progression`, `find_key_changes`, `song_info`*, `find_dynamics` |
| `27_tools_song_overview` | N | `song_overview`, `whats_at` |
| `28_tools_musicbrainz` | N | `music_info`; MusicBrainz and Cover Art Archive; matching by title and artist (album and length help choose); release choice (album in the file tags, else the official album with the most editions, without compilations and live albums, else a single, else another release); one request per second through one gate shared by processes; retries; saved answers, with and without the index; cover art of the chosen release only; what the reader sees and what the LLM reads; switching it off; limits and data licences |

`*` = not offered to the LLM. `cancel_job`*, `job_state`* and `clear_cache`* belong to topic 05.

Result lists:

- Topics 20 and 23 to 25 show the separate lists that their tools return (`results` and `by_model`).
- Topic 25 covers duets: two singers of any gender, together or one after the other.

For every tool: what to ask, parameters, return value, models used, confidence and limits.

### Agent and application

| File | Type | Must cover |
|---|---|---|
| `29_ollama_qwen` | N | Ollama, `qwen3.5:9b`, context length, tool calling |
| `30_agent` | N | system prompt, choosing and chaining tools, step limit, memory, follow-ups, safeguards, failures, when to use `music_info`, separate lists (the agent stops after showing them and asks which list every time) |
| `31_gradio_interface` | H | server start and watchdog, chat window, players, smart playback, buttons, humming, similarity search, stop, restart, log, MusicBrainz cover, information and JSON download, the lists of each model, choosing a list, favicon |

### Reference

| File | Type | Must cover |
|---|---|---|
| `32_troubleshooting_limitations` | H | troubleshooting table, "What can go wrong", including MusicBrainz (no match, wrong version, service busy, missing cover); the slower first sound search (vocals are separated); duets where the singers only take turns may be missed |
| `33_references_licences_credits` | H | references, model licences, MusicBrainz data licences (core data CC0; tags, ratings and annotations CC BY-NC-SA), cover art rights, music credits |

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
- MusicBrainz facts carry no probability and are attributed to MusicBrainz. They never change a score or a search result. Voices, instruments and mood come only from the audio.
- **Never combine scores**: not between models, not between full mix and vocals, and not with the tagger, measurements or lyric meaning. No weighting or averaging across them.
- The full mix and the separated vocals are listed separately. Scores of different lists are not compared.
- When a request refers to a result in the lists, the assistant asks which list, **every time**, unless the request names it. It never chooses one.
- A duet is two singers of any gender, singing together or one after the other. Never assume a man and a woman.
- State every licence, and say clearly when it is non-commercial.

## 11. Links from the demo notebook

After a topic exists, add `📖 [Read more](FULL_ADDRESS)` to the matching cell.

| Demo notebook part | Topics |
|---|---|
| Title and introduction | index, 01 |
| Timing; 1. Setup; measured times | 02 |
| 2. Collection | 03 |
| 3. MCP server and audio tools | 04, 05, 07 |
| Models table; 4. Model download | 08 to 18, 29 |
| Clips and sections | 20, 22 |
| Lyrics; lyric meaning; lyrics and voices | 21, 25 |
| Sound search; separate model lists; audio tagging | 23, 24 |
| Song structure; temporal relations | 22, 26 |
| Key, tempo and stems; beats; chords | 24, 26 |
| Mood and similarity | 23 |
| Singing and humming | 25 |
| Song information (MusicBrainz) | 28 |
| Smart playback | 22, 24, 28 |
| 5. Index construction; indexing tools | 19 |
| Collection and song overview | 20, 27 |
| 6. MCP server start | 05, 31 |
| 7. MCP client; message exchange | 04, 06 |
| 8. Agent LLM | 29 |
| 9. Agent | 30 |
| 10. Chat interface | 31 |
| Troubleshooting; What can go wrong | 32 |
| References; licences; music credits | 33 |

## 12. Checks before handing over

- [ ] HTML opens from disk with style and script, and every relative link resolves.
- [ ] HTML is readable on a narrow screen.
- [ ] Notebook runs from a fresh Colab session. If it could not be run, say so.
- [ ] Code, names and numbers match the demo notebook.
- [ ] No text describes combined scores or a joint ranking.
- [ ] External facts are linked to an official source.
- [ ] `PAGES` in `main.js` matches the file names.
