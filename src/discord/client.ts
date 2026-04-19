import { Client, Events, GatewayIntentBits } from "discord.js";
import type {
  BotCommand,
  CommandHandlerParams,
  ICommandHandler,
} from "../types";
import { BOT_COMMANDS } from "../types";
import DiscordVoiceService from "./voice";

const intents = [
  GatewayIntentBits.Guilds,
  GatewayIntentBits.GuildMessages,
  GatewayIntentBits.MessageContent,
  GatewayIntentBits.GuildVoiceStates,
];

type CommandRouteHandler = (params: CommandHandlerParams) => Promise<void> | void;
type CommandRoutes = Partial<Record<BotCommand, CommandRouteHandler>>;

export default class DiscordClientService {
  private readonly client: Client;
  private readonly commandHandler: ICommandHandler;
  private readonly voiceService: DiscordVoiceService;

  constructor({ commandHandler }: { commandHandler: ICommandHandler }) {
    this.commandHandler = commandHandler;
    this.voiceService = new DiscordVoiceService();
    this.client = new Client({ intents });

    this.attachEventHandlers();
  }

  async login() {
    return this.client.login(process.env.DISCORD_BOT_TOKEN);
  }

  private attachEventHandlers() {
    this.client.once(Events.ClientReady, () => {
      console.log(`Logged in as ${this.client.user?.tag}`);
    });

    this.client.on(Events.InteractionCreate, async (interaction) => {
      if (!interaction.isChatInputCommand() || !interaction.inCachedGuild()) {
        return;
      }

      await this.handleCommand({
        interaction,
        voiceService: this.voiceService,
      });
    });
  }

  private async handleCommand(params: CommandHandlerParams): Promise<void> {
    // Keep command dispatch data-driven so adding a new command is a small local change.
    const handlers: CommandRoutes = {
      [BOT_COMMANDS.Join]: (commandParams) => this.commandHandler.onJoin(commandParams),
      [BOT_COMMANDS.Leave]: (commandParams) => this.commandHandler.onLeave(commandParams),
    };

    const handler = handlers[params.interaction.commandName as BotCommand];

    if (!handler) {
      return;
    }

    await handler(params);
  }
}
