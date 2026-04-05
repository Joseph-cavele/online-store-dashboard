import {Zap} from "lucide-react"
import {useContext} from "react"
import { ContextApi } from "../../../Context/ContextApi"

export function  SidebarLogo(){
    
const { collapsed,SetCollapsed }=useContext(ContextApi)
              

    return (
        <div className="flex items-center gap-2.5 min-h-23 px-5 border-b border-b-slate-200 overflow-hidden shrink-0">
            <div className="w-8 h-8 shrink-0 rounded-lg bg-linear-to-br from-violet-600 to-purple-500 flex
                items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.4) text-slate-800]
            
            ">
                <Zap size={15} fill="white"/>


            </div>
            {
                !collapsed &&(
                    <span className="text-lg font-black tracking-wide text-gray-700
                        whitespace-nowrap
                    
                    ">
                      Nexus  

                    </span>
                )
            }

        </div>
    )
}