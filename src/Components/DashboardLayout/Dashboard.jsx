import { DashboardContent } from "../DashboardContents/DashboardContent"
import { SideBar } from "./SideBar/SideBar"
import { TopBar } from "./TopBar/Header"
import {Outlet} from "react-router-dom"


export const Dashboard=()=>{

    return (
        <div className=" min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900
        
            dark:via-slate-800 dark:to-slate-900 transition-all duration-500
        ">
            <div className="flex h-screen  overflow-hidden ">

                <SideBar 
            
                
                />
                <main className="">
                    <Outlet/>
                </main>
                <div className=" flex-1 flex flex-col   overflow-hidden ">
                    <TopBar/>

                    <main className="flex-1 overflow-y-auto bg-transparent">
                        <div className="p-6 space-y-6">
                            <DashboardContent/>


                        </div>


                    </main>

                </div>
                
               

            </div>
           

        </div>
    )
}