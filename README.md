# CogniveBharat Teach Website

A modern, SEO-optimized Next.js website for CogniveBharat Teach (CBT) - an AI-powered software and technology training company.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: FastAPI, Python
- **Email**: SMTP (Gmail)

## Setup Instructions

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment (recommended):
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file in `backend` directory:
```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=atharvtrigune4235@gmail.com
SENDER_PASSWORD=your_gmail_app_password_here
RECEIVER_EMAIL=atharvtrigune4235@gmail.com
```

**Important**: To get a Gmail App Password:
- Go to Google Account → Security → 2-Step Verification → App Passwords
- Generate a new app password for "Mail"
- Use that password in the `.env` file

5. Run FastAPI server:
```bash
uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`

### Quick Start (Windows)

Double-click `start-dev.bat` to start both servers automatically.

### Quick Start (Linux/Mac)

```bash
chmod +x start-dev.sh
./start-dev.sh
```

## Features

- SEO-optimized with Next.js metadata API
- Responsive design for all devices
- Contact form with email notifications
- Course enrollment system
- Internship application form
- Modern UI with custom color scheme

## Project Structure

```
/
├── app/
│   ├── layout.jsx
│   ├── page.jsx
│   └── globals.css
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Training.jsx
│   ├── Technologies.jsx
│   ├── WhyChooseUs.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── backend/
│   ├── main.py
│   └── requirements.txt
└── package.json
```

## Color Scheme

- Primary (Blue): #2563EB
- Secondary (Indigo): #4F46E5
- Accent (Orange): #F97316
- Background: #F9FAFB
- Text: #1F2937
