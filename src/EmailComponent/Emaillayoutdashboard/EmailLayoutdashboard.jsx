import { Logo } from "./Emailsidebar/Logo";
import { TopBar } from "./Header";
import {Outlet} from "react-router-dom"
import {useState} from "react"
import { DesktopEmailsidebar } from "./Emailsidebar/Desktopsidebar";
import { MobileEmailsidebar } from "./Emailsidebar/MobileEmailsidebar";
import { EmailDashboardcontent } from "./EmaildashboardContent";


export function EmailDashboardLayout(){

    const [mobileOpen,SetMobileopen]=useState(false)
    const [sidebarCollapsed,SetsideBarcollapsed]=useState(false)

    return (
        <main className=" overflow-hidden h-full bg-slate-100 m-3  ">

            <TopBar sidebarCollapsed={sidebarCollapsed} onMenuClick={()=>SetMobileopen(true)}/>


            <div className="flex flex-1 min-h-0 overflow-hidden">
                {/* Desktopsidebar */}
                <DesktopEmailsidebar/>

                {/* Mobilesidebar */}
                <MobileEmailsidebar/>
        
            
        <main className="flex-1 overflow-y-auto p-4 md:p-6 min-w-0">
            {/* Page contents */}
            <Outlet/>
            <EmailDashboardcontent/>
            

        </main>
        </div>
        </main>


        
    )
}