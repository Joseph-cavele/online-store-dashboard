
import {useState,useEffect} from 'react'

export function CircleProgress({pct,color,track}){

    const RADIUS=42
    const CIRC=2*Math.PI*RADIUS

    const [offset,SetOffset]=useState(CIRC)
    useEffect(()=>{
        const timer=setTimeout(()=>{
            SetOffset(CIRC*(1-pct/100))
        },300)
        return ()=>clearTimeout(timer)
    },[pct])

    return (
        <div className='relative flex items-center justify-center'>
            <svg viewBox='0 0 100 100' width='110' height='110'>
              <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill='none'
              stroke={track}
              strokeWidth="7"
              
              /> 
              <circle
              cx='50'
              cy='50'
              r={RADIUS}
              fill='none'
              stroke={color}
              strokeWidth='7'
              strokeLinecap='round'
              strokeDasharray={CIRC}
              strokeDashoffset={offset}
              style={{
                transition:"stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1",
                transformOrigin:"center",
                transform:"rotate(-90deg)"
                
              }}
              
              
              /> 


            </svg>
            <div className='absolute flex flex-col items-center justify-center'>
                <span className='text-xl font-black leading-none'
                style={{
                    color,fontFamily:"'Syne','san-serif'"
                }}
                
                >
                    %{pct}

                </span>
                <span
                className='text-[9px] font-medium text-gray-400 tracking-wider mt-0.5'
                style={{fontFamily:"monospace"}}
                
                >
                    REACHED


                </span>
            </div>

        </div>
    )
}