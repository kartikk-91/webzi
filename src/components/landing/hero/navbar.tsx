'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  motion,
  useAnimation,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navlinks = [
  { navlink: 'Features', url: '/features' },
  { navlink: 'Token', url: '/token' },
  { navlink: 'Process', url: '/process' },
  { navlink: 'Roadmap', url: '/roadmap' },
]

const Navbar = () => {
  const controls = useAnimation()
  const { scrollY } = useScroll()
  const [screenWidth, setScreenWidth] = useState<number>(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth)
    setScreenWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest > 100) {
      controls.start({
        width: screenWidth > 1280 ? '60%' : '90%',
        backgroundColor: 'rgb(21, 21, 21)',
        borderRadius: '50px',
        boxShadow: '0px 5px 15px 0px rgba(255, 204, 102, 0.3)',
        transition: { duration: 0.4, ease: 'easeOut' },
      })
    } else {
      controls.start({
        width: '90%',
        backgroundColor: 'rgb(21, 21, 21)',
        borderRadius: '32px',
        boxShadow: 'none',
        transition: { duration: 0.4, ease: 'easeOut' },
      })
    }
  })

  return (
    <>
      <motion.nav
        animate={controls}
        initial={{
          width: '90%',
          backgroundColor: 'rgb(21, 21, 21)',
          borderRadius: '32px',
          boxShadow: 'none',
        }}
        className="fixed md:h-18 top-10 md:top-6 left-1/2 transform -translate-x-1/2 z-50 flex justify-between items-center px-6 py-3"
      >
        <Image
          src="/logo.png"
          alt="webzi"
          width={128}
          height={32}
          className="w-28 sm:w-32 h-auto object-contain"
          priority
        />

        
        <ul className="hidden md:flex gap-8 lg:gap-12 text-white text-sm font-semibold">
          {navlinks.map((link, idx) => (
            <li
              key={idx}
              className="cursor-pointer hover:text-gray-400 transition uppercase"
            >
              <a href={link.url}>{link.navlink}</a>
            </li>
          ))}
        </ul>

        
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Button variant={'custom1'} size={'customSize'}>
              Get Started
            </Button>
          </div>

          
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      
      {mobileOpen && (
        <div className="fixed top-20 z-40 left-1/2 -translate-x-1/2 w-[90%] rounded-xl bg-[#151515] py-6 px-4 flex flex-col gap-4 text-white text-base font-medium shadow-lg md:hidden">
          {navlinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              className="px-2 py-2 rounded hover:bg-[#1f1f1f] transition"
              onClick={() => setMobileOpen(false)}
            >
              {link.navlink}
            </a>
          ))}
          <Button variant={'custom1'} size={'customSize'} className="mt-2">
            Get Started
          </Button>
        </div>
      )}
    </>
  )
}

export default Navbar
