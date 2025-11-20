import React from "react";
const classesData = [
  {
    name: "Yoga",
    description: "Relax and stretch with yoga classes.",
    image: "/Images/group-of-diverse-people-practicing-yoga-free-photo.jpg",
  },
  {
    name: "HIIT",
    description: "High-Intensity Interval Training for a full-body workout.",
    image: "/Images/handsome-young-male-athlete-doing-morning-exercises-outdoors-against-urban-building-photo.jpg",
  },
  {
    name: "Spin",
    description: "Spin classes to boost your cardio endurance.",
    image: "/Images/cycling-on-exercise-bikes-two-attractive-young-women-in-sports-clothing-exercising-on-gym-bicycles-free-photo.jpg",
  },
];

export default function Classes() {
  return (
    <section className="page">
      <h2>Classes</h2>
      <p>List of yoga, HIIT, spin, and more.</p>

      <div className="classes-container">
        {classesData.map((cls) => (
          <div key={cls.name} className="class-card">
            <img src={cls.image} alt={cls.name} />
            <h3>{cls.name}</h3>
            <p>{cls.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


// export default function Classes(){
//   return (
//     <section className="page">
//       <h2>Classes</h2>
//       <p>List of yoga, HIIT, spin, and more.</p>


      
//     </section>
//   );
// }
