const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/browse", async (req, res) => {
    try {
        let { url } = req.body;

        if (!url) return res.status(400).json({ error: "URL required" });

        if (!url.startsWith("http")) {
            url = "https://" + url;
        }

        const response = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        res.send(response.data);

    } catch {
        res.status(500).json({ error: "Failed to fetch" });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Server running"));
