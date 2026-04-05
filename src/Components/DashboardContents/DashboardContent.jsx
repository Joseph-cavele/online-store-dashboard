import ProductSalesBarChart from "../Charts/BarGraph"
import OrdersPieChar from "../Charts/PieChart"
import { StatsCard } from "../DashboardLayout/StatsCard"
import { UserTable } from "../Pages/User/User"
import { CircleProgress } from "./CircleProgress"
import { SubCards } from "./SubCards"
import { TrendingUp,TrendingDown,ShoppingBag,RefreshCcw,Star,DollarSign, Package, User} from 'lucide-react'
import {useState,useEffect,createElement} from 'react'

export const DashboardContent=()=>{
    
     const Cards=[
        {
            label:"Total Revenue",
            value:"$84,200",
            sub:"of $108 goal",
            pct:78,
            trend:"+12,4%",
            up:true,
            icon: DollarSign ,
            color:"#6c63ff",
            bg:"#0effe",
            track:"#e8e6fd"
        },
        {
            
            label:"Total Orders",
            value:"2,140",
            sub:"of 4,000 target",
            pct:54,
            trend:"-3,1%",
            up:false,
            icon:ShoppingBag,
            color:"#f43f5e",
            bg:"#fef0f3",
            track:"#fde4ea"
        },{
            
            label:"Products",
            value:"13,000",
            sub:"150,000 products",
            pct:91,
            trend:"+0.9%",
            up:true,
            icon:Package,
            color:"#10b981",
            bg:"#ecfdf5",
            track:"#d1fae5"
        },
        {
            
            label:"Customers",
            value:"4.8",
            sub:"from 1,230 customers",
            pct:66,
            trend:"+5,2%",
            up:true,
            icon:User,
            color:"#2563eb",
            bg:"#e8f1ff",
            track:"#fef3c7"
        },
        
    
    ]
    const [visibleCards,SetVisibleCards]=useState([])

    useEffect(()=>{
        Cards.forEach((_,i)=>{

            setTimeout(()=>{
                SetVisibleCards((prev)=>[...prev,i])
            },100+i*120)
        })
    },[])
    

    return (


        <div className=" min-h-screen   px-6 py-12  flex flex-col  ">
            <div className=" ">
            <div className=" w-full">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
                    <div>
                    <p style={{fontFamily:"monospace"}} className="text-xs tracking-[0.22em] uppercase text-gray-400 mb-1.5 ">

                      Store Overview  
                    </p>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">
                        Analytics

                    </h1>
                    </div>

              
                <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm
                    self-start sm:self-auto
                
                ">
                 <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>
                 <span className="text-xs text-gray-500 font-medium">
                    Live . March 2026

                 </span>

                  

                </div>
                

            
            </div>
            {/* Cards */}
            <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {
                    Cards.map((card,i)=>{
                        const isVisible=visibleCards.includes(i);
                        return (
                            <div
                            key={card.label}
                            style={{
                                opacity:isVisible ? 1 :0,
                                transform:isVisible ? "translateY(0)" :"translateY(24px)",
                                transition:"opacite 0.55s ease,transform 0.55s ease",

                            }}

                            className="bg-white rounded-3xl p-6 flex flex-col gap-4 shadow-sm border border-gray-100 
                                hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer
                            "
                            >
                                    {/* Label + Icon */}
                            <div className="flex items-center justify-between">
                              <p style={{fontFamily:"monospace"}} className="text-xs font-semibold tracking-widest uppercase text-gray-400">
                                {card.label}
                            </p> 
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{
                                background:card.bg
                            }}

                            
                            
                            >
                            {createElement(card.icon,{size:17,color:card.color,strokeWidth:2.2})}    


                            </div>


                            </div>
                                    {/*Circle  */}
                              <div className="flex justify-center">
                                <CircleProgress pct={card.pct} color={card.color} track={card.track}/>
                            </div>
                                  {/* Value */}

                            <div>
                               <p style={{fontFamily:"monospace"}} className="text-[11px] text-gray-400 ">
                                {card.sub}
                                </p> 
                            </div>
                            {/* trend */}
                            <div className="flex items-center gap-1.5">

                                <div
                                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px]"
                                style={{
                                    background:card.up ? "#ecfdf5" :"#fff0f2",
                                    color:card.up ? "#10b981" : "#f43f5e",
                                    fontFamily:"monospace"
                                }}
                                
                                >
                                 {
                                    card.up
                                    ? createElement(TrendingUp,{size:12,strokeWidth:2.5})
                                    : createElement(TrendingDown,{size:12,strokeWidth:2.5})
                                 }  
                                 {card.trend} 

                                </div>
                                <span className="text-[10px] text-gray-400">
                                 vs last month
                                </span>

                            


                            </div>


                            </div>
                        )
                    })
                }
                  </div>
                  {/* Footer */}

                 <p style={{fontFamily:"monospace"}}  className="text-center text-xs text-gray-300 mt-10 tracking-widest uppercase">
                        Updated just now .Auto-refresh every 5 min
                    </p> 

            </div>
            <div className="flex md:flex-row  flex-col md:gap-5 gap-100 mt-8 " style={{height:"380px"}}>
                <div className="flex-[7px] min-h-0 h-full">
                    <ProductSalesBarChart/>
                    
                    

                </div>
                <div style={{width:"260px",flexShrink:0}} className="h-full">
                    <OrdersPieChar/>
                     
                </div>
               
            </div>
            
            <div className="mt-7">
                <UserTable/>
            </div>
            
            
            

            
                   

        
        

                
            
                
                    
            </div> 
              </div>     

    
                
                    


               
        
      
    )
}