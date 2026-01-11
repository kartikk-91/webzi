import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import React from 'react';

const CTA1 = () => {
  return (
    <div className="text-white w-full h-fit flex justify-center font-[Parkinsans] px-4 py-12">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
        
        
        <div className="w-full lg:w-1/2 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <div className="text-[13px] uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 w-fit text-[#FFCC66] font-bold">
              accessible for everyone
            </div>
            <div className="text-4xl sm:text-5xl font-semibold leading-tight">
              Trading platform <br />
              of the future!
            </div>
          </div>

          <div className="text-[#888888] text-lg sm:text-xl max-w-md">
            Webzi brings our love for cryptocurrency into Web3! Like a frog&apos;s leap, the chart can jump at any moment. Boom!
          </div>

          <div>
            <Button variant={'custom2'} size={'ctaSize'}>
              Purchase Now
            </Button>
          </div>
        </div>

        
        <div className="w-full lg:w-[550px] flex-shrink-0 border-[2px] border-[#363636] rounded-2xl overflow-hidden">
          <div className="h-fit flex flex-col gap-12 border-b-[2px] border-[#363636] p-6 sm:p-10">
            <div className="text-2xl font-semibold">Token sale ends in:</div>
            <div className="text-4xl sm:text-6xl font-semibold text-[#FFCC66]">
              00:00:00:00
            </div>
            <div className="flex items-center gap-2 justify-center w-full text-sm sm:text-lg text-center flex-wrap">
              <div className="w-10 sm:w-12 h-[1px] bg-[#363636]" />
              <span className="text-[#FFCC66]">$49,222,300</span> contribution received
              <div className="w-10 sm:w-12 h-[1px] bg-[#363636]" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between w-full text-sm sm:text-xl font-semibold">
                <span>$5M</span>
                <span>$99M</span>
              </div>
              <div className="border border-[#363636] rounded-4xl h-[6px] w-full">
                <div className="w-[80%] rounded-4xl bg-[#FFCC66] h-full"></div>
              </div>
            </div>
          </div>
          <div className="w-full px-6 sm:px-10 py-4 flex justify-between items-center text-xs sm:text-sm overflow-x-auto">
            <span className="whitespace-nowrap">0x2170Ed0880ac9A755fd29B2688956BD959F933F8</span>
            <Copy className="size-5 text-[#363636] cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA1;
