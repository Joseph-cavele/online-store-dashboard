import {useContext} from "react"
import {Search,Keyboard} from "lucide-react"
import { ContextApi } from "../../../Context/ContextApi"
import { SEARCH_PLACEHOLDER } from "./NavIcons"

export function Topsearch({placeholder}){
    const {  search,SetSearch,}=useContext(ContextApi)
        

    return (
        <div
        className={`

            hidden md:flex items-center gap-2.5
            h-9 px-3.5 rounded-lg w-full max-w-[400px]
            border transition-all duration-200 
            ${search ? "border-violet-400 bg-white shadow-[0_0_3px_rgba(139,92,246,0.08)]":"border-slate-200 hover:border-slate-300" }
            
                
            
            `}
        
        >
         <Search
         size={13}
         className={`shrink-0 transition-colors duration-150 ${search ? "text-violet-500 " :"text-slate-400"} `}
         
         />
         <input
         type="text"
         placeholder={placeholder}
         onFocus={()=>SetSearch(true)}
         onBlur={()=>SetSearch(false)}
         className="flex-1 bg-transparent border-none outline-none
            text-[13px] text-slate-700  placeholder:text-slate-400 font-normal

         
         
         "
         style={{fontFamily:"monospace"}}
         
         
         />
         <Keyboard 
         className="hidden lg:flex items-center gap-0.5 text-[10px] font-mono text-slate-400
         bg-slate-200 px-1.5 py-0.5 rounded
         
         "
         
         />
         
         
           

        </div>

    )
}