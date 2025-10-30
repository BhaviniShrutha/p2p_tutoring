import React from "react";
import TutorSlots from "./pages/TutorSlots";
import BookingPage from "./pages/BookingPage";
export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Peer-to-Peer Tutoring Scheduler</h1>
      <TutorSlots />
      <BookingPage />
    </div>
  );
}
