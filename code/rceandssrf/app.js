const express = require("express");
const fs = require("fs");
const { exec } = require("child_process");
const axios = require("axios");
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(express.static("public"));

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

app.get("/read", (req, res) => {
  const file = req.query.file;
  fs.readFile(file, "utf8", (err, data) => {
    if (err) return res.status(500).send("Error reading file.");
    res.send(data);
  });
});

app.post("/ssrf", async (req, res) => {
  const url = req.body.url;

  try {
    const response = await axios.get(url);

    res.send(response.data);
  } catch (err) {
    res.send("SSRF Failed");
  }
});

app.listen(port, () => {
  console.log(`Vulnerable app listening at http://0.0.0.0:${port}`);
});
