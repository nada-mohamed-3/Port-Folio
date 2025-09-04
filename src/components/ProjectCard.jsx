import React from 'react'

export default function ProjectCard({imgUrl, title, tags, link, codeLink}) {
  return (
    <div className='h-full bg-white rounded-xl overflow-hidden shadow-md mx-2'>
       <a href={link} target='_blank' rel="noopener noreferrer">
        <img src={imgUrl} alt={title} className='w-full object-cover' />
       </a>
       
       <div className="px-4 py-5">
           <h3 className="text-base font-semibold line-clamp-2 overflow-hidden text-ellipsis">
            {title}
            </h3>
          
           <div className="flex flex-wrap gap-2 mt-2 mb-2">
            {
                tags.map((tag,index) =>(
                   <span 
                       key={index}
                       className='text-xs text-pink-600 bg-orange-100 px-3 py-1 rounded'
                    >
                     {tag}
                   </span>
            ))
            }
 </div>
            <a 
            href={codeLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className='text-xs text-secondary bg-orange-100 px-3 py-1 mr-3 rounded'
          >
            Code
          </a>

           <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className='text-xs text-secondary bg-orange-100 px-3 py-1 rounded'
          >
            Live Demo
          </a>

          
       </div>
    </div>
  )
}
