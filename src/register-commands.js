require('dotenv').config();

const { REST, Routes } = require('discord.js');

const token = process.env.TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

const commands = [
  {
    name: 'payme',
    description: 'Sends all the payment methods we accept.',
  },

  {
    name: 'test',
    description: 'This command is used as a testing command.',
  },

  {
  name: 'basic',
  description: 'Sends the basic form.',
  },

  {
  name: 'custom',
  description: 'Sends the custom form.',
  },

  {
  name: 'mtu',
  description: 'Sends the mtu form.',
  },
];

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
  try {
    console.log('Registering slash commands...');

    await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands }
    );

    console.log('Slash commands have been registered successfully!');
  } catch (error) {
    console.error('There was an error:', error);
  }
})();
