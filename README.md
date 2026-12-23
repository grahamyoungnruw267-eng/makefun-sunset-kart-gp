[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/grahamyoungnruw267-eng/makefun-sunset-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/grahamyoungnruw267-eng/makefun-sunset-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

# Sunset Kart GP

An original single-file offline pseudo-3D kart racer for the desktop browser.

Race 7 AI rivals over 3 laps at sunset: 8-kart starting grid, countdown,
lap counter with best lap, live race position with pass toasts, final-lap
banner, minimap with every kart on it, item boxes (boost / star / shield),
drift sparks, speed lines, synthesized engine and item sounds, pause screen,
and confetti at the finish.

## Play

Open `game/index.html` in a desktop browser. No network requests and no
libraries: everything is in the one file.

- Gas: Up arrow or W (or hold the mouse)
- Brake: Down arrow or S
- Steer: Left / Right arrows or A / D (or move the mouse)
- Use item: Space
- Pause: P or Esc
- Sound on/off: M
- Restart: R

## Layout

- `game/index.html` — the whole game
- `screenshots/` — real renders of the game running
- `main.ts` — hands the game and screenshots in with a dossier
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged

Entry for the make.fun bounty "Make the best kart racer game":
https://make.fun/bounty/best-kart-racer-game-20261222-1600
