# Ganimverse

The games I have made, on one page: a trailer at the top, rows of games below, and a page of details for each.

**https://ganimtron-10.is-a.dev/ganimverse/**

There is no build step and no library. A push to `master` puts the page up in about a minute.

| File | What it is |
|---|---|
| `games.js` | Every game: its texts, its colour, its link. Also the rows and the order of the trailers at the top |
| `app.js` | What the page does |
| `style.css` | What it looks like |
| `games/ID/` | Pictures and trailer of a game |
| `space-explorer/` | A game that lives here |
| `strafi/` | An old copy of StraFi. Old links still go there |

## Try it

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

## Add a game

1. Make a folder `games/ID/` with these files:

   | File | Size | |
   |---|---|---|
   | `title.svg` | any | The name of the game in its own lettering, as outlines |
   | `art.webp` | 1280 x 720 | The key picture. No words on it |
   | `wide.webp` | up to 1920 x 1080 | The same picture, larger |
   | `trailer.mp4` | 1280 x 720, H.264, no sound | 10 to 20 seconds of real play. It begins at the place of the key picture |
   | `trailer-hd.mp4` | 1920 x 1080, H.264 | For large screens. Only when the film is that large, with `hd: true` in `games.js` |
   | `1.webp`, `2.webp` ... | 640 x 360 | One picture of each shot of the trailer |

2. Add an entry to `GAMES` in `games.js`. The comment at the top explains every line.
   - `ratio` is the width of `title.svg` divided by its height.
   - `film` is the list of seconds at which the shots of the trailer begin. Without it the page shows only the picture.
   - `at` is where the picture is most interesting, because a closed door shows only a strip of it.
3. Put its id into a row in `ROWS`. For the top of the page also into `FEATURED`.
4. Add its link to the list for browsers without JavaScript in `index.html`, and change the number of games there.

A trailer out of your own recordings, two pieces of 3 and 2.5 seconds:

```bash
ffmpeg -ss 4 -t 3 -i play.webm -ss 21 -t 2.5 -i play.webm -filter_complex \
  "[0:v]scale=1280:720,fps=30[a];[1:v]scale=1280:720,fps=30[b];[a][b]concat=n=2:v=1[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart games/ID/trailer.mp4
```

Its line in `games.js` is then `film: [0, 3]`.

## Good to know

- `#ID` at the end of the address opens the details of a game, so every game has its own link.
- Only one trailer runs at a time. The round button at the top holds all of them, and the page remembers it.
- Trailers do not start for visitors who ask their system for less motion or less data. They see the pictures.
- Arrow keys and Enter work everywhere, on a TV too.
- The font is [Archivo](https://github.com/Omnibus-Type/Archivo) under the SIL Open Font License.
