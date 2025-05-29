// server.js
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

app.post('/upload-file', upload.single('resume'), (req, res) => {
  const prompt = req.body.prompt;
  const filePath = path.join(__dirname, req.file.path);

  console.log("✅ File uploaded:", req.file);
  console.log("🧠 Prompt received:", prompt);

  const python = spawn('python', ['main.py', filePath, prompt], {
    maxBuffer: 1024 * 1024 * 10
  });

  let output = '';
  python.stdout.on('data', (data) => output += data.toString());
  python.stderr.on('data', (err) => console.error('❌ Python error:', err.toString()));

  python.on('close', (code) => {
    fs.unlinkSync(filePath);
    if (code !== 0) return res.status(500).json({ error: "Python script failed." });
    res.json({ text: output.trim() }); // return raw text JSON string
  });
});

app.listen(8000, () => {
  console.log('🚀 Server running at http://localhost:8000');
});
