

export function LegendDot({color,label,active,onClick}){

    return (
        <button
        onClick={onClick}
        className={`
            flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium 
            transition-all duration-150 border-none cursor-pointer
            ${active 
               ? "bg-slate-100 text-slate-700" 
               :"bg-transparent text-slate-400 hover:bg-slate-50"


            }
            
            `}
        
        >
            <span
            className="w-2.5 h-2.5 rounded-full shrink-0 transition-opacity duration-150"
            style={{background:color,opacity:active ? 1 :0.3}}
            >
                {label}

            </span>

        </button>

        
    )




}