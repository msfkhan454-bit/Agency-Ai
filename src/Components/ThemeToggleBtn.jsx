import React, { useEffect } from 'react'
import assets from '../assets/assets'
export const ThemeToggleBtn = ({theme,setTheme,visible}) => {

    
    useEffect(()=>{
        if(theme === 'dark'){
            document.documentElement.classList.add('dark')
        }else{
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme',theme)
    },[theme])
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className={`theme-toggle-button flex size-9 items-center justify-center rounded-full border border-gray-300 dark:border-gray-600${visible ? ' is-visible' : ''}`}
      aria-hidden={!visible}
    >
      <img src={theme === 'dark' ? assets.sun_icon : assets.moon_icon} className="size-5" alt="" aria-hidden="true" />
    </button>
  )
}
export default ThemeToggleBtn
