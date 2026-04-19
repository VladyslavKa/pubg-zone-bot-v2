import type { ChatInputCommandInteraction } from "discord.js";
import type DiscordVoiceService from "./discord/voice";

export type CachedCommandInteraction = ChatInputCommandInteraction<"cached">;

export type CommandHandlerParams = {
  interaction: CachedCommandInteraction;
  voiceService: DiscordVoiceService;
};

export interface ICommandHandler {
  onJoin(params: CommandHandlerParams): Promise<void>;
  onStart(): void;
  onLeave(params: CommandHandlerParams): Promise<void>;
}

export const BOT_COMMANDS = {
  Join: "join",
  Leave: "leave",
  Start: "start",
} as const;

// Derive the union from BOT_COMMANDS so command values stay defined in one place.
export type BotCommand = (typeof BOT_COMMANDS)[keyof typeof BOT_COMMANDS];
