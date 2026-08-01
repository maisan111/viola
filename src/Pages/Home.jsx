import React from 'react';
import HeroSection from "../components/SamanthaWebsite"
import About from "../components/About"
import Service from "../components/Services"
import HorizontalScroll from "../components/HorizontalScroll"
import Contact from "../components/Contact"
function Home() {
    return (
        <div>
           
          <HeroSection />
          <About />
          <Service />
          <Contact />
        </div>
    );
}

export default Home;