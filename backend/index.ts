import express from "express";

const app = express();
const port = process.env.PORT || 3000;

console.log("DB URL:", process.env.DB_URL);
console.log("Port:", port);
app.get("/", (_req: express.Request, res: express.Response) => {
  res.json({
    DB_URL: process.env.DB_URL,
    PORT: port,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
