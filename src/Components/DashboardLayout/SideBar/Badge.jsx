import { SiPandora } from "react-icons/si";
import { BADGE_STYLES } from "./NavConfig"; 

export function Badge({count,variant}){
    return (
        <span className={`text-[10px] font-semibold font-mono ml-1.5
        
        
        px-1.5 py-0.5 rounded-full leading-none ${BADGE_STYLES[variant]}`}>
            {count}

        </span>
    )


}