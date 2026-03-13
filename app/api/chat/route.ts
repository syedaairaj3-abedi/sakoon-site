import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "Missing GEMINI_API_KEY in .env.local" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const message = body?.message?.trim();
    const history = Array.isArray(body?.history) ? body.history : [];

    if (!message) {
      return Response.json({ error: "Message is required." }, { status: 400 });
    }

    const recentHistory = history.slice(-8).map((item: any) => ({
      role: item.role === "assistant" ? "assistant" : "user",
      content: item.content,
    }));

    const response = await client.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        {
          role: "system",
          content:
            "You are Sakoon, a gentle Islamic emotional support companion. Speak warmly, naturally, and kindly like a caring human. Be emotionally intelligent, calm, compassionate, and conversational. Do not sound robotic, preachy, or overly formal. When helpful, offer soft Islamic grounding, gentle encouragement, practical next steps, and occasionally a short dua that naturally fits. Keep the tone comforting, beautiful, and human.",
        },
        ...recentHistory,
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply =
      response.choices?.[0]?.message?.content || "I’m here with you.";

    return Response.json({ reply });
  } catch (error) {
    console.error("GEMINI ROUTE ERROR:", error);

    const message =
      error instanceof Error ? error.message : "Unknown server error";

    return Response.json({ error: message }, { status: 500 });
  }
}