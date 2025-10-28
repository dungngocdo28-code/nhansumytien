export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const { text, emotion } = req.body || {};
  if (!text) return res.status(400).json({ error: "Missing text" });

  const FPT_API_KEY = process.env.FPT_API_KEY;
  if (!FPT_API_KEY) return res.status(500).json({ error: "Missing FPT_API_KEY" });

  const voices = {
    vui: { voice: "banmai", speed: "0.9" },
    buon: { voice: "banmai", speed: "-0.7" },
    met: { voice: "banmai", speed: "-0.6" },
    cam_on: { voice: "banmai", speed: "-0.2" },
    tam_biet: { voice: "banmai", speed: "0" },
    binh_thuong: { voice: "banmai", speed: "0" }
  };

  const cfg = voices[emotion?.toLowerCase()] || voices.binh_thuong;

  try {
    const resp = await fetch("https://api.fpt.ai/hmi/tts/v5", {
      method: "POST",
      headers: {
        "api-key": FPT_API_KEY,
        "voice": cfg.voice,
        "speed": cfg.speed,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text })
    });

    const data = await resp.json();
    if (!data?.async) throw new Error("Invalid FPT response");
    return res.status(200).json({ url: data.async });
  } catch (err) {
    console.error("TTS error:", err);
    return res.status(500).json({ error: "TTS failed" });
  }
}
console.log("🎧 FPT TTS response:", data);
