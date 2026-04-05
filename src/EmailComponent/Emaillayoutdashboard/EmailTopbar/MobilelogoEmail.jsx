import {Send} from "lucide-react"
export function MobilelogoEmail(){

    return (
        <div className=" md:hidden flex items-center gap-2 shrink-0 h-16  ">
           <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center text-white">
            <Send size={12} strokeWidth={2.5}/>
            
            
            </div> 
            <span className="text-[14px] font-bold tracking-tight text-slate-800 font-Inter">
                MailFlow
            </span>


        </div>
    )
}
