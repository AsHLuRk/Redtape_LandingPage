import React from 'react'
import { offer } from '../red/images'
import Button from '../COMPONENTS/Button'
import { arrowRight } from '../red/icons'
const SpecialOffers = () => {
  return (
   <section className="flex justify-wrap items-center max-xl:flex-col-reverse gap-10 max-container">
   <div className="flex-1">
    <img
    src={offer} width={773} height={687}
    className="object-contain w-full"
    />
   </div>
   <div className="flex flex-1 flex-col">
   
   <h2  className=" font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
   <span className="text-[#c92234] font-agency"> Special</span> Offers </h2>
   <p className="mt-4 lg:max-w-lg info-text ">Embark on a shopping adventure where unbeatable deals redefine your expectations. From premium selections to incredible savings, we provide unparalleled value that truly sets us apart.</p>
   <p className="mt-6 lg:max-w-lg info-text">Step into a realm of endless possibilities crafted to meet your unique desires with affordable options, going beyond your wildest dreams. Your experience with us is nothing short of remarkable.</p>
   <div className="mt-11 flex flex-wrap gap-4 ">
   <Button label="Shop Now"
    iconURL={arrowRight}
   />
   <Button
   label="Learn More"
   backgroundColor= "bg-white"
   borderColor="border-slate-gray"
   textColor="text-slate-gray"
   />
   </div>
   
      </div>
   </section>
  )
}

export default SpecialOffers