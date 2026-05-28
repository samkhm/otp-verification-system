from fastapi import FastAPI
from config.cfg import engine
from database_models import UserSchema
from routes import user_routes
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

UserSchema.Base.metadata.create_all(bind=engine)

origins = [
    "http://localhost:5173", #local

    "http://192.168.1.175:5173", #network   
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_routes.router, prefix="/api/auth")

@app.get('/')
def test_route():
    return {
        "message": "Success"
    }