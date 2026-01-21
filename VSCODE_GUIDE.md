# Running Food Order Management System in Visual Studio Code

## Quick Start Guide

### Prerequisites
1. **Visual Studio Code** installed
2. **Node.js** installed (v14+)
3. **MongoDB** installed and running

---

## Method 1: Using VS Code Integrated Terminal (Recommended)

### Step 1: Open Project in VS Code
1. Open Visual Studio Code
2. File → Open Folder
3. Select `Food order MS` folder

### Step 2: Open Two Terminals
1. Press `` Ctrl + ` `` to open terminal
2. Click the **"+"** button to create a second terminal
3. You should now have 2 terminal tabs

### Step 3: Run Backend Server
**In Terminal 1:**
```bash
cd server
npm run dev
```
You should see:
```
Server running on port 5000
MongoDB Connected: 127.0.0.1
```

### Step 4: Run Frontend Client
**In Terminal 2:**
```bash
cd client
npm run dev
```
You should see:
```
VITE ready in XXX ms
Local: http://localhost:5177/
```

### Step 5: Open in Browser
- Click the link `http://localhost:5177` or
- Press `Ctrl` and click the link in terminal

---

## Method 2: Using VS Code Tasks (Advanced)

I've created task configurations for you. Just press:
- **`Ctrl + Shift + B`** → Select "Run Both Servers"

Or use Command Palette:
- **`Ctrl + Shift + P`** → Type "Tasks: Run Task" → Select task

---

## Method 3: Using NPM Scripts View

1. Open **Explorer** sidebar (`Ctrl + Shift + E`)
2. Look for **NPM SCRIPTS** section at bottom
3. Expand `server` → Click ▶️ next to `dev`
4. Expand `client` → Click ▶️ next to `dev`

---

## Troubleshooting

### Port 5000 Already in Use
**Solution 1: Kill the process**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill it (replace XXXX with PID)
taskkill /F /PID XXXX
```

**Solution 2: Change port**
Edit `server/.env`:
```env
PORT=5001
```
Then update frontend API URLs to use port 5001.

### MongoDB Not Connected
1. Start MongoDB:
   ```bash
   net start MongoDB
   ```
2. Or run manually:
   ```bash
   mongod
   ```

### PowerShell Execution Error (PSSecurityException)
If you see an error like `PSSecurityException` or `UnauthorizedAccess` when running tasks:

1. Open **PowerShell** as **Administrator**
2. Run this command:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter
4. Restart VS Code

---

## Useful VS Code Shortcuts

| Action | Shortcut |
|--------|----------|
| Open Terminal | `` Ctrl + ` `` |
| New Terminal | `Ctrl + Shift + ` ` |
| Split Terminal | `Ctrl + Shift + 5` |
| Toggle Terminal | `Ctrl + J` |
| Run Task | `Ctrl + Shift + B` |
| Command Palette | `Ctrl + Shift + P` |

---

## Recommended VS Code Extensions

1. **ES7+ React/Redux/React-Native snippets** - For React development
2. **Tailwind CSS IntelliSense** - For Tailwind autocomplete
3. **MongoDB for VS Code** - To view database
4. **Thunder Client** - To test API endpoints
5. **Error Lens** - Better error display

---

## Project Structure in VS Code

```
Food order MS/
├── 📁 server/          ← Backend (Port 5000)
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── index.js       ← Start here
│
├── 📁 client/          ← Frontend (Port 5177)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx    ← Start here
│   └── package.json
│
└── README.md
```

---

## Testing Your Setup

1. ✅ Backend running: Visit http://localhost:5000
2. ✅ Frontend running: Visit http://localhost:5177
3. ✅ Login with: `customer@example.com` / `password123`
4. ✅ Browse menu and add items to cart

---

## Stopping the Servers

**In each terminal:**
- Press `Ctrl + C`
- Type `Y` to confirm

Or close the terminal tabs.

---

## Tips for Development

1. **Auto-reload**: Both servers auto-reload on file changes
2. **Console logs**: Check terminal for errors
3. **Browser DevTools**: Press `F12` to debug frontend
4. **MongoDB Compass**: Use to view database visually

---

Need help? Check the main README.md or QUICKSTART.md!
