
import {Bell, Filter, Keyboard, Menu, Plus, Settings, Sun,ChevronDown,X} from 'lucide-react'
import { SearCh } from './Search'
import {Search}  from 'lucide-react'
import {useState } from 'react'
import UserImage from '../../../Assets/team-03.png'
import { useContext } from 'react'
import { ContextApi } from '../../../Context/ContextApi'


export const TopBar=()=>{

    const {ispen,SetisOpen}=useContext(ContextApi)
    

    return (
        <div className="  bg-white/80 font-poppin  h-23 dark:text-slate-900/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-700/50
            px-18 py-4 
        "               >
         <div className="  md:flex items-center justify-between ">
            {/* left section */}                                                                                                                                                                                                                                                                                                                                                        
            <div className=' flex md:items-center items-start  '>
                
                {/* mobile */}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                  <div className=' md:hidden'>

        
                    
                        
                    
                        </div>
                       
    

            

            <div className='flex-1  max-w-md mx-auto  '>
                <div className='relative '>
                    <Search className='w-4 h-4 absolute pointer-events-none left-3 top-1/2 transform -translate-y-1/2 text-slate-400'/>
                    <input
                    type='text'
                    placeholder='Search.....'
                    className='md:w-[400px] w-[300px]  md:pr-20 pl-10    px-20  py-2.5  bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-200
                        rounded-xl text-slate-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2
                        focus:ring-violet-100 focus:border-violet-400 focus:bg-white transition-all
                    
                    '
            
                    
                    />

                    <button className='absolute grid  grid-cols-2 gap-1 right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600
                        dark:hover:text-slate-300 

                    
                    '   >
                        <Keyboard className='rounded bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400' />
                        <kbd className='rounded bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400'>F</kbd>
                    </button>


            
                </div>

                
                    



                

            </div>

            {/* center */}

            </div>
        
            

                {/* Right */}
                <div className='hidden md:flex items-start mx-auto space-x-3 gap-5'>
                    <button className='hidden md:flex items-center ml-2 mt-1 space-x-2 py-2 px-6 bg-linear-to-r from-blue-500 to-purple-600 
                        text-white rounded-xl hover:shadow-lg transition-all
                    
                    '>
                      <Plus className='w-4 h-4 '/> 
                      <span className='text-sm font-medium '>New</span>


                    </button>
                    {/* Toggle */}

                    <button className=' p-2.5    items-center justify-center    text-slate-600 rounded-xl
                     dark:text-slate-300
                        h dark:hover:bg-slate-800 transition  hover:text-violet-500 
                    '>
                        <Sun  size={20}/>

                    </button>
                    {/* Notification */}

                    <button className='  relative   p-2.5 h-8 w-9 mx-auto  items-center justify-center rounded-xl  border border-gray-200   dark:text-slate-300 
                        hover:text-violet-600 dark:hover:bg-slate-800 transition bg-slate-50 
                        text-gray-500 hover:border-violet-300 hover:bg-violet-50
                    
                    '>

                        <Bell size={16} />
                        <span className=' absolute right-1.5  top-1.5 h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white'/>

                            
                            
                        
                        
                    </button>
                    {/* User Profile */}

                    <div className=' hidden md:flex items-center ml-40 space-x-3 pl-3 border-l border-slate-200 dark:border-slate-700'>
                        <img className='w-8 h-8 rounded-full ring-2 ring-blue-500 ' src={UserImage} alt='UserImage'/>
                        <div className='hidden md:block '>
                            <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>Joseph Cavele</p>
                            <p className=' text-xs text-slate-500 dark:text-slate-400'>Co-Founder</p>

                        </div>
                        <ChevronDown className='w-5 h-5 text-slate-500'/>

                    </div>


                </div>

            </div>

        </div>   


    
    )
}