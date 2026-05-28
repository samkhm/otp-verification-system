import os
from dotenv import load_dotenv
from twilio.rest import Client

load_dotenv()

account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")

client = Client(account_sid, auth_token)


def send_whatsapp_otp(phone: str, otp: str):

    message = client.messages.create(
        from_="whatsapp:+14155238886",
        body=f"Your OTP is: {otp}",
        to=f"whatsapp:{phone}"
    )

    return message.sid