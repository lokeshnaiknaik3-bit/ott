# Postman Setup Guide for StreamNest API

## 🚀 Step 1: Download and Install Postman

1. Go to: https://www.postman.com/downloads/
2. Download for Windows
3. Install and create a free account
4. Open Postman

## 🎯 Step 2: Create a Collection

1. Click **"New"** → **"Collection"**
2. Name it: **"StreamNest API"**
3. Click **"Create"**

## ⚙️ Step 3: Set Up Environment Variables

1. Click **"Environments"** → **"New"**
2. Name: **"StreamNest Local"**
3. Add these variables:

| Variable | Initial Value | Current Value |
|----------|---------------|---------------|
| `base_url` | `http://localhost:5000/api` | `http://localhost:5000/api` |
| `user_id` | `1` | `1` |
| `content_id` | `1` | `1` |

4. Click **"Save"**
5. Select this environment from the dropdown

## 📝 Step 4: Create API Requests

### **Request 1: Health Check**
1. Click **"New"** → **"Request"**
2. Name: **"Health Check"**
3. Method: **GET**
4. URL: `{{base_url}}/health`
5. Click **"Save"** → **"StreamNest API"**

### **Request 2: Get All Categories**
1. Click **"New"** → **"Request"**
2. Name: **"Get Categories"**
3. Method: **GET**
4. URL: `{{base_url}}/categories`
5. Click **"Save"**

### **Request 3: Get Dashboard Content**
1. Click **"New"** → **"Request"**
2. Name: **"Dashboard Content"**
3. Method: **GET**
4. URL: `{{base_url}}/dashboard-content`
5. Click **"Save"**

### **Request 4: Search Content**
1. Click **"New"** → **"Request"**
2. Name: **"Search Content"**
3. Method: **GET**
4. URL: `{{base_url}}/search`
5. Go to **"Params"** tab:
   - Key: `q`, Value: `Oppenheimer`
   - Key: `type`, Value: `movie`
6. Click **"Save"**

### **Request 5: Get Movies by Year**
1. Click **"New"** → **"Request"**
2. Name: **"Movies by Year"**
3. Method: **GET**
4. URL: `{{base_url}}/movies/year/2023`
5. Go to **"Params"** tab:
   - Key: `limit`, Value: `5`
6. Click **"Save"**

### **Request 6: Get Trending Content**
1. Click **"New"** → **"Request"**
2. Name: **"Trending Content"**
3. Method: **GET**
4. URL: `{{base_url}}/trending`
5. Go to **"Params"** tab:
   - Key: `limit`, Value: `10`
6. Click **"Save"**

### **Request 7: Get Content by Category**
1. Click **"New"** → **"Request"**
2. Name: **"Content by Category"**
3. Method: **GET**
4. URL: `{{base_url}}/category/Action`
5. Go to **"Params"** tab:
   - Key: `limit`, Value: `6`
   - Key: `page`, Value: `1`
6. Click **"Save"**

### **Request 8: Get Statistics**
1. Click **"New"** → **"Request"**
2. Name: **"Get Statistics"**
3. Method: **GET**
4. URL: `{{base_url}}/stats`
5. Click **"Save"**

## 🔐 Step 9: Authentication Requests

### **Request 9: User Registration**
1. Click **"New"** → **"Request"**
2. Name: **"Register User"**
3. Method: **POST**
4. URL: `{{base_url}}/signup`
5. Go to **"Body"** tab → **"raw"** → **"JSON"**
6. Add this JSON:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```
7. Click **"Save"**

### **Request 10: User Login**
1. Click **"New"** → **"Request"**
2. Name: **"Login User"**
3. Method: **POST**
4. URL: `{{base_url}}/login`
5. Go to **"Body"** tab → **"raw"** → **"JSON"**
6. Add this JSON:
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```
7. Click **"Save"**

## 🛠️ Step 10: Admin Content Management

### **Request 11: Add New Content**
1. Click **"New"** → **"Request"**
2. Name: **"Add Content"**
3. Method: **POST**
4. URL: `{{base_url}}/content`
5. Go to **"Body"** tab → **"raw"** → **"JSON"**
6. Add this JSON:
```json
{
  "title": "Test Movie",
  "type": "movie",
  "category_id": 1,
  "image_url": "https://image.tmdb.org/t/p/w500/test.jpg",
  "description": "A test movie for API testing",
  "release_year": 2024,
  "rating": 8.5,
  "duration": "120 min"
}
```
7. Click **"Save"**

### **Request 12: Update Content**
1. Click **"New"** → **"Request"**
2. Name: **"Update Content"**
3. Method: **PUT**
4. URL: `{{base_url}}/content/{{content_id}}`
5. Go to **"Body"** tab → **"raw"** → **"JSON"**
6. Add this JSON:
```json
{
  "title": "Updated Test Movie",
  "rating": 9.0
}
```
7. Click **"Save"**

### **Request 13: Delete Content**
1. Click **"New"** → **"Request"**
2. Name: **"Delete Content"**
3. Method: **DELETE**
4. URL: `{{base_url}}/content/{{content_id}}`
5. Click **"Save"**

## 🧪 Step 11: Testing Your API

### **Before Testing:**
1. Make sure your server is running:
```bash
cd backend
npm start
```

2. Make sure your database is set up:
```bash
mysql -u root -psanju < create_db.sql
```

### **Testing Order:**
1. **Health Check** - Verify server is running
2. **Get Categories** - Check database connection
3. **Dashboard Content** - Test main functionality
4. **Search Content** - Test search feature
5. **Register User** - Test authentication
6. **Login User** - Test login
7. **Add Content** - Test content creation
8. **Update Content** - Test content modification
9. **Delete Content** - Test content deletion

## 📊 Step 12: Understanding Responses

### **Success Response (200/201):**
```json
{
  "message": "Success message",
  "data": [...]
}
```

### **Error Response (400/404/500):**
```json
{
  "message": "Error description"
}
```

## 🔧 Step 13: Troubleshooting

### **Common Issues:**

1. **"Connection refused"**
   - Check if server is running on port 5000
   - Run: `npm start` in backend folder

2. **"Database error"**
   - Check MySQL is running
   - Verify database credentials in server.js
   - Run database setup: `mysql -u root -psanju < create_db.sql`

3. **"CORS error"**
   - Server already has CORS enabled
   - Check if you're using the correct URL

4. **"Not found" errors**
   - Check if the endpoint URL is correct
   - Verify the HTTP method (GET/POST/PUT/DELETE)

## 🎯 Step 14: Advanced Features

### **Using Environment Variables:**
- Change `user_id` and `content_id` in environment
- All requests will automatically update

### **Saving Responses:**
- Click **"Save Response"** to save API responses
- Useful for testing and documentation

### **Running Collections:**
- Click **"Run Collection"** to test all requests
- Set up automated testing

## 📱 Quick Reference

### **Base URL:** `http://localhost:5000/api`

### **Most Used Endpoints:**
- `GET /health` - Server status
- `GET /dashboard-content` - Main dashboard data
- `GET /search?q=query` - Search content
- `POST /signup` - Register user
- `POST /login` - Login user

### **Environment Variables:**
- `{{base_url}}` - API base URL
- `{{user_id}}` - Current user ID
- `{{content_id}}` - Current content ID

Now you're ready to test your StreamNest API with Postman! 🚀 