
import React, { useState } from "react";
import assets from "../assets/assets";
import ThemeToggleBtn from "./ThemeToggleBtn";

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen,setSidebarOpen]=useState(false)
  const closeMenu = () => setSidebarOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 font-medium">
        <a href="#hero" className="brand-link" aria-label="Agency home">
          <img src={theme === "dark" ? assets.logo_dark : assets.logo} className="w-32 sm:w-40" alt="Agency logo" />
        </a>

        <nav id="site-navigation" className={`site-nav text-gray-700 dark:text-white sm:text-sm ${sidebarOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <button type="button" className="nav-close-button" onClick={closeMenu} aria-label="Close navigation">×</button>
          <a onClick={closeMenu} href="#hero">Home</a>
          <a onClick={closeMenu} href="#services">Services</a>
          <a onClick={closeMenu} href="#work">Our Work</a>
          <a onClick={closeMenu} href="#contact">Contact Us</a>
          <a onClick={closeMenu} href="#contact" className="nav-mobile-contact agency-btn agency-btn--secondary">Contact <img src={assets.arrow_icon} width={14} alt="" /></a>
        </nav>

        <div className="header-controls flex items-center gap-2 sm:gap-4">
          <ThemeToggleBtn theme={theme} setTheme={setTheme} visible={true} />
          <button type="button" className="nav-menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation" aria-controls="site-navigation" aria-expanded={sidebarOpen}>
            <img src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon} alt="" />
          </button>
          <a href="#contact" className="header-contact-link agency-btn agency-btn--primary">Contact <img src={assets.arrow_icon} width={14} alt="" /></a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
