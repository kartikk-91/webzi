import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MailOpen } from 'lucide-react';
import Image from 'next/image';
import React from 'react';
import Marquee from "react-fast-marquee";




const Hero = () => {
    return (
        <div className={`relative h-fit w-full font-[Parkinsans] `}>

            <div className='h-[120vh] w-full flex flex-col gap-12 items-center text-center justify-center z-30 relative text-white'>
                <Image
                    src="/hero-light.png"
                    alt="hero bg"
                    width={400}
                    height={400}
                    className="absolute z-20 top-24 left-1/2 transform -translate-x-1/2  w-fit h-fit object-cover"
                    priority
                />
                <Image
                    src="/hero-bg.png"
                    alt="hero bg"
                    width={1920}
                    height={1080}
                    className="absolute top-0 left-0 h-full w-full object-cover"
                    priority
                />
                <div className='flex flex-col gap-8 z-30 relative'>
                    <div className='flex flex-col gap-4 items-center '>
                        <div
                            className="text-[13px] uppercase border border-[#363636] rounded-[30px] opacity-100 bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 w-fit text-[#FFCC66] font-bold"
                        >
                            Built on web3. Powered by You
                        </div>

                        <div className='text-4xl sm:text-6xl font-[600] leading-tight'>
                            The future of <br />
                            leverage is here

                        </div>
                    </div>
                    <div className='text-[#888888] px-12 sm:text-[20px]'>
                        Leverage on any tokens with a protocol trusted with billions <br className='hidden sm:block'/> for its performance and reliability.
                    </div>
                </div>
                <div className='flex flex-col items-center gap-6 z-1000 relative w-[100%]'>
                    <div className='h-20 sm:h-12 flex flex-col gap-6 sm:flex-row rounded-4xl items-center boreder-[1px] sm:bg-[#151515]  pl-2  w-[100%] sm:w-[500px]'>
                        <div className='flex gap-2 bg-[#151515] items-center rounded-4xl w-[80%] h-12 px-6 sm:px-0'>
                            <MailOpen className="size-4" />
                            <Input placeholder='Business email' />

                        </div>
                        <Button variant={'custom1'} className='h-12 sm:h-full' >
                            Get early access
                        </Button>
                    </div>
                    <span className='text-sm mt-6 sm:mt-0 text-[#888888] flex gap-[3px] justify-center'>
                        Start monitoring for free or <p className='text-white cursor-pointer hover:text-[#FFCC66]'>msg us</p>!
                    </span>
                </div>
            </div>
            <div className='w-[100%] h-fit hidden sm:flex -mt-28 lg:-mt-44 xl:-mt-64 z-50 relative px-24 '>
                <div className='w-1/4 flex justify-center -mt-6 animate-float-slow'>
                    <Image
                        src={'/aster-1.png'}
                        alt='aster'
                        width={200}
                        height={200}
                        className='
                        w-[200px]
                        h-[200px]
                        lg:w-[250px] lg:h-[250px]
                        xl:w-[350px] xl:h-[350px]'
                    />
                </div>
                <div className='w-1/2 flex rounded-full z-2 justify-center animate-spin-slow'>
                    <Image
                        src={'/aster-2.png'}
                        alt='aster'
                        width={200}
                        height={200}
                        className='
                        w-[200px]
                        h-[200px]
                        lg:w-[300px] lg:h-[300px]
                        xl:w-[550px] xl:h-[550px] rounded-full'
                    />
                </div>
                <div className='w-1/4 flex justify-center -mt-6 animate-float-slow'>
                    <Image
                        src={'/aster-3.png'}
                        alt='aster'
                        width={200}
                        height={200}
                        className='
                        w-[200px]
                        h-[200px]
                        lg:w-[300px] lg:h-[300px]
                        xl:w-[400px] xl:h-[380px]'
                    />
                </div>
            </div>

            <Marquee className="gap-x-8 items-center mt-6">
                {Array.from({ length: 10 }, (_, i) => (
                    <Image
                        key={i}
                        src={`/logos/logoipsum-${i + 1}.svg`}
                        alt={`collab-logo-${i + 1}`}
                        height={60}
                        width={120}
                        className='mx-8'
                    />
                ))}
            </Marquee>

        </div>
    );
};

export default Hero;
