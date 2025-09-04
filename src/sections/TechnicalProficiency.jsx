import React, { useState } from 'react'
import { SKILL_TABS, Skills } from '../utils/data'
import Tabs from '../components/Tabs'
import SkillCard from '../components/SkillCard'
import { motion } from 'framer-motion'



export default function TechnicalProficiency() {
  
  const[tabData, setTapData] = useState(Skills)
  const[activetab, setActiveTab] = useState('all')
  
  // دي بتتنادى لما المستخدم يغيّر التاب.
  const handelTapValueChande = (value) =>{
     if(value == 'all'){
        setTapData(Skills)
        setActiveTab('all')
        return;
     }

     const updatadList = Skills.filter((skill) => skill.type === value)
     setTapData(updatadList)
     setActiveTab(value)
  }

  return (
    <section id='skills' className=' bg-background mt-20'>
     <div className="container mx-auto p-10">
      
      <div className="w-full lg:w-[60vw] mx-auto">
            <h4 className="sction-title">Technical Proficiency</h4>
            <p className="text-sm text-center mt-4 leading-6">
               Skilled in modern tools and frameworks, dedicated 
               to creating efficient, scalable, and user-friendly 
               web solutions.
            </p>
      </div>
       
       <Tabs
            tabList={SKILL_TABS}
            activeTab={activetab}
            onChange={handelTapValueChande}
       />

     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-[430px] '>
       {tabData.map((skill, index) =>(
            <motion.div 
                key={skill.id}
                initial={{opacity: 0, y: 20}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: index * 0.1}}
            >
             <SkillCard
                 icon={<skill.icon className='w-6 h-6 text-primary'/>}
                 skillName={skill.skills}
                 description={skill.description}
                //  proress={skill.proress}
             />
            </motion.div>
        ))
       }
       </div>
     
     </div>
    </section>
  )
}
