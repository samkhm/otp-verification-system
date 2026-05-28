from fastapi import HTTPException
from sqlalchemy.orm import Session

from database_models.UserSchema import UserTable
from models.UserModel import OtpCode, UserCreate

from services.otp_service import generate_otp
from services.whatsapp_service import send_whatsapp_otp
from services.phone_utils import normalize_kenyan_phone


def create_user(user: UserCreate, db: Session):

    user_fname = user.fname.strip()
    user_lname = user.lname.strip()
    user_phone = user.phone.strip()
    user_email = user.email.strip()
    user_password = user.password.strip()

    # check if user exists
    if db.query(UserTable).filter(UserTable.email == user_email).first():
        raise HTTPException(status_code=409, detail="User already registered")

    if db.query(UserTable).filter(UserTable.phone == user_phone).first():
        raise HTTPException(status_code=409, detail="Phone already used")

    # generate OTP
    dynamic_otp = generate_otp()

    #check user phone to meet twilio standaerd
    user_phone_to_send_otp = normalize_kenyan_phone(user_phone)
    # send OTP via WhatsApp (Twilio)
    twilio_sid = send_whatsapp_otp(user_phone_to_send_otp, dynamic_otp)

    # save user
    db_user = UserTable(
        fname=user_fname,
        lname=user_lname,
        phone=user_phone,
        email=user_email,
        password=user_password,
        otp=dynamic_otp,
        verified=False,
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return {
        "message": "User created successfully. OTP sent via WhatsApp.",
        "user_id": db_user.id,        
        "twilio_sid": twilio_sid,
        "verified": db_user.verified
    }


def verify_user(user_id: str, code: OtpCode, db: Session):
    print("user_id", user_id)
    print("otp_code", code)
    # find user
    user = db.query(UserTable).filter(UserTable.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # build OTP string from parts
    input_otp = f"{code.num1}{code.num2}{code.num3}{code.num4}"

    # compare OTP
    if user.otp != input_otp:
        raise HTTPException(status_code=401, detail="Wrong otp")

    # verify user
    user.verified = True

    # persist changes
    db.commit()
    db.refresh(user)

    return {
        "message": "OTP verified successfully",
        "user_id": user.id,
        "verified": user.verified
    }