const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const TOKEN = "MTQ3NDMzNTU0NzI2NTkwODgyOQ.G8tW5x.8YvoWx3fcvOzBlHb32YE_tlxEs5EQDMwQyeCYA"; // 🔴 اینجا توکن خودتو بزار

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.content === "!stafflist") {

        const color = 0xff0000; // رنگ قرمز مثل عکس

        // 1
        const embed1 = new EmbedBuilder()
            .setColor(color)
            .setTitle("**Server Management Team**")
            .setDescription(`**☆ Wild City RolePlay ☆**

<:owner:1452762783102931127> **Owner**

JAViD_KiNG

<:founder:1452762767806300260> **Founder**

SOHEIL

<:manager:1452762743923933274> **SA-MP Manager**

RezaSh`);

        // 2
        const embed2 = new EmbedBuilder()
            .setColor("#333333")
            .setTitle("**<:trialmoderator:1452761119658869037> Discord Staff Team**")
            .setDescription(`**☆ Wild City RolePlay ☆**

<a:emoji_180:1209608144632684596> **Discord Manager**

RezaSh

<:developer:1452760994957885571> **Discord Developer**

Taha

<:moderator:1452761133751730437> **Discord Moderator**
 	
Mahdix

<:trialmoderator:1452761119658869037> **Discord Admin**

[Mehdi]
AmirMahdy
Hosein_Star
SaRLaK
JeFFeRsoN`);

        // 3
        const embed3 = new EmbedBuilder()
            .setColor("#66cdaa")
            .setTitle("<:admin:1452761047621701682> Server Admin's Team")
            .setDescription(`**☆ Wild City RolePlay ☆**

**• <:headadmins:1452766665451241563> Head Of Admins〔RezaSh & Kurosh_G80〕•**

<:supervisor:1452761063790481498> **Supervisor**

Ehsan
Taha
Kurosh_G80

**⋆ General Admin ⋆**

-

**⋆ Head Admin ⋆**

-

**⋆ Lead Admin ⋆**

Mhmmd_2026
Silver

**⋆ Pro Admin ⋆**

MaHDiX
MATiN__KiNG
ERiCK

**⋆ Main Admin ⋆**

Rouzbeh
Iman_Moazamii
AmirMahdy
[Shayan]

**⋆ Trial Admin ⋆**

Matrix`);

        // 4
        const embed4 = new EmbedBuilder()
            .setColor("#088da5")
            .setTitle("**<:helper:1452761031096008765> Server Helper's Team**")
            .setDescription(`**☆ Wild City RolePlay ☆**

**• <:headhelper:1452766504662863942> Head Of Helpers〔Taha & Silver〕•**

**⋆ Lead Helper ⋆**

-

**⋆ Pro Helper ⋆**

Sarlak
ALcapone

**⋆ Main Helper ⋆**

Jefferson
[Mehdi]

**⋆ Trial Helper ⋆**

Denji
Rich_Huncho
RiP[Amir]
Active
Paproun
_AHMAD_
Hosein_Star`);

        // 5
        const embed5 = new EmbedBuilder()
            .setColor("#daa520")
            .setTitle("**<:leader:1452761010447585300> Special Factions**")
            .setDescription(`**☆ Wild City RolePlay ☆**

**• Head Of Leader〔RezaSh〕•**

**Hitman Leader:** Gholam

**Mayor:** Coming Soon... `);

        // 6
        const embed6 = new EmbedBuilder()
            .setColor("#003366")
            .setTitle("**<:leader:1452761010447585300> Cop Factions**")
            .setDescription(`**☆ Wild City RolePlay ☆**

• Head Of Leader〔Kurosh80〕•

**LsPd Leader:** -

**National Guard Leader:** Titup

**F.B.I Leader:** Mo_Bi_Na`);

        // 7
        const embed7 = new EmbedBuilder()
            .setColor("#ccff00")
            .setTitle("**<:leader:1452761010447585300> Govermental Factions**")
            .setDescription(`**☆ Wild City RolePlay ☆**

• Head Of Leader〔Mahdix〕•

**Medic Leader:** [Am0363]

**Mechanic Leader:** AliKhan_Vmking

**Taxi Leader:** Rich_Huncho

**News Reporter Leader:** Silver

**Licenser Leader:** Head Of Helpers`);

        // 8
        const embed8 = new EmbedBuilder()
            .setColor("#008000")
            .setTitle("**<:leader:1452761010447585300> Mafia Factions**")
            .setDescription(`**☆ Wild City RolePlay ☆**

• Head Of Leader〔Rouzbeh〕•

**Grove Street Leader:** Broke

**Ballas Gang Leader:** MR_Zodiac

**Los Santos Vagos Leader:** _General_

**Varios Los Aztecas Leader:** A_mir`);

        // 9
        const embed9 = new EmbedBuilder()
            .setColor("#800080")
            .setDescription(`**Writer:** Taha
Last Update: 1404/12/01`);

        await message.channel.send({ embeds: [embed1] });
        await message.channel.send({ embeds: [embed2] });
        await message.channel.send({ embeds: [embed3] });
        await message.channel.send({ embeds: [embed4] });
        await message.channel.send({ embeds: [embed5] });
        await message.channel.send({ embeds: [embed6] });
        await message.channel.send({ embeds: [embed7] });
        await message.channel.send({ embeds: [embed8] });
        await message.channel.send({ embeds: [embed9] });
    }
});

client.login(TOKEN);