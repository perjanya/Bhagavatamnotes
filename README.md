# Bhagavatam and Medicine Notes

Static study site for notes connecting Srimad Bhagavatam concepts with medicine,
especially anatomy and embryology.

## Add a New Topic

1. Create a new page inside `topics/`, using the first topic page as the model.
2. Add one object to `scripts/topics.js`.
3. Use an image from `assets/` or add a new image there.
4. Add Kannada strings to `scripts/i18n.js` and mark page text with `data-i18n`
   or `data-i18n-html`.

The homepage topic index is rendered from `scripts/topics.js`, so it updates
automatically whenever that registry changes.

## Preview

Open `index.html` directly in a browser, or run:

```powershell
python -m http.server 8123 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8123/index.html`.
