import React, { useState } from "react";

export default function BookingPage() {
  const [booking, setBooking] = useState({ start_time: "", end_time: "", tutor_id: 1, student_id: 1 });

  const handleChange = e => setBooking({ ...booking, [e.target.name]: e.target.value });

  const createBooking = async () => {
    const res = await fetch("http://localhost:8000/bookings/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    });
    const data = await res.json();
    alert(data.message || data.detail);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Create Booking</h2>
      <input
        type="datetime-local"
        name="start_time"
        value={booking.start_time}
        onChange={handleChange}
      />
      <input
        type="datetime-local"
        name="end_time"
        value={booking.end_time}
        onChange={handleChange}
      />
      {/* Tutor/student could be dropdowns in real app */}
      <button onClick={createBooking}>Book Slot</button>
    </div>
  );
}
