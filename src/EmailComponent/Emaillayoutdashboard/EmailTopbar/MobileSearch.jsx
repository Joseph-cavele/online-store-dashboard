
import {Search} from "lucide-react"
import {useContext} from "react"
import { ContextApi } from "../../../Context/ContextApi"

export function MobileSearch(){
    const { search,
        SetSearch,searchOpen,SetSearchOpen}=useContext(ContextApi)
    return (
        
        <button 
        onClick={()=>SetSearchOpen(!searchOpen)}
        className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg text-slate-500
        hover:bg-slate-100 hover:text-violet-600 transition-colors duration-150 border-none bg-transparent cursor-pointer
        
        "

        
        >
            <Search size={16} strokeWidth={1.7}/>

        </button>


        
    )
}