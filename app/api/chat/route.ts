export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: message }],
            },
          ],
        }),
      }
    )

    const data = await response.json()

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I'm here with you."

    return Response.json({ reply })
  } catch (error) {
    console.error("Gemini error:", error)
    return Response.json({ reply: "Something went wrong." }, { status: 500 })
  }
}