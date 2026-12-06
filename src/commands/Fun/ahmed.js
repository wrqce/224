
import { SlashCommandBuilder, MessageFlags } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ahmed')
    .setDescription('Send Ahmed picture'),

  category: 'Fun',

  async execute(interaction) {
    await interaction.reply({
      content: 'https://i.imgur.com/POauN35.png',
      flags: MessageFlags.Ephemeral,
    });
  },
};
