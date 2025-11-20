import React, { useEffect, useState } from "react";
import trainers from "../data/trainers";

export default function TrainerBooking({ selectedTrainer}) {
  const [form, setForm] = useState({ name: "", email: "", trainerId: "", sessionType: "" });
  const [bookings, setBookings] = useState([]);


  useEffect(() =>{
    if (selectedTrainer) {
        setForm((prev)=>({
            ...prev,
            trainerId: selectedTrainer.id.toString(),
        }));
    }
  },[selectedTrainer]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleBook(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.trainerId || !form.sessionType) {
      alert("Please fill in all fields");
      return;
    }
    const trainer = trainers.find(t => t.id === Number(form.trainerId));
    const booking = { id: Date.now(), ...form, trainerName: trainer.name, rate: trainer.rate };
    setBookings(prev => [booking, ...prev]);
    setForm({ name: "", email: "", trainerId: "", sessionType: "" });
    alert(`Booking confirmed with ${trainer.name}`);
  }

  return (
    <section className="booking">
      <div className="booking-left">
        <h2>Book a Training Session</h2>
        <form onSubmit={handleBook} className="booking-form">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email address" />
          <select name="trainerId" value={form.trainerId} onChange={handleChange}>
            <option value="">Select trainer</option>
            {trainers.map(t => <option key={t.id} value={t.id}>{t.name} • ${t.rate}/session</option>)}
          </select>
          <select name="sessionType" value={form.sessionType} onChange={handleChange}>
            <option value="">Select session type</option>
            <option value="private">Private Training</option>
            <option value="general">General Gym Session</option>
          </select>
          <button className="btn primary" type="submit">Book Now</button>
        </form>
      </div>

      <div className="booking-right">
        <h3>Your Bookings</h3>
        {bookings.length === 0 && <p>No bookings yet.</p>}
        <ul className="booking-list">
          {bookings.map(b => (
            <li key={b.id}>
              <div><strong>{b.trainerName}</strong> — {b.sessionType}</div>
              <div>${b.rate}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
