import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'


const Services = () => {

  const servicesData = [
    {
      title: 'Advertising',
      description: 'We build advertising campaigns that connect your brand with the right audience.',
      icon: 'advertising'
    },
     {
      title: 'Content Marketing',
      description: 'We plan and create useful content that attracts and grows your audience.',
      icon: 'marketing'
    },
    {
      title: 'Copywriting',
      description: 'We create marketing copy that drives conversions and builds trust.',
      icon: 'copywriting'
    },
     {
      title: 'Social Media',
      description: 'We grow your social presence and build stronger relationships with your audience.',
      icon: 'social',
    }
  ]

  return (
    <section id='services' className='page-section services-section relative flex flex-col items-center gap-7 px-4
    sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white'>

     <div className="services-decoration" aria-hidden="true">
       <img src={assets.bgImage2} alt='' className="services-decoration-image dark:hidden" />
     </div>
     <Title title='How can we help?'desc="From strategy to execution,we craft digital solutions that move your business 
     forward."/>

     <div className="services-grid">
  {servicesData.map((service, index) => (
    <ServiceCard
      key={index}
      service={service}
    />
  ))}
</div>

    </section>
  )
}

export default Services
