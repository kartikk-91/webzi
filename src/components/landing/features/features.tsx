import Image from 'next/image';
import React from 'react';
import Marquee from 'react-fast-marquee';

const topFeatures = [
    {
        image: '/features/prop-1.png',
        title: 'Crypto management',
        description: 'Automated identity verification and anti-money',
    },
    {
        image: '/features/prop-2.png',
        title: 'Crypto exchange',
        description: 'A built-in explorer to track transactions in ways',
    },
];

const bottomFeatures = [
    {
        image: '/features/prop-3.png',
        title: 'Real-time data',
        description: 'Global reach with content available in multiple',
    },
    {
        image: '/features/prop-4.png',
        title: 'Advanced trading',
        description: 'Visual dashboards for trade performance',
    },
    {
        image: '/features/prop-5.png',
        title: 'Blockchain compliance',
        description: 'Exportable reports for tax and accounting purposes',
    },
];

const Features = () => {
    return (
        <div className='flex text-white items-center gap-12 flex-col w-full h-fit pt-20 pb-12 font-[Parkinsans]'>
            <div className='flex flex-col gap-4 justify-center items-center'>
                <div className="text-[13px] h-fit uppercase border border-[#363636] rounded-[30px] opacity-100 bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 w-fit text-[#FFCC66] font-bold">
                    accessible for everyone
                </div>
                <div className='text-3xl sm:text-4xl md:text-5xl text-center font-[600] leading-tight'>
                    Crypto development <br /> accessible
                </div>
            </div>

            <div className="w-full lg:w-[90%] xl:w-[80%] px-4 lg:px-8 py-8 flex flex-col gap-8">

  
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {topFeatures.map((feature, idx) => (
      <div
        key={idx}
        className="flex flex-col lg:flex-row items-center justify-center frosted-box p-6 h-full min-h-[250px]"
      >
        <Image src={feature.image} alt="prop" width={110} height={110} />
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full gap-4 lg:pl-6">
          <span className="text-2xl font-semibold">{feature.title}</span>
          <p className="text-xl text-[#888888]">{feature.description}</p>
        </div>
      </div>
    ))}
  </div>

  
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {bottomFeatures.map((feature, idx) => (
      <div
        key={idx}
        className="flex flex-col items-center justify-start frosted-box p-6 h-full min-h-[250px]"
      >
        <Image src={feature.image} alt="prop" width={110} height={110} />
        <div className="flex flex-col text-center gap-4 mt-6">
          <span className="text-2xl font-semibold">{feature.title}</span>
          <p className="text-xl text-[#888888]">{feature.description}</p>
        </div>
      </div>
    ))}
  </div>

</div>


            <Marquee className='h-0 md:h-[200px] hidden md:flex gap-12  lg:mt-24'>
                <div className='text-9xl font-semibold hidden md:block text-[#FFFFFF4D] h-fit'>
                    You will hold the way you love Webzi
                </div>
            </Marquee>
        </div>
    );
};

export default Features;
