const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const dataDir = path.join(__dirname, "data");

app.use(express.static(".")); // 放 index.html 的地方

app.get("/project", (req, res) => {
  fs.readdir(dataDir, (err, files) => {
    if (err) return res.status(500).send("读取目录失败");
    let filteredFiles = [];
    for (filename of files) {
        if (filename.startsWith('project')) {
            filteredFiles.push(path.join("data", filename));
        }
    }
    res.json(filteredFiles);
  });
});

app.listen(3000, () => console.log("http://localhost:3000"));