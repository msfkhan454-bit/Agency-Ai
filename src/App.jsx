import React, { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Hero from './Components/Hero'
import Trusted from "./Components/Trusted";
import Title from "./Components/Title";
import Services from "./Components/Services";
import OurWork from "./Components/OurWork";
import Teams from "./Components/Teams";
import ContactUs from "./Components/ContactUs";
import {Toaster} from 'react-hot-toast'
import Footer from "./Components/Footer";

const App = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={`${theme === "dark" ? "dark" : ""} dark:bg-black relative`}>
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <Trusted />
      <Services />
      <OurWork />
      <Teams />
      <ContactUs />
      <Footer theme={theme}/>
    </div>
  );
};

export default App;