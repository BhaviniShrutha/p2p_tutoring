from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import tutor_slots, booking

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For localhost dev only!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(tutor_slots.router)
app.include_router(booking.router)

@app.get("/")
def home():
    return {"message": "Peer-to-peer tutoring scheduler API running!"}
