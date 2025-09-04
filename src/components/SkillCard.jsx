import React from 'react'

export default function SkillCard({icon, skillName, description}) {
  return (
    <div className='bg-white rounded-2xl border border-[#fce8d4] p-4'>
        <div className="flex  gap-3">
            
            <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-b from-[#fdeddd] to-[#ffffff] rounded-[7px]">
                {icon}
            </div>
           
            <div className="flex-1">
              
              <div className="flex items-center justify-center">
                  <p className="text-[13px] text-orange-600 font-medium">{skillName}</p>
                  {/* <p className="text-xs text-secondary font-medium">{proress}%</p> */}
              </div>
              
              {/* <div className="w-full bg-background rounded-md h-[5px] relative mt-2">
                <div className="bg-primary h-[5px] rounded-md" style={{width: `${proress}%`}}>
                </div>
              </div> */}

            </div>
        </div>

        <p className="text-xs text-gray-600 text-justify leading-5 mt-2">
            {description}
        </p>
    </div>
  )
}
