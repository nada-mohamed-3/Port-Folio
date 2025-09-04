import React from 'react'
import hero from '../assets/images/hero.jpg'
import { ABOUT_ME } from '../utils/data';
export default function AboutMe() {
  return (
    <section id='about' className='container mx-auto py-16 px-8'>
      <h4 className="block lg:hidden w-[200px] sction-title text-left mb-16">
             About Me
      </h4>



      <div className="flex flex-col lg:flex-row gap-16 items-start justify-between">
      
      <div className="w-[300px] md:w-[370px] h-[350px] md:h-[428px] bg-orange-100/50 rounded-3xl mx-auto">
        <img src={hero} className='profile-pic' alt="profile" />
      </div>
      
      <div className="flex-1">
        <h4 className="hidden lg:block w-[200px] sction-title text-left">
          About Me
        </h4>

        <p className="text-sm text-justify leading-6 whitespace-pre-line mt-4">
            {ABOUT_ME.content}
        </p>

        <div className="flex gap-4 mt-6">
          {
             ABOUT_ME.socialLinks.map((item) => (
               <a 
                   key={item.label} 
                   href={item.link}
                   target="_blank" 
                   rel="noopener noreferrer"
                   className='cursor-pointer text-left group'>
                <item.icon className='text-2xl  text-secondary transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:translate-y-[02px] group-hover:text-primary'/> 
               </a>

             ))
          }
        </div>

      </div>
      </div>
    </section>
    
  )
}
