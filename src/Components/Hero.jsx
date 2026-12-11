
import React from 'react'
import assets from '../assets/assets'

const Hero = () => {
  return (
    <div
      id='hero'
      className='page-section hero-section flex flex-col items-center gap-6
      px-4 sm:px-12 lg:px-24 xl:px-40
      text-center w-full overflow-hidden
      text-gray-700 dark:text-white dark:bg-gray-950'
    >

      <h1 className='hero-title font-medium'>
        Turning imagination into
        <span className='bg-gradient-to-r from-[#5044E5] to-[#4d8cea]
        bg-clip-text text-transparent'>
          {' '}digital
        </span>
        {' '}impact.
      </h1>

      <p className='hero-subtitle text-sm sm:text-lg font-medium
      dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3'>
        Creating meaningful connections and turning
        big ideas into interactive digital experiences.
      </p>

      <div className="hero-actions flex flex-wrap justify-center gap-3">
        <a className="agency-btn agency-btn--primary" href="#contact">Get started</a>
        <a className="agency-btn agency-btn--secondary" href="#work">View our work</a>
      </div>

      <div className='hero-visual relative w-full max-w-6xl'>
        <img
          src={assets.hero_img}
          alt="Digital agency project showcase"
          className='hero-preview w-full'
        />
         <img
    src={assets.bgImage1}
    alt=""
    aria-hidden="true"
    className='hero-decoration-image pointer-events-none absolute -top-40 -right-40
    sm:-top-100 sm:-right-70 -z-0 dark:opacity-60' />
      </div>

    </div>
  )
}

export default Hero
