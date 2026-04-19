export const messages = {
  join: {
    notInVoiceChannel: "Join a voice channel first.",
    botMemberUnavailable: "Could not retrieve the bot member for this server.",
    noConnectPermission: "I do not have permission to connect to this voice channel.",
    noSpeakPermission: "I do not have permission to speak in this voice channel.",
    playbackFailed: "I joined the channel, but could not play the audio.",
    success: (channelName: string) =>
      `Joined the channel: ${channelName} and said "hello".`,
  },
  leave: {
    notConnected: "I am not in a voice channel.",
    playbackFailed:
      "I left the voice channel, but could not play the goodbye audio.",
    success: "Leaving the voice channel.",
  },
};
