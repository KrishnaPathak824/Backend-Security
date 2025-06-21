const express = require("express");
const fs = require("fs");
const { exec } = require("child_process");
const axios = require("axios");
const url = require("url"); // For parsing URLs
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.get("/admin", (req, res) => {
  if (req.hostname !== "localhost" && req.hostname !== "127.0.0.1") {
    return res.status(403).send("Access Denied");
  }
  res.send("Admin Panel: Sensitive Data\nUsers: admin:secret123, user:pass456");
});

app.get("/", (req, res) => {
  res.send("Server is up and running!");
});

app.post("/rce", (req, res) => {
  const cmd = req.body.cmd;
  exec(cmd, (err, stdout, stderr) => {
    if (err) return res.send(`Error: ${stderr}`);
    res.send(`Output: ${stdout}`);
  });
});

app.post("/ssrf", async (req, res) => {
  const inputUrl = req.body.url;
  try {
    const parsedUrl = url.parse(inputUrl);
    if (parsedUrl.protocol === "file:") {
      const filePath = parsedUrl.pathname;
      const data = fs.readFileSync(filePath, "utf8");
      res.send(data);
    } else if (
      parsedUrl.protocol === "http:" ||
      parsedUrl.protocol === "https:"
    ) {
      const response = await axios.get(inputUrl);
      res.send(response.data);
    } else {
      res.status(400).send("Invalid protocol");
    }
  } catch (err) {
    res.status(500).send(`SSRF Failed: ${err.message}`);
  }
});

app.listen(port, () => {
  console.log(`Vulnerable app listening at http://0.0.0.0:${port}`);
});
