const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('dist'));

// Database setup
const db = new sqlite3.Database('chat.db');

// Create tables
db.serialize(() => {
  // Chat messages table
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    message TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // View counter table
  db.run(`CREATE TABLE IF NOT EXISTS views (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    count INTEGER DEFAULT 0,
    last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Initialize view counter if empty
  db.get("SELECT COUNT(*) as count FROM views", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO views (count) VALUES (43)");
    }
  });
});

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Get chat messages
app.get('/api/messages', (req, res) => {
  db.all("SELECT * FROM messages ORDER BY timestamp DESC LIMIT 50", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows.reverse()); // Most recent at bottom
  });
});

// Add new message
app.post('/api/messages', (req, res) => {
  const { username, message } = req.body;
  
  if (!username || !message) {
    res.status(400).json({ error: 'Username and message are required' });
    return;
  }

  db.run("INSERT INTO messages (username, message) VALUES (?, ?)", [username, message], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID, username, message });
  });
});

// Get view count
app.get('/api/views', (req, res) => {
  db.get("SELECT count FROM views ORDER BY id DESC LIMIT 1", (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ count: row ? row.count : 43 });
  });
});

// Increment view count
app.post('/api/views/increment', (req, res) => {
  db.run("INSERT INTO views (count) SELECT count + 1 FROM views ORDER BY id DESC LIMIT 1", function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  db.close((err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('📊 Database connection closed.');
    process.exit(0);
  });
});
