import express from "express";

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = Number(process.env.PORT || 8787);
const UPSTREAM_BASE_URL = process.env.UPSTREAM_BASE_URL || "https://api.tken.shop/v1";
const UPSTREAM_API_KEY = process.env.UPSTREAM_API_KEY || "";
const LOCAL_API_KEY = process.env.LOCAL_API_KEY || "local-dev-key";

const modelMap = {
  "free-model": process.env.FREE_MODEL || "tken-free-model",
  "premium-gpt": process.env.PREMIUM_MODEL || "premium-gpt-model"
};

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/v1/chat/completions", async (req, res) => {
  const auth = req.headers.authorization || "";
  if (auth !== `Bearer ${LOCAL_API_KEY}`) {
    return res.status(401).json({ error: { message: "Unauthorized" } });
  }

  if (!UPSTREAM_API_KEY) {
    return res.status(500).json({ error: { message: "Set UPSTREAM_API_KEY first." } });
  }

  const body = { ...req.body };
  body.model = modelMap[body.model] || body.model || modelMap["free-model"];

  try {
    const upstream = await fetch(`${UPSTREAM_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${UPSTREAM_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const text = await upstream.text();
    res.status(upstream.status).type(upstream.headers.get("content-type") || "application/json").send(text);
  } catch (error) {
    res.status(502).json({ error: { message: error.message } });
  }
});

app.listen(PORT, () => {
  console.log(`TKEN AI Gateway Starter listening on :${PORT}`);
});
