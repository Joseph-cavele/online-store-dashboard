
export function CustomTooltip({active,payload,label,prefix=""}){
    if(!active || !payload?.length) return null

    return (
        <div className=" bg-slate-800 border border-slate-700/60 rounded-xl py-3 px-4 shadow-xl">
           <p className="text-slate-400 text-xs mb-1 font-poppin"></p> 
           {
            payload.map((p,i)=>(
                <p key={i} className="text-white text-sm font-bold" style={{color:p.color || "#a78bfa"}}>
                    {prefix}{typeof p.value==="number" && prefix==="$" ? p.value.toFixed(2) :p.value}

                </p>
            ))
           }

        </div>

    )
}