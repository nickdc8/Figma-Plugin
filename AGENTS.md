# Repository Guidelines

## Project Structure & Module Organization

This repository contains a small, dependency-free Figma plugin:

- `code.js` contains all plugin logic and is the entry point declared by the manifest.
- `manifest.json` defines plugin metadata, Figma API access, editor support, and network restrictions.
- `README.md` documents installation and basic usage.
- `apn-icon.png` and `thumbnail.png` are publishing and presentation assets.

Keep runtime logic in `code.js` unless the project adopts a build step. If modules are introduced, add the corresponding bundler configuration and document its generated output.

## Build, Test, and Development Commands

There is no package manager, build command, or automated test suite. Run the plugin directly in Figma:

1. Open Figma.
2. Choose **Plugins → Development → Import plugin from manifest…**
3. Select this repository’s `manifest.json`.
4. Run **Auto Page Numbers** from the Development plugins menu.

After editing `code.js`, rerun the plugin in Figma to load the changes. Validate JSON syntax with:

```sh
python3 -m json.tool manifest.json
```

## Coding Style & Naming Conventions

Use modern JavaScript with two-space indentation, semicolons, double-quoted strings, and trailing commas in multiline objects. Prefer `const`; use `let` only for reassigned values. Use:

- `camelCase` for functions and variables, such as `sortFrames`
- `UPPER_SNAKE_CASE` for configuration constants, such as `SETTINGS`
- clear Figma node names that match runtime behavior, notably `PageNumber`

Keep functions small and isolate Figma API operations that require `await`. Preserve user-visible error handling through `figma.closePlugin(...)`.

## Testing Guidelines

Manual testing is required. Test frames arranged both horizontally and vertically, frames with and without an existing `PageNumber` text layer, and documents using different fonts. Confirm numbering follows top-left to bottom-right order, starts at `1`, and reports the correct updated count. Also verify that empty pages finish without errors.

## Commit & Pull Request Guidelines

Recent commits use short, imperative summaries, for example `Icon and manifest update`. Follow that style and keep each commit focused.

Pull requests should include a concise behavior summary, manual test steps, and screenshots or a short recording for visible Figma changes. Call out any `manifest.json` permission changes explicitly and link related issues when applicable.
