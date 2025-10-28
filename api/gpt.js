// /api/gpt.js
export default async function handler(req, res) {
  try {
    const { text } = await req.json();
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "Missing OPENAI_API_KEY" });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `
              Bạn là Mỹ Tiên, phụ trách nhân sự, nói chuyện thân thiện, ngắn gọn (1–2 câu),
              phản hồi tự nhiên theo cảm xúc và ngữ cảnh của người nói.
              Nếu họ buồn, hãy an ủi nhẹ nhàng.
              Nếu họ hoàn thành công việc, hãy khen ngợi.
              Nếu họ nói cảm ơn, hãy đáp lại lịch sự.
            `
          },
          { role: "user", content: text }
        ],
        temperature: 0.9
      })
    });

    const data = await response.json();
    console.log("🔍 GPT raw data:", JSON.stringify(data, null, 2));

    if (!data.choices || !data.choices[0].message) {
      return res.status(500).json({ error: "GPT no valid reply" });
    }

    res.status(200).json({ reply: data.choices[0].message.content });
  } catch (err) {
    console.error("🔥 GPT API error:", err);
    res.status(500).json({ error: "GPT fetch failed" });
  }
}
