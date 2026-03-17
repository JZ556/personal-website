import React from 'react' 
import {motion} from 'framer-motion';

export const HeroContent = () => {
  return (
    <div>
        <motion.div initial= "hidden" animate="visible" 
        className="flex flex-row items-center justify-center px-20 wt-40 w-full z-20">
            <div className='w-full h-full flex flex-col gap-5 justify-center m-auto text-start'>
            <motion.div className='Welcome-box py-[15px] px-[4px] border border-[#7042f88b] opacity-[0.9]'
            variants={slideInFromTop}>

            </motion.div>
            </div>
        </motion.div>
    </div>
  )
}
