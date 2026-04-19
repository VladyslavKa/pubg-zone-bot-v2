import fs from "fs";
import path from "path";
import { FFmpeg } from "prism-media";
import {
  joinVoiceChannel,
  createAudioPlayer,
  createAudioResource,
  AudioPlayer,
  AudioPlayerStatus,
  DiscordGatewayAdapterCreator,
  entersState,
  getVoiceConnection,
  StreamType,
  VoiceConnection,
  VoiceConnectionStatus,
} from "@discordjs/voice";

type JoinParams = {
  channelId: string;
  guildId: string;
  adapterCreator: DiscordGatewayAdapterCreator;
  selfDeaf?: boolean;
  selfMute?: boolean;
};

export default class DiscordVoiceService {
  private player: AudioPlayer;

  constructor() {
    this.player = createAudioPlayer();
    this.attachPlayerListeners();
  }

  join({
    channelId,
    guildId,
    adapterCreator,
    selfDeaf,
    selfMute,
  }: JoinParams): VoiceConnection {
    const connection = joinVoiceChannel({
      channelId,
      guildId,
      adapterCreator,
      selfDeaf,
      selfMute,
    });

    this.attachConnectionListeners(connection, guildId);

    console.log(`[voice] join requested guild=${guildId} channel=${channelId}`);

    return connection;
  }

  getConnection(guildId: string): VoiceConnection | null {
    const connection = getVoiceConnection(guildId);

    if (!connection || connection.state.status === VoiceConnectionStatus.Destroyed) {
      return null;
    }

    return connection;
  }

  async playFile({
    connection,
    fileName,
  }: {
    connection: VoiceConnection;
    fileName: string;
  }) {
    const filePath = this.getAudioPath(fileName);
    // Discord voice expects an audio stream, not a raw mp3 file path,
    // so we transcode the local file into 48 kHz stereo PCM first.
    const resource = createAudioResource(this.createPcmStream(filePath), {
      inputType: StreamType.Raw,
    });

    // Wait until the voice connection is fully ready before sending audio.
    await entersState(connection, VoiceConnectionStatus.Ready, 15_000);

    connection.subscribe(this.player);
    this.player.play(resource);

    // Wait for playback to actually start, then wait for it to finish
    // so callers can safely continue with the next step afterwards.
    await entersState(this.player, AudioPlayerStatus.Playing, 5_000);
    await entersState(this.player, AudioPlayerStatus.Idle, 30_000);
  }

  playJoinSound({ connection }: { connection: VoiceConnection }) {
    return this.playFile({ connection, fileName: "bot_join.mp3" });
  }

  playLeaveSound({ connection }: { connection: VoiceConnection }) {
    return this.playFile({ connection, fileName: "bot_leave.mp3" });
  }

  private getAudioPath(fileName: string) {
    const filePath = path.join(process.cwd(), "audio", fileName);

    if (!fs.existsSync(filePath)) {
      throw new Error(`Audio file not found: ${filePath}`);
    }

    return filePath;
  }

  private createPcmStream(filePath: string) {
    // FFmpeg decodes the mp3 into raw PCM, which @discordjs/voice
    // can then encode and send to Discord through the Opus pipeline.
    return fs.createReadStream(filePath).pipe(
      new FFmpeg({
        args: [
          "-analyzeduration",
          "0",
          "-loglevel",
          "0",
          "-i",
          "pipe:0",
          "-f",
          "s16le",
          "-ar",
          "48000",
          "-ac",
          "2",
        ],
      }),
    );
  }

  private attachPlayerListeners() {
    this.player.on("stateChange", (oldState, newState) => {
      console.log(`[player] ${oldState.status} -> ${newState.status}`);
    });

    this.player.on("error", (error) => {
      console.error("[player] error:", error);
    });
  }

  private attachConnectionListeners(
    connection: VoiceConnection,
    guildId: string,
  ) {
    connection.on("stateChange", (oldState, newState) => {
      console.log(`[voice] ${guildId} ${oldState.status} -> ${newState.status}`);
    });

    connection.on("error", (error) => {
      console.error("[voice] connection error:", error);
    });
  }
}
