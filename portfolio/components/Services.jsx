import { serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'


const Services = () => {
  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20  ">
 <h4 className=" text-center mb-2 text-lg  "  >what I offer</h4>
 <h2 className="text-center text-5xl  ">My Services</h2>

<p 
className="text-center max-w-2xl mx-auto mt-5 mb-12 "
>I am a frontend developer from India, with 1 year of experience in multiple frameworks and still learning new skills along side a creative director who turns your ordinary momments into a living story.</p>

<div  className='grid grid-cols-4 gap-6 my-10'>
   {serviceData.map(({icon, title, description, link}, index)=>(

   )=>(
    <div key={index}>
      
    </div>
   ))}
</div>


    </div>
  )
}

export default Services