import {ChevronDown} from "lucide-react"

export function UserIcon(){

    return (
        <button className="
        flex items-center gap-2 h-8 md:h-9 pl-1 pr-2 rounded-lg
        hover:bg-slate-100 transition-colors duration-150 border-none 
        bg-transparent cursor-pointer border border-l
        
        
        ">
         <div className=" w-7 h-7 rounded-lg bg-violet-100 border border-violet-200 flex 
         items-center justify-center text-[11px] font-bold text-violet-600 shrink-0
         
         
         ">
            JO

        </div> 
        <div className="hidden lg:block text-left ">
            <p className="text-[12.5px] font-semibold text-slate-700 leading-none">
               Joseph 

            </p>
            <p className="text-[10px] font-mono text-slate-400 leading-none mt-0.5">
                Admin
            </p>
            <ChevronDown size={12 } className="text-slate-400 hidden lg:block"/>

        </div>  


        </button>

        
    )
}