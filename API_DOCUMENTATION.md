# StreamNest API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication Endpoints

### 1. User Registration
**POST** `/signup`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "message": "User registered successfully"
}
```

### 2. User Login
**POST** `/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 3. Forgot Password
**POST** `/forgot-password`
```json
{
  "email": "john@example.com",
  "newPassword": "newpassword123"
}
```

## Content Endpoints

### 4. Get Dashboard Content
**GET** `/dashboard-content`
Returns all sections for the dashboard (nextWatch, topMovies, shows, series)

**Response:**
```json
{
  "nextWatch": [...],
  "topMovies": [...],
  "shows": [...],
  "series": [...]
}
```

### 5. Get Content by Type
**GET** `/content/:type`
- `type`: movie, show, or series
- `limit`: number of items (default: 6)

**Example:**
```
GET /api/content/movie?limit=10
```

### 6. Get Content by ID
**GET** `/content/:id`
Returns detailed information about a specific content item.

### 7. Search Content
**GET** `/search?q=query&type=movie&category=Action`
- `q`: search query (required)
- `type`: filter by type (optional)
- `category`: filter by category (optional)

**Example:**
```
GET /api/search?q=Oppenheimer&type=movie
```

### 8. Get Content by Category
**GET** `/category/:categoryName?limit=12&page=1`
- `categoryName`: Action, Drama, Comedy, etc.
- `limit`: items per page (default: 12)
- `page`: page number (default: 1)

**Example:**
```
GET /api/category/Action?limit=20&page=2
```

### 9. Get All Categories
**GET** `/categories`
Returns all available categories.

## Admin Endpoints (Content Management)

### 10. Add New Content
**POST** `/content`
```json
{
  "title": "New Movie",
  "type": "movie",
  "category_id": 1,
  "image_url": "https://example.com/image.jpg",
  "description": "Movie description",
  "release_year": 2024,
  "rating": 8.5,
  "duration": "120 min",
  "seasons": null,
  "host": null,
  "rank_position": 7
}
```

### 11. Update Content
**PUT** `/content/:id`
```json
{
  "title": "Updated Movie Title",
  "rating": 9.0
}
```

### 12. Delete Content
**DELETE** `/content/:id`
Deletes a content item by ID.

## Analytics & Statistics

### 13. Get Trending Content
**GET** `/trending?limit=10`
Returns highly-rated content (rating >= 7.0)

### 14. Get Statistics
**GET** `/stats`
Returns comprehensive statistics:
- Total content count
- Content by type
- Content by category
- Top-rated content

**Response:**
```json
{
  "totalContent": [{"total": 24}],
  "byType": [
    {"type": "movie", "count": 6},
    {"type": "series", "count": 12},
    {"type": "show", "count": 6}
  ],
  "byCategory": [...],
  "topRated": [...]
}
```

## User Management

### 15. Get User Profile
**GET** `/user/:id`
Returns user profile information.

### 16. Update User Profile
**PUT** `/user/:id`
```json
{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

## System Endpoints

### 17. Health Check
**GET** `/health`
Returns system status.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "database": "Connected"
}
```

## HTTP Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **404**: Not Found
- **409**: Conflict
- **500**: Internal Server Error

## Error Response Format
```json
{
  "message": "Error description"
}
```

## Query Parameters

### Pagination
- `limit`: Number of items per page
- `page`: Page number (starts from 1)

### Filtering
- `type`: movie, show, series
- `category`: Category name
- `q`: Search query

### Sorting
- Content is automatically sorted by rating (descending)
- Movies are sorted by rank_position (ascending)

## Example Usage with JavaScript

```javascript
// Fetch dashboard content
const response = await fetch('http://localhost:5000/api/dashboard-content');
const data = await response.json();

// Search for movies
const searchResponse = await fetch('http://localhost:5000/api/search?q=action&type=movie');
const searchResults = await searchResponse.json();

// Add new content
const newContent = await fetch('http://localhost:5000/api/content', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'New Movie',
    type: 'movie',
    image_url: 'https://example.com/image.jpg'
  })
});
```

## Testing with cURL

```bash
# Get all categories
curl http://localhost:5000/api/categories

# Search for content
curl "http://localhost:5000/api/search?q=Oppenheimer"

# Get trending content
curl http://localhost:5000/api/trending?limit=5

# Health check
curl http://localhost:5000/api/health
``` 