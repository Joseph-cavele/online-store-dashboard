import {useState,useContext} from "react"
import {ChevronRight,ChevronLeft} from "lucide-react"
import { ContextApi } from "../../../Context/ContextApi"
import { SidebarLogo } from "./SidebarLogo"
import { NavContent } from "./NavContent"
import { UserFooter } from "./UserFooter"




export function DesktopSidebar(){

    const {
        collapsed,
        SetCollapsed}=useContext(ContextApi)
   
    return (

        <div className={`relative hidden md:flex flex-col h-screen shrink-0
            bg-white border border-r
            border-slate-200 transition-[width] duration-300 ease-in-out
            ${collapsed ? "w-72" :"w-60"}

        
        
        `}>
            <SidebarLogo/>
            <NavContent/>
            <UserFooter/>
            <button
            onClick={()=>SetCollapsed(!collapsed)} 
            className="absolute top-5 right-3 z-10 w-6 h-6 rounded-full bg-white items-center justify-between 
                cursor-pointer text-violet-500 
                shadow-[0_2px_8px_rgba(0,0,0,0.1)]
                hover:bg-violet-600 hover:text-white hover:border-violet-600
                transition-all duration-200

            
            "
            
            >
                {collapsed ? <ChevronRight size={13}/> :<ChevronLeft size={13} />}

            </button>
    


        </div>
    )
}