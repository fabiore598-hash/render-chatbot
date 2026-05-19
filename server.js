import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TUNNEL_URL = process.env.TUNNEL_URL;
const API_KEY = process.env.API_KEY;

async function callPC(message) {
  try {
    const res = await fetch(`${TUNNEL_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      },
      body: JSON.stringify({ message })
    });
    return await res.json();
  } catch (err) {
    return { error: "Errore di comunicazione con il PC", details: err.message };
  }
}

app.post("/chat", async (req, res) => {
  const reply = await callPC(req.body.message);
  res.json(reply);
});

app.listen(10000, () => {
  console.log("Chatbot Render attivo sulla porta 10000");
});
