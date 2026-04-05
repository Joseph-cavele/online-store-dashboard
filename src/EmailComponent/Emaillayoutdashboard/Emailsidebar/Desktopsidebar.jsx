import {PanelLeftClose,PanelLeftOpen} from "lucide-react"
import { useContext } from "react"
import { ContextApi } from "../../../Context/ContextApi"
import { NavEmailContent } from "../../Navemailcontent"
import { Badge } from "../../../Components/DashboardLayout/SideBar/Badge"

export function DesktopEmailsidebar({onCollapsedChange}){

    const {collapsed,SetCollapsed} =useContext(ContextApi)

    return (
        <div className="h-[910px]">
        <div className={`
            hidden md:flex flex-col overflow-y-auto  shrink-0 bg-white border-r h-full border-slate-200 
            transition-[width] duration-300 ease-in-out overflow-visible
            ${collapsed ? "w-[68px] " :"w-[248px]"}
        
        `}>
           <NavEmailContent/> 
           <div className={`

                border-t border-slate-100 py-2.5 shrink-0 ${collapsed ? "flex justify-center " :""}
            
            `}>
            <button
            onClick={()=>SetCollapsed(!collapsed)}
            title={collapsed ? "Expand" :"Collapsed"}
            className={`
                flex items-center gap-2.5 rounded-lg 
                text-slate-400 hover:text-slate-600 hover:bg-slate-100 
                transition-all duration-150 border-none bg-transparent cursor-pointer 
                ${collapsed ? "w-9 h-9 justify-center" :"w-full px-2.5 py-2"}
                
                `}
            
            >
             {
                collapsed 
                ? <PanelLeftOpen size={16} strokeWidth={1.7}/>
                :<PanelLeftClose size={16} strokeWidth={1.7}/>
             }   
              {!collapsed && (<span className="text-[12px] font-medium text-slate-400">Collapsed</span>)}  
            </button>  

           </div>
           

        </div>
        </div>
    )
}
