# PUBG Zone Bot v2

A simple Discord voice bot for PUBG match announcements.

At the moment, the bot can:
- join a voice channel
- play a local join audio file
- leave a voice channel
- play a local goodbye audio file

This repository is intentionally small and pragmatic. The current focus is a clean base for voice playback and future PUBG phase automation.

## Stack

- Node.js
- TypeScript
- discord.js
- @discordjs/voice
- ffmpeg-static
- @discordjs/opus

## Current Commands

- `/join`
- `/leave`

## Requirements

- Node.js 22+
- A Discord bot application
- Local audio files inside the `audio/` folder

## Environment Variables

Create a local `.env` file from `.env.example`.

Required variables:

```env
DISCORD_BOT_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_application_client_id_here
DISCORD_GUILD_ID=your_test_guild_id_here
```

## Install

```bash
npm install
```

## Run In Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Run Production Build

```bash
npm start
```

## Audio Files

The bot currently expects local audio files in the `audio/` folder.

Current files used by the code:

- `audio/bot_join.mp3`
- `audio/bot_leave.mp3`

## Important Note About Commands

This repository currently contains command handling logic, but it does not yet include a command deployment script for registering slash commands with Discord.

Before the bot can be used on a server, slash commands must be registered separately.

## Project Structure

```txt
src/
  index.ts
  types.ts
  discord/
    client.ts
    command-handler.ts
    messages.ts
    voice.ts
```

## Current Limitations

- The bot is currently focused on a basic single-flow voice setup.
- Multi-guild playback orchestration is not implemented yet.
- PUBG phase automation is not implemented yet.
- `/start` exists only as a planned command and is not implemented.

## Roadmap

- Add slash command deployment script
- Implement `/start`, `/pause`, `/resume`, `/reset`, `/status`
- Add PUBG match phase state machine
- Add timer-based phase transitions
- Add configurable map and phase presets
- Support multi-guild runtime sessions cleanly
- Improve logging and status output

## Publishing Note

Do not commit your real `.env` file.

If a real Discord bot token was ever exposed locally or pushed anywhere, rotate it immediately in the Discord Developer Portal.
