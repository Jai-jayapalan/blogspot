import React from 'react'
import { assets, footer_data } from '../assets/assets'
import { footer, line, section } from 'motion/react-client'

const Footer = () => {
  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 bg-primary/3'>
      <div className='flex flex-col md:flex-row items-start justify-between gap-10
      py-10 border-b border-gray-500/30 text-gray-500'>
    <div>
         <p className='font-medium text-2xl'>Cospixare <br /> <span className='font-bold font-serif text-blue-600'>Technologies</span></p>
         <p className='max-w-[410px] mt-6'>loren ipsum dolor sit amet consectetur , adipiscing elit .rerun ude quaerat cumque accusamus atque qui error quo enim fugigt?</p>
    </div>
    <div className='flex flex-wrap justify-between w-full md:w-[45%] gap-5'>
      {footer_data.map((section,index)=>( 
        <div key={index}>
          <h3 className='font-semibold text-base text-gray-900 md:mb-5 mb-2'>{section.title}</h3>
          <ul className='text-sm space-y-1'>
            {section.links.map((link,i)=>(
              <li key={i}>
                <a href='#' className='hover :underline transition'>{link}</a>
              </li>
            ))}            
          </ul>


        </div>
      ))}

      
    </div>




      </div>
      <p className='py-4 text-center text-sm md:text=base text-gray-500/80'>
       © 2025 Cospixare Technologies. All Rights Reserved.</p> 
           </div>
  )
}

export default Footer