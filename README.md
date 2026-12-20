<p align="center">
  <img src="resources/icon.png" width="96" alt="Studylus logo">
</p>

<h1 align="center">Studylus</h1>

<p align="center">
  Learn to write code on your own again.<br>
  A free desktop app with a built-in editor, an exam mode without any help and a coach that reads your code line by line.
</p>

<p align="center">
  <a href="https://github.com/dennisoo/Studylus/releases/latest"><b>Download for Windows</b></a>
</p>

![Writing code with the coach](.github/screenshots/workspace.png)

## Why

If you write most of your code with AI, you slowly lose the ability to write it yourself. Studylus is a place to
practise exactly that: read code, write it yourself, find the bug and pass without any help.

## What's inside

- **Three ways in:** *Complete Beginner* for your very first lines of Python, *Learn Syntax* if you already code
  in another language, and *Keep Learning* to go deeper (standard library, NumPy, pandas, Matplotlib, pytest, Pydantic).
- **Languages:** Python, JavaScript and Lean 4 (functional programming).
- **Beyond one language:** *Intermediate* (recursion, hash maps, data structures, graphs, dynamic programming),
  *Advanced* (machine learning with scikit-learn) and *Maths*.
- **Every topic in four steps:** understand with pictures, predict what code prints, write it yourself, prove it in the exam.
- **A coach without AI:** fixed rules point at the exact line, as symbol and text, like corrections in an exercise book.
- **Exam mode and mock exams:** no hints, no autocomplete, and your code only runs after you submit. Optional timer.
- **Flashcards and puzzles** with spaced repetition and sample solutions.
- **Step view:** watch your program run line by line, with lists, trees and graphs drawn as pictures.
- **Offline and private:** Python and JavaScript run inside the app, there is no account, no server and no tracking.
  Your progress stays on your computer and can be exported to a file.

| | |
|---|---|
| ![Home](.github/screenshots/home.png) | ![Learning path](.github/screenshots/path.png) |
| ![Lesson with a picture](.github/screenshots/lesson.png) | ![Exercise with the coach](.github/screenshots/workspace.png) |

## Install

Download `Studylus-Setup-<version>.exe` from the [latest release](https://github.com/dennisoo/Studylus/releases/latest)
and run it. Studylus currently runs on Windows only.

The installer is not signed yet, so Windows SmartScreen may show *Windows protected your PC*. Click
**More info**, then **Run anyway**.

Lean is not shipped with the app. The first time you open a Lean course, Studylus checks for it and guides you
through installing it.

## Found a mistake?

Learners can't spot errors in a learning app, so every mistake matters. Please
[open an issue](https://github.com/dennisoo/Studylus/issues) and name the course and the exercise.
Security problems: please report them privately, see [SECURITY.md](SECURITY.md).

## Build it yourself

You need Node.js 22.12 or newer.

```
npm install
npm run dev
```

The installed Windows app checks GitHub Releases on startup and every six hours, downloads updates automatically and waits for you to restart. Disable automatic checks during onboarding or in Settings. Manual checks also download available updates. For each new release, attach the installer, its blockmap and latest.yml from the same build.

Development needs internet access for `npm install`, which also downloads the Python packages (SHA-256 checked) and Electron.

| Command | What it does |
|---|---|
| `npm run dev` | starts the app and applies changes to the interface right away |
| `npm run typecheck` | checks the types |
| `npx vitest run tests/<name>.test.ts` | runs single tests (Electron tests need `npm run build` first) |
| `npm test` | builds the app and runs all tests, including the Electron tests (several minutes) |
| `npm run build` | builds the app into `out/` |
| `npm start` | starts the built app without the development server |
| `npm run dist` | builds the Windows installer into `dist/` |

Learning content lives in `content/`, one folder per exercise, with no app code. The app itself is in `src/`.

## License

- Code: [0BSD](LICENSE). Do whatever you want with it, no attribution required.
- Learning content in `content/`: [CC0 1.0](content/LICENSE), public domain.
- `vendor/plausible/`: Apache-2.0, see its [LICENSE](vendor/plausible/LICENSE).
- The installer ships third-party software (Electron, Pyodide, Python packages, npm packages) under their own
  licenses. All of them are listed in `THIRD_PARTY_LICENSES.txt` next to `Studylus.exe`.
