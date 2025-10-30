from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(prefix="/bookings", tags=["Bookings"])

class Booking(BaseModel):
    student_id: int
    tutor_id: int
    start_time: datetime
    end_time: datetime

bookings_db = []

@router.post("/")
def create_booking(booking: Booking):
    for b in bookings_db:
        if b["tutor_id"] == booking.tutor_id and not (booking.end_time <= b["start_time"] or booking.start_time >= b["end_time"]):
            raise HTTPException(status_code=400, detail="Tutor already booked at this time")
    bookings_db.append(booking.dict())
    return {"message": "Booking created successfully", "booking": booking.dict()}

@router.get("/")
def get_bookings():
    return {"bookings": bookings_db}
