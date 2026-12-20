# Luzir Type

[Luzir Type](https://type.luzir.ca/) collects three open-source typefaces by Luzir Studio. Each download includes desktop and web fonts and its SIL Open Font License 1.1 notice.

| Family | Specimen | Download | Characters |
| --- | --- | --- | --- |
| Luzir Display | [Try Display](https://type.luzir.ca/display/) | [TTF and WOFF2](public/fonts/LuzirDisplay.zip?raw=true) | 428 |
| Luzir Studio | [Try Studio](https://type.luzir.ca/studio/) | [TTF and WOFF2](public/fonts/LuzirStudio.zip?raw=true) | 360 |
| Anna Luz | [Try Anna Luz](https://type.luzir.ca/anna-luz/) | [TTF and WOFF2](public/fonts/Anna-Luz.zip?raw=true) | Variable 400–700 |

Display is a high-contrast serif based on [Bodoni Moda](https://github.com/google/fonts/tree/main/ofl/bodonimoda). Studio is a geometric sans based on [Outfit](https://github.com/google/fonts/tree/main/ofl/outfit). Their custom capitals come from the two lines of the Luzir Studio wordmark.

## Wordmark

Set LUZIR in Display and STUDIO in Studio. Enable stylistic set 20 on each uppercase word to use the original spacing. For ordinary text, leave this setting off.

```css
.wordmark {
  font-feature-settings: "ss20" 1;
  letter-spacing: 0;
}
```

## Specimens

Use Node 26 and run `npm ci` followed by `npm run build`. The static site is in `dist/`. Run `npm run dev` for local previews.

## Font sources

Install the dependencies in `requirements.txt` in a Python 3.11 virtual environment. Run `python build.py`, `python verify.py` and `python catalog.py` in order to regenerate and check the Luzir Display and Luzir Studio fonts, glyph catalogs and archives. Anna Luz is maintained in [its own repository](https://github.com/AdamOusmer/anna-luz).

Keep the [Bodoni Moda](public/fonts/Bodoni-OFL.txt) and [Outfit](public/fonts/Outfit-OFL.txt) notices with their respective fonts. The specimen interface uses [Anna Luz](https://github.com/AdamOusmer/anna-luz) under its [font license](public/fonts/AnnaLuz-OFL.txt).
