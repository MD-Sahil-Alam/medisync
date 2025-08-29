import React from 'react'
import './home.css';
import hammy from './assets/hammy.png';
import Nav from "./nav"
const Home = () => {
  return (

    <>
    <main className='main'>

   <Nav/>      
      <div className='hero'> 
        <div className='left'>
          <div className='container'>
            <h1 className='fw-bold'>Your Friendly AI Therapist<br/>Anytime | Anywhere </h1>
        < p className=''>
          Measure & Improve Your Mental Health In Real Time
          Your Personal AI Chat Bot with 24/7 Mental 
          Wellness Support (No Judgement, No Wait)
        </p></div>

      </div>
        <div className='right'>
          <button className='btn '></button>
          <img src={hammy} alt="hammy" />

        </div>
      
      </div>
      <div className="features">
        <div className='f1'>f1
          <div className='f1right'></div>
          <div className='f1left'></div>
        </div>
        <div className='f2'>f2
          <div className='f2right'></div>
          <div className='f2left'></div>
          <div></div>
        </div>
        <div className='f3'>f3
          <div className='f3right'></div>
          <div className='f3left'></div>
        </div>
        <div className='footer'>footer</div>
      </div>

        </main>
    </>
  )
};

export default Home