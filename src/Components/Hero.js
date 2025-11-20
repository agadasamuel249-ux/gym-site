import React from 'react'

export default function Hero() {
  return (
    <section className='hero'>
        <div className='hero-inner'>
            <h1>UNLOCK YOUR ULTIMATE FITNESS POTENTIAL</h1>
            <p className='hero-sub'>
               Join our community — personalized training programs, supportive staff, and flexible plans. 
            </p>
        </div>
        <div  className='hero'> 
            <a className='btn outline' href='#membership'>Membership Plans</a>
            <a className='btn primary ' href='#pricing'> Pricing Options </a>
        </div>
    </section>
  );
}
