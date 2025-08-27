"use client";
import Image from "next/image";

export default function AboutIntro() {
  return (
    <section className="bg-black text-white px-6 md:px-16 lg:px-24 py-20 font-sans">
      
      {/* Top Row with Two Texts */}
      <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-12">
        {/* Left Text */}
        <div className="flex-1">
          <h2 className="text-2xl md:text-4xl font-light leading-snug">
            “We set out to build
          </h2>
          <h2 className="text-3xl md:text-5xl text-grey font-bold leading-snug">
            Digital and better{" "}
            <span className="text-yellow-500">solutions”</span>
          </h2>
        </div>

        {/* Right Text */}
        <div className="flex-1">
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
           Together-developers,partners and 
            investors we are reinventing, digitalizing
            and developing solutions to solve different problems
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid grid-rows-3 gap-4">
          <div className="relative row-span-2 h-80 md:h-full">
            <Image src="/1.jpg" alt="large-left" fill className="object-cover rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-4 row-span-1">
            <div className="relative h-40">
              <Image src="/2.jpg" alt="small-1" fill className="object-cover rounded-lg" />
            </div>
            <div className="relative h-40">
              <Image src="/3.jpg" alt="small-2" fill className="object-cover rounded-lg" />
            </div>
          </div>
        </div>

        <div className="grid grid-rows-3 gap-4">
          
          <div className="grid grid-cols-2 gap-4 row-span-1">
            <div className="relative h-40">
              <Image src="/4.jpg" alt="small-3" fill className="object-cover rounded-lg" />
            </div>
            <div className="relative h-40">
              <Image src="/5.jpg" alt="small-4" fill className="object-cover rounded-lg" />
            </div>
          </div>
          
          <div className="relative row-span-2 h-80 md:h-full">
            <Image src="/6.jpg" alt="large-right" fill className="object-cover rounded-lg" />
          </div>
        </div>
      </div>
      
    </section>
  );
}
