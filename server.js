const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Enhanced CORS configuration for Postman
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5000', 'https://www.postman.com'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(bodyParser.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'sanju',
  database: 'stream_nest'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(500).json({ 
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Signup endpoint
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  
  console.log('Signup attempt:', { name, email, password: password ? '[HIDDEN]' : 'MISSING' });
  
  if (!name || !email || !password) {
    return res.status(400).json({ 
      message: 'All fields are required',
      required: ['name', 'email', 'password'],
      received: { name: !!name, email: !!email, password: !!password }
    });
  }
  
  // Check if user exists
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      console.error('Database error in signup:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (results.length > 0) {
      return res.status(409).json({ message: 'User already exists' });
    }
    
    // Insert new user
    db.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password], (err, result) => {
      if (err) {
        console.error('Database error inserting user:', err);
        return res.status(500).json({ message: 'Database error' });
      }
      
      console.log('User registered successfully:', { id: result.insertId, name, email });
      res.status(201).json({ 
        message: 'User registered successfully',
        userId: result.insertId
      });
    });
  });
});

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  console.log('Login attempt:', { email, password: password ? '[HIDDEN]' : 'MISSING' });
  
  if (!email || !password) {
    return res.status(400).json({ 
      message: 'Email and password are required',
      required: ['email', 'password'],
      received: { email: !!email, password: !!password }
    });
  }
  
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      console.error('Database error in login:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const user = results[0];
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    console.log('User logged in successfully:', { id: user.id, name: user.name, email });
    res.json({ 
      message: 'Login successful', 
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  });
});

// Forgot Password endpoint
app.post('/api/forgot-password', (req, res) => {
  const { email, newPassword } = req.body;
  
  console.log('Password reset attempt:', { email, newPassword: newPassword ? '[HIDDEN]' : 'MISSING' });
  
  if (!email || !newPassword) {
    return res.status(400).json({ 
      message: 'Email and new password are required',
      required: ['email', 'newPassword'],
      received: { email: !!email, newPassword: !!newPassword }
    });
  }
  
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      console.error('Database error in forgot password:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    db.query('UPDATE users SET password = ? WHERE email = ?', [newPassword, email], (err) => {
      if (err) {
        console.error('Database error updating password:', err);
        return res.status(500).json({ message: 'Database error' });
      }
      
      console.log('Password updated successfully for:', email);
      res.json({ message: 'Password updated successfully' });
    });
  });
});

// Get content by type
app.get('/api/content/:type', (req, res) => {
  const { type } = req.params;
  const { limit = 6 } = req.query;
  
  console.log('Content request:', { type, limit });
  
  if (!['movie', 'show', 'series'].includes(type)) {
    return res.status(400).json({ 
      message: 'Invalid content type',
      validTypes: ['movie', 'show', 'series'],
      received: type
    });
  }
  
  let query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE c.type = ?
  `;
  
  const params = [type];
  
  if (type === 'movie') {
    query += ' ORDER BY c.rank_position ASC';
  } else {
    query += ' ORDER BY c.rating DESC';
  }
  
  query += ' LIMIT ?';
  params.push(parseInt(limit));
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Database error getting content by type:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    console.log(`Found ${results.length} ${type} items`);
    res.json(results);
  });
});

// Get all content for dashboard
app.get('/api/dashboard-content', (req, res) => {
  console.log('Dashboard content request');
  
  const queries = {
    nextWatch: 'SELECT c.*, cat.name as category_name FROM content c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.type = "series" ORDER BY c.rating DESC LIMIT 6',
    topMovies: 'SELECT c.*, cat.name as category_name FROM content c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.type = "movie" AND c.rank_position IS NOT NULL ORDER BY c.rank_position ASC LIMIT 6',
    shows: 'SELECT c.*, cat.name as category_name FROM content c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.type = "show" ORDER BY c.rating DESC LIMIT 6',
    series: 'SELECT c.*, cat.name as category_name FROM content c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.type = "series" ORDER BY c.rating DESC LIMIT 6'
  };
  
  const results = {};
  let completed = 0;
  const totalQueries = Object.keys(queries).length;
  
  Object.keys(queries).forEach(key => {
    db.query(queries[key], (err, data) => {
      if (err) {
        console.error(`Error fetching ${key}:`, err);
        results[key] = [];
      } else {
        results[key] = data;
        console.log(`Loaded ${data.length} items for ${key}`);
      }
      completed++;
      
      if (completed === totalQueries) {
        console.log('Dashboard content loaded successfully');
        res.json(results);
      }
    });
  });
});

// Get content by ID
app.get('/api/content/:id', (req, res) => {
  const { id } = req.params;
  
  console.log('Content by ID request:', { id });
  
  if (isNaN(id)) {
    return res.status(400).json({ 
      message: 'Invalid content ID',
      received: id
    });
  }
  
  db.query('SELECT c.*, cat.name as category_name FROM content c LEFT JOIN categories cat ON c.category_id = cat.id WHERE c.id = ?', [id], (err, results) => {
    if (err) {
      console.error('Database error getting content by ID:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    console.log('Content found:', { id, title: results[0].title });
    res.json(results[0]);
  });
});

// ===== ADDITIONAL API ENDPOINTS =====

// Search content by title
app.get('/api/search', (req, res) => {
  const { q, type, category } = req.query;
  
  console.log('Search request:', { q, type, category });
  
  if (!q) {
    return res.status(400).json({ 
      message: 'Search query is required',
      received: { q, type, category }
    });
  }
  
  let query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE c.title LIKE ?
  `;
  const params = [`%${q}%`];
  
  if (type) {
    query += ' AND c.type = ?';
    params.push(type);
  }
  
  if (category) {
    query += ' AND cat.name = ?';
    params.push(category);
  }
  
  query += ' ORDER BY c.rating DESC LIMIT 20';
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Database error in search:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    console.log(`Search found ${results.length} results for "${q}"`);
    res.json(results);
  });
});

