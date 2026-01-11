'use client'

import Image from 'next/image'
import React from 'react'

const socialLinks = [
  { icon: '/team/fb.png', alt: 'Facebook', size: 10 },
  { icon: '/team/x.png', alt: 'X', size: 16 },
  { icon: '/team/tl.png', alt: 'Telegram', size: 16 },
  { icon: '/team/dis.png', alt: 'Discord', size: 16 },
]

const CTA2 = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center gap-8 overflow-hidden px-4 py-20 sm:py-28 lg:py-32">
      <Image
        src="/logo.png"
        alt="webzi"
        width={150}
        height={50}
        className="w-28 sm:w-32 h-auto object-contain z-30"
        priority
      />

      <Image
        src="/hero-light.png"
        alt="hero bg"
        width={800}
        height={800}
        className="absolute z-10 bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 w-[600px] sm:w-[700px] md:w-[800px] h-auto object-cover"
        priority
      />

      <Image
        src="/aster-3.png"
        alt="aster"
        width={200}
        height={200}
        className="w-[300px] sm:w-[400px] md:w-[450px] h-auto absolute bottom-2 -left-8 hidden md:block sm:left-10 animate-float-slow z-0"
      />
      <Image
        src="/aster-7.png"
        alt="aster"
        width={200}
        height={200}
        className="w-[300px] sm:w-[400px] md:w-[440px] h-auto absolute top-4 right-4 animate-spin-slow z-0"
      />

      <div className="text-xs sm:text-sm md:text-base uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] px-4 py-2 text-[#FFCC66] font-bold z-20">
        built on web3. powered by you
      </div>

      <div className="text-center font-semibold leading-tight text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl z-20">
        Join with our future of <br /> Webzi currency
      </div>

      <div className="flex gap-4 z-20">
        {socialLinks.map((link, index) => (
          <span
            key={index}
            className="flex justify-center h-12 w-12 items-center rounded-full border-2 border-[#363636]"
          >
            <Image src={link.icon} alt={link.alt} width={link.size} height={link.size} />
          </span>
        ))}
      </div>

      <div className="absolute bottom-0 w-full flex flex-col items-center justify-center h-[10vh] text-sm sm:text-base text-[#888888] z-30">
        <div className="w-full md:w-[80%] h-[1px] bg-[#363636] mb-2" />
        <div className="text-center">
          Made by <span className="text-[#FFCC66] cursor-pointer">@Kartik1809</span> & Designed by{' '}
          <span className="text-[#FFCC66] cursor-pointer">@FramerDevs</span> – 2025
        </div>
      </div>
    </div>
  )
}

export default CTA2
