

import {useContext} from 'react'
import { ContextApi } from "../../../Context/ContextApi"
import {Link,useNavigate,useLocation} from "react-router-dom"

import UserImage from '../../../Assets/team-03.png'

import {useState} from 'react'
import { DesktopSidebar } from './DesktopSidebar'
import { MobileSidebar } from './MobileSideBar'





export const SideBar=()=>{
            
        

    
    
    return (
        <div className="  transition overflow-auto shrink-0 duration-300  bg-white/80 dark:bg-slate-900/80  
         dark:border-slate-700/50 
        
        ">
            <DesktopSidebar/>
            <MobileSidebar/>
        

            
                
                 
                    
            
        
     




            </div>

    



    )

           

}