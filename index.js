const Anthropic = require("@anthropic-ai/sdk");
const cron = require("node-cron");
const fs = require("fs");
const path = require("path");

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const logFile = path.join(__dirname, "messages.log");

async function generateGoodMorningMessage() {
  try {
    console.log(`[${new Date().toISOString()}] Generating good morning message...`);

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 150,
      messages: [
        {
          role: "user",
          content:
            "Generate a warm, uplifting good morning message for someone starting their day. Keep it concise (2-3 sentences).",
        },
      ],
    });

    const messageText =
      message.content[0].type === "text" ? message.content[0].text : "";

    const timestamp = new Date().toLocaleString();
    const logEntry = `\n[${timestamp}]\n${messageText}\n${"=".repeat(60)}`;

    console.log("\n" + messageText);
    console.log(`\nLogged to ${logFile}`);

    fs.appendFileSync(logFile, logEntry);
  } catch (error) {
    console.error("Error generating message:", error);
  }
}

// Schedule the task to run every day at 6:00 AM
const task = cron.schedule("0 6 * * *", () => {
  generateGoodMorningMessage();
});

console.log("Daily 6 AM routine started. Waiting for 6 AM...");
console.log("Messages will be logged to: messages.log");

// Generate a message immediately when starting (for testing)
console.log(
  "\nGenerating initial message to test (in production, wait for 6 AM)...\n"
);
generateGoodMorningMessage();
