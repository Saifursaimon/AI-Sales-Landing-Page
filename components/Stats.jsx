import React from 'react'

const Stats = () => {
  return (
    <section className="py-16 mx-5 lg:mx-0">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        <div className="bg-green-200/15 p-10 rounded-xl text-center">
          <h3 className="text-6xl text-black font-bold">80%</h3>
          <p className="text-gray-400 mt-3 font-medium">
            Reduction in manual <br /> communication
          </p>
        </div>

        <div className="bg-green-200/15 p-10 rounded-xl text-center">
          <h3 className="text-6xl text-black font-bold">2-4x</h3>
          <p className="text-gray-400 mt-3 font-medium">
            Higher engagement <br/> than competitors
          </p>
        </div>

        <div className="bg-green-200/15 p-10 rounded-xl text-center">
          <h3 className="text-6xl text-black font-bold">40%</h3>
          <p className="text-gray-400 mt-3 font-medium">
            Increase in customer <br/> engagement
          </p>
        </div>

      </div>
    </section>
  )
}

export default Stats