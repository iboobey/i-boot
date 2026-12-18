import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const botToken = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!botToken || !signingSecret) {
    throw new Error("SLACK_BOT_TOKEN and SLACK_SIGNING_SECRET must be set in the environment variables.");
}

const channelId = (process.env.CHANNEL_ID ?? process.env.CHANEL_ID)?.trim();
const app = new App({
  token: botToken,
  signingSecret,
});

const secretCodeword = process.env.SECRET_CODEWORD?.trim().toLowerCase();
const codewordResponse = process.env.CODEWORD_RESPONSE ?? "You are right! Everybody's heart has a place for Manisa!";


(async () => { 
  app.event("member_joined_channel", async ({ event, say}) => {
    if (event.channel === channelId) {
    await say(`Hi <@${event.user}>! Hope you will have a great time here! :tada: Check out this link to get to iboo's GitHub : https://github.com/iboobey`);
    }
  });
if (secretCodeword) {   
  app.message(async ({ message, say }) => {
    if (!("text" in message) ||typeof message.text !== "string") {
      return;
    }

   const textWithoutMention = message.text
  .replace(/<@[^>]+>/g, "")
  .trim()
  .toLowerCase();

if (textWithoutMention === secretCodeword) {
      await say(codewordResponse);
    }
  });
} else {
    app.logger.warn("SECRET_CODEWORD is not set. Codeword listener is disabled.");
}

app.command("/i-boot", async ({ ack }) => {
  await ack({
    response_type: "in_channel",
    text: "i-boot is online. Today's wisdom: You can't buy happiness, but you can buy Turkish foods all of the time, and that's pretty much the same thing.",
  });
});







  await app.start(process.env.PORT || 3000);

  app.logger.info("i-boot is running!");
})();