import {useEffect,useState,useContext} from "react"
import {Zap,Menu} from "lucide-react"
import { NavContent } from "./NavContent"
import { UserFooter } from "./UserFooter"
import { ContextApi } from "../../../Context/ContextApi"
import { MenuToggle } from "./MenuToggleSVG"

export function MobileSidebar(){
    const { isOpen,
        SetisOpen}=useContext(ContextApi)

    useEffect(()=>{

        document.body.style.overflow=isOpen ? "hidden" :""

        return ()=>{document.body.style.overflow="";};
    },[isOpen])


    return (
        
        <>
        {/* Mobile bar */}
        <header
        className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between 
            px-4 h-23 border-b border-slate-200 bg-white
        
        
        "
         >
            {/* Logo */}
         <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-linear-to-br from-violet-600 to-purple-500 flex items-center
            justify-center shadow-[0_0_12px_rgba(124,58,237,0.4)]

        
        ">
            <Zap size={13} fill="white"/>
            

        </div>
        <span className="text-base font-bold  tracking-wide text-slate-800">Nexus</span>
          </div>   
        {/* Svg hamburger /X toggle */}
        <button
        onClick={()=>SetisOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" :"Open menu"}
        className="w-9 h-9 flex items-center justify-center rounded-lg text-violet-600
         hover:bg-violet-50 transition-colors duration-150 border-none bg-transparent cursor-pointer"
        
        >
            <Menu isOpen={isOpen} size={22}/>

        </button>
          </header> 
            {/*  Backdrop*/}

         <div
         onClick={()=>SetisOpen(false)}
         className={`
             md:hidden fixed inset-0 z-4  backdrop-blur-sm
             transition-opacity duration-300
             ${isOpen ? "opacity-100 pointer-events-auto" :"opacity-0 pointer-events-none"}
            
            
            `}
         
         />
         <div 
         className={`
                md:hidden fixed top-0 left-0 z-50 h-full w-[280px]
                flex flex-col
                bg-white border-r border-slate-200
                shadow-[4px_0_24px_rgba(0,0,0,0.08)]
                transition-transform duration-300 ease-in-out 
                ${isOpen ? "translate-x-0 " :"-translate-x-full"}
            
            
            `}
         >
            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 min-h-16 border-b border-slate-200 shrink-0">
            <div className="flex items-center gap-2.5">
             <div className="w-8 h-8 rounded-lg bg-linear-to-br from-violet-600 to-purple-500 flex items-center 
                justify-center shadow-[0_0__16px_rgba(124,58,237,0.4)] text-white
             
             ">
               <Zap size={15} fill="white"/> 
            </div>   
               <span className="text-lg font-bold tracking-wide text-slate-800">Nexus</span> 
            </div> 
             {/*SVG close   */}
             <button
             onClick={()=>SetisOpen(false)}
             className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-violet-600
                hover:bg-violet-50 transition-all duration-150 border-none bg-transparent cursor-pointer
              "
             
             >
                <MenuToggle isOpen={true} size={18}/>

             </button>

            </div>
            <NavContent onNavigate={()=>SetisOpen(false)}/>
              <UserFooter/>  

         </div>
            
          
            
      
        
        
        
       



        
        
        </>
    )


}