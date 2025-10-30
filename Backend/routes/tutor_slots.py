from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(prefix="/slots", tags=["Tutor Slots"])

class Slot(BaseModel):
    tutor_id: int
    start_time: datetime
    end_time: datetime
    subject: str

slots_db = []  # Stores dict, not objects

@router.post("/")
def create_slot(slot: Slot):
    for s in slots_db:
        if s["tutor_id"] == slot.tutor_id and not (slot.end_time <= s["start_time"] or slot.start_time >= s["end_time"]):
            raise HTTPException(status_code=400, detail="Slot conflicts with existing one")
    slot_dict = slot.dict()
    slot_dict["slot_id"] = len(slots_db)
    slots_db.append(slot_dict)
    return {"message": "Slot created successfully", "slot": slot_dict}

@router.put("/{slot_id}")
def edit_slot(slot_id: int, slot: Slot):
    if slot_id >= len(slots_db):
        raise HTTPException(status_code=404, detail="Slot not found")
    for i, s in enumerate(slots_db):
        if i != slot_id and s["tutor_id"] == slot.tutor_id and not (slot.end_time <= s["start_time"] or slot.start_time >= s["end_time"]):
            raise HTTPException(status_code=400, detail="Slot conflicts with existing one")
    slot_dict = slot.dict()
    slot_dict["slot_id"] = slot_id
    slots_db[slot_id] = slot_dict
    return {"message": "Slot updated successfully", "slot": slot_dict}

@router.get("/")
def get_slots():
    return {"slots": slots_db}
