
export function CustomTooltip({active,payload,label}){

    if (!active || !payload?.length)return null

    return (

        <div
        className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 min-w-40 font-poppin"
        
        >
            <p className="text-[11px] font-Inter text-slate-400 uppercase tracking-widest mb-2">
                
                 {label}   
            

            </p>
            {
                payload.map((p)=>(
                    <div key={p.dateKey} className="flex items-center justify-between gap-4 mb-1">
                     <div className="flex items-center gap-1.5 ">
                    <span className="w-2 h-2 rounded-full shrink-0 " style={{background:p.color}}/>
                    <span className="text-[12px] text-slate-500 ">
                        {p.name}
                    </span>

                   

                    </div> 
                    <span className="text-[12.5px] font-bold text-slate-800 font-Inter">
                        {p.value.toLocaleString}

                    </span>  

                    </div>
                ))
            }

        </div>
    )


}