import { Agent, run, MCPServerStreamableHttp } from "@openai/agents";

const required = ["ARCADE_API_KEY", "ARCADE_GATEWAY_URL", "ARCADE_USER_ID", "OPENAI_API_KEY"] as const;
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Missing ${key}`);
    process.exit(1);
  }
}

const { ARCADE_API_KEY, ARCADE_GATEWAY_URL, ARCADE_USER_ID } = process.env;

const gmail = new MCPServerStreamableHttp({
  url: ARCADE_GATEWAY_URL!,
  name: "gmail",
  requestInit: {
    headers: {
      Authorization: `Bearer ${ARCADE_API_KEY}`,
      "Arcade-User-Id": ARCADE_USER_ID!,
    },
  },
});

const agent = new Agent({
  name: "Email Follow-Up Agent",
  instructions: `
    You analyze emails and identify those needing follow-up or response.
    Prioritize by: 🔴 URGENT | 🟡 IMPORTANT | 🟢 LOW PRIORITY
    For each email, provide: subject, sender, date, and required action.
    If authorization is required, respond with ONLY the authorization URL.
  `,
  model: "gpt-4o",
  mcpServers: [gmail],
});

function extractAuthUrl(response: string): string | null {
  const match = response.match(/https:\/\/accounts\.google\.com\/o\/oauth2[^\s\)>\]]+/);
  return match?.[0] ?? null;
}

async function main() {
  const since = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split("T")[0].replace(/-/g, "/");
  const query = `Check my inbox for emails after:${since}. Identify emails I may have missed or need to follow up on.`;

  console.log(`\n📧 Checking emails since ${since}...\n`);

  await gmail.connect();

  let result = await run(agent, query);
  let authUrl = extractAuthUrl(result.finalOutput);

  if (authUrl) {
    console.log(`🔐 Authorization required. Please visit:\n\n   ${authUrl}\n`);

    let attempts = 0;
    while (authUrl) {
      await new Promise((r) => setTimeout(r, 2000));
      process.stdout.write(`\r⏳ Waiting for authorization... (${++attempts})`);
      await gmail.close();
      await gmail.connect();
      result = await run(agent, query);
      authUrl = extractAuthUrl(result.finalOutput);
    }
    console.log("\n\n✅ Authorized!\n");
  }

  console.log(result.finalOutput);
  await gmail.close();
}

main().catch(console.error);
