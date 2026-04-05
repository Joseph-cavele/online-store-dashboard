import {Plus,Bell,ChevronDown,Send,Menu} from "lucide-react"
import { Topsearch } from "./EmailTopbar/Search"
import { CTA_LABELS, NAVICONS_SECTIONS } from "./EmailTopbar/NavIcons"
import {useLocation} from "react-router-dom"
import { SEARCH_PLACEHOLDER } from "./EmailTopbar/NavIcons"
import { DOT_EMAIL_STYLE } from "./EmailTopbar/NavIcons"
import { BADGE_EMAIL } from "./EmailTopbar/NavIcons"
import { useContext } from "react"
import { ContextApi } from "../../Context/ContextApi"
import { MobileSearch } from "./EmailTopbar/MobileSearch"
import { MobilelogoEmail } from "./EmailTopbar/MobilelogoEmail"
import { UserIcon } from "./EmailTopbar/UserIcon"
import { MobileExpandsearch } from "./EmailTopbar/MobileExpandSearch"
import { MenuToggle } from "../../Components/DashboardLayout/SideBar/MenuToggleSVG"

export function TopBar({onMenuClick,sidebarCollapsed,open}){
    const location=useLocation()

    const {
        search,
        SetSearch,
        isOpen,
        SetisOpen,
          collapsed,
          searchOpen,
          SetSearchOpen,
       
        SetCollapsed

    }=useContext(ContextApi)

    const ROUTE_MAP=
    NAVICONS_SECTIONS.reduce((acc,section)=>{
        section.items.forEach((label,path)=>{
            acc[path]={label,section:section.title}
        })
        return acc
    },{})
    const current=
    ROUTE_MAP[location.pathname] ?? {
        label:"Dashboard",section:"Overview"
    };
    const ctaLabel=
    CTA_LABELS[location.pathname];
    const placeholder=
    SEARCH_PLACEHOLDER[location.pathname]??"Search...";

    


    return (
        <header className="
        flex shrink-0 w-full bg-white border-b border-slate-200 z-30 font-poppin

        
        ">
        <div className={`
            hidden md:flex items-center shrink-0 border-r border-slate-200 h-16
            transition-[width] duration-300 ease-in-out overflow-hidden 
            ${collapsed? "w-[68px" :"w-[248px] px-5 gap-3"}
            
            `}>
            {/*icon  */}
            <div className="w-8 h-8 flex shrink-0 rounded-lg bg-violet-600 items-center justify-center
            text-white shadow-sm
            
            ">
              <Send size={14} strokeWidth={2.5}/>  

            </div>
            {
                !collapsed &&(
                    <div className="flex flex-col leading-none min-w-0 ">
                    <span className="text-[15px] font-bold tracking-tight text-slate-800 whitespace-nowrap">
                        MailFlow
                    </span>
                    <span className="text-[9px] font-mono text-violet-500 tracking-widest uppercase mt-0.5">
                        Marketing Suite

                    </span> 

                    </div>

                )
            }
        </div>  
            {/* Topbar contents */}
            <div className="flex flex-1 items-center px-4 md:px-6 gap-3 min-w-0">
                 <MobilelogoEmail/>
                <button
                onClick={()=>SetisOpen(!isOpen)}
                aria-label="Open menu"
                className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100
                hover:text-violet-600  ml-50 transition-colors duration-150 border-none bg-transparent cursor-pointer shrink-0
                
                "
                
                >
                    <MenuToggle ispen={isOpen}  size={20} />

                </button>
                {/* mobile logo */}
                 <div className="hidden md:flex flex-col justify-center min-w-0">
               <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase leading-none">
                {current.section}
                
                </span> 
                <h1 className="text-[16px] font-bold text-slate-800 leading-tight tracking-tight truncate mt-0.5">
                  {current.label}  
                </h1>
                    
            </div>
                    {/* Desktop Search */}
                  <Topsearch placeholder={placeholder}/>
                  {/* Spacer */}
                  <div className="flex-1"/>
                  {/* mobile search */}

              <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
                <MobileSearch/>
                {
                    ctaLabel &&(
                        <button className="
                        flex items-center gap-1.5 h-8 md:h-9 px-3 md:px-4 rounded-lg bg-violet-600
                        hover:bg-violet-700 text-white text-[12px] md:text-[13px] font-semibold
                        transition-colors duration-150 shadow-sm border-none cursor-pointer whitespace-nowrap
                        
                        ">
                          <Plus size={13} strokeWidth={2.5}/>  
                          <span>{ctaLabel}</span>

                        </button>
                    )
                }
                    {/* Bell icon */}
                    <button className=" relative w-8 h-8 md:w-9 md:h-9 flex items-center justify-center
                    rounded-lg text-slate-500 hover:bg-slate-100 transition-all duration-150 border-none 
                    bg-transparent cursor-pointer
                    
                    ">
                        <Bell size={16} strokeWidth={1.7} />
                        <span className="absolute top-1.5 right-1.5 w-[7px] h-[7px] rounded-full bg-violet-500 ring-2 ring-white"/>
                    </button>
                    <UserIcon/>
                
                </div>    
               
            </div>
           
           
               <MobileExpandsearch placeholder={placeholder}/> 
            
           
           
            

        </header>


    )
}