const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs').promises;
const { v4: uuidv4 } = require('uuid');

const app = express();
const USERS_FILE = path.join(__dirname, 'users.json');

// Middleware
app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'mysecretkey',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax' }
}));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many attempts. Try again later.'
});

// Helper functions
async function readUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch {
    return [];
  }
}

async function saveUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// Middleware to check authentication
function requireAuth(req, res, next) {
  if (!req.session.userId) return res.redirect('/login.html');
  next();
}

// REGISTER route
app.post('/register', authLimiter, async (req, res) => {
  const { name, email, password } = req.body;
  const users = await readUsers();
  if (users.find(u => u.email === email)) return res.status(400).send('Email already registered.');
  const hash = bcrypt.hashSync(password, 10);
  const newUser = { id: uuidv4(), name, email, passwordHash: hash };
  users.push(newUser);
  await saveUsers(users);
  req.session.userId = newUser.id;
  res.redirect('/dashboard');
});

// LOGIN route
app.post('/login', authLimiter, async (req, res) => {
  const { email, password } = req.body;
  const users = await readUsers();
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).send('Invalid email or password.');
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(401).send('Invalid email or password.');
  req.session.userId = user.id;
  res.redirect('/dashboard');
});

// DASHBOARD route (serve static HTML + CSS)
app.get('/dashboard', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// LOGOUT route
app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/login.html');
  });
});

// Root test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
