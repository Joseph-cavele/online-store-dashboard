
import {Search,Keyboard} from 'lucide-react'

export const SearCh=()=>{

    return (
        <div className=' relative flex-1 items-center justify-center max-w-sm'>
            <Search size={15} className='  absolute left-3  top-2 pointer-events-none indent-3.5 text-gray-400'/>
            <input className='
            w-full rounded-xl border border-gray-200 bg-slate-50 py-1.5 pl-9 pr-16 text-sm
            text-gray-700 placeholder-gray-400 outline-none transition focus:border-violet-400 
            focus:bg-white focus:ring-2 focus:ring-violet-100   
            
            
            ' placeholder='Search.....
                
            
            
            '


            
            
            />
            <div className='relative  '>
            <div className=' absolute right-2.5 top-7 justify-center flex items-center gap-1 mx-auto '>
                <Keyboard className='rounded-md bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400'/>
                <kbd className='rounded-md bg-gray-200 px-1.5 py-0.5 text-[10px] text-gray-400'>F</kbd>

            </div>
            </div>


        </div>
    )
}