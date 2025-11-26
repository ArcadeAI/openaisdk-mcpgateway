# OpenAI Agents SDK + Arcade MCP Gateway

Email follow-up checker that analyzes your Gmail inbox and identifies emails needing attention.

## Prerequisites

1. [OpenAI API Key](https://platform.openai.com/api-keys)
2. [Arcade API Key](https://arcade.dev/dashboard)
3. [Create an MCP Gateway](https://arcade.dev/dashboard/gateways) with Gmail tools

## Setup

```bash
npm install
```

Create `.env`:

```bash
OPENAI_API_KEY=sk-...
ARCADE_API_KEY=arc_...
ARCADE_GATEWAY_URL=https://api.arcade.dev/mcp/your-gateway-slug
ARCADE_USER_ID=user@example.com
```

## Run

```bash
npm run dev
```

## Sample Output

If Gmail is not authorized, you'll be prompted to authorize:

```
📧 Checking emails since 2025/11/16...

🔐 Authorization required. Please visit:

   https://accounts.google.com/o/oauth2/v2/auth?...

⏳ Waiting for authorization...
⏳ Checking authorization... (attempt 3)
✅ Authorized!
```

Once authorized, you'll see prioritized follow-ups:

```
🔴 URGENT
  Subject: You have 2 overdue tasks
  Sender: Rippling
  Action: Complete overdue compliance training

🟡 IMPORTANT
  Subject: Next steps for pilot program
  Sender: Diogo Ferreira
  Action: Coordinate NDA and workshop preparations

🟢 LOW PRIORITY
  Subject: Meeting notes ready for review
  Sender: Sybill
  Action: Review meeting outcomes
```

## Resources

- [Arcade Docs](https://docs.arcade.dev)
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-js)
