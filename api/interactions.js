
import { verifyKey } from "discord-interactions";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).end();
  }

  const body = req.rawBody?.toString() || "";

  const valid = await verifyKey(
    body,
    req.headers["x-signature-ed25519"],
    req.headers["x-signature-timestamp"],
    process.env.DISCORD_PUBLIC_KEY
  );

  if (!valid) {
    return res.status(401).end();
  }

  const interaction = JSON.parse(body);

  if (interaction.type === 1) {
    return res.status(200).json({ type: 1 });
  }

  return res.status(200).json({
    type: 4,
    data: {
      content: "🤖 AI Chaos Bot is online! Claude, Grok, Gemini, and GPT are coming!"
    }
  });
}
