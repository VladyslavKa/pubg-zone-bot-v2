import dotenv from "dotenv";
import CommandsHandler from "./discord/command-handler";
import DiscordClientService from "./discord/client";

dotenv.config();

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

async function bootstrap() {
  getRequiredEnv("DISCORD_BOT_TOKEN");

  const discordClient = new DiscordClientService({
    commandHandler: new CommandsHandler(),
  });

  await discordClient.login();

  return discordClient;
}

// This is the async application entrypoint, so we start it explicitly
// and surface startup failures instead of leaving an unhandled promise.
void bootstrap().catch((error) => {
  console.error("[bootstrap] Failed to start bot:", error);
  process.exitCode = 1;
});
