
# Fortify Developer Guide

This guide is used to help unify the Fortify production documentation.
It includes information that help developers to quickly get started with our products and tools.

The site was built with [MkDocs](https://www.mkdocs.org/) and the styling was applied using [MkDocs  material](https://squidfunk.github.io/mkdocs-material/)

## Requirements
- python 3.11+
- pip 22.3.1+

## Download the repository

```
git clone git@github.com:techtimefly/fortify-dev-guide.git
```

## (Optional) Python Virtual Enviroment
It's recommended to create a python virtual environment in order to avoid conflicting with global python packages on the system

```
python -m pip install -U virtualenv

# navigate into the project folder and create the virtual environment

python -m virtualenv .env

# activate the virtual env on Windows

.env\Scripts\activate

# activate the virtual env on Linux/macOS
source .env/bin/activate

```
## Installing
```
python -m pip install -r requirements.txt
```

## Running the application

```
python -m mkdocs serve
```

By default the application will be served on port 8000 and will be accessible at http://localhost:8000


## Running in production

The following syntax specifies the IP address, port, and disables live reloading

```
python -m mkdocs serve -a ip:port --no-livereload
```

## Slide Presentations
Interactive playback slide decks are built with **Presentation Studio** (read-only playback exports). Keep your editable project/ZIP backed up outside this repo, and commit only the **playback** export.

### Updating an Existing Deck
1. Edit your project in **Presentation Studio** and export the **playback** bundle (`index.html` and `presentation.json`).
2. Overwrite the files in `docs/assets/presentations/<deck-name>/`.
3. Commit and push—no Markdown or `mkdocs.yml` changes are required.

### Adding a New Deck
1. Export the **playback** bundle (`index.html` and `presentation.json`) into `docs/assets/presentations/<deck-name>/`.
2. Create a wrapper Markdown page in `docs/presentations/<deck-name>.md`:
   ```markdown
   # Deck Title

   [:material-fullscreen: Open Full-Screen Deck](../assets/presentations/<deck-name>/index.html){.md-button .md-button--primary target="_blank"}

   <iframe class="slide-deck" src="../../assets/presentations/<deck-name>/index.html" title="Deck Title" loading="lazy" allowfullscreen></iframe>
   ```
3. Add the card to `docs/presentations/index.md` and register the page under `Presentations` in `mkdocs.yml`.

## Adding Videos from Youtube

Youtube videos can be embedded within an iframe with the class of "vid"

Add a single video. 
Add the video ID after `/embed/`

```html
<iframe class="vid" src="https://www.youtube.com/embed/VIDEO_ID" allowfullscreen></iframe>
```
Add multiple videos to an unamed playlist
After `playlist` add the video ids

```html
<iframe class="vid" src="https://www.youtube.com/embed/VIDEO_ID?playlist=vidID_1,vidID_2,vidID_3" allowfullscreen></iframe>
```