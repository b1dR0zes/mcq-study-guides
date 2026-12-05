# Finals Study Guide

A free study site with short notes, multiple-choice practice and flashcards. The first subject is Inorganic Medicinal Chemistry, built chapter by chapter from *Essentials of Inorganic Medicinal Chemistry* by Tan and See (2017 updated edition). All notes are written in our own words and cite the book's page numbers. Mnemonics are study aids and are not from the book.

Live site: https://b1dr0zes.github.io/mcq-study-guides/

## Requirements

Node.js 20 or newer. There are no other dependencies.

## Commands

- `npm run dev`: local server at http://localhost:4173 that rebuilds on every change. While it runs, use only `npm run check`, not a full build.
- `npm run check`: validate all content without building.
- `npm run build`: build the site into `dist/`.
- `npm run deploy`: check, build and publish `dist/` to the `gh-pages` branch. Stop `npm run dev` first.

## Adding content

Each chapter is a folder under `content/<subject>/chNN/`, with a `chapter.mjs` and one file per topic in `topics/`. Copy an existing chapter as a template. The build validates every file (question counts, page citations, cross-links, chunk sizes) and refuses to build on any error. `PROGRESS.md` records the content rules and every book error found.

## Licences

The Inter font in `src/assets/fonts/` is under the SIL Open Font License 1.1; see `src/assets/fonts/OFL.txt`.
