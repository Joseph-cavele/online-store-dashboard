import { useState,useContext } from "react";
import {Search} from "lucide-react"
import { ContextApi } from "../../../Context/ContextApi";

export function MobileExpandsearch({placeholder}){
    
    const{searchOpen,SetSearchOpen,
        search,
        SetSearch,} =useContext(ContextApi)
    const [searchFocus,SetSearchFocus]=useState(false)

    return (
        <div className={`
            md:hidden overflow-hidden transition-all duration-200 

            ${searchOpen ?"max-h-14 border-t border-slate-100 " :"max-h-0"}
        
        
        `}>

        <div className="flex items-center mr-20 h-12 px-4 mt-2">
            <div className={`
            flex items-center gap-2.5 h-9 px-3.5 rounded-lg border transition-all duration-200 
            ${searchFocus ?"border-violet-400 bg-white shadow-[0_0_0_3px_rgba(139,92,246,0.08)]" :"border-slate-200 bg-slate-50"}
                
                
                `}>
                    <Search size={12}
                    className="text-slate-400 shrink-0 "
                    
                    />
                <input
                autoFocus={searchOpen}
                type="text"
                placeholder={placeholder}
                onChange={(e)=>SetSearch(e.target.value)}
                  onFocus={()=>{SetSearchFocus(false);SetSearchOpen(false)} }
                className="flex-1 bg-transparent border-none outline-none text-[12.5px] text-slate-700 placeholder:text-slate-400"
                style={{fontFamily:"monospace"}}


                
                />    

            </div>
            
        </div>  


        </div>
    )
}