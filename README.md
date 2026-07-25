# bd_loading

A modern, fully configurable FiveM loading screen with a music player, image/video backgrounds, theme colors, store & Discord links, and automatic shutdown once the player is fully loaded in.

Works with **any framework** - Qbox, QBCore, ESX, standalone, etc.  
Also compatible with the **new Enhanced FiveM client**.

![bd_loading preview](web/dist/preview.png)

---

## Features

- **Custom branding** - logo, description, store link, and Discord link
- **Theme color** - set your accent color via hex or RGB
- **Background media** - image or video backgrounds from a direct URL
- **Music player** - random track on connect, play/pause, next/previous, volume slider
- **Spotify-style back button** - restarts the current track if past 20 seconds, otherwise goes to the previous song
- **Per-player volume** - volume preference is saved locally per player
- **Live loading progress** - real-time progress bar driven by FiveM load events
- **Smart shutdown** - waits for the player to fully load before closing the loading screen
- **Busy spinner hidden** - disables the default FiveM busy spinner automatically
- **Responsive UI** - vw-based layout that scales across resolutions
- **Enhanced FiveM compatible** - tested and working on the new Enhanced FiveM client

---

## Preview

Configure everything from a single `shared/config.lua` file.

---

## Installation

1. Download or clone this repository into your server's `resources` folder.

2. Rename the folder to `bd_loading` (or your preferred resource name).

3. Add this to your `server.cfg` **near the top** so it loads early:

```cfg
ensure bd_loading
```

4. Open `shared/config.lua` and configure your server details.

5. Restart your server.

---

## Configuration

All settings live in `shared/config.lua`:

```lua
config = {
    logo = 'https://your-cdn.com/logo.png',
    description = 'Welcome to our server. Read the rules and have fun!',
    store = 'https://your-store.tebex.io/',
    discord = 'https://discord.gg/your-invite',
    color = '#8f76ff', -- or '143, 118, 255'

    background = {
        link = 'https://your-cdn.com/background.mp4',
        -- type = 'video', -- optional: 'video' or 'image' (auto-detected from the URL)
    },

    music = {
        {
            title = 'Track Name',
            artist = 'Artist Name',
            link = 'https://your-cdn.com/track.mp3',
        },
        {
            title = 'Another Track',
            artist = 'Another Artist',
            link = 'https://your-cdn.com/track2.mp3',
        },
    },

    loading = {
        minimumMs = 8000,      -- minimum time the loading screen is visible
        shutdownDelayMs = 3000,  -- extra delay after everything is loaded
    },
}
```

### Logo

- Accepts any direct image URL: `.png`, `.webp`, `.jpg`, `.jpeg`, `.gif`, `.svg`, etc.
- Displayed at 60×60 and scaled with `object-fit: contain`.

### Background

Supports **images** or **videos** from a direct URL.

| Type | Supported formats |
|------|-------------------|
| Image | `png`, `webp`, `jpg`, `jpeg`, `gif`, `svg`, `bmp`, `avif` |
| Video | `mp4`, `webm`, `mov`, `ogg`, `m4v`, `avi`, `mkv` |

- **16:9 resolutions** (e.g. 1920×1080, 2560×1440) fit perfectly without stretching.
- Other aspect ratios will stretch to fill the screen.
- `1920×1080` is recommended for the best results.

The `type` field is optional - it is auto-detected from the file extension.

### Color

Set your server's accent color in two ways:

```lua
color = '#8f76ff'
```

```lua
color = '143, 118, 255'
```

This updates buttons, progress bar, volume slider, track icon, and the background overlay tint.

### Music

- Add as many tracks as you want in the `music` table.
- One track is picked **at random** when a player connects.
- Links must be **direct URLs** to audio files (`.mp3`, `.wav`, `.ogg`, etc.).
- Host files on a CDN such as FiveManage, GitHub raw, or your own server.

### Loading timing

| Option | Description |
|--------|-------------|
| `minimumMs` | Minimum time the loading screen stays visible |
| `shutdownDelayMs` | Extra wait after the game is fully loaded before the screen closes |

Increase these values if players are still loading in when the screen disappears.

---

## Music controls

| Control | Action |
|---------|--------|
| **Play / Pause** | Toggle playback |
| **Next** | Skip to the next track |
| **Back** | If the song is past 20 seconds, restart it. Otherwise, go to the previous track |
| **Volume** | Drag the slider - saved per player for future connections |

---

## Store & Discord buttons

Both buttons open in the player's browser using FiveM's native `openUrl` handler.

Make sure your URLs are full links starting with `https://`.

---

## Project structure

```
bd_loading/
├── client/           # Loading screen shutdown logic
├── server/           # Handover data & busy spinner convar
├── shared/
│   └── config.lua    # Main configuration file
├── web/
│   └── dist/         # Pre-built UI (used by FiveM)
└── fxmanifest.lua
```

---

## Requirements

- FiveM server (Cerulean+)
- Compatible with standard and **Enhanced** FiveM clients

---

## Credits

- **Author:** noah / BinaryDev
- UI built with [React](https://react.dev/) + [Vite](https://vite.dev/)

---

## Support

For issues or suggestions, open a GitHub issue or reach out via Discord.

**Store:** [bd-shop.tebex.io](https://bd-shop.tebex.io/)  
**Discord:** [discord.gg/fvCfx8fX2Z](https://discord.gg/fvCfx8fX2Z)
