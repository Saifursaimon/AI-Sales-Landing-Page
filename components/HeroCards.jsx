import Image from "next/image";
import React from "react";
import { CircleCheck, Star } from "lucide-react";
const HeroCards = () => {
  return (
    <div className="relative flex justify-center cusrsor-pointer">
      {/* Main Image */}
      <Image
        src="/hero.jpg"
        height={420}
        width={288}
        alt=""
        className="rounded-3xl shadow-xl"
      />
      <div className=" w-72 bg-white rounded-2xl text-black absolute top-65 shadow-xl p-5">
        <div className="flex items-start gap-4">
          <div className="relative overflow-hidden  w-14 h-10 rounded-lg">
            <Image src="/avatar.jpg" fill alt="" className="object-cover" />
          </div>
          <div>
            <h4 className="font-semibold">
              SABINE Backless Maxi Dress in Black
            </h4>
            <p className="font-medium text-sm mt-2">$159.00 USD</p>
          </div>
        </div>

        <button className="bg-black text-white font-semibold hover:bg-white hover:border hover:text-gray-600 transition-all ease-in-out duration-300 w-full mt-2 px-6 py-2 rounded-full">
          Shop Now
        </button>
      </div>

      {/* Add to cart card */}
      <div className="absolute left-0 top-25 hidden lg:flex">
        <div className="relative w-[120px] h-[150px] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/product.jpg"
            alt="Hero Card"
            fill
            className="object-cover"
          />

          <button className="absolute whitespace-nowrap bottom-2 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-2 rounded-full font-semibold
           hover:bg-black/15 hover:border-white hover:border shadow-lg text-xs transition-all ease-in-out duration-100">
            Add to cart
          </button>
        </div>
      </div>
      <div className="text-black bg-white z-10  rounded-2xl hidden lg:block shadow-lg p-5 border-gray-200 border absolute top-70 -left-10">
        <h4 className="font-semibold">Add tags to your video</h4>
        <div className="mt-2 flex items-center gap-2">
          <div className="bg-green-200/35 px-2 border-green-600 border text-green-600 rounded-full ">
            + Black
          </div>
          <div className="bg-green-200/35 px-2 border-green-600 border text-green-600 rounded-full ">
            + Touser
          </div>
          
        </div>
      </div>

      {/* Rating */}
      <div className="absolute flex items-center gap-1 top-15 -left-8 lg:left-25 bg-pink-300 px-4 py-1 rounded-full text-sm">
        <Star className="w-4 fill-black text-black" />
        <Star className="w-4 fill-black text-black" />
        <Star className="w-4 fill-black text-black" />
        <Star className="w-4 fill-black text-black" />
        <Star className="w-4 fill-black text-black" />
      </div>
      <div className="absolute w-50.8 flex items-center gap-2 top-15 lg:top-5 -right-8 lg:right-15 border border-gray-200 text-black font-medium bg-white shadow-sm px-4 py-1 rounded-full text-sm">
        <CircleCheck className="hidden lg:flex" /> Increase Sales
      </div>
      <div className="absolute w-50.8 flex items-center gap-2 top-5 lg:top-15 -right-8 lg:right-0 border border-gray-200 text-black font-medium bg-white shadow-sm px-4 py-1 rounded-full text-sm">
        <CircleCheck className="hidden lg:flex" /> Add to Cart from video
      </div>

      {/* Metrics */}
      <div className="absolute -right-5 bottom-0 bg-[#42A86B] hidden lg:block text-black p-4 rounded-xl">
        <p className="text-xs font-semibold mb-8">Up To</p>
        <h2 className="text-3xl font-bold">20X</h2>
        <p className="font-semibold">
          Jump in Product <br /> Discovery
        </p>
      </div>
    </div>
  );
};

export default HeroCards;
