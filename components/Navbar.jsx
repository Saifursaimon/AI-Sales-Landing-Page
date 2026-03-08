import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto px-10 py-4 flex items-center justify-between">

        <div className="flex items-center gap-2 font-semibold text-gray-600">
          <div className="w-8 h-8 rounded-full bg-black" />
          hello@reel.ai
        </div>

        <nav className="hidden md:flex gap-8 text-sm text-gray-600">
          <Link href="/" className='hover:font-semibold transition-all ease-in-out duration-300'>Products</Link>
          <Link href="/" className='hover:font-semibold transition-all ease-in-out duration-300'>Customer Stories</Link>
          <Link href="/" className='hover:font-semibold transition-all ease-in-out duration-300'>Resources</Link>
          <Link href="/" className='hover:font-semibold transition-all ease-in-out duration-300'>Pricing</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden lg:flex text-sm text-gray-600 font-semibold px-4 py-2  hover:border rounded-full transition-all ease-in-out duration-300">Book A Demo</button>

          <button className="bg-black text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-white hover:text-gray-600 hover:border transition-all ease-in-out duration-300">
            Get Started
          </button>
        </div>

      </div>
    </header>
  )
}

export default Navbar