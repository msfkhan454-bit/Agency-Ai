import React from 'react'
import Title from './Title'
import assets from '../assets/assets'

const OurWork = () => {

  const workData = [
    {
      title: 'Mobile app marketing',
      description: 'Launch campaign that grew app installs by 40% in three months.',
      image: assets.work_mobile_app
    },
    {
      title: 'Dashboard management',
      description: 'A clearer analytics workspace that cut weekly reporting time by 35%.',
      image: assets.work_dashboard_management
    },
    {
      title: 'Fitness app promotion',
      description: 'A focused launch that lifted fitness app trial sign-ups by 28%.',
      image: assets.work_fitness_app
    }
  ]

  return (
    <section id="work" className='page-section flex flex-col items-center gap-7
    px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700
    dark:text-white'>
      <Title title='Our latest work' desc='From strategy to execution, we craft digital solutions that move your
        business forward.'/>

      <div className='work-grid'>
        {
          workData.map((work, index) => (
            <a
              key={index}
              href="#contact"
              className='work-card'
              aria-label={`Ask us about ${work.title}`}
            >
              <img
                src={work.image}
                alt={`${work.title} project preview`}
              />
              <div className="work-card-content">
              <h3 className='mb-2 text-lg font-semibold'>
                {work.title}
              </h3>

              <p>
                {work.description}
              </p>
              <span className="work-card-cta">View project <span aria-hidden="true">→</span></span>
              </div>
            </a>
          ))
        }
      </div>
    </section>
  )
}

export default OurWork
