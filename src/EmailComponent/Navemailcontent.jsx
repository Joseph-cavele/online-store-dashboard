import { NAVICONS_SECTIONS,DOT_EMAIL_STYLE,BADGE_EMAIL } from "./Emaillayoutdashboard/EmailTopbar/NavIcons";
import {useNavigate,useLocation} from "react-router-dom"
import { useContext } from "react";
import { ContextApi } from "../Context/ContextApi";
import { Badge } from "../Components/DashboardLayout/SideBar/Badge";

export  function NavEmailContent({onNavigate}){


    const location=useLocation();
    const navigate=useNavigate();
    const {  collapsed,
       
        SetCollapsed,}=useContext(ContextApi)

    const isActive=(path)=>location.pathname===path;
    const handleNav=(path)=>{
        navigate(path)
        onNavigate?.()
    }


    return (
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2 [scrollbar-width-none]">
            {NAVICONS_SECTIONS.map((section)=>(
                <div key={section.title} className="mb-0.5">
                    {
                        !collapsed ?(
                            <p className="px-4 pt-3 pb-1 text-[9.5px] font-bold font-mono tracking-[0.13em] uppercase text-slate-400 select-none">
                                {section.title}

                            </p>
                        ):(
                            <div className="mx-3 my-2.5 h-px bg-slate-100"/>
                        )
                    }
                    {/* Items */}
                    {section.items.map(({label,Icon,path,badge})=>{

                        const active=isActive(path)
                        return (
                            <div
                            key={path}
                            className={`relative mx-2 ${collapsed ? "group/tip": ""}`}

                            >
                            <button
                            onClick={()=>handleNav(path)}
                            className={`
                                group flex items-center gap-3 w-full text-left rounded-lg 
                                transition-all duration-150 select-none 
                                ${collapsed ? "px-2.5 py-2.5 justify-center" :"px-3 py-2.5"}
                                ${active 
                                    ? "bg-violet-50 text-violet-700 shadow-[inset_0_0_0_1px_rgba(124,58,237,0.12)]"
                                    :"text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                                }
                                
                                `}
                            >
                                <Icon
                                size={17}
                                strokeWidth={active ? 2.1 :1.7}
                                className={`shrink-0 transition-colors duration-150
                                        ${active
                                            ?"text-violet-600" :"text-slate-400 group-hover:text-slate-600"


                                        } 
                                    
                                    `}
                                

                                
                                />
                                {/* Label +badge */}
                                {!collapsed &&(
                                    <>
                                    <span
                                    className={`
                                        flex-1 text-[13px] whitespace-nowrap leading-none transition-colors duration-150 
                                        ${active 
                                            ?"font-semibold text-violet-700"
                                            :"font-normal"
                                        }
                                        
                                        `}
                                    
                                    >
                                     {label}
                                     {badge && <Badge count={badge.count} variant={badge.variant}/>}   


                                    </span>
                            
                                    </>
                                )}

                                {collapsed && !active && badge &&(
                                    <span
                                    className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full ${DOT_EMAIL_STYLE[badge.variant]}`}
                                    
                                    >
                                     

                                    </span>
                                )}

                            </button> 
                            {
                                collapsed && (

                                    <div className="
                                    pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50
                                    px-2.5 py-1.5 rounded-md
                                    bg-slate-800 text-white text-[11.5px] font-medium whitespace-nowrap
                                    shadow-lg 
                                    opacity-0 group-hover/tip:opacity-100 
                                    translate-x-1 group-hover/tip:translate-x-0
                                    transition-all duration-150
                                    
                                    ">
                                      {label} 
                                      {badge &&(
                                        <span className=" ml-1.5 text-[10px] font-mono opacity-70">
                                            {badge.count}
                                        </span>
                                      )} 
                                      <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-slate-800"/>


                                    </div>
                                )
                                   
                                
                            } 

                            </div>
                        )
                    })}


                </div>


            ))}


        </nav>
    )
}
