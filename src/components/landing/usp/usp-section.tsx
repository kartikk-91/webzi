import Image from 'next/image'
import React from 'react'

const coins = [
    { src: '/coins/coin-1.png', alt: 'coin 1', size: 50 },
    { src: '/coins/coin-2.png', alt: 'coin 2', size: 36 },
    { src: '/coins/coin-3.png', alt: 'coin 3', size: 50 },
    { src: '/coins/coin-4.png', alt: 'coin 4', size: 50 }
]

const USPSection = () => {
    return (
        <div className='h-fit w-full mt-24 flex flex-col items-center gap-6'>
            <div className='w-[95%] sm:w-[80%] h-[1px] bg-[#363636]'></div>

            <div className="text-[12px] md:text-sm h-fit uppercase border border-[#363636] rounded-[30px] opacity-100 bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 w-fit text-[#FFCC66] font-bold mt-24">
                how it works?
            </div>

            <div className='text-3xl md:text-4xl lg:text-5xl text-center font-semibold leading-tight'>
                Core asset of the crypto <br />
                marketplace
            </div>

            <div className="w-[90%] flex flex-col md:flex-row gap-12 py-24">
                <div className="w-full md:w-1/3 flex flex-col justify-between gap-12">
                    <div className="flex flex-col items-center md:items-start">
                        <div className="w-full relative flex items-center">
                            <span className="text-5xl md:text-6xl font-bold text-[#363636]">01</span>
                            <h5 className="text-lg md:text-xl font-semibold absolute top-1/2 -translate-y-1/2 left-10">
                                Currency conversion
                            </h5>
                        </div>
                        <p className="text-[#6d6c6c] text-base md:text-lg w-[90%] text-center md:text-left">
                            Exportable reports for tax and accounting purposes.
                        </p>
                    </div>
                    <div className="flex flex-col items-center md:items-start">
                        <div className="w-full relative flex items-center">
                            <span className="text-5xl md:text-6xl font-bold text-[#363636]">02</span>
                            <h5 className="text-lg md:text-xl font-semibold absolute top-1/2 -translate-y-1/2 left-10">
                                Data encryption
                            </h5>
                        </div>
                        <p className="text-[#6d6c6c] text-base md:text-lg w-[90%] text-center md:text-left">
                            Visual dashboards for trade performance.
                        </p>
                    </div>
                </div>

                <div className="w-full md:w-1/3 flex justify-center">
                    <Image
                        src="/aster-4.png"
                        alt="aster"
                        width={200}
                        height={300}
                        className="w-[70%] md:w-full h-auto animate-float-slow"
                    />
                </div>

                <div className="w-full md:w-1/3 flex flex-col justify-between gap-12">
                    <div className="flex flex-col items-center md:items-end">
                        <div className="w-full relative flex items-center justify-end">
                            <span className="text-5xl md:text-6xl font-bold text-[#363636]">03</span>
                            <h5 className="text-lg md:text-xl font-semibold absolute top-1/2 -translate-y-1/2 right-10">
                                Currency conversion
                            </h5>
                        </div>
                        <p className="text-[#6d6c6c] text-base md:text-lg w-[90%] text-center md:text-right">
                            Regular updates on crypto trends and platform features.
                        </p>
                    </div>
                    <div className="flex flex-col items-center md:items-end">
                        <div className="w-full relative flex items-center justify-end">
                            <span className="text-5xl md:text-6xl font-bold text-[#363636]">04</span>
                            <h5 className="text-lg md:text-xl font-semibold absolute top-1/2 -translate-y-1/2 right-10">
                                Transfer crypto & data
                            </h5>
                        </div>
                        <p className="text-[#6d6c6c] text-base md:text-lg w-[90%] text-center md:text-right">
                            Guides for beginners on crypto basics and trading.
                        </p>
                    </div>
                </div>
            </div>

            <div className='w-[95%] mx-auto lg:w-[90%] xl:w-[80%] h-fit lg:h-[30vh] frosted-box rounded-2xl flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 py-10 gap-8 lg:gap-12'>
  <div className='flex flex-col md:flex-row gap-6 md:gap-10 items-center w-full lg:w-1/2'>
    <Image
      src={'/aster-5.png'}
      alt='aster'
      width={120}
      height={120}
      className='min-w-[80px] w-[80px] md:w-[100px] lg:w-[120px] h-auto'
    />
    <div className='flex flex-col gap-3 text-center md:text-left'>
      <h5 className='text-lg md:text-xl font-semibold leading-snug'>
        Exchange availability
      </h5>
      <span className='text-[#6d6c6c] text-sm md:text-base lg:text-lg leading-relaxed'>
        AI-powered tools to detect and prevent fraudulent activities.
      </span>
    </div>
  </div>

  <div className='w-full md:w-auto flex justify-center lg:justify-end flex-nowrap gap-4'>
    {coins.map((coin, index) => (
      <div
        key={index}
        className={`w-20 h-20 md:w-24 md:h-24 xl:w-20 xl:h-20 rounded-full bg-[#191a1b] border border-[#363636] flex items-center justify-center ${index !== 0 ? '-ml-3' : ''}`}
      >
        <Image
          src={coin.src}
          alt={coin.alt}
          width={coin.size}
          height={coin.size}
          className='object-contain w-[60%] h-[60%]'
        />
      </div>
    ))}
  </div>
</div>

        </div>
    )
}

export default USPSection
