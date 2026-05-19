# 📋 How to Run — CaterSearch Platform

## ⚡ Prerequisites

- **Node.js** v18 or higher — https://nodejs.org
- **npm** v9+ (comes with Node.js)
- **MongoDB** running locally or a MongoDB Atlas URI

Check your versions:
```bash
node -v   # should be v18+
npm -v    # should be v9+
```

---

## 🏃 Option A: Quick Setup (Recommended)

### Mac / Linux
```bash
chmod +x setup.sh
./setup.sh
```

### Windows
Double-click `setup.bat`

Then follow the instructions printed in the terminal.

---

## 🔨 Option B: Manual Setup

### Terminal 1 — Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env        # Mac/Linux
copy .env.example .env      # Windows

# Start the server (development mode with auto-restart)
npm run dev

# OR start in production mode
npm start
```

✅ Backend will be running at: **http://localhost:5000**  
✅ Test it: open http://localhost:5000/api/health in your browser

---

### Terminal 2 — Frontend

Open a **new terminal window**, then:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local        # Mac/Linux
copy .env.example .env.local      # Windows

# Start the development server
npm run dev
```

✅ Frontend will be running at: **http://localhost:3000**  
✅ Visit: **http://localhost:3000/caterers**

---

## 🗄 Database Options

### Option 1: Local MongoDB
1. Install MongoDB Community Edition: https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - Mac: `brew services start mongodb-community`
   - Windows: Start "MongoDB" in Services
   - Linux: `sudo systemctl start mongod`
3. Edit `backend/.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/catering-platform
   ```
4. Restart the backend server
5. Optional: run `npm run seed` from `backend` to import the existing JSON seed data into MongoDB

### Option 2: MongoDB Atlas (Free Cloud)
1. Sign up at https://cloud.mongodb.com
2. Create a free M0 cluster
3. Go to Database Access → Add Database User
4. Go to Network Access → Allow access from anywhere (0.0.0.0/0)
5. Click "Connect" → "Drivers" → copy the URI
6. Edit `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/catering-platform
   ```
7. Restart the backend server

---

## ✅ Verify Everything Works

| Check | URL | Expected |
|-------|-----|----------|
| Backend health | http://localhost:5000/api/health | `{"status":"OK",...}` |
| All caterers | http://localhost:5000/api/caterers | MongoDB caterer list |
| Frontend | http://localhost:3000/caterers | Caterer cards UI |

---

## 🛠 Troubleshooting

### "Port 5000 already in use"
```bash
# Mac/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### "Module not found" errors
```bash
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install
```

### CORS errors in browser
Make sure `FRONTEND_URL=http://localhost:3000` is set in `backend/.env`

### Frontend can't reach backend
Make sure `NEXT_PUBLIC_API_URL=http://localhost:5000` is set in `frontend/.env.local`

---

## 🧪 Test the API (cURL)

```bash
# Get all caterers
curl http://localhost:5000/api/caterers

# Get single caterer
curl http://localhost:5000/api/caterers/cat-001

# Add a caterer
curl -X POST http://localhost:5000/api/caterers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Caterer",
    "location": "Pune, Maharashtra",
    "pricePerPlate": 600,
    "cuisines": ["North Indian", "Chinese"],
    "rating": 4.5
  }'
```

---

## 📱 Features to Try

1. **Search** — Type in the search box to filter caterers by name
2. **Filters** — Click "Filters" to show price range slider and presets
3. **Sort** — Use the sort dropdown to sort by rating, price, or name
4. **Add Caterer** — Click "+ Add Caterer" or "List Your Service" to open the form
5. **Scroll** — Notice the parallax hero and scroll animations

---

## 🌐 Production Build

```bash
# Frontend
cd frontend
npm run build
npm start           # serves on port 3000

# Backend
cd backend
npm start           # runs server.js directly
```
