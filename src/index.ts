import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
});

(async () => { 
  app.event("member_joined_channel", async ({ event, say}) => {
    if (event.channel === process.env.CHANEL_ID) {
    await say(`Hi <@${event.user}>! Hope you will have a great time here! :tada: Check out this link to get to iboos GitHub : https://github.com/iboobey`);
    }
  });
  await app.start(process.env.PORT || 3000);

  app.logger.info("i-boot is running!");
})();