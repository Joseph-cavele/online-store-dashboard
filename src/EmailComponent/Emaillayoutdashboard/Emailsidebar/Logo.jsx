import {Send} from "lucide-react"
import {useContext} from "react"
import { ContextApi } from "../../../Context/ContextApi"
import { SEARCH_PLACEHOLDER } from "../EmailTopbar/NavIcons" 

export function Logo(){
    const { collapsed,
        SetCollapsed
} =useContext(ContextApi)
    return (
    
        <div
        className={`
            flex items-center min-h-[60px] border-b border-slate-100 shrink-0
            overflow-hidden
            ${collapsed ?"justify-center px-0  " :"px-4 gap-3"}
            
            `}
        
        >
        <div className="w-8 h-8 shrink-0 rounded-lg bg-violet-600 flex items-center justify-center shadow-sm
            text-white 

        
        ">
            <Send size={14} strokeWidth={2.5}/>

        </div>
        {
            !collapsed &&(
                <div className="flex flex-col leading-none min-w-0">
                <span className=" text-[15px] font-bold tracking-tight text-slate-800 whitespace-nowrap">
                    Mailflow

                </span>
                <span className="text-[9px] font-mono text-violet-500 tracking-widest uppercase mt-0.5">
                    Marketing Suite

                </span>
                </div>
            )
        }    

        </div>
    
    )
}
