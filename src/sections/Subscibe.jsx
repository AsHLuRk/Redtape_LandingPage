import React from 'react'
import Button from '../COMPONENTS/Button'
const Subscibe = () => {
  return (
    <section className="max-container flex justify-between items-center
    max-lg:flex-col gap-10 "
     id="contact-us">
      <h3 className="text-4xl leading-[68px] lg:max-w-md font-palanquin font-bold
      ">
        Sign Up from
        <span className=" text-[#c92234] font-agency text-5xl"> Updates</span> & Newsletter
      </h3>
      <div className="lg:max-w-[40%] w-full flex items-center max-sm:flex-col gap-5 p-2.5 sm:border sm:border-slate-gray rounded-2xl">
        <input type='text'
        placeholder='subscribe@redtape.com'
        className="input"/>
        <div className="flex max-sm:justify-end items-center
        max-sm:w-full">
          <Button
           label="Sign-Up"
          />
        </div>

      </div>
     </section>
  )
}

export default Subscibe