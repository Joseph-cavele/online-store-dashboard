import {useNavigate,useLocation} from "react-router-dom"
import { NAV_SECTIONS,DOT_STYLES } from "./NavConfig"
import { Badge } from "./Badge"
import {useContext} from "react"
import { ContextApi } from "../../../Context/ContextApi"

export function NavContent({onNavigate}){
    const location=useLocation();
    const navigste=useNavigate();

    const { collapsed}=useContext(ContextApi)

    const isActive=(path)=>location.pathname===path;

    const handleNav=(path)=>{
        navigste(path)
        onNavigate?.();
    };


    return (
<nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 [scrollbar-width-none]">
            {
                NAV_SECTIONS.map((section)=>(
                    <div
                    key={section.title}
                    className="mb-1"
                    
                    >
                        {/* Section tittle */}
                        {
                            !collapsed ?(
                                <p
                                className="px-5 pt-2 pb-1 text-[9px] font-bold font-mono tracking-[0.14em
                                uppercase text-slate-400

                                
                                "
                                >
                                 {section.title}   

                                </p>
                            ):(
                                <div className="mx-3 my-2 h-px bg-slate-200"/>

                                

                            )
                        }
                        {/* NavItems */}
                        {
                            section.items.map(({label,path,Icon,badge})=>{

                                const acive=isActive(path)
                                return (
                                    <button
                                    key={path}
                                    onClick={()=>handleNav(path)}
                                    title={collapsed ? label:undefined}
                                    className={`group relative flex items-center gap-2.5 w-full text-left
                                        border-l-2 transition-all duration-150 ${collapsed ? "px-[18px] py-[9px]  ":"pl-5 pr-4 py-[9px]"}
                                        ${acive ?"border-violet-600 bg-violet-50 ":"border-transparent hover:bg-slate-100"}
                                        
                                        `}
                                    >
                                     <span
                                     className="shrink-0 flex"
                                     
                                     >
                                        <Icon size={18}
                                        strokeWidth={acive ? 2:1.6}
                                        className={`transition-colors duration-150 ${acive 
                                            ? "text-violet-600"
                                            :"text-slate-400 group-hover:text-slate-600"
                                        }`}
                                        
                                        />
                                        
                                        
                                        </span> 
                                          {/* badge */}
                                          {
                                            !collapsed &&(
                                                <>
                                                <span
                                                className={`flex-1 text-[13.5px] tracking-[0.01em] whitespace-nowrap transition-colors duration-150
                                                    ${acive 
                                                        ?"font-semibold text-violet-700"
                                                        :"font-normal text-slate-500 group-hover:text-slate-700"
                                                    }
                                                    
                                                    `}
                                                
                                                >
                                                    {label}

                                                </span>
                                                {
                                                    badge && <Badge count={badge.count} variant={badge.variant}/>
                                                }
                                                
                                                </>
                                            )
                                          }
                                          {/* Dot badge */}
                                          {
                                            collapsed && badge && (
                                                <span
                                                className={`absolute top-1.5 right-2.5 w-[7px] h-[7px] rounded-full ${DOT_STYLES[badge.variant]}`}
                                                
                                                >

                                                </span>
                                            )
                                          }

                                    </button>
                                )
                            })

                            
                        }


                    </div>
                ))
            }

        </nav>
    )
}