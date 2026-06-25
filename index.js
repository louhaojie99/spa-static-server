import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

const DIST_PATH = path.join(__dirname, "dist");
const INDEX_PATH = path.join(DIST_PATH, "index.html");

app.use(express.static(DIST_PATH));

app.use((_req, res) => {
  res.sendFile(INDEX_PATH);
});

app.listen(PORT, HOST, () => {
  console.log(`✅ 服务器已启动`);
  console.log(`📍 本地地址: http://${HOST}:${PORT}`);
  console.log(`📁 服务目录: ${DIST_PATH}`);
});
