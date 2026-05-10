require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const port = process.env.PORT || 5000;

// Supabase setup
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow if origin is in allowedOrigins or starts with any of them
    if (!origin || allowedOrigins.some(ao => origin === ao || (ao && origin.startsWith(ao)))) {
      callback(null, true);
    } else {
      console.warn(`Blocked by CORS: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(cookieParser());



// ============================================================
// AUTH MIDDLEWARE
// ============================================================
const authenticateToken = (req, res, next) => {
  const token = req.cookies.admin_session;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  jwt.verify(token, process.env.ADMIN_SESSION_SECRET || 'super_secret_asish_portfolio_key_123', (err, user) => {
    if (err) return res.status(403).json({ error: 'Forbidden' });
    req.user = user;
    next();
  });
};

// ============================================================
// AUTH ROUTES
// ============================================================
app.post('/api/auth/login', (req, res) => {
  const { password } = req.body;
  
  // Debug log for troubleshooting (can be removed later)
  console.log(`Login attempt received. Password length: ${password?.length || 0}`);
  
  if (password && password.trim() === (process.env.ADMIN_PASSWORD || '').trim()) {
    const token = jwt.sign({ role: 'admin' }, process.env.ADMIN_SESSION_SECRET || 'super_secret_asish_portfolio_key_123', { expiresIn: '24h' });
    res.cookie('admin_session', token, { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production', 
      sameSite: 'lax',
      path: '/' // Ensure cookie is available for all paths
    });
    return res.json({ success: true });
  }
  return res.status(401).json({ error: 'Invalid password' });
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('admin_session');
  res.json({ success: true });
});

app.get('/api/auth/verify', authenticateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// ============================================================
// PROJECTS ROUTES
// ============================================================
app.get('/api/projects', async (req, res) => {
  try {
    const { data, error } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/projects/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('projects').select('*').eq('id', req.params.id).single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/projects', authenticateToken, async (req, res) => {
  try {
    const { title, description, category, tech_stack, image_url, live_link, github_link, is_featured } = req.body;
    let techStackArray = [];
    if (Array.isArray(tech_stack)) techStackArray = tech_stack;
    else if (typeof tech_stack === 'string' && tech_stack.trim()) techStackArray = tech_stack.split(',').map(s => s.trim());

    const { data, error } = await supabase.from('projects').insert({
      title, description, category, tech_stack: techStackArray, image_url, live_link, github_link, is_featured: is_featured || false
    }).select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const { title, description, category, tech_stack, image_url, live_link, github_link, is_featured } = req.body;
    let techStackArray = [];
    if (Array.isArray(tech_stack)) techStackArray = tech_stack;
    else if (typeof tech_stack === 'string' && tech_stack.trim()) techStackArray = tech_stack.split(',').map(s => s.trim());

    const { data, error } = await supabase.from('projects').update({
      title, description, category, tech_stack: techStackArray, image_url, live_link, github_link, is_featured: is_featured || false
    }).eq('id', req.params.id).select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase.from('projects').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// CREATIVE VAULT ROUTES
// ============================================================
app.get('/api/vault', async (req, res) => {
  try {
    const { type } = req.query;
    let query = supabase.from('creative_vault').select('*').order('created_at', { ascending: false });
    if (type) query = query.eq('type', type);
    const { data, error } = await query;
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/vault', authenticateToken, async (req, res) => {
  try {
    const { type, title, content_url, description, metadata } = req.body;
    const { data, error } = await supabase.from('creative_vault').insert({
      type, title, content_url, description, metadata: metadata || {}
    }).select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/vault/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase.from('creative_vault').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// GUESTBOOK ROUTES
// ============================================================
app.get('/api/guestbook', async (req, res) => {
  try {
    const { data, error } = await supabase.from('guestbook').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/guestbook', async (req, res) => {
  try {
    const { name, message } = req.body;
    if (!name || !message) return res.status(400).json({ error: 'Name and message are required' });
    const { data, error } = await supabase.from('guestbook').insert({
      name, message, avatar_url: null, user_id: null
    }).select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/guestbook/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase.from('guestbook').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// SKILLS ROUTES
// ============================================================
app.get('/api/skills', async (req, res) => {
  try {
    const { data, error } = await supabase.from('skills').select('*').order('category');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/skills', authenticateToken, async (req, res) => {
  try {
    const { name, category, proficiency } = req.body;
    const { data, error } = await supabase.from('skills').insert({ name, category, proficiency }).select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/skills/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase.from('skills').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// IMAGE UPLOAD (Base64 to Supabase Storage)
// ============================================================
app.post('/api/upload', authenticateToken, async (req, res) => {
  try {
    const { file, fileName, bucket } = req.body;
    if (!file || !fileName) return res.status(400).json({ error: 'File and fileName required' });

    const bucketName = bucket || 'uploads';
    const base64Data = file.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    const filePath = `${Date.now()}_${fileName}`;

    const { data, error } = await supabase.storage.from(bucketName).upload(filePath, buffer, {
      contentType: 'image/png',
      upsert: false
    });

    if (error) throw error;

    const { data: urlData } = supabase.storage.from(bucketName).getPublicUrl(filePath);
    res.json({ url: urlData.publicUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// DASHBOARD STATS
// ============================================================
app.get('/api/stats', authenticateToken, async (req, res) => {
  try {
    const [projects, guestbook, vault, skills] = await Promise.all([
      supabase.from('projects').select('*', { count: 'exact', head: true }),
      supabase.from('guestbook').select('*', { count: 'exact', head: true }),
      supabase.from('creative_vault').select('*', { count: 'exact', head: true }),
      supabase.from('skills').select('*', { count: 'exact', head: true }),
    ]);
    res.json({
      projects: projects.count || 0,
      guestbook: guestbook.count || 0,
      vault: vault.count || 0,
      skills: skills.count || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// SITE SETTINGS ROUTES (Dynamic Website Content)
// ============================================================
app.get('/api/settings', async (req, res) => {
  try {
    const { data, error } = await supabase.from('site_settings').select('*');
    if (error) throw error;
    // Convert array to key-value object for easier frontend use
    const settings = {};
    data.forEach(row => { settings[row.key] = row.value; });
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/settings', authenticateToken, async (req, res) => {
  try {
    const updates = req.body; // { key: value, key: value, ... }
    for (const [key, value] of Object.entries(updates)) {
      await supabase.from('site_settings').upsert({ key, value, updated_at: new Date().toISOString() });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const server = app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Keep process alive if app.listen fails to keep event loop active
setInterval(() => {
  // console.log('Ping...');
}, 1000 * 60);

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

