'use client'
import { Plus, Minus } from 'lucide-react'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Main purpose of a cryptocurrency',
    answer:
      'The private key, securely stored in the cryptocurrency wallet, enables you to sign transactions and verify ownership of your funds.',
  },
  {
    question: 'How can I make refund?',
    answer:
      'The private key, stored securely in the wallet, allows you to sign transactions and prove ownership of the funds cryptocurrency wallet.',
  },
  {
    question: 'How do they operate on blockchain?',
    answer:
      'Webzi brings our love for cryptocurrency into Web3! Like a frog’s leap, the chart can jump at any moment. Boom!',
  },
]

const FAQSection = () => {
  const [active, setActive] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setActive(prev => (prev === index ? null : index))
  }

  return (
    <section className='w-full py-20 px-4 sm:px-6 lg:px-16 bg-[#151515]'>
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12'>
        <div className='w-full lg:w-1/2 flex justify-center'>
          <Image
            src='/aster-6.png'
            alt='aster'
            width={300}
            height={300}
            className='w-full max-w-[350px] h-auto animate-float-slow'
          />
        </div>

        <div className='w-full lg:w-1/2 flex flex-col gap-6'>
          <div className='text-[13px] uppercase border border-[#363636] rounded-[30px] bg-[radial-gradient(26%_25%_at_50%_50%,_rgb(66,_66,_66)_0%,_rgba(171,_171,_171,_0)_100%)] p-2 px-4 text-[#FFCC66] font-bold w-fit'>
            faq & ans
          </div>

          <h2 className='text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-tight'>
            Get every single <br /> answer
          </h2>

          <div className='flex flex-col gap-4'>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className='w-full frosted-box flex flex-col justify-center p-4 px-6 transition-all duration-300'
              >
                <div
                  className='flex items-center justify-between cursor-pointer'
                  onClick={() => toggleFAQ(index)}
                >
                  <h4 className='text-lg md:text-xl font-semibold'>{faq.question}</h4>
                  {active === index ? (
                    <Minus className='size-4' />
                  ) : (
                    <Plus className='size-4' />
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {active === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className='overflow-hidden'
                    >
                      <p className='text-[#888888] text-base md:text-lg mt-2'>
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection
