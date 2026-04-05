import { Sparkline } from "./SparklineCards";
import { CARDS_EMAIL } from "./CardsData";
import { StatCard } from "./EmailStatscards";

export function StatsCards(){

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 mt-5 gap-4">
            {
                CARDS_EMAIL.map((card)=>(
                    <StatCard key={card.key} {...card}/> 
                ))
            }


        </div>
    )
}
