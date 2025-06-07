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
app.use(express.static(path.join(__dirname))); // Serve PDFs from root

// ─── Upload for /suggestions ───
app.post('/upload-file', upload.single('resume'), (req, res) => {
  const prompt = req.body.prompt;
  const filePath = path.join(__dirname, req.file.path);
  const python = spawn('python', ['main.py', filePath, prompt], { maxBuffer: 1024 * 1024 * 10 });

  let output = '';
  python.stdout.on('data', (data) => output += data.toString());
  python.stderr.on('data', (err) => console.error('❌ Python error:', err.toString()));

  python.on('close', (code) => {
    fs.unlinkSync(filePath);
    if (code !== 0) return res.status(500).json({ error: 'Python script failed.' });
    res.json({ text: output.trim() });
  });
});

// ─── Generate revised resumes ───
app.post('/generate-resume', (req, res) => {
  const { resumeText, feedbackMistral, feedbackLLaMA } = req.body;
  if (!resumeText || !feedbackMistral || !feedbackLLaMA)
    return res.status(400).json({ error: 'Missing required fields.' });

  const ts = Date.now();
  const resumePath = path.join(__dirname, 'uploads', `resume_${ts}.txt`);
  const feedback1 = path.join(__dirname, 'uploads', `feedback1_${ts}.txt`);
  const feedback2 = path.join(__dirname, 'uploads', `feedback2_${ts}.txt`);

  fs.writeFileSync(resumePath, resumeText, 'utf-8');
  fs.writeFileSync(feedback1, feedbackMistral, 'utf-8');
  fs.writeFileSync(feedback2, feedbackLLaMA, 'utf-8');

  const python = spawn('python', ['generate_revised_resume.py', resumePath, feedback1, feedback2], {
    maxBuffer: 1024 * 1024 * 20
  });

  let result = '', error = '';
  python.stdout.on('data', chunk => result += chunk.toString());
  python.stderr.on('data', chunk => error += chunk.toString());

  python.on('close', (code) => {
    fs.unlinkSync(resumePath);
    fs.unlinkSync(feedback1);
    fs.unlinkSync(feedback2);

    if (code !== 0) {
      console.error("❌ Python error:", error);
      return res.status(500).json({ error: 'Resume generation failed.' });
    }

    try {
      const parsed = JSON.parse(result);
      res.json({
        original: {
          ats: parsed.original.ats,
          text: parsed.original.text,
          pdf: `http://localhost:8000/${parsed.original.pdf}`
        },
        mistral: {
          ats: parsed.mistral.ats,
          text: parsed.mistral.text,
          pdf: `http://localhost:8000/${parsed.mistral.pdf}`
        },
        llama: {
          ats: parsed.llama.ats,
          text: parsed.llama.text,
          pdf: `http://localhost:8000/${parsed.llama.pdf}`
        }
      });
    } catch (err) {
      console.error("⚠ JSON parsing failed:", err.message);
      res.status(500).json({ error: "Failed to parse LLM response." });
    }
  });
});

app.post('/create-resume', (req, res) => {
  const jsonPath = path.join(__dirname, `user_input_${Date.now()}.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(req.body), 'utf-8');

  const python = spawn('python', ['create_resume.py', jsonPath]);

  let output = '', error = '';

  python.stdout.on('data', chunk => output += chunk.toString());
  python.stderr.on('data', chunk => error += chunk.toString());

  python.on('close', (code) => {
    fs.unlinkSync(jsonPath);

    if (code !== 0) {
      console.error("⚠ Python error:", error);
      return res.status(500).json({ error: 'Resume generation failed' });
    }

    try {
      const parsed = JSON.parse(output);
      res.json({
        text: parsed.text,
        pdf: parsed.pdf
      });
    } catch (err) {
      console.error("⚠ JSON parsing error:", err.message);
      return res.status(500).json({ error: 'Failed to parse output' });
    }
  });
});


app.listen(8000, () => console.log('🚀 Server running at http://localhost:8000'));
