import React from 'react'
import Button from "../COMPONENTS/Button"
import { shoe8 } from '../red/images'
const SuperQuality = () => {
  return (
   <section id="about-us"
   className="flex justify-between items-center max-lg:flex-col
   gap-10 w-full max-container">
    <div className="flex flex-1 flex-col">
   
 <h2  className=" font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
  We Provide You<span className="text-[#c92234] font-agency"> Super</span><span className="text-[#c92234] font-agency"> Quality</span> Shoes </h2>
 <p className="mt-4 lg:max-w-lg info-text ">Our premium footwear is designed for those who seek both comfort and high style, delivering top-tier quality, innovation, and an elegant flair.</p>
 <p className="mt-6 lg:max-w-lg info-text">We're dedicated to ensuring you're satisfied through our commitment to detail</p>
 <div className="mt-11">
 <Button label="View Details"
 />
 </div>
 
    </div>
    <div className="flex-1 flex justify-center items-center">
   <img
    src={shoe8}
    alt="shoe8"
    width={570}
    height={522}
    className="object-contain"
   />
    </div>
   </section>
  )
}

export default SuperQuality