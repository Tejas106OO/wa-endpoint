import express from "express";
import "dotenv/config";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;
const OPENWA_URL = process.env.OPENWA_URL;
const SESSION_ID = process.env.SESSION_ID;
const OPENWA_API_KEY = process.env.OPENWA_API_KEY;

function makeChatId(number) {
    const cleaned = String(number).replace(/\D/g, "");
    return `${cleaned}@c.us`;
}

app.get("/", (req, res) => {
    res.send("WA endpoint is running");
});

app.post("/send-wa", async (req, res) => {
    try {
        const { number, msg } = req.body;

        if (!number || !msg) {
            return res.status(400).json({
                success: false,
                error: "number and msg are required",
                received_body: req.body
            });
        }

        const chatId = makeChatId(number);

        console.log("Sending to OpenWA");
        console.log("Session ID:", SESSION_ID);
        console.log("Chat ID:", chatId);
        console.log("Message:", msg);

        const response = await fetch(
            `${OPENWA_URL}/sessions/${SESSION_ID}/messages/send-text`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-API-Key": OPENWA_API_KEY,
                    "X-Request-ID": `req_${Date.now()}`
                },
                body: JSON.stringify({
                    chatId,
                    text: msg
                })
            }
        );

        const data = await response.json();

        console.log("OpenWA status:", response.status);
        console.log("OpenWA response:", data);

        return res.status(response.status).json({
            success: response.ok,
            sent_to: chatId,
            openwa_response: data
        });
    } catch (error) {
        console.log("SERVER ERROR:", error.message);

        return res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`WA endpoint running on http://localhost:${PORT}`);
    console.log(`Using OpenWA session: ${SESSION_ID}`);
});