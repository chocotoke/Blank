# Daily 6 AM Hello Routine

A Node.js application that sends a warm good morning message every day at 6 AM using Claude Haiku 4.5.

## Features

- Automatically generates a unique good morning message at 6 AM daily
- Uses Claude Haiku 4.5 (fastest and most compact model)
- Logs all messages to `messages.log` for history
- Lightweight and efficient

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

3. **Start the routine:**
   ```bash
   npm start
   ```

The application will:
- Start listening for 6 AM (UTC timezone)
- Generate an initial test message when started
- Generate a message at 6 AM every day
- Log all messages to `messages.log`

## Development

For automatic reloading during development:
```bash
npm run dev
```

## How It Works

- Uses `node-cron` to schedule tasks at 6:00 AM daily
- Calls the Anthropic API with the Haiku 4.5 model
- Stores messages in `messages.log` for easy reference
- Keeps the process running to handle scheduled tasks

## Notes

- The scheduler uses UTC timezone by default (adjust cron expression if needed)
- Requires a valid Anthropic API key
- Must keep the process running for scheduled messages (use PM2 or similar in production)
