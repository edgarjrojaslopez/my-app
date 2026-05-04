import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const hfToken = process.env.HF_TOKEN;

if (!hfToken) {
    console.warn("Warning: HF_TOKEN is not set. Set HF_TOKEN in your environment before starting the server.");
}

app.get("/", (req: Request, res: Response) => {
    res.send("Hello, World!");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});



