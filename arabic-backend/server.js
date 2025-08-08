import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { LowSync } from 'lowdb';
import { JSONFileSync } from 'lowdb/node';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// Prepare LowDB database
const dbFile = path.join(__dirname, 'db.json');
const adapter = new JSONFileSync(dbFile);
// Initialize DB with default structure
const defaultData = { progress: { wordsLearned: [], streak: 0, lastDate: null, badges: [] } };
const db = new LowSync(adapter, defaultData);
db.read();
// Ensure default structure is present
db.data.progress = db.data.progress || { wordsLearned: [], streak: 0, lastDate: null, badges: [] };
db.write();

// Load vocabulary JSON from dataset (Egyptian dialect for now)
const vocabPath = path.join(__dirname, '..', 'repo_egyptian_vocab', 'csv', 'combined.json');
let vocab = [];
try {
  const content = fs.readFileSync(vocabPath, 'utf8');
  vocab = JSON.parse(content);
} catch (err) {
  console.error('Error loading vocabulary data:', err);
}

app.get('/api/vocab', (req, res) => {
  res.json(vocab);
});

// Get progress
app.get('/api/progress', (req, res) => {
  db.read();
  res.json(db.data.progress);
});

// Update progress (mark word learned)
app.post('/api/progress', (req, res) => {
  const { word } = req.body;
  if (!word) {
    return res.status(400).json({ error: 'Word is required' });
  }
  db.read();
  const progress = db.data.progress;
  if (!progress.wordsLearned.includes(word)) {
    progress.wordsLearned.push(word);
  }
  // Compute streak: if user is learning on consecutive days
  const today = new Date().toISOString().split('T')[0];
  if (progress.lastDate === today) {
    // same day, streak unchanged
  } else if (progress.lastDate) {
    const last = new Date(progress.lastDate);
    const diff = (new Date(today) - last) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      progress.streak += 1;
    } else if (diff > 1) {
      progress.streak = 1;
    }
  } else {
    progress.streak = 1;
  }
  progress.lastDate = today;

  // Check badges awarding (simple examples)
  if (progress.wordsLearned.length >= 50 && !progress.badges.includes('Vocabulary Novice')) {
    progress.badges.push('Vocabulary Novice');
  }
  if (progress.wordsLearned.length >= 200 && !progress.badges.includes('Vocabulary Pro')) {
    progress.badges.push('Vocabulary Pro');
  }
  if (progress.streak >= 7 && !progress.badges.includes('7-Day Streak')) {
    progress.badges.push('7-Day Streak');
  }

  db.write();
  res.json(progress);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
