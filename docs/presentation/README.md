# AMS Console presentation

- `ams-console-deck.html`: the demo deck. Open it in a browser. Click or press the right arrow to move on, the left arrow to go back, `F` for full screen. Slide 2 shows the two example tickets. Slide 6 walks one ticket through the five agents click by click.
- `presentation-and-demo-script.md`: one script for the whole session, assembled from the two files below.
- `deck-speaker-script.md` and `demo-guide.md`: what to say and click. Nine slides in about 10 minutes, then the demo in 9; 20 minutes in total.
- `ams-console-deck-first-version.html`: the earlier design, in the console's own colours.
- `slides-source/`: the same ten slides as source files for the editable slide deck (`deck.json`, `deck.css`, one file per slide).

The fonts load from Google Fonts; offline the deck falls back to system fonts.

Slide 8 shows the RAGAS scores for the Resolution agent. They come from `python evaluation/ragas_report.py --limit 25` (run on 1 December 2026, saved in `evaluation/ragas_results_first25.json`); the other agents' scores come from the status table in the root `README.md`.
