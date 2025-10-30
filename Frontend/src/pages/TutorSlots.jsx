import React, { useState, useEffect } from "react";

export default function TutorSlots() {
  const [slots, setSlots] = useState([]);
  const [slot, setSlot] = useState({ tutor_id: 1, start_time: "", end_time: "", subject: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/slots/")
      .then(res => res.json())
      .then(data => setSlots(data.slots));
  }, []);

  const handleChange = e => setSlot({ ...slot, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    const method = editId !== null ? "PUT" : "POST";
    const url = `http://localhost:8000/slots/${editId !== null ? editId : ""}`;
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(slot),
    });
    const data = await res.json();
    alert(data.message || data.detail);
    setEditId(null);
    setSlot({ tutor_id: 1, start_time: "", end_time: "", subject: "" });
    fetch("http://localhost:8000/slots/")
      .then(res => res.json())
      .then(data => setSlots(data.slots));
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Tutor Slot Create/Edit</h2>
      <input
        type="datetime-local"
        name="start_time"
        value={slot.start_time}
        onChange={handleChange}
      />
      <input
        type="datetime-local"
        name="end_time"
        value={slot.end_time}
        onChange={handleChange}
      />
      <input
        placeholder="Subject"
        name="subject"
        value={slot.subject}
        onChange={handleChange}
      />
      <button onClick={handleSubmit}>{editId !== null ? "Update Slot" : "Save Slot"}</button>
      <ul>
        {slots.map(s => (
          <li key={s.slot_id}>
            {s.start_time} - {s.end_time} ({s.subject})
            <button onClick={() => {
              setEditId(s.slot_id);
              setSlot({
                tutor_id: s.tutor_id,
                start_time: s.start_time,
                end_time: s.end_time,
                subject: s.subject,
              });
            }}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
