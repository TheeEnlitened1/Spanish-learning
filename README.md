# Spanish Learning

A mobile-first Spanish practice web app, designed to consolidate exercises previously prototyped in ChatGPT.

## Planned architecture

React, TypeScript and Vite; GitHub Pages deployment; browser-local progress storage. Keep lesson data separate from UI and game logic. Use relative asset paths or configure Vite's base for `/Spanish-learning/`. No backend or API keys required for the initial release.

## First release: Conjugation trainer

- Settings screen before play; settings locked during play until stop/reset.
- Independent regular -ar, -er, -ir and irregular verb checkboxes, all initially enabled.
- Thematic filters (travel, work, cooking, everyday life).
- Tense selection: present, preterite, imperfect, future, conditional.
- Random subject and infinitive, with target tense displayed above the answer input.
- Two-minute timed game; one point per correct response; reveal answer after two incorrect attempts.
- Accent requirement optional, off by default. Optional vosotros and vos, off by default.
- Regular conjugation cheat sheet available below the game; correct-answer history remains at bottom.
- Validate nonempty question pool before starting; test timer, first question, reset, and conjugation accuracy.

## Second release: Vocabulary trainer

- Travel vocabulary (beginner and intermediate), including verbs and Spanish definitions.
- Randomized list builder: skip known words or include unfamiliar ones until ten are selected; provide touch-friendly buttons and swipe gestures.
- Study ten cards with Spanish definitions, revealable English translations and optional Spanish speech synthesis.
- Timed matching game with twenty cards (ten Spanish words and ten matching definitions or translations). Avoid reliance on ambiguous images.

## Later releases

Listening and reading comprehension, local progress history, installable PWA and offline support.

## Workflow

Develop in feature branches, test, open pull requests, and merge reviewed changes into main. Configure GitHub Pages to use GitHub Actions when the app build and deployment workflow exist.

## Status

Project initialized. The trainers have not yet been migrated or tested. Requirements above are reconstructed from prior prototype discussions; exact original source and complete vocabulary datasets still need to be recovered or recreated.
