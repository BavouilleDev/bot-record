import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";
import { joinVoiceChannel } from "@discordjs/voice";

const VOICE_CHANNEL_ID = process.env.VOICE_CHANNEL_ID ?? "1155542730504679536";

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates],
});

client.once("ready", async () => {
  console.log(`Connecté en tant que ${client.user.tag}`);

  const channel = await client.channels.fetch(VOICE_CHANNEL_ID).catch(() => null);

  if (!channel?.isVoiceBased()) {
    console.error(
      `Salon vocal introuvable ou inaccessible (ID: ${VOICE_CHANNEL_ID}). Vérifie l'ID et que le bot est sur le serveur.`,
    );
    return;
  }

  joinVoiceChannel({
    channelId: channel.id,
    guildId: channel.guild.id,
    adapterCreator: channel.guild.voiceAdapterCreator,
    selfMute: true,
    selfDeaf: true,
  });

  console.log(`Rejoint #${channel.name} (sourdine + micro coupé)`);
});

const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error("Variable DISCORD_TOKEN manquante. Copie .env.example vers .env et remplis le token.");
  process.exit(1);
}

client.login(token);
