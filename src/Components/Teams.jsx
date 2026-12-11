import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Teams = () => {
  return (
    <section className='page-section flex flex-col items-center gap-7 px-4 sm:px-12
    lg:px-20 xl:px-32 text-gray-800 dark:text-white'>

      <Title
        title='Meet the team'
        desc="A passionate team of digital experts dedicated to your brand's success."
      />

      <div className='team-grid'>
        {teamData.map((team, index)=>(
          <article key={index} className='team-card flex items-center gap-5 p-4
          rounded-xl border border-gray-100 dark:border-gray-700 bg-white 
          dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5
          hover:scale-[1.01]'>

            <img src={team.image} alt={`${team.name}, ${team.title}`} />
            <div className='flex-1'>
              <h3>{team.name}</h3>
              <p className='text-xs'>{team.title}</p>
            </div>
          </article>
        ))}

      </div>
    </section>
  )
}

export default Teams
