<<<<<<< HEAD
export default {
  async fetch(request, env) {
    return new Response("AlertPlexiBot Worker placeholder.");
  }
};
=======
import { Telegraf } from "telegraf";

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => ctx.reply('Welcome to AlertPlexiBot! Use /help to see available commands.'));
bot.help((ctx) => ctx.reply('Commands:\n/start - Start\n/help - Help\n/status - Show status\n/confirm - Confirm receipt'));

bot.command('status', (ctx) => {
  ctx.reply('✅ All systems operational.');
});

bot.command('confirm', (ctx) => {
  ctx.reply('📩 Confirmation received. Thank you.');
});

bot.launch();
>>>>>>> a52bd76 (Initial commit with full auto-generated AlertPlexiBot worker)
