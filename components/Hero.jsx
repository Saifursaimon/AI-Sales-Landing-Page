import React from 'react'
import HeroCards from './HeroCards'
import { Star } from 'lucide-react'

const Hero = () => {
  return (
    <section className="py-10 mb-20">
      <div className="  grid md:grid-cols-2 gap-5 items-center px-10">

        {/* LEFT */}
        <div>
          <p className="text-sm text-gray-500 flex gap-2 items-center mb-6">
            <Star className='fill-yellow-500 w-5'/><span className='font-semibold'> 4.7 </span>on TrustPilot
          </p>

          <h1 className="text-5xl  font-semibold leading-tight mb-6 text-gray-600">
            Boost your <br /> conversions <br /> Using AI
          </h1>

          <p className="text-gray-600 mb-8 max-w-md">
            Packed with lightning-fast Shoppable videos, Interactive video quizzes,
            Live-stream shopping & more.
          </p>

          <div className="flex gap-4">
            <button className="bg-black text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-gray-600 hover:border transition-all ease-in-out duration-300">
              Get Started <span className='hidden lg:inline-block'>— For Free!</span>
            </button>

            <button className="border px-6 py-3 rounded-full hover:bg-black hover:text-white text-gray-600 font-semibold transition-all ease-in duration-100">
              Book A Demo
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <HeroCards />

      </div>
    </section>
  )
}

export default Hero