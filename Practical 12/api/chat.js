export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Use POST." });
  }

  const message = (req.body?.message || "").trim();
  if (!message || message.length > 500) {
    return res.status(400).json({ error: "Invalid message." });
  }

  const key = process.env.AI_API_KEY;
  if (!key) {
    return res.status(500).json({ error: "Missing API key." });
  }

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        max_tokens: 150,
        messages: [
          {
            role: "system",
            content: "You are a helpful to-do assistant. Reply in 3 sentences max."
          },
          { role: "user", content: message }
        ]
      })
    });

    if (!r.ok) {
      return res.status(502).json({ error: "AI service error." });
    }

    const data = await r.json();
    res.status(200).json({
      reply: data.choices?.[0]?.message?.content?.trim() || "No reply."
    });
  } catch {
    res.status(500).json({ error: "Failed to contact AI." });
  }
}
