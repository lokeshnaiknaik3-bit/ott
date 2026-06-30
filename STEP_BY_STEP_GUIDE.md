# Step-by-Step Guide: Adding API Endpoints

## 📋 Prerequisites
- Node.js and Express server running
- MySQL database connected
- Basic understanding of JavaScript

## 🎯 Step-by-Step Process

### **Step 1: Plan Your Endpoint**
Decide what you want to do:
- **GET**: Read/retrieve data
- **POST**: Create new data
- **PUT**: Update existing data
- **DELETE**: Remove data

**Example**: "I want to get all movies released in a specific year"

### **Step 2: Choose the URL Path**
Follow RESTful conventions:
```
GET    /api/movies/year/2023     (Get movies by year)
POST   /api/movies               (Create new movie)
PUT    /api/movies/123           (Update movie with ID 123)
DELETE /api/movies/123           (Delete movie with ID 123)
```

### **Step 3: Write the Basic Structure**
```javascript
app.get('/api/movies/year/:year', (req, res) => {
  // Your code goes here
});
```

### **Step 4: Extract Data from Request**
```javascript
app.get('/api/movies/year/:year', (req, res) => {
  // From URL parameters
  const { year } = req.params;
  
  // From query string (?limit=10&page=1)
  const { limit = 10, page = 1 } = req.query;
  
  // From request body (for POST/PUT)
  // const { title, rating } = req.body;
});
```

### **Step 5: Validate Input**
```javascript
app.get('/api/movies/year/:year', (req, res) => {
  const { year } = req.params;
  const { limit } = req.query;
  
  // Check if year exists and is valid
  if (!year) {
    return res.status(400).json({ message: 'Year is required' });
  }
  
  if (isNaN(year) || year < 1900 || year > 2030) {
    return res.status(400).json({ message: 'Please provide a valid year' });
  }
  
  if (limit && (isNaN(limit) || limit < 1 || limit > 100)) {
    return res.status(400).json({ message: 'Limit must be between 1 and 100' });
  }
});
```

### **Step 6: Write Database Query**
```javascript
app.get('/api/movies/year/:year', (req, res) => {
  const { year } = req.params;
  const { limit = 10 } = req.query;
  
  // Validate input first...
  
  // Write your SQL query
  const query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE c.type = 'movie' AND c.release_year = ?
    ORDER BY c.rating DESC 
    LIMIT ?
  `;
  
  const params = [parseInt(year), parseInt(limit)];
});
```

### **Step 7: Execute Query and Handle Response**
```javascript
app.get('/api/movies/year/:year', (req, res) => {
  const { year } = req.params;
  const { limit = 10 } = req.query;
  
  // Validation...
  // Query definition...
  
  db.query(query, params, (err, results) => {
    // Handle database errors
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error occurred' });
    }
    
    // Handle no results found
    if (results.length === 0) {
      return res.status(404).json({ 
        message: `No movies found for year ${year}` 
      });
    }
    
    // Success response
    res.json({
      year: year,
      count: results.length,
      movies: results
    });
  });
});
```

## 🔧 Complete Example: Adding a New Endpoint

### **Goal**: Create an endpoint to get movies by rating range

### **Step 1**: Plan
- **Method**: GET
- **Path**: `/api/movies/rating/:min/:max`
- **Purpose**: Get movies with rating between min and max

### **Step 2**: Implementation
```javascript
app.get('/api/movies/rating/:min/:max', (req, res) => {
  // Extract parameters
  const { min, max } = req.params;
  const { limit = 10 } = req.query;
  
  // Validate input
  if (!min || !max || isNaN(min) || isNaN(max)) {
    return res.status(400).json({ 
      message: 'Please provide valid min and max ratings' 
    });
  }
  
  if (parseFloat(min) < 0 || parseFloat(max) > 10) {
    return res.status(400).json({ 
      message: 'Rating must be between 0 and 10' 
    });
  }
  
  if (parseFloat(min) > parseFloat(max)) {
    return res.status(400).json({ 
      message: 'Min rating cannot be greater than max rating' 
    });
  }
  
  // Database query
  const query = `
    SELECT c.*, cat.name as category_name 
    FROM content c 
    LEFT JOIN categories cat ON c.category_id = cat.id 
    WHERE c.type = 'movie' 
    AND c.rating >= ? 
    AND c.rating <= ?
    ORDER BY c.rating DESC 
    LIMIT ?
  `;
  
  const params = [parseFloat(min), parseFloat(max), parseInt(limit)];
  
  // Execute query
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error occurred' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ 
        message: `No movies found with rating between ${min} and ${max}` 
      });
    }
    
    res.json({
      minRating: min,
      maxRating: max,
      count: results.length,
      movies: results
    });
  });
});
```

## 🧪 Testing Your Endpoints

### **Method 1: Using cURL**
```bash
# Test the new endpoint
curl "http://localhost:5000/api/movies/rating/7.0/9.0?limit=5"

# Test with different parameters
curl "http://localhost:5000/api/movies/year/2023?limit=3"
```

### **Method 2: Using Browser**
```
http://localhost:5000/api/health
http://localhost:5000/api/categories
http://localhost:5000/api/trending?limit=5
```

### **Method 3: Using JavaScript**
```javascript
// Test in browser console or Node.js
const response = await fetch('http://localhost:5000/api/movies/rating/8.0/10.0');
const data = await response.json();
console.log(data);
```

### **Method 4: Using the Test File**
```bash
cd backend
node test_endpoints.js
```

## 📝 Common Patterns

### **Pattern 1: Get All Items**
```javascript
app.get('/api/items', (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  const offset = (page - 1) * limit;
  
  const query = 'SELECT * FROM items LIMIT ? OFFSET ?';
  db.query(query, [parseInt(limit), offset], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});
```

### **Pattern 2: Get Item by ID**
```javascript
app.get('/api/items/:id', (req, res) => {
  const { id } = req.params;
  
  db.query('SELECT * FROM items WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (results.length === 0) return res.status(404).json({ message: 'Item not found' });
    res.json(results[0]);
  });
});
```

### **Pattern 3: Create New Item**
```javascript
app.post('/api/items', (req, res) => {
  const { name, description } = req.body;
  
  if (!name) return res.status(400).json({ message: 'Name is required' });
  
  db.query('INSERT INTO items (name, description) VALUES (?, ?)', 
    [name, description], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.status(201).json({ 
      message: 'Item created successfully', 
      id: result.insertId 
    });
  });
});
```

### **Pattern 4: Update Item**
```javascript
app.put('/api/items/:id', (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  
  db.query('UPDATE items SET name = ?, description = ? WHERE id = ?', 
    [name, description, id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item updated successfully' });
  });
});
```

### **Pattern 5: Delete Item**
```javascript
app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params;
  
  db.query('DELETE FROM items WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  });
});
```

## ⚠️ Important Notes

1. **Always validate input** before using it
2. **Handle database errors** properly
3. **Use appropriate HTTP status codes**
4. **Return meaningful error messages**
5. **Test your endpoints** thoroughly
6. **Document your endpoints** for others

## 🎯 Quick Checklist

Before adding a new endpoint, ask yourself:
- [ ] What HTTP method should I use?
- [ ] What should the URL path be?
- [ ] What parameters do I need?
- [ ] How should I validate the input?
- [ ] What SQL query do I need?
- [ ] How should I handle errors?
- [ ] What should the response look like?
- [ ] How will I test this endpoint?

Follow these steps and you'll be able to add any API endpoint you need! 🚀 