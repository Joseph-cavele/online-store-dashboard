
import { TrendingUp,TrendingDown,ShoppingBag,RefreshCcw,Star,DollarSign} from 'lucide-react'
import {useState,useEffect} from 'react'
import { CircleProgress } from '../DashboardContents/CircleProgress'



export const StatsCard=({label,value,sub,pct,trend
    ,up,iconCompent,color,bg,track,delay})=>{
    const [visible,SetVisible]=useState(false)
    

    useEffect(()=>{

        const t=setTimeout(()=>SetVisible(true),delay);
        return()=>clearTimeout(t)
    },[delay])

    return (
        <div className=' flex flex-row gap-3.5'>

            <div 
            style={{
                opacity:visible ? 1:0,
                transform:visible ? "translateY(0)":"translateY(24px)",
                transition:"opacity 0.55s ease, transform 0.55s ease"
            }}
            className='bg-white rounded-3xl px-30  flex flex-col gap-3 shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-lg
                transition-all duration-300 cursor-pointer group
            
            '
            >
                {/* Top row icon +label */}
                <div className='flex items-center justify-between'> 
                    <p style={{fontFamily:"monospace,DM mono"}} className='text-xs font-semibold tracking-widest uppercase text-gray-400'>

                       {label} 
                    </p>


                </div>
                <div style={{background:bg}} className='w-9 h-9 rounded-xl flex items-center justify-center '>
                
                        
                    
                       
                    <iconCompent color={color} strokeWidth={2.2}/>
                    
                </div>
                {/* circle progess */}
                <div className='flex justify-center '>
                    <CircleProgress
                    pct={pct}
                    color={color}
                    track={track}
                    
                    />

                </div>
                {/* value */}

                <div>
                    <p
                    className='text-2xl font-black text-gray-900 tracking-tight leading-none mb-1'
                    style={{fontFamily:"sans-serif"}}
                    
                    >
                     {value}       
                    </p>
                    <p
                    className='text-[11px] text-gray-400 '
                    style={{fontFamily:"monospace"}}
                    
                    >
                      {sub}  

                    </p>

                </div>
                {/* trend badge */}
                <div className='flex items-center gap-1.5'>
                    <div className=' flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold'
                        style={{
                            background:up? "#ecfdf5" : "#f43f5e",
                            fontFamily:"monospace"
                        }}
                    >
                     {
                        up ?(<TrendingUp size={12} strokeWidth={2.5}/> 


                        ):(<TrendingDown size={12} strokeWidth={2.5} />)
                     }   
                     {trend}

                    </div>
                    <span className='text-[10px] text-gray-400 '>
                        vs Last months
                    </span>

                </div>


              


            </div>
        
                
                    
    

            


    


        </div>
    )
}
