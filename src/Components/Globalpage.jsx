import logoIcon from '../Assets/newLogo.png'
export const AuthWrapper=({children,tittle})=>{

    return (
        <div className="min-h-screen flex justify-center items-center bg-slate-100 p-4 font-poppin">
        <div className="rounded bg-white shadow-xl p-8 w-full max-w-md space-y-6 ">
            <div className=' mx-auto items-center lg:ml-45 ml-35'>
            <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500 shadow-md shadow-violet-200'>
                <span className='text-white font-black text-sm'>
                    N
                </span>
                <span className='text-[15px] font-bold tracking-tight'>
                
                    </span>

        
            </div>
            </div>
            
                
            
            <p  className="  text-center font-Inter text-slate-800">
                {tittle}

            </p>
            {children}

 
        </div>

        </div>
    )
 

}