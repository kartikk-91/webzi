'use client'

import Image from 'next/image'
import React from 'react'

const roadmapData = [
  {
    year: '2014',
    image: '/roadmap/roadmap-1.png',
    text: 'Definitions of key terms in cryptocurrency',
  },
  {
    year: '2017',
    image: '/roadmap/roadmap-2.png',
    text: 'Automated tools for executing strategies',
  },
  {
    year: '2022',
    image: '/roadmap/roadmap-3.png',
    text: 'APIs for developers to build custom tools',
  },
  {
    year: '2025',
    image: '/roadmap/roadmap-4.png',
    text: 'A space for users to discuss trends',
  },
]

const Roadmap = () => {
  return (
    <div className='w-full flex flex-col items-center py-24 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#151515]'>
      <div className='text-xs sm:text-sm md:text-base uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 text-[#FFCC66] font-bold'>
        roadmap
      </div>

      <h2 className='text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight text-center mt-6 text-white'>
        Our strategy & Planning
      </h2>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16 mt-20 w-full max-w-7xl'>
        {roadmapData.map((item, index) => (
          <div key={index} className='flex flex-col items-center text-center gap-4'>
            <Image
              src={item.image}
              alt={`roadmap-${item.year}`}
              width={200}
              height={200}
              className='w-[150px] sm:w-[170px] md:w-[200px] lg:w-[200px] h-auto'
            />
            <span className='text-3xl sm:text-4xl md:text-5xl lg:text-3xl text-[#FFCC66] font-semibold'>
              {item.year}
            </span>
            <p className='text-[15px] sm:text-lg md:text-[18px] lg:text-lg text-[#888888] max-w-[240px]'>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Roadmap
