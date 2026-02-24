require('dotenv').config();

const { Client, IntentsBitField, EmbedBuilder, ActivityType } = require('discord.js');

const token = process.env.TOKEN;

const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,
    ]
});

// =========================
// 🔵 STATUS ROTATION
// =========================
let status = [
    {
        name: 'Made By Cascada',
        type: ActivityType.Streaming,
    },
];

client.on('ready', (c) => {
    console.log(`${c.user.tag} is online ✅`);

    setInterval(() => {
        let random = Math.floor(Math.random() * status.length);
        client.user.setActivity(status[random]);
    }, 10000);
});

// =========================
// 🟢 MESSAGE CREATE (Prefix + Filter)
// =========================
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const prefix = "%";

    // =========================
    // 🔴 BANNED WORD FILTER
    // =========================
    const bannedWords = ['nigga', 'nigger', 'faggot', 'paki'];

    const normalized = message.content
        .toLowerCase()
        .replace(/[^a-z]/g, '');

    const containsBannedWord = bannedWords.some(word =>
        normalized.includes(word)
    );

    if (containsBannedWord) {
        try {
            await message.delete();
        } catch (err) {
            console.log("Couldn't delete message:", err);
        }

        return message.channel.send(
            `${message.author}, don't use racist or offensive language.`
        );
    }

    // =========================
    // 🟢 PREFIX COMMANDS
    // =========================
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    if (command === "payme") {
        const embed = new EmbedBuilder()
            .setTitle("Payment Methods")
            .setDescription("These are all the forms of payments we currently accept.")
            .setColor("Red")
            .addFields(
                { name: 'PayPal as friends and family', value: 'teodororamirezgarcia1991@gmail.com' },
            );

        return message.channel.send({ embeds: [embed] });
    }

    if (command === "basic") {
        return message.channel.send(`**Basic Form**

Vehicle :
Primary color :
Secondary color :
Paint texture :
Pearlescent :
Livery :
Wheel type :
Wheels color :
Headlight color :
Under glow :
Tire smoke color :
Window tint :
Plate :
Horn :`);
    }

    if (command === "custom") {
        return message.channel.send(`**Custom Form**

Vehicle :
Primary color :
Secondary color :
Trim color ( interior ) :
Accent color :
Paint texture :
Pearlescent :
Livery :
Wheel type :
Wheels color :
Headlight color :
Under glow :
Tire smoke color :
Window tint :
Plate :
Horn :`);
    }

    if (command === "mtu") {
        return message.channel.send(`**Mtu Form**

Vehicle :
Primary color : No Rgb or hex
Secondary color : No Rgb or hex
Trim color ( interior ) :
Accent color :
Pearlescent :
Livery :
Wheel type :
Wheels color :
Headlight color : Stock
Under glow :
Tire smoke color :
Window tint :
Plate :
Horn :`);
    }
});

// =========================
// 🔵 SLASH COMMANDS
// =========================
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isChatInputCommand()) return;

    try {
        if (interaction.commandName === 'payme') {
            const embed = new EmbedBuilder()
                .setTitle("Payment Methods")
                .setDescription("These are all the forms of payments we currently accept.")
                .setColor("Red")
                .addFields(
                    { name: 'PayPal as friends and family', value: 'teodororamirezgarcia1991@gmail.com' },
                );

            return await interaction.reply({ embeds: [embed] });
        }

        if (interaction.commandName === 'basic') {
            return await interaction.reply(`**Basic Form**

Vehicle :
Primary color :
Secondary color :
Paint texture :
Pearlescent :
Livery :
Wheel type :
Wheels color :
Headlight color :
Under glow :
Tire smoke color :
Window tint :
Plate :
Horn :`);
        }

        if (interaction.commandName === 'custom') {
            return await interaction.reply(`**Custom Form**

Vehicle :
Primary color :
Secondary color :
Trim color ( interior ) :
Accent color :
Paint texture :
Pearlescent :
Livery :
Wheel type :
Wheels color :
Headlight color :
Under glow :
Tire smoke color :
Window tint :
Plate :
Horn :`);
        }

        if (interaction.commandName === 'mtu') {
            return await interaction.reply(`**Mtu Form**

Vehicle :
Primary color : No Rgb or hex
Secondary color : No Rgb or hex
Trim color ( interior ) :
Accent color :
Pearlescent :
Livery :
Wheel type :
Wheels color :
Headlight color : Stock
Under glow :
Tire smoke color :
Window tint :
Plate :
Horn :`);
        }

    } catch (error) {
        console.error(error);

        if (!interaction.replied) {
            await interaction.reply({ content: "Something went wrong.", ephemeral: true });
        }
    }
});

client.login(token);
