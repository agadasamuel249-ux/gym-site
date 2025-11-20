import React,{useState,useEffect} from 'react'

export default function ShopBooking({selectedShp}) {
    const[form, setForm] = useState({name:"", email:"",ItemName:"", price:""});
    const[purchases, setPurchases]= useState([]);
    useEffect(()=>{
        if (selectedShp){
            setForm((prev)=>)
        }
    })

  return (
    <div></div>
  )
}
