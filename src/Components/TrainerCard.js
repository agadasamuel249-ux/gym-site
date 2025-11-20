import React from "react";

export default function TrainerCard({ trainer, onBookClick }) {
  return (
    <article className="trainer-card">
      <img src={trainer.img} alt={trainer.name} />
      <div className="trainer-body">
        <h4>{trainer.name}</h4>
        <p className="spec">{trainer.specialty} • ${trainer.rate}/sess</p>
        <p className="bio">{trainer.bio}</p>
        <div className="trainer-actions">
          <button className="btn small" onClick={() => onBookClick(trainer)}>Book</button>
        </div>
      </div>
    </article>
  );
}
