
import {useEffect} from "react"
import { Send ,Menu, DivideSquareIcon} from "lucide-react"
import { NavEmailContent } from "../../Navemailcontent"
import { UserFooter } from "../../../Components/DashboardLayout/SideBar/UserFooter"
import { useContext } from "react"
import { ContextApi } from "../../../Context/ContextApi"
import { MenuToggle } from "../../../Components/DashboardLayout/SideBar/MenuToggleSVG"


export function MobileEmailsidebar(){

    const { isOpen,
        SetisOpen}=useContext(ContextApi)

    useEffect(()=>{
        document.body.style.overflow=isOpen ? "hidden" :""
        return ()=>{document.body.style.overflow=""}
    },[isOpen])

    return (
        <>
        <div 
        onClick={()=>SetisOpen(false)}
        className={`
            md:hidden fixed inset-0 z-40  bg-black/40
            backdrop-blur-[2px] transition-opacity duration-300 
            ${isOpen ? "opacity-100 pointer-events-auto" :"opacity-0 pointer-events-none"}
            
            `}
        
        />
        {/* Drawer */}
        <div
        className={`
            md:hidden fixed top-0 left-0 z-50 h-full w-[280px]
            flex flex-col bg-white 
            border-r border-slate-200 shadow-[4px_0_3px_rgba(0,0,0,0.1)]
            transition-transform duration-300 ease-in-out 
            ${isOpen ? "translate-x-0 " :"-translate-x-full"}
            
            `}
        >
            {/* Drawer header */}
         <div className="flex items-center justify-between px-4 min-h-14 border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-2.5">
         <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center shadow-sm text-white shrink-0">
          <Send size={14} strokeWidth={2.5}/>  

        </div>
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-tight text-slate-800">
            MailFlow

        </span>
        <span className="text-[9px] font-Inter text-violet-500 tracking-widest uppercase mt-0.5">
            Marketing
        </span>      

        </div>   

        </div> 
        <button 
        onClick={()=>SetisOpen(false)}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-violet-600 hover:bg-violet-50 
        transition-all duration-150 border-none bg-transparent cursor-pointer
        
        "
        >
        <MenuToggle ispen={true} size={18}/>
        </button> 



          </div>
          <NavEmailContent onNavigate={()=>SetisOpen(false)}/>  
            <UserFooter/>
        

        </div>
        </>
    )

    }
