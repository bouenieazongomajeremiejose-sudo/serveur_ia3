import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// ⚠️ La clé doit venir des variables Render
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// ✅ Route de test (OBLIGATOIRE)
app.get("/", (req, res) => {
  res.send("✅ Serveur IA actif");
});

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
                "Tu es un chef. Donne une recette claire et détaillée en français simple."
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

// ✅ PORT compatible Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("✅ Serveur IA démarré sur le port " + PORT);
});
