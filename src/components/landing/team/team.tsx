'use client'

import Image from 'next/image'
import React from 'react'

const teamMembers = [
  {
    name: 'Rosalina William',
    role: 'Founder',
    image: '/team/pfp-1.png',
  },
  {
    name: 'Jackson Smith',
    role: 'Co-Founder',
    image: '/team/pfp-2.png',
  },
  {
    name: 'Olivia Taylor',
    role: 'Blockchain Dev',
    image: '/team/pfp-3.png',
  },
  {
    name: 'Ethan Brown',
    role: 'Web3 Designer',
    image: '/team/pfp-4.png',
  },
]

const socialLinks = [
  { icon: '/team/fb.png', alt: 'Facebook', size: 10 },
  { icon: '/team/x.png', alt: 'X', size: 16 },
  { icon: '/team/tl.png', alt: 'Telegram', size: 16 },
  { icon: '/team/dis.png', alt: 'Discord', size: 16 },
]

const Team = () => {
  return (
    <div className='bg-[#191A1B] w-full flex justify-center px-4 py-24'>
      <div className='w-full max-w-7xl flex flex-col lg:flex-row gap-12'>
        <div className='w-full lg:w-1/2 flex flex-col gap-6'>
          <div className='text-xs sm:text-sm md:text-base uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 w-fit text-[#FFCC66] font-bold'>
            our avengers
          </div>

          <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-white'>
            Meet with our <br /> avengers!
          </h2>

          <p className='text-[#888888] text-sm sm:text-base md:text-lg'>
            Webzi brings our love for cryptocurrency into Web3! Like a frog&apos;s leap, the chart can jump at any moment. Boom!
          </p>

          <div className='flex gap-4 items-center mt-2'>
            <span className='uppercase text-xs sm:text-sm text-white'>Follow us</span>
            {socialLinks.map((link, index) => (
              <span key={index} className='flex justify-center h-10 w-10 items-center rounded-full border border-[#363636]'>
                <Image src={link.icon} alt={link.alt} width={link.size} height={link.size} />
              </span>
            ))}
          </div>
        </div>

        <div className='w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6'>
          {teamMembers.map((member, index) => (
            <div key={index} className='frosted-box flex flex-col justify-center items-center p-6 relative gap-4'>
              <span className='flex justify-center h-10 w-10 items-center rounded-full border border-[#888888] absolute top-4 right-4'>
                <Image src='/team/fb.png' alt='facebook' width={10} height={10} />
              </span>
              <Image src={member.image} alt={member.name} width={120} height={120} className='rounded-full' />
              <div className='text-xs sm:text-sm uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] px-4 py-1 text-[#FFCC66] font-bold'>
                {member.role}
              </div>
              <h4 className='text-lg sm:text-xl md:text-2xl font-semibold text-center text-white'>
                {member.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Team
