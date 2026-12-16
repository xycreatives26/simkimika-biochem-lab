<p align="center"><img src="assets/icon/icon-512.png" width="128" alt="SimKimika icon"></p>

# SimKimika: BioChem Virtual Lab

An offline virtual laboratory for the classic **qualitative tests of biomolecules**, made for
Filipino biochemistry students. It runs from a single HTML file or as an Android app, with no internet needed.

**Mabuhay ang Kabataang Pilipino!**

## What's inside

| World | Levels |
|---|---|
| 1 · Lab Basics | Lab safety & PPE, glassware, measuring liquids, handling & heating |
| 2 · Carbohydrates | Molisch, Benedict's, Barfoed's, Seliwanoff's, Bial's, Iodine + mystery sugar |
| 3 · Lipids | Solubility, grease spot, Sudan III, acrolein, saponification, Liebermann–Burchard, bromine + mystery lipid |
| 4 · Proteins | Biuret, ninhydrin, xanthoproteic, Millon's, Hopkins–Cole, lead acetate (sulfur) + mystery protein |
| 5 · Nucleic Acids | Diphenylamine, ammonium molybdate, ammoniacal AgNO₃, murexide + mystery nucleic acid |

- **Game-style levels** with stars. Students earn 3★ for correct results with no ruined tubes and no safety strikes.
- **Mistakes have consequences.** Slips are counted, the wrong step ruins a tube, and unsafe actions add safety strikes. Three strikes stop the experiment.
- **"How it works" lessons** for every test animate the chemical reaction. Each one unlocks after its test is completed.
- **Mystery substances:** students run the tests, record observations in the notebook and identify the unknown.
- **Teacher settings** unlock every level with a password. Only a hash of the password is stored.
- **8-bit music and sound effects** that students can turn on or off.
- Built for laptops and for phones and tablets in landscape. Progress is saved on the device.

## Use it

- **Play online:** https://xycreatives26.github.io/simkimika-biochem-lab/
- **Offline in a browser:** download [`dist/SimKimika.html`](dist/SimKimika.html) and open it. It works offline.
- **Android app:** see [`app/README.md`](app/README.md) for how to build the APK with Capacitor and Android Studio.

## Project layout

```
src/        source: JavaScript modules, style.css, icon.svg
build.py    joins src/ into one file -> dist/SimKimika.html (also copied to app/www/)
dist/       the ready-to-use single-file app
app/        Android app (Capacitor 8 wrapper around the same HTML)
assets/     embedded font (Space Grotesk, OFL) and the app icon + scripts that drew it
tests/      Playwright checks (full playthrough, layouts, lessons, password, sound...)
```

## Build and test

```bash
python3 build.py                        # rebuild dist/SimKimika.html
pip install playwright pillow && playwright install chromium
python3 tests/run2.py                   # plays every experiment and mystery to 3★
python3 tests/run3.py                   # layout checks on 6 screen sizes
```

## Credits

- **Author:** Joselito Christian Paulus Villanueva
- **Developer:** JCP Villanueva
- **Contact:** xycreatives@gmail.com
- Fonts: [Space Grotesk](https://github.com/floriankarsten/space-grotesk) and Fredoka (icon lettering), both under the SIL Open Font License 1.1.
- Android wrapper: [Capacitor](https://capacitorjs.com/) (MIT).

This is a learning aid. Always follow your instructor and your laboratory's safety rules in a real lab.
