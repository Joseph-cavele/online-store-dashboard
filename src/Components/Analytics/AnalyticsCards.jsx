
export function AnalyticsCards({icon:Icon,label,value,sub,bg,color}){

    return (
        <div className="bg-slate-800/60 border border-slate-700/40 rounded-2xl hover:border-slate-600/60 transition-colors">
           <div className="flex items-start gap-4">
            <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                <Icon size={20} className={color} />
            </div>
            <div className="min-w-0 flex-1">
               <p className="text-slate-400 text-xs uppercase tracking-wide mb-1 font-poppin">
                {label}

                </p> 
                <p className="text-white text-2xl font-extrabold leading-none">
                    {value}

                </p>
                {sub && <p className="text-slate-500 text-xs mt-1">{sub}</p>}

            </div>
            
            </div> 

        </div>
    )

}