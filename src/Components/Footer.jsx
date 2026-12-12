import React from 'react'
import assets from '../assets/assets'

const Footer = ({ theme }) => {
  const currentYear = new Date().getFullYear()
  const socialLinks = [
    { label: 'Facebook', href: 'https://www.facebook.com/asif.khan.777074/following', icon: assets.facebook_icon },
    { label: 'Instagram', href: 'https://www.instagram.com/msfkhanw333/', icon: assets.instagram_icon },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/feed/', icon: assets.linkedin_icon },
    { label: 'X', href: 'https://x.com/home?lang=en', icon: assets.twitter_icon },
  ]

  return (
    <footer className="site-footer mt-24 border-t border-gray-200 px-4 pt-12 pb-6 text-gray-600 dark:border-gray-800 dark:text-gray-400 sm:mt-32 sm:px-10 lg:px-24 xl:px-40">
      <div className="footer-main grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
        <div>
          <a href="#hero" aria-label="Agency home" className="inline-flex">
            <img src={theme === 'dark' ? assets.logo_dark : assets.logo} className="w-32 sm:w-40" alt="Agency logo" />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6">From strategy to execution, we craft digital solutions that move your business forward.</p>
          <div className="mt-5 flex items-center gap-3">
            {socialLinks.map(({ label, href, icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition hover:border-primary hover:bg-white dark:border-gray-700 dark:hover:bg-gray-900">
                <img src={icon} alt="" aria-hidden="true" className="h-4 w-4 opacity-70 dark:invert" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Explore</h2>
          <ul className="footer-nav-list text-sm">
            <li><a className="transition hover:text-primary" href="#hero">Home</a></li>
            <li><a className="transition hover:text-primary" href="#services">Services</a></li>
            <li><a className="transition hover:text-primary" href="#work">Our Work</a></li>
            <li><a className="transition hover:text-primary" href="#contact">Contact Us</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Let's work together</h2>
          <p className="mt-4 max-w-xs text-sm leading-6">Have a project in mind? Tell us what you're building and let's make it happen.</p>
          <a href="mailto:hello@agency.ai" className="footer-contact mt-3 inline-flex text-sm">hello@agency.ai</a>
          <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Get in touch <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom mt-10 flex flex-col gap-3 border-t border-gray-200 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
        <p>© {currentYear} Agency. All rights reserved.</p>
        <a href="#hero" className="transition hover:text-primary">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer
