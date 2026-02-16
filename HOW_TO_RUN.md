# 🚀 How to Run CogniveBharat Teach Website

## Quick Start Guide

### Step 1: Install Frontend Dependencies (If Not Already Done)

```bash
npm install
```

### Step 2: Start Frontend (Next.js)

Open **Terminal 1** (PowerShell or Command Prompt):

```bash
npm run dev
```

**Wait for this message:**
```
✓ Ready in X seconds
○ Local:        http://localhost:3000
```

✅ **Frontend is running at: http://localhost:3000**

---

### Step 3: Setup Backend (FastAPI)

Open **Terminal 2** (New PowerShell/Command Prompt window):

```bash
cd backend
```

Install Python dependencies:
```bash
pip install -r requirements.txt
```

Create `.env` file in `backend` folder:
```bash
# Create .env file with this content:
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=atharvtrigune4235@gmail.com
SENDER_PASSWORD=your_gmail_app_password_here
RECEIVER_EMAIL=atharvtrigune4235@gmail.com
```

**To get Gmail App Password:**
1. Go to https://myaccount.google.com/
2. Security → 2-Step Verification → App Passwords
3. Generate password for "Mail"
4. Copy and paste in `.env` file

### Step 4: Start Backend Server

Still in **Terminal 2** (backend folder):

```bash
uvicorn main:app --reload
```

**Wait for this message:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

✅ **Backend is running at: http://localhost:8000**

---

## 🎯 Complete Setup Summary

### Terminal 1 (Frontend):
```bash
npm run dev
```
→ Opens http://localhost:3000

### Terminal 2 (Backend):
```bash
cd backend
pip install -r requirements.txt
# Create .env file (see above)
uvicorn main:app --reload
```
→ Opens http://localhost:8000

---

## 📋 Quick Commands Reference

### Frontend Commands:
```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
```

### Backend Commands:
```bash
cd backend
pip install -r requirements.txt    # Install Python packages
uvicorn main:app --reload          # Start server
```

---

## ✅ Verify Everything is Working

1. **Frontend**: Open browser → http://localhost:3000
   - You should see the CogniveBharat Teach website

2. **Backend**: Open browser → http://localhost:8000
   - You should see: `{"message":"CogniveBharat Teach API is running"}`

3. **Test Forms**:
   - Click "Enroll Now" on any course → Form should open
   - Click "Apply for Internship" → Form should open
   - Fill Contact form → Should submit successfully

---

## 🐛 Troubleshooting

### Frontend Not Starting?
```bash
# Clean and reinstall
rm -rf node_modules .next package-lock.json
npm cache clean --force
npm install
npm run dev
```

### Backend Not Starting?
```bash
cd backend
pip install --upgrade -r requirements.txt
uvicorn main:app --reload
```

### Email Not Working?
- Check `.env` file exists in `backend` folder
- Verify Gmail App Password is correct
- Make sure 2-Step Verification is enabled

---

## 🎉 You're All Set!

Once both servers are running:
- **Website**: http://localhost:3000
- **API**: http://localhost:8000

Enjoy your fully functional CogniveBharat Teach website! 🚀
