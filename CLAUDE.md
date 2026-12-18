# La radio de Carmen

Private Spanish course for one learner (German, English, Russian; Spanish at A0). The learner mostly writes German: answer in the language of the last message. Page text is English.

**Read `VERLAUF.md` first:** it holds the feedback, decisions and open points from all earlier chats. Add new feedback and decisions there and push, so no chat on any device starts from zero. This repo is public: write nothing personal into it.

- `index.html` is the whole app: one page, no build, no dependencies. It runs as the claude.ai artifact https://claude.ai/artifact/PoWnhCX7xEhuuVtLonwo72 (slug `b8a79f0f-8bf4-4478-9065-eea410eaa315`).
- `node test.mjs` checks the logic and all chapters. Run it after every change.

## Updating the live app

Pushing to GitHub does not update the app. Republish `index.html` to the same artifact with the claude-artifacts tools, using its live version as `base_version`. First compare the live page with this file, because another device may have changed it. Progress is stored in the artifact, so never create a new one, and keep the capabilities `tts`, `dictation`, `sample`, `db`, `user`.

## Good to know

- Progress documents: `c-<word>` cards, `s-`/`r-` steps and results, `t-` conversations, `m-` mixed stories written by Claude, `h-` mixed stories done, `me` facts about the learner, `level`, `pos`. Changes must still read old documents.
- The page never gets the microphone's audio. In Safari, Firefox and the Claude mobile apps `dictation` and `tts` are missing; there the learner speaks through the keyboard's microphone.
- Card timing is FSRS-6 with its default values, at most one year. `test.mjs` holds the expected values of the original, py-fsrs. Cards cannot be deleted by the learner, on purpose.
- To test without claude.ai, copy `index.html` and set `window.claude = { use: async (name) => ... }` at the start of `<head>`, with simple stand-ins for the capabilities. Check at 375 px width.
