import React, { useState } from 'react'

const navLinks = [
  { name: 'Home', active: true },
  { name: 'About Us', active: false },
  { name: 'Services', active: false },
  { name: 'Insights', active: false },
  { name: 'Contact', active: false },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')

  return (
    <div className='relative px-4 sm:px-8 lg:px-18 py-4 sm:py-6 lg:py-8'>
      <div className='flex items-center justify-between'>

        {/* CTA button (left, desktop) */}
        <button className='hidden lg:block shrink-0 bg-gray-200 px-6 py-2 uppercase rounded-full tracking-widest text-sm hover:bg-black hover:text-white hover:scale-105 transition-all duration-300 cursor-pointer'>
          Digital Banking Platform
        </button>

        {/* CTA button (left, mobile - shorter) */}
        <button className='lg:hidden shrink-0 bg-gray-200 px-4 py-2 uppercase rounded-full tracking-widest text-xs hover:bg-black hover:text-white transition-all duration-300 cursor-pointer'>
          Banking Platform
        </button>

        {/* Desktop nav links (right) */}
        <div className='hidden lg:flex items-center gap-8'>
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => setActive(link.name)}
              className={`relative uppercase text-sm tracking-wide pb-1 cursor-pointer transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-black after:transition-all after:duration-300
                ${active === link.name
                  ? 'text-black after:w-full'
                  : 'text-gray-500 hover:text-black after:w-0 hover:after:w-full'}`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Hamburger (mobile/tablet, right) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className='lg:hidden shrink-0 relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 cursor-pointer group'
        >
          <span className={`block h-0.5 w-6 bg-black rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-6 bg-black rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-black rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${menuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
        <div className='flex flex-col gap-4 pb-4'>
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => { setActive(link.name); setMenuOpen(false) }}
              className={`text-left uppercase text-sm tracking-wide py-2 px-2 rounded-lg transition-all duration-300
                ${active === link.name ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar