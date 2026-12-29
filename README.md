# Ganimverse

The games and small experiments I have made, on one page: trailers at the top, doors that slide open below, and a page of details for each.

**https://ganimtron-10.is-a.dev/ganimverse/**

There is no build step and no library. A push to `master` puts the page up in about a minute.

| File | What it is |
|---|---|
| `games.js` | Every game: its texts, its colour, its link. Also who can play it, the rows, the archives and the order of the trailers at the top |
| `brain.js`, `brain/` | The small games inside Zor and Soft Spots, by topic, and their pictures. A tool writes them out of the two sites |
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
   | `art-480.webp`, `art-960.webp`, `art.webp`, `wide.webp` | 480 x 270, 960 x 540, 1280 x 720, up to 1920 x 1080 | The key picture, no words on it. The browser takes the smallest one that is enough |
   | `large.mp4` | 1920 x 1080 or 1280 x 720, H.264, no sound | 10 to 20 seconds of real play. It begins at the place of the key picture |
   | `small.mp4` | 960 x 540 | The same for the doors and for phones |
   | `large.av1.mp4`, `small.av1.mp4` | | The same in AV1, which is much lighter. Browsers that cannot read it take the other one |
   | `tall.webp`, `tall.mp4`, `tall.av1.mp4` | 740 x 1080, 592 x 864 | Only for a game at the top of the page: what phones show there |
   | `1.webp`, `2.webp` ... | 480 x 270 | One picture of each shot of the trailer |

2. Add an entry to `GAMES` in `games.js`. The comment at the top explains every line.
   - `with` says who can play it and how: alone, with friends, in a group, with bots. That puts it into the lists under "Who's playing?".
   - `film` is the list of seconds at which the shots of the trailer begin. Without it the page shows only the picture.
   - `at` is where the picture is most interesting, because a closed door shows only a strip of it.
   - `ratio` is the width of `title.svg` divided by its height.
3. Put its id into a row in `ROWS`, unless it already stands in the list that is open when somebody arrives (`OPEN`). For the top of the page also into `FEATURED`.
4. Add its link to the list for browsers without JavaScript in `index.html`.

The page never says how many games there are, so nothing else has to change.

A trailer out of your own recordings, two pieces of 3 and 2.5 seconds, and everything that is made from it:

```bash
cd games/ID
ffmpeg -ss 4 -t 3 -i play.webm -ss 21 -t 2.5 -i play.webm -filter_complex \
  "[0:v]scale=1920:1080,fps=30[a];[1:v]scale=1920:1080,fps=30[b];[a][b]concat=n=2:v=1[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart large.mp4
ffmpeg -i large.mp4 -vf scale=960:540 -c:v libx264 -preset slow -crf 25 -movflags +faststart small.mp4
for f in large small; do ffmpeg -i $f.mp4 -c:v libsvtav1 -preset 4 -crf 41 -movflags +faststart $f.av1.mp4; done
for w in 480 960; do ffmpeg -i art.webp -vf scale=$w:-1 -quality 78 art-$w.webp; done
```

Its line in `games.js` is then `film: [0, 3]`.

## Good to know

- `#ID` at the end of the address opens the details of a game, so every game has its own link. `#single-player`, `#with-friends`, `#in-a-group`, `#with-bots`, `#brain-games` and `#old-archives` lead to the lists.
- The first game of `FEATURED` also stands in `index.html`: its picture and its name are there before any program is.
- Only one trailer runs at a time. The round button at the top holds all of them, and the page remembers it.
- Trailers do not start for visitors who ask their system for less motion or less data. They see the pictures. On a slow line the small trailers replace the large ones.
- Arrow keys and Enter work everywhere, on a TV too.
- The font is [Archivo](https://github.com/Omnibus-Type/Archivo) under the SIL Open Font License, cut down to the weights and letters the page uses.
