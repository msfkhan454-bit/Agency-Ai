import React from 'react'

const Title = ({title, desc}) => {
  return (
    <>
   <h2 className='section-title font-medium'>{title}</h2>
    <p className='section-subtitle max-w-lg text-center
    dark:text-white/75 mb-6'>{desc}</p>
    </>
  )
}

export default Title
