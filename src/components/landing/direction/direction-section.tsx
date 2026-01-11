import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'

const cards = [
  {
    icon: '/direction/icon-1.png',
    title: 'Read our white paper',
    button: 'open whitepaper',
  },
  {
    icon: '/direction/icon-2.png',
    title: '1 CRN token price 0.00014 BTC',
    button: 'Buy tokens (-25%)',
  },
  {
    icon: '/direction/icon-3.png',
    title: 'ICO Participants 370,000+',
    button: 'join our telegram',
  },
]

const DirectionSection = () => {
  return (
    <div className='h-fit flex flex-col items-center gap-8 py-24 px-4 sm:px-6 md:px-12 bg-[#191A1B]'>
      <div className="text-[13px] uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 text-[#FFCC66] font-bold">
        crypto direction
      </div>

      <div className='text-center font-semibold leading-tight text-[clamp(1.75rem,5vw,3rem)]'>
        Goods & assets according <br /> to users interests.
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mt-12'>
        {cards.map((card, i) => (
          <div
            key={i}
            className='frosted-box flex flex-col items-center justify-between text-center rounded-xl p-6 py-10 h-full w-full'
          >
            <Image src={card.icon} alt='icon' width={50} height={50} />
            <div className='text-lg md:text-xl font-semibold leading-snug my-4'>
              {card.title}
            </div>
            <Button variant='custom2' size='ctaSize'>
              {card.button}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DirectionSection
