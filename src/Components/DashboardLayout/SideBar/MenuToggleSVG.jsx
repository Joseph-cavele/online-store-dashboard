
import {useContext} from "react"
import { ContextApi } from "../../../Context/ContextApi"

export function MenuToggle({size=22 , ispen}){



    return  (

        <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{transition:"all 0.25s ease"}}
        
        >
            <line
            x1="3"
            y1="12"
            x2="21"
            y2="12"
            style={{
                transition:"all 0.25s ease",
                opacity:ispen ?0 :1,
                transform:ispen ? "scaleX(0)":"scaleX(1)",
                transformOrigin:"center"
            }}
            
            
            
            
            />
            <line
            x1={ispen ? 6 :3}
            y1={ispen ? 6 :18}
            x2={ispen ? 18: 21}
            y2={ispen ? 18 :18}
            style={{
                transition:"all 0.25s ease"
            }}
            
            
            
            />



        </svg>
    


    
    )
}