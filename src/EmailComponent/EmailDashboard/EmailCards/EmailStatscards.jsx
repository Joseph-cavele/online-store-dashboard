
import { CARDS_EMAIL } from "./CardsData";
import { Sparkline } from "./SparklineCards";

export function StatCard({label,value,change,trend,sub,Icon,bg,iconBg,iconColor,border,changeColor,changeBg}){

    return (
        <div
        className={`
            relative bg-white rounded-2xl border ${border}
            p-5 flex flex-col gap-4 hover:shadow-md hover:-translate-y-0.5 
            transition-all duration-200 overflow-hidden font-Montserrat
            
            `}
        
        >
         <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full ${bg} optional-60 blur-xl pointer-events-none`}/>
         <div className="flex items-start justify-between relative">
         <div className={` w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
            <Icon size={18} className={iconColor} strokeWidth={1.8}/>

        </div> 
        <span className={`text-[11px] font-semibold font-Inter px-2 rounded-full ${changeBg} ${changeColor}`}>
            {change}
        </span>  

         </div>
         {/* Value + label */}
         <div className="relative">
        <p className="text-[26px] font-bold text-slate-800 leading-none tracking-tight">
            {value}

        </p>
        <p className="text-[12.5px] font-medium text-slate-500 mt-1.5">
            {label}
        </p> 


         </div>
         {/* Bottom row +sublabel */}
         <div className="flex items-end justify-between relative mt-auto pt-1 border-slate-100">
            <span className="text-[10.5px] font-Inter text-slate-400">{sub}</span>
            <Sparkline trend={trend}/>

         </div>
          

        </div>
    )
}