import { EmailPerformanceChart } from "../../Components/Charts/EmailCharts/Emailchart";
import { EmailCampaignTable } from "../../Components/Charts/EmailCharts/EmailCompaign";
import { RecentActivity } from "../../Components/Charts/EmailCharts/RecentlyActivity";
import { StatsCards } from "../EmailDashboard/EmailCards/EmailCards";

export function EmailDashboardcontent(){

    return (
        <section className=" flex-1 flex flex-col gap-2.5 ">
            {/* Heading  */}
            <div style={{fontFamily:"monospace"}} className="text-2xl md:text-3xl  md:ml-4 tracking-widest uppercase ">
                <h1>
                  Welcome back,<span className="text-violet-600">joseph  </span> 
                </h1>

            


            </div>
            {/* Three Cards */}
            <div>
                <StatsCards/>

            </div>
            {/* Email performance + Recently activity */}
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-2  mt-3.5">
                {/* Email performance chart */}

                <EmailPerformanceChart/>
                <RecentActivity/>
                
            <div>

            </div>
             {/*Recently activity  */}
             <div>
                
                

             </div>


            </div>
            {/* Table */}
            <div>
                

            </div>
            {/* Quickly actions button */}
            <div>

            </div>


        </section>
    ) 
}