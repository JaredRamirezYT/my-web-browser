
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
    res.json({ status: "online" });
});

app.get("/proxy", async (req, res) => {
    try {
        const response = await fetch("https://example.com", {
            redirect: "error",
            signal: AbortSignal.timeout(10000)
        });

        const content = await response.text();

        res.setHeader("Content-Type", "text/plain");
        res.send(content);
    } catch (error) {
        res.status(502).send("Unable to retrieve website.");
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
