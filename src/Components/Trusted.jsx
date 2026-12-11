import React from 'react'
import { company_logos } from '../assets/assets'

const Trusted = () => {
  return (
    <div className='trusted-section flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40
    gap-10 text-gray-700 dark:text-white/80'>
       <h3 className='font-semibold'>Trusted by leading companies</h3>

       <div className='trust-logos flex items-center justify-center flex-wrap m-4'>
          {company_logos.map((logo)=>(
            <img key={logo.alt} src={logo.src} alt={logo.alt} />
                  ))}
       </div>
    </div>
  )
}

export default Trusted
