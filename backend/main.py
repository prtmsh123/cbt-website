from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import smtplib
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FormData(BaseModel):
    name: str
    mobile: str
    email: str
    course: Optional[str] = "General Inquiry"
    message: Optional[str] = ""

def send_email(form_data: FormData):
    # Email configuration - defaults to specified email
    smtp_server = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    sender_email = os.getenv("SENDER_EMAIL", "atharvtrigune4235@gmail.com")
    sender_password = os.getenv("SENDER_PASSWORD", "opblwqqdwunwuvsz")
    receiver_email = os.getenv("RECEIVER_EMAIL", "prathmeshpawar206@gmail.com")
    
    # Check if password is set
    if not sender_password:
        print("Warning: SENDER_PASSWORD not set. Email functionality will not work.")
        print("Please set SENDER_PASSWORD in .env file or environment variables.")
        return False
    
    # Create message
    msg = MIMEMultipart()
    msg['From'] = sender_email
    msg['To'] = receiver_email
    msg['Subject'] = f"New {form_data.course} Inquiry from {form_data.name}"
    
    # Email body
    body = f"""
    New Inquiry Received
    
    Name: {form_data.name}
    Mobile: {form_data.mobile}
    Email: {form_data.email}
    Course/Program: {form_data.course}
    Message: {form_data.message if form_data.message else 'N/A'}
    
    ---
    This email was sent from CogniveBharat Teach website.
    """
    
    msg.attach(MIMEText(body, 'plain'))
    
    try:
        # Connect to server and send email
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(sender_email, sender_password)
        text = msg.as_string()
        server.sendmail(sender_email, receiver_email, text)
        server.quit()
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False

@app.get("/")
def read_root():
    return {"message": "CogniveBharat Teach API is running"}


from fastapi import HTTPException
@app.post("/api/submit-form")
async def submit_form(form_data: FormData):
    try:
        # Send email
        email_sent = send_email(form_data)
        
        if not email_sent:
            raise HTTPException(status_code=500, detail="Email sending failed")

        else:
            return {
                "success": True,
                "message": "Mail send..."
            }
    except Exception as e:
        return {
            "success": False,
            "message": f"Error processing request: {str(e)}"
        }
