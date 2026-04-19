# PUBG Zone Bot v2

A simple Discord voice bot for PUBG match announcements.

At the moment, the bot can:
- join a voice channel
- play a local join audio file
- leave a voice channel
- play a local goodbye audio file

This repository is a small TypeScript base for a larger PUBG phase announcement bot.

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

## Audio Files

The bot currently expects these local files:

- `audio/bot_join.mp3`
- `audio/bot_leave.mp3`

## How To Run The Bot

1. Create a Discord application in the Discord Developer Portal.
2. Create a bot inside that application.
3. Copy the bot token.
4. Copy the application client ID.
5. Create or choose a Discord server for testing.
6. Copy the server guild ID.
7. Invite the bot to your Discord server.
8. Make sure the bot has permission to connect and speak in voice channels.
9. Create a local `.env` file from `.env.example`.
10. Fill in these values:

```env
DISCORD_BOT_TOKEN=your_bot_token_here
DISCORD_CLIENT_ID=your_application_client_id_here
DISCORD_GUILD_ID=your_test_guild_id_here
```

11. Install dependencies:

```bash
npm install
```

12. Start the bot in development mode:

```bash
npm run dev
```

13. Register slash commands for your Discord application.

Important:
This repository does not yet include a slash command deployment script, so commands must currently be registered separately.

14. Join a voice channel in your Discord server.
15. Run `/join`.
16. The bot should join the voice channel and play the join audio.
17. Run `/leave`.
18. The bot should play the goodbye audio and leave the channel.

## Build

```bash
npm run build
```

## Run Production Build

```bash
npm start
```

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
- Slash command deployment is not automated yet.

## Roadmap

- Add slash command deployment script
- Implement `/start`, `/pause`, `/resume`, `/reset`, `/status`
- Add PUBG match phase state machine
- Add timer-based phase transitions
- Add configurable map and phase presets
- Support multi-guild runtime sessions cleanly
- Improve logging and status output
