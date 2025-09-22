import React from 'react'
import Header from '../components/Header';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Berita from '../components/Berita.JSX';
import Footer from '../components/Footer';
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
      
      <div>
          <Services/>
      </div>

      <div>
          <Berita/>
      </div>
      <div>
          <Footer/>
      </div>
      
           
      
         
    </div>
  )
}

export default Home;
