import React,{useState} from 'react';

export default function JoinModal({ isOpen, onClose}) {
  const[ form, setForm] = useState({name:"", email:"", number: ""});

  function handleChange(e){
    setForm({ ...form, [e.target.name]: e.target.value});

  }

  function handleSubmit(e){
    e.preventDefault();
    if (!form.name|| !form.email || !form.number){
      alert("please fill in all fields");
      return;
    }
    alert(`welcome, ${form.me} ! Your membership request has been received.`);
    setForm({ name: "", email: "", number: ""});
    onClose();
  }
  
  if(!isOpen) return null;

   
  return (

    <div className='modal-overlay'>
      <div className='modal'>
        
        <button className='modal-close' onClick={onClose}>
          &times;
        </button>

        <h2>Join Our Gym</h2>
        <form onSubmit={handleSubmit}>
          <input
          type='text'
          name='name'
          value={form.name}
          onChange={handleChange}
          placeholder='full Name'       
          />
          <input
          type='email'
          name='email'
          value={form.email}
          onChange={handleChange}
          placeholder='Email Address'
          />
           <input
           type='tel'
           name='number'
           value={form.phone}
           onChange={handleChange}
           placeholder='Phone Number'
           
           
           />


          <div className='modal-actions'>
            <button type='submit' className='btn primary'>Join Now</button>
            <button type='button' className='btn secondary' onClick={onClose}>
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  )
}
