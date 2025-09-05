import React from 'react'

export default function ContactInfoCard({icon, text, link}) {
  return (
    <div className='flex items-center gap-5 bg-orange-50 rounded  border border-orange-100 px-4 py-3 mt-5'>
        <div className="w-10 h-10 text-xl text-white flex items-center justify-center bg-gradient-primary rounded-lg">
          {icon}
        </div>
        <p className="text-secondary text-xs md:text-sm">
           
           {
              link ? (
                <a 
                    href={link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-secondary text-xs md:text-sm hover:underline"
                  >
                    {text}
              </a>
              )
              :
              (
                  <span className="text-secondary text-xs md:text-sm">{text}</span>
              )
         }
        </p>
    </div>
  )
}