// Get content by category
app.get('/api/category/:categoryName', (req, res) => {
  const { categoryName } = req.params;
  const { limit = 12, page = 1 } = req.query;
  const offset = (page - 1) * limit;
  
  console.log('Category request:', { categoryName, limit, page });
  
  const query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE cat.name = ?
    ORDER BY c.rating DESC 
    LIMIT ? OFFSET ?
  `;
  
  db.query(query, [categoryName, parseInt(limit), offset], (err, results) => {
    if (err) {
      console.error('Database error getting content by category:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    console.log(`Found ${results.length} items in category "${categoryName}"`);
    res.json(results);
  });
});

// Get all categories
app.get('/api/categories', (req, res) => {
  console.log('Categories request');
  
  db.query('SELECT * FROM categories ORDER BY name', (err, results) => {
    if (err) {
      console.error('Database error getting categories:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    console.log(`Found ${results.length} categories`);
    res.json(results);
  });
});

// Add new content (Admin endpoint)
app.post('/api/content', (req, res) => {
  const { title, type, category_id, image_url, description, release_year, rating, duration, seasons, host, rank_position } = req.body;
  
  console.log('Add content request:', { title, type, image_url });
  
  if (!title || !type || !image_url) {
    return res.status(400).json({ 
      message: 'Title, type, and image_url are required',
      required: ['title', 'type', 'image_url'],
      received: { title: !!title, type: !!type, image_url: !!image_url }
    });
  }
  
  const query = `
    INSERT INTO content (title, type, category_id, image_url, description, release_year, rating, duration, seasons, host, rank_position) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  const params = [title, type, category_id, image_url, description, release_year, rating, duration, seasons, host, rank_position];
  
  db.query(query, params, (err, result) => {
    if (err) {
      console.error('Database error adding content:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    console.log('Content added successfully:', { id: result.insertId, title });
    res.status(201).json({ 
      message: 'Content added successfully', 
      id: result.insertId 
    });
  });
});

// Update content (Admin endpoint)
app.put('/api/content/:id', (req, res) => {
  const { id } = req.params;
  const { title, type, category_id, image_url, description, release_year, rating, duration, seasons, host, rank_position } = req.body;
  
  console.log('Update content request:', { id, title });
  
  if (isNaN(id)) {
    return res.status(400).json({ 
      message: 'Invalid content ID',
      received: id
    });
  }
  
  const query = `
    UPDATE content 
    SET title = ?, type = ?, category_id = ?, image_url = ?, description = ?, 
        release_year = ?, rating = ?, duration = ?, seasons = ?, host = ?, rank_position = ?
    WHERE id = ?
  `;
  
  const params = [title, type, category_id, image_url, description, release_year, rating, duration, seasons, host, rank_position, id];
  
  db.query(query, params, (err, result) => {
    if (err) {
      console.error('Database error updating content:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    console.log('Content updated successfully:', { id, title });
    res.json({ message: 'Content updated successfully' });
  });
});

// Delete content (Admin endpoint)
app.delete('/api/content/:id', (req, res) => {
  const { id } = req.params;
  
  console.log('Delete content request:', { id });
  
  if (isNaN(id)) {
    return res.status(400).json({ 
      message: 'Invalid content ID',
      received: id
    });
  }
  
  db.query('DELETE FROM content WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error('Database error deleting content:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    console.log('Content deleted successfully:', { id });
    res.json({ message: 'Content deleted successfully' });
  });
});

// Get trending content (based on rating)
app.get('/api/trending', (req, res) => {
  const { limit = 10 } = req.query;
  
  console.log('Trending content request:', { limit });
  
  const query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE c.rating >= 7.0
    ORDER BY c.rating DESC, c.release_year DESC 
    LIMIT ?
  `;
  
  db.query(query, [parseInt(limit)], (err, results) => {
    if (err) {
      console.error('Database error getting trending content:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    console.log(`Found ${results.length} trending items`);
    res.json(results);
  });
});

// Get content statistics
app.get('/api/stats', (req, res) => {
  console.log('Statistics request');
  
  const queries = {
    totalContent: 'SELECT COUNT(*) as total FROM content',
    byType: 'SELECT type, COUNT(*) as count FROM content GROUP BY type',
    byCategory: 'SELECT cat.name, COUNT(*) as count FROM content c LEFT JOIN categories cat ON c.category_id = cat.id GROUP BY cat.name',
    topRated: 'SELECT title, rating FROM content WHERE rating IS NOT NULL ORDER BY rating DESC LIMIT 5'
  };
  
  const results = {};
  let completed = 0;
  const totalQueries = Object.keys(queries).length;
  
  Object.keys(queries).forEach(key => {
    db.query(queries[key], (err, data) => {
      if (err) {
        console.error(`Error fetching ${key}:`, err);
        results[key] = [];
      } else {
        results[key] = data;
      }
      completed++;
      
      if (completed === totalQueries) {
        console.log('Statistics loaded successfully');
        res.json(results);
      }
    });
  });
});

// Get user profile
app.get('/api/user/:id', (req, res) => {
  const { id } = req.params;
  
  console.log('User profile request:', { id });
  
  if (isNaN(id)) {
    return res.status(400).json({ 
      message: 'Invalid user ID',
      received: id
    });
  }
  
  db.query('SELECT id, name, email, created_at FROM users WHERE id = ?', [id], (err, results) => {
    if (err) {
      console.error('Database error getting user profile:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    console.log('User profile found:', { id, name: results[0].name });
    res.json(results[0]);
  });
});

// Update user profile
app.put('/api/user/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  
  console.log('Update user profile request:', { id, name, email });
  
  if (!name || !email) {
    return res.status(400).json({ 
      message: 'Name and email are required',
      required: ['name', 'email'],
      received: { name: !!name, email: !!email }
    });
  }
  
  db.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id], (err, result) => {
    if (err) {
      console.error('Database error updating user profile:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    console.log('User profile updated successfully:', { id, name });
    res.json({ message: 'Profile updated successfully' });
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  console.log('Health check request');
  
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: 'Connected',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    endpoints: [
      'GET /api/health',
      'GET /api/categories',
      'GET /api/dashboard-content',
      'GET /api/search',
      'GET /api/trending',
      'GET /api/stats',
      'POST /api/signup',
      'POST /api/login',
      'POST /api/content',
      'PUT /api/content/:id',
      'DELETE /api/content/:id'
    ]
  });
});

// ===== EXAMPLE: NEW ENDPOINT STEP-BY-STEP =====

// Step 1: Choose HTTP method (GET for reading data)
// Step 2: Define endpoint path with parameter
app.get('/api/movies/year/:year', (req, res) => {
  // Step 3: Extract data from request
  const { year } = req.params;  // Gets year from URL
  const { limit = 10 } = req.query;  // Gets limit from query string
  
  console.log('Movies by year request:', { year, limit });
  
  // Step 4: Validate input
  if (!year || isNaN(year) || year < 1900 || year > 2030) {
    return res.status(400).json({ 
      message: 'Please provide a valid year between 1900 and 2030',
      received: { year, limit }
    });
  }
  
  // Step 5: Perform database operation
  const query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE c.type = 'movie' AND c.release_year = ?
    ORDER BY c.rating DESC 
    LIMIT ?
  `;
  
  db.query(query, [parseInt(year), parseInt(limit)], (err, results) => {
    // Step 6: Handle different response scenarios
    if (err) {
      console.error('Database error getting movies by year:', err);
      return res.status(500).json({ message: 'Database error occurred' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ 
        message: `No movies found for year ${year}` 
      });
    }
    
    console.log(`Found ${results.length} movies for year ${year}`);
    
    // Success response
    res.json({
      year: year,
      count: results.length,
      movies: results
    });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 StreamNest API Server running on port ${PORT}`);
  console.log(`📱 API Base URL: http://localhost:${PORT}/api`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`📚 API Documentation: Check POSTMAN_SETUP.md`);
}); 