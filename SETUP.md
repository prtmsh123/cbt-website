# Setup Guide for CogniveBharat Teach

## Quick Start

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 3. Configure Email (Required for Forms)

Create a `.env` file in the `backend` directory:

```env
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SENDER_EMAIL=atharvtrigune4235@gmail.com
SENDER_PASSWORD=your_gmail_app_password
RECEIVER_EMAIL=atharvtrigune4235@gmail.com
```

**Important**: To get a Gmail App Password:
1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Go to Security → App Passwords
4. Generate a new app password for "Mail"
5. Use that password in the `.env` file

### 4. Run the Application

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd backend
uvicorn main:app --reload
```

### 5. Access the Website

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## Features

✅ SEO-optimized with Next.js metadata API
✅ Responsive design for all devices
✅ Contact form with email notifications
✅ Course enrollment system with card view
✅ Internship application form
✅ Modern UI with custom color scheme
✅ All forms send emails to atharvtrigune4235@gmail.com

## Troubleshooting

### Email not working?
- Make sure you've set up the `.env` file in the `backend` directory
- Verify your Gmail App Password is correct
- Check that 2-Step Verification is enabled on your Google Account

### CORS errors?
- Make sure both frontend (port 3000) and backend (port 8000) are running
- Check that the backend CORS settings match your frontend URL
