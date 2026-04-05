
import {useState} from 'react'
import {MoreHorizontal,ArrowUpDown,Search,ChevronLeft,ChevronRight} from "lucide-react"

export const UserTable=()=>{
        const USERS=[

            {

                id:1,
                name:"John Doe",
                email:"johndoe@gmail.com",
                role:"Admin",
                status:'Active',
                order:86,
                avatar:"JD",
                color:"#6c63ff",
                revenue:"$12,400"

            },
            {
                id:2,
                name:"Adolf Mucavel",
                email:"adolfmucavel@gmail.com",
                role:"Customer",
                status:"Inactive",
                order:56,
                avatar:"AM",
                color:"#10b981",
                revenue:"$900"
            },
            {
                id:3,
                name:"joseph cavele",
                email:"josephcavele@gmail.com",
                role:"Manager",
                status:"Pending",
                  order:86,
                avatar:"JC",
                color:"#f59e0b",
                revenue:"$12,400"

            },{

                
                id:4,
                name:"Mars Jones",
                email:"mars@gmail.com",
                role:"Customer",
                status:'Active',
                order:86,
                avatar:"MJ",
                color:"#f43f5e",
                revenue:"$10,000"


            },
            {
                
                id:5,
                name:"Priya Nair",
                email:"priya@gmail.com",
                role:"Customer",
                status:'Active',
                order:14,
                avatar:"PN",
                color:"#06b6f6",
                revenue:"$2000"
            },{
                
                id:6,
                name:"Tom Eriksen",
                email:"tom@gmail.com",
                role:"Manager",
                status:'Inactive',
                order:77,
                avatar:"TE",
                color:"#8b5cf6",
                revenue:"$4590"
            }
        ];

        const STATUS_STYLE={
           Active: {bg:"#ecfdf5",color:"#10b981",dot:"#10b981"},
          Inactive:  {bg:"#f1f5f9",color:"#94a3b8",dot:"#94a3b8"},
           Pending: {bg:"#fffbeb",color:"#f59e0b",dot:"#f59e0b"}
            }
        

        const ROLE_STYLE={

            Admin:{bg:"#ede9fe",color:"#7c3aed"},
            Manager:{bg:"#e0deff",color:"#6c63ff"},
            Customer:{bg:"#f1f5f9",color:"#64748b"}



        }

        const PER_PAGE=5;
        const [search,SetSearch]=useState("")
        const [sortKey,SetSortKey]=useState("name")
        const [sortAsc,SetSortAsc]=useState(true)
        const [Page,SetPage]=useState(0)
        const [selected,SetSelected]=useState([])
        const [menuOpen,SetMenuOpen]=useState(null)

        const filtered=USERS
        .filter(u=>
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase()) ||
            u.role.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a,b)=>{
            const va=a[sortKey],vb=b[sortKey];
            return sortAsc ? String(va).localeCompare(String(vb)) :String(vb).localeCompare(String(va));
        })
        const paginated=filtered.slice(Page*PER_PAGE,Page*PER_PAGE+PER_PAGE);
        const totalpages=Math.ceil(filtered.length/PER_PAGE);
        const togglesort=(Key)=>{

            if(sortKey===Key)SetSortAsc(a=>!a)
             else{SetSortKey(Key);SetSortAsc(true);} 
        

             
        }
        const toggleselect=(id)=>{
            SetSelected(s=>s.includes(id)? s.filter(x=>x!==id) :[...s,id] )
        }
        const toggleAll=()=>{
            const ids=paginated.map(u=>u.id);
            const allSelected=ids.every(id=>selected.includes(id))
            SetSelected(allSelected ? selected.filter(id=>!ids.includes(id)):[...new Set([...selected,...ids])])
        };
        const allSelected=paginated.length>0 && paginated.every(u=>selected.includes(u.id));


    return (
        <div className="bg-white rounded-2xl md:mt-0 shadow-sm border relative mt-106 border-gray-100 w-full overflow-hidden ">
            {/* Header */}
            <div className='flex items-center justify-between px-6 pt-6 pb-4'>
             <div>
            <p style={{fontFamily:"monospace"}} className='text-[10px] tracking-widest uppercase text-gray-400 mb-0.5'>
                Team   
            </p> 
            <h2  className='text-lg font-black text-gray-900 tracking-tight font-poppin'>
                Users
            </h2>
                
                
            </div>
            <div className='flex items-center gap-3'>
                {/* Search */}
            <div className='flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2'>
            <Search size={12} className='text-gray-400'/>
            <input
            value={search}
            onChange={(e)=>{SetSearch(e.target.value); SetPage(0); }}
            placeholder='Search users...'
            className='bg-transparent text-xs text-gray-600 outline-none w-36 placeholder-gray-300'
            style={{fontFamily:"monospace"}}
            
            />
            </div>
                
              {/* Count badge */}
              <span  className='text-[10px] bg-violet-50 text-violet-500 font-semibold px-3 py-1.5 rounded-full'
                style={{fontFamily:"monospace"}}
              >
               {filtered.length} users

              </span>
                
            </div> 
            

            </div>
            {/* Table */}
            <div className='overflow-x-auto'>
            <table className='w-full text-left' style={{fontFamily:"monospace"}}>
            <thead>
            <tr className='border-t border-gray-50'>
            <th className='px-6 py-3 w-10'>
             <input
             type='checkbox'
             checked={allSelected}
             onChange={toggleAll}
             className='w-3.5 h-3.5 rounded accent-violet-500 cursor-pointer'
             
             />   
                
            </th>  
              {[
                {key:"name",label:"User"},
                {key:"role",label:"Role"},
                {key:"status",label:"Status"},
                {key:"orders",label:"Orders"},
                {key:"revenue",label:"Revenue"},
            
            









              ].map(col=>(
                <th
                key={col.key}
                onClick={()=>togglesort(col.key)}
                className='px-4 py-3 text-[10px] tracking-widest uppercase text-gray-400 font-semibold cursor-pointer select-none'
                >
                <div className='flex items-center gap-1.5'>
                    {col.label}
                  <ArrowUpDown size={9} className={sortKey===col.key ? "text-violet-400" :"text-gray-200"}/>  
                </div>    

                </th>
              ))} 
              <th className='px-4 py-3 w-10'/> 
            </tr> 
            </thead>
            <tbody>
              {paginated.map((user,i)=>{
                const isSelected=selected.includes(user.id);
                const status=STATUS_STYLE[user.status];
                const role=ROLE_STYLE[user.role];

                return (
                    <tr
                    key={user.id}
                    className='border-t border-gray-50 transition-colors duration-150'
                    style={{background:isSelected ? "#faf9ff" :"#fff"}}
                    onMouseEnter={e=>{if(!isSelected) e.currentTarget.style.background="#fafafa";}}
                    onMouseLeave={e=>{if(!isSelected) e.currentTarget.style.background="white"}}
                    
                    >
                        {/* Checkbox */}

                    <td className='px-6 py-3.5'> 
                      <input
                      type='checkbox'
                      checked={isSelected}
                      onChange={()=>toggleselect(user.id)}
                      className='w-3.5 h-3.5 rounded accent-violet-500 cursor-pointer'
                      />  
                        
                    </td>
                      {/* User */}
                      <td className='px-4 py-3.5'>
                        <div className='flex items-center gap-3'>
                        <div className='w-8 h-8 rounded-xl flex items-center justify-center text-white text-[10px] font-black shrink-0'
                            style={{background:user.color}}
                        >
                            {user.avatar}
                        </div> 
                             <div>
                        <p className='text-xs font-bold t text-gray-800 leading-none mb-0.5 font-poppin'>
                          {user.name}  
                        </p> 
                            <p className='text-[10px] text-gray-400'>{user.email}</p>
                        </div> 


                        </div>
                      

                      </td>
                      {/* Role */}
                      <td className='px-4 py-3.5'>
                        <span className='text-[10px] font-semibold px-2.5 py-1 rounded-lg'
                           style={{background:role.bg,color:role.color}} 
                        >
                        {user.role}

                        </span>

                      </td>
                      {/* Status */}
                      <td className='px-4 py-3.5'>
                        <div className='flex items-center gap-1.5'>
                        <div className='w-1.5 h-1.5 rounded-full '
                        style={{background:status.dot}}/>
                        <span className='text-[10px] font-semibold'
                        style={{color:status.color}}
                        
                        >
                          {user.status}  

                        </span>
                        
                        
                            
                    

                        </div>

                      </td>
                      {/* Orders */}
                      <td className='px-4 py-3.5'>
                        <p className='text-xs font-black text-gray-800'>{user.order}</p>


                      </td>
                      {/* Revenue */}
                      <td className='px-4 py-3.5'>
                        <p className='text-xs font-black text-gray-800'>{user.revenue}</p>

                      </td>
                      {/* Menu */}
                      <td className='px-4 py-3.5 relative'>
                        <button
                        onClick={()=>SetMenuOpen(menuOpen===user.id ? null :user.id)}
                        className='w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 
                         hover:text-gray-600 transition-colors'
                        
                        >
                          <MoreHorizontal size={14}/>  

                        </button>
                        {
                            menuOpen===user.id && (
                                <div className='absolute right-4 top-10 z-10 bg-white border border-gray-100 rounded-xl py-1 w-32'
                                    style={{fontFamily:"monospace"}}
                                >
                                    {
                                      ["View Profile","Edit","Deactivate"].map(action=>(
                                        <button
                                        key={action}
                                        onClick={()=>SetMenuOpen(null)}
                                        className='w-full text-left px-3 py-2 text-[10px] text-gray-600 hover:text-gray-900 transition-colors'
                                        
                                        >
                                         {action}   

                                        </button>

                                      ))  
                                    }

                                </div>
                            )
                        }

                      </td>

                    </tr>
                )
              })}



               
                
            </tbody>  
                
            </table>  

            </div>
            {/* pagination */}
            <div className='flex items-center justify-between px-6 py-4 border-t border-e-gray-50'>
                <p className='text-[10px] text-gray-400 ' style={{fontFamily:"monospace"}}>
                    {
                        selected.length>0 ?
                        `${selected.length} selected.`
                        :""
                    }
                    Showing {Page*PER_PAGE+1}-{Math.min((Page +1)*PER_PAGE,filtered.length)} of {filtered.length}

                </p>
                <div className='flex items-center gap-1'>
                    <button
                    onClick={()=>SetPage(p=>Math.max(0,p-1))}
                    disabled={Page===0}
                    className='w-7 h-7 rounded-lg flex items-center justify-center
                     text-gray-400 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors'
                    
                    
                    >
                        <ChevronLeft size={13}/>

                    </button>
                    {
                        Array.from({length:totalpages},(_,i)=>(
                            <button
                            key={i}
                            onClick={()=>SetPage(i)}
                            className='w-7 h-7 rounded-lg text-[10px] font-bold transition-colors '
                            style={{fontFamily:"monospace",background:Page===i ? "#6c63ff" :"transparent",color:Page===i ? "white" :"#94a3b8"}}
                            >
                                {i+1}

                            </button>
                        ))
                    }
                    <button
                    onClick={()=>SetPage(p=>Math.min(totalpages-1,p+1))}
                    disabled={Page===totalpages-1}
                    className='w-7 h-7 rounded-lg flex items-center justify-center

                        text-gray-400 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors
                    '
                    
                    >
                     <ChevronRight size={13}/>   

                    </button>

                </div>

            </div>



            
            


        </div>
    )
}