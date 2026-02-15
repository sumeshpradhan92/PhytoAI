// src/app/api/chat/route.js

export async function POST(req) {
  try {
    const { mode, query } = await req.json();

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `You are a professional botanist. You must provide data in valid JSON format. 
            If the user provides a plant name, provide its specific data. 
            If the user provides a Family name (e.g., Fabaceae), provide the general diagnostic characters for that family.`,
            },
            {
              role: "user",
              content:
                mode === "findName"
                  ? `Identify this specimen: "${query}". Return JSON: {"plantName": "...", "commonName": "...", "taxonomy": "...", "uses": "..."}`
                  : `Botanical analysis for: "${query}". Return JSON: {"commonName": "...", "generalCharacteristics": "...", "diagnosticCharacter": "...", "morphology": "...", "economicImportance": "..."}`,
            },
          ],
          // This is the secret to stability: Strict JSON Mode
          response_format: { type: "json_object" },
          temperature: 0.2, // Lower temperature = more stable/consistent answers
        }),
      },
    );

    const data = await response.json();

    if (!data.choices || !data.choices[0]) {
      throw new Error(data.error?.message || "Groq API Limit Reached");
    }

    // Since we used json_object mode, we can send it back directly
    return new Response(data.choices[0].message.content, {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("GROQ_SYSTEM_ERROR:", error.message);
    return new Response(
      JSON.stringify({ error: "System Busy. Retrying in 5s..." }),
      { status: 500 },
    );
  }
}
