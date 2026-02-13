import { useState } from "react";
import CustomCursor from "./Components/CustomCursor";
import Navbar from "./Components/Navbar";
import ParticleBackground from "./Components/ParticleBackground";
import About from "./Sections/About";
import Contact from "./Sections/Contact";
import Experinces from "./Sections/Experinces";
import Footer from "./Sections/Footer";
import Home from "./Sections/Home";
import Projects from "./Sections/Projects";
import Skills from "./Sections/Skills";
import Testimonials from "./Sections/Testimonials";
import React from "react";
import IntroAnimation from "./Components/IntroAnimation";



export default function App(){
  const [introDone, setIntroDone] = React.useState(false);
   return(
    <>
    {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)}/>}

    {introDone && (




    <div className="relative gradient text-white">
      <CustomCursor />
      {/* <ParticleBackground /> */}
      <Navbar />  
      <Home />
      <About />
      <Skills />
      <Projects />
      <Experinces />
      <Contact />
      <Footer />
    </div>
    )}
    </>
   )
}