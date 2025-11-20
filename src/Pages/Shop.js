import React from "react";
const shopData =[
    {
        name: "Yoga kit",
        image: "./Images/water-bottle-sneakers-dumbbells-on-a-gymnastic-mat-photo.jpg",
        price: "200$"

    },
    {
        name: "Gym clothes set for females",
        image:"./Images/athlete-s-set-with-female-clothing-and-bottle-of-water-on-dark-background-photo.jpg",
        price: "50$"

    },
    {
        name:"Gym clohes, set for males",
        image:"./Images/ba-sport-workout-kit-sports (2).jpg",
        price:"60$"
    },
   {
    name: "Dumbells, lighter weight category",
    image: "./Images/closeup-of-kilogram-dumbbells-placed-on-a-dumbbell-rack-at-the-gym-weight-training-equipment-free-photo.jpg",
    price:"300$"
   },
   {
    name: "Dumbells, heavier category",
    image: "./Images/a-barbell-is-sitting-on-a-black-floor-free-photo.jpg",
    price:"400$" 
   },
   {
    name: "Weight lifts",
    image:"/Images/weight-lifting-equipment-outdoors-powerlifting-competition-closeups-with-athletic-equipment-free-photo.jpg",
    price: "50$"
   },
   {
    name:"Protein Powder Suppliments",
    image:"./Images/glass-jar-of-protein-powder-on-wooden-surface-near-dumbbell-free-photo.jpeg",
    price: "10$",
   },
   {
    name:"Nutrition and Food suppliments",
    image:"./Images/sports-nutrition-and-bioactive-food-supplements-protein-white-jar-of-sports-nutrition-in-the-gym-gym-in-the-background-photo.jpg",
    price:"15$"
   },
   {
    name:"Vitamin B12",
    image:"./Images/vitamin-b12-4796944_1280.jpg",
    price:"17$"

   },
   {
    name:"Vitamin A",
    image:"/Images/vitamin-1276834_1280.jpg",
    price:"15$"

   },
   {
    name:"Adjustable Weight Lifts",
    image:"./Images/istockphoto-640079198-1024x1024.jpg",
    price:"500$",

   },
   {
    name:"Threadmill",
    image:"./Images/istockphoto-1454463962-1024x1024.jpg",
    price:"350$"


   }


]
export default function Shop({onShopClick}) {
    return  (
    <section className="shop-section">
        <h2>Shop</h2>
        <p>Merch,equipments and supplements .</p>
        <div className="shop-container">
            {shopData.map((shp)=>
            <div key={shp.name} className="shop-card"> 
            <img src={shp.image} alt={shp.name} className="shop-image" />
           <h3>{shp.name}</h3>
           <p className="shop-price">
            {shp.price}
           </p>
           <div className="shp-btn-contain"> 
            <button className="shp-btn" onClick={() =>onShopClick(shp)}>
                Shop
            </button>
           </div>
            </div>
            )}
        </div>
    </section>
    
        
   );   
         
}

   
   
            {/* <div className="Shop-container"></div>
            {shopData.map((shp)=>
            <div key={shp.name} className="shop-card">
                <img src={shp.image} alt={shp.name}/>
                <h3> {shp.name}</h3>
            </div>
             */}
    // return (<section className="page"><h2>Shop</h2><p>Merch and supplements.</p></section>; }
