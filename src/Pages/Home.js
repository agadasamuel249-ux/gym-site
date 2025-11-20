import React, { useState } from "react";
import Hero from "../Components/Hero";
import TrainerCard from "../Components/TrainerCard";
import trainers from "../data/trainers";
import TrainerBooking from "../Components/TrainerBooking";


export default function Home() {
  const[selected,setSelected]=useState(null);
  
  function onBookClick(trainer){

    setSelected(trainer);

    const bookingSection = document.querySelector(".booking");
    if (bookingSection) {
      window.scrollTo({
        top: bookingSection.offsetTop - 100,
        behavior: "smooth"
      })
    }
  }

  return (
    <div>
      <Hero/>
 
     
    <section className="trainers">
      <h2> Meet our Trainers</h2>
      <div className="trainer-grid">
        {trainers.map((t) =>(
          <TrainerCard key={t.id} trainer= {t} onBookClick ={onBookClick}/>
        ))}
      </div>

    </section>
         

      
      <TrainerBooking selectedTrainer={selected} />
    </div>
  );
}





// import React, { useState } from "react";
// import Hero from "../Components/Hero";
// import TrainerCard from "../Components/TrainerCard";
// import trainers from "../data/trainers";
// import TrainerBooking from "../Components/TrainerBooking";


// export default function Home() {
//   const [selected, setSelected] = useState(null);
//   function onBookClick(trainer) {
  
//     document.querySelector(".booking form input")?.focus();
//     setSelected(trainer);
    
//     window.scrollTo({ top: document.querySelector(".booking").offsetTop, behavior: "smooth" });
//   }

//   return (
//     <div>
//       <Hero />
//       <section className="trainers">
//         <h2>Meet our Trainers</h2>
//         <div className="trainer-grid">
//           {trainers.map(t => (
//             <TrainerCard key={t.id} trainer={t} onBookClick={onBookClick} />
//           ))}
//         </div>
//       </section>

//       <TrainerBooking/>

      
//     </div>
//   );
// }
