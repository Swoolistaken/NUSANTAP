import React from 'react'
import Header from '../components/Header';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import About from '../components/About';
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <div>
          <Header/>
      </div>
      <div className=''>
          <NavBar/>
      </div>
      <div>
          <Hero/>
      </div>
      <div>
          <About/>
      </div>
      
           
      
         
    </div>
  )
}

export default Home;
