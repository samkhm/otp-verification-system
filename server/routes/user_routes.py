from fastapi import APIRouter, Depends, Body
from sqlalchemy.orm import Session
from controllers.user_controller import create_user, verify_user
from models.UserModel import OtpCode, UserCreate
from config.cfg import SessionLocal


router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post('/reg-user')
def register_user(user: UserCreate, db : Session = Depends(get_db)):
    return create_user(user, db)

@router.post("/verify/{user_id}")
def verifier_user(
    user_id: str,
    otp_code: OtpCode = Body(...),
    db: Session = Depends(get_db)
):
    return verify_user(user_id, otp_code, db)