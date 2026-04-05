import {useContext} from 'react'
import { ContextApi } from '../../../Context/ContextApi'
import UserImage from '../../../Assets/team-03.png'

import {LogOut} from "lucide-react"

export function UserFooter(){
     const {
        collapsed,
        SetCollapsed}=useContext(ContextApi)
   
    return(

        <div className={`border-t border-slate-200 flex 
        items-center gap-2.5 overflow-hidden  ${collapsed? "px-3.5 py-3" :"py-3 px-4"} `}>
            {/* Avatar */}
            <div className='w-8 h-8 flex shrink-0 rounded-lg bg-violet-100 border border-violet-200 

                items-center justify-center text-[11px] font-bold text-violet-600
            
            '>
              JO 

            </div>
            {
                !collapsed &&(
                    <>
                    <div className='flex-1 min-w-0 '>
                       <p className='text-[10px] font-mono text-slate-400'>
                        Admin
                        </p> 


                    </div>
                    <button title='Sign Out'  className='p-1 rounded-md text-slate-500 hover:text-red-400 transition-colors 
                        bg-transparent border-none cursor-pointer duration-150
                        
                    
                    '>
                        <LogOut size={20}/>

                    </button>
                    
                    
                    </>
                )
            }

        </div>
    )
}