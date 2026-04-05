
export function Sparkline({trend}){
    const upPath="Mo 28 L8 22 L16 25 L24 18 L32 20 L40 12 L48 15 L56 8 L64 10 L72 4";
    const downPath="Mo 4 L8 8 L16 6 L24 12 L32 10 L40 16 L48 14 L56 20 L64 18 L72 26"
    const stroke=trend==="up"? "#10b981" :"#ef4444"

    return (
        <svg
        width="73"
        height="32"
        viewBox="0 0 73 32"
        fill="none"
        className="opacity-60"
        
        
        >
         <path
         d={trend==="up" ? upPath : downPath}
         stroke={stroke}
         strokeWidth="1.8"
         strokeLinecap="round"
         strokeLinejoin="round"
         
         
         />   


        </svg>
    )
}