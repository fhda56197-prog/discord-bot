const { Client, GatewayIntentBits } = require("discord.js");
const express = require("express");
const app = express();

// ======= Web Server صغير لمنع توقف Render =======
app.get("/", (req, res) => res.send("Bot is online!"));
app.listen(process.env.PORT || 3000, () => console.log("Web server is running"));

// ======= إعداد البوت =======
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// ======= حدث تسجيل الدخول =======
client.on("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// ======= أحداث الرسائل =======
client.on("messageCreate", (message) => {
  if (message.author.bot) return; // تجاهل رسائل البوت نفسه
  if (message.content === "!ping") message.reply("Pong! 🏓");
  // يمكنك إضافة أوامر أخرى هنا بسهولة
});

// ======= تسجيل الدخول باستخدام Environment Variable =======
client.login(process.env.TOKEN); // ضع TOKEN في Environment Variable
