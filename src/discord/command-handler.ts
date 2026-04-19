import { VoiceConnectionStatus } from "@discordjs/voice";
import type {
  CachedCommandInteraction,
  CommandHandlerParams,
  ICommandHandler,
} from "../types";
import { messages } from "./messages";

class CommandsHandler implements ICommandHandler {
  async onJoin({
    interaction,
    voiceService,
  }: CommandHandlerParams): Promise<void> {
    const { guild, member } = interaction;
    const voiceChannel = member.voice.channel;

    if (!voiceChannel) {
      await this.replyEphemeral(interaction, messages.join.notInVoiceChannel);
      return;
    }

    const botMember = guild.members.me;

    if (!botMember) {
      await this.replyEphemeral(interaction, messages.join.botMemberUnavailable);
      return;
    }

    const permissions = voiceChannel.permissionsFor(botMember);

    if (!permissions?.has("Connect")) {
      await this.replyEphemeral(interaction, messages.join.noConnectPermission);
      return;
    }

    if (!permissions.has("Speak")) {
      await this.replyEphemeral(interaction, messages.join.noSpeakPermission);
      return;
    }

    await interaction.deferReply({ ephemeral: true });

    const connection = voiceService.join({
      channelId: voiceChannel.id,
      guildId: guild.id,
      adapterCreator: guild.voiceAdapterCreator,
      selfDeaf: false,
      selfMute: false,
    });

    try {
      await voiceService.playJoinSound({ connection });
    } catch (error) {
      console.error("[voice] playback failed:", error);

      await interaction.editReply({
        content: messages.join.playbackFailed,
      });
      return;
    }

    await interaction.editReply({
      content: messages.join.success(voiceChannel.name),
    });
  }

  onStart() {
    console.log("start command");
  }

  async onLeave({
    interaction,
    voiceService,
  }: CommandHandlerParams): Promise<void> {
    const connection = voiceService.getConnection(interaction.guild.id);

    if (
      !connection ||
      connection.state.status === VoiceConnectionStatus.Destroyed
    ) {
      await this.replyEphemeral(interaction, messages.leave.notConnected);
      return;
    }

    await interaction.deferReply({ ephemeral: true });

    try {
      await voiceService.playLeaveSound({ connection });
    } catch (error) {
      console.error("[voice] playback failed:", error);

      connection.destroy();

      await interaction.editReply({
        content: messages.leave.playbackFailed,
      });
      return;
    }

    connection.destroy();

    await interaction.editReply({
      content: messages.leave.success,
    });
  }

  private async replyEphemeral(
    interaction: CachedCommandInteraction,
    content: string,
  ): Promise<void> {
    await interaction.reply({
      content,
      ephemeral: true,
    });
  }
}

export default CommandsHandler;
