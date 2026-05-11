# AI Browser Overlay

A Tampermonkey userscript that injects a floating GPT-4o chat assistant into any webpage. Toggle it on and off with a keyboard shortcut - no tab switching, no context loss, just answers inline wherever you are.

## Features

- **GPT-4o powered** - fast, accurate responses to any prompt
- **Transparent overlay** - minimal UI that sits on top of any page without disrupting it
- **Image OCR** - paste a screenshot directly into the input and Tesseract.js will extract the text automatically
- **Short answer mode** - system prompt tuned for direct, concise answers with no fluff
- **Secure API key storage** - prompts once on first use and stores your key via Tampermonkey's built-in secure storage, never hardcoded
- **Keyboard toggle** - press `Shift + X` to show/hide, resets input and response on each open

## Installation

1. Install the [Tampermonkey](https://www.tampermonkey.net/) browser extension
2. Open the Tampermonkey dashboard → Create a new script
3. Paste the contents of `ai-browser-overlay.js` and save
4. On first use, you'll be prompted to enter your OpenAI API key - it's stored locally and never exposed in the code

## Usage

- Press `Shift + X` on any webpage to open the overlay
- Type a question and press `Enter` to get a response
- Paste a screenshot into the input field - OCR will extract the text and populate the field automatically, then press `Enter` to query
- Press `Shift + X` again to close and reset

## Requirements

- A valid [OpenAI API key](https://platform.openai.com/api-keys) with GPT-4o access
- Tampermonkey browser extension (Chrome, Firefox, Edge, Safari)

## Disclaimer

This tool is intended for personal productivity and educational use. Ensure your usage complies with the terms of service of any website you use it on.
