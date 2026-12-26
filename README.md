# ComfyCompanion Beta

A cozy, visual-novel style chat page. Pick a character, reply with choice buttons, and watch their expression change. Plain HTML, CSS and JavaScript, A beginner project.

## Features
- 8 companions, each with their own dialogue
- 7 expressions: neutral, happy, giggle, bashful, affectionate, surprised, jealous, and more soon!
- Scripted, choice-based chat with a typing effect (tap the text box to skip)
- Mobile optimization layout

## Characters
Kurumi Tokisaki, Ichika Hoshino, Agnes Tachyon, Hori Kyoko, Natsuki, Horikita Suzune, Nakano Miku, Kaori Miyazono, and more soon...

## Run locally
The dialogue is loaded from JSON files, so use a local server rather than opening `index.html` directly.

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure
```
index.html
style.css
app.js
data/<character_id>.json
assets/<character_id>/
    highlight.png
    neutral.png  happy.png  giggle.png  bashful.png
    affectionate.png  surprised.png  jealous.png
```

## Add a character
1. Add the eight images to `assets/<character_id>/`. Expression sprites are transparent PNGs.
2. Copy a file in `data/`, rename it to `<character_id>.json`, and edit the lines.
3. Add a card in `index.html` with `data-id="<character_id>"` and `data-name="Display Name"`.

Each dialogue entry looks like this, and the chat begins at `start`:

```json
"start": {
  "face": "neutral",
  "text": "How was your day?",
  "choices": [{ "label": "Pretty good.", "next": "good" }]
}
```

Every `next` value must match an entry in the same file.

## Limitations
- Replies are scripted; there is no free typing or AI.
- Chat progress resets when you reload or switch characters.

## Credits
This is a non-commercial personal fan project. Characters and artwork belong to their respective creators and rights holders.