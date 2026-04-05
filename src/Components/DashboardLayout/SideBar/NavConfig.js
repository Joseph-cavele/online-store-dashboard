
import {
    LayoutDashboard,
    BarChart2,
    ShoppingCart,
    Package,
    Tag,
    User,
    Mail,
    Bell,
    Settings,
    CreditCard,
    Megaphone,
    Truck,
    LogOut,
    HelpCircle


} from "lucide-react"

export const NAV_SECTIONS=[
    {
        title:"Overview",
        items:[
            {label:"Dashboard",Icon:LayoutDashboard,path:"/dashboard",badge:null},
            {label:"Analytics" ,Icon:BarChart2,path:"/dashboard/analytics" ,badge:null}
        ],
    },
    {
        title:"Commerce",
        items:[
            {label:"Order",Icon:ShoppingCart,path:"/dashboard/orders",badge:{count:12,variant:"violet"}},
            {label:"Products",Icon:Package,path:"/dashboard/products",badge:null},
            {label:"Payment",Icon:CreditCard,path:"/dashboard/payment",badge:{count:3,variant:"violet"}},
            {label:"Shipping",Icon:Truck,path:"/dashboard/shipping",badge:null}

        ],
    },
    {
        title:"Enagagement",
        items:[
            {label:"Customers",Icon:User,path:"/dashboard/customer",badge:null},
            {label:"Message",Icon:Mail,path:"/dashboard/messages",badge:{count:5,variant:"violet"}},
            {label:"Notification",Icon:Bell,path:"/dashboard/notification",badge:{count:2,variant:"red"}}

        ],
    },
    {
        title:"Marketing tools",
        items:[
            {label:"Email Marketing" ,Icon:Megaphone,path:"/dashboard/emailmarketing"},
            {label:"Coupon",Icon:Tag,path:"/dashboard/coupon",badge:{count:3,variant:"amber"}}
        ],
    },
    {
        title:"Support",
        items:[
            {label:"Settings",Icon:Settings,path:"/settings",badge:null},
            {label:"Help",Icon:HelpCircle,path:"/Help",badge:null},
            
        ]
    }

]
export const BADGE_STYLES={
    violet:"bg-violet-500/20 text-violet-300 border border-violet-300/30",
    amber:"bg-amber-500/20 text-red-300 border border-500/30",
    red:"bg-red-500/20 text-red-300 border-red-500/30"

};

export const DOT_STYLES={
    violet:"bg-violet-500 shadow-[0_0_6px_#7c3aed]",
    amber:"bg-amber-400 shadow-[0_0_6px_#f59e0b]",
    red:"bg-red-500 shadow-[0_0_6px_#ef4444]",
}