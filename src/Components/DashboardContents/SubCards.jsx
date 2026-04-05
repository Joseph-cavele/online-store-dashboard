
import {useState} from 'react'
import {Download,CalendarDays,Filter,SlidersHorizontal,ChevronDown} from 'lucide-react'

const Tabs= ["Weekly","Monthly","Yearly"]

export const SubCards=()=>{

    const [activeTab,SetActiveTab]=useState("Monthly")

    

    return (
        <div className='flex items-center   gap-3'>
            <button className='flex items-center text-sm gap-2 whitespace-nowrap rounded-xl border border-gray-200 bg-slate-50 px-3 py-1.5
                text-gray-600 transition hover:border-violet-300 hover:bg-violet-50 dark:text-white
            
            '>
              <CalendarDays size={14} className='text-gray-400'/> 
                Oct 18-Nov 18
              <ChevronDown size={11} className='text-gray-400'/> 


            </button>
            <div className='flex items-center gap-1 rounded-xl bg-slate-100 p-1'>
                {
                    Tabs.map((tabs)=>(

                        <button key={tabs}
                        onClick={()=>SetActiveTab(tabs)}
                        className={`
                            rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${activeTab===tabs ? "bg-white text-gray-900 shadow-sm ":"text-gray-500 hover:text-gray-600"}
                        
                        
                        
                        
                        `}>
                          {tabs}  
                            
                          
                           
                        
                        


                        </button>
                    ))

                    
                }

            </div>
            <button className='flex items-center gap-1.5  px-2.5 rounded-xl border border-gray-200 bg-slate-50  py-1.5 text-sm font-medium 
            
            '>
              <Filter size={13}/>
              Filter  

            </button>
            <button className='flex items-center  gap-1.5 px-2.5 rounded-xl border border-gray-200 bg-slate-50 py-1.5 text-sm font-medium'>
                
                <Download size={13}/>
                Export

            </button>






        </div>
    )
}