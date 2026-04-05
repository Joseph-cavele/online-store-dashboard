import {useState} from 'react'
import {Loader} from 'lucide-react'
export const Button=({
    children,
    onClick,
    type="button",
    full=true,
    loading=false,
    className="",
})=>{
    
     return (
        
            <button
            type={type}
            onClick={onClick}
            disabled={loading}
            className={`${full ? "w-full" :""}
            
            py-3 rounded-xl font-semibold transition-all
            bg-indigo-600 text-white hover:bg-indigo-700 
            disabled:opacity-50 
            disabled:cursor-not-allowed
            ${className}
            `}
            
            >
            {loading? <Loader className='w-5 h-5'/> :children}


            </button>
        
     )

     
}