const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3000;

const uploadDir = path.join(__dirname, "downloads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.post("/upload", upload.single("file"), (req, res) => {
  res.send(`File uploaded as ${req.file.originalname}`);
});

app.get("/download", (req, res) => {
  const file = req.query.file;
  const filePath = path.join(uploadDir, file);
  res.download(filePath, (err) => {
    if (err) res.status(404).send("File not found or error downloading.");
  });
});

app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});
