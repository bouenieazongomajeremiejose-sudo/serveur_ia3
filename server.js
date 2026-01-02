import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// 🔒 METS TA CLÉ OPENAI ICI (PAS DANS L’APP)
const OPENAI_API_KEY = "TA_CLE_OPENAI_ICI";

app.post("/ia", async (req, res) => {
  const question = req.body.question;

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + OPENAI_API_KEY
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "Tu es un chef. Donne des recettes claires, détaillées, en français simple."
            },
            {
              role: "user",
              content: question
            }
          ]
        })
      }
    );

    const data = await response.json();

    res.json({
      reponse: data.choices[0].message.content
    });

  } catch (e) {
    res.json({
      reponse: "❌ Erreur IA"
    });
  }
});

app.listen(3000, () => {
  console.log("✅ Serveur IA lancé sur le port 3000");
});