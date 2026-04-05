
import {
    LayoutDashboard,
    BarChart2,
    Send,
    Mail,
    Users,
    UserPlus,
    Zap,
    FlaskConical,
    FileText,
    Link2,
    Bell,
    Settings,
    User


} from "lucide-react"


export const CTA_LABELS={
    "/email": "New Report",
    "/email/analytics": "Export",
    "/email/campaigns" : "New Campaign",
    "/email/broadcasts": "New Broadcast",
    "/email/automations" : "New Automation",
    "/email/ab-testing" : "New Test" ,
    "/email/contacts": "Import Contacts",
    "/email/subscribes" : "Add Subscriber",
    "/email/templates" : " New Template",
    "/email/notifications" :null,
    "/email/settings":null
};

export const  SEARCH_PLACEHOLDER={
    "/email/campaigns" :"search campaigns....",
    "/email/contacts" :"search contacts...",
    "/email/subscribers" :"search subscribers....",
    "/email/templates" :"search template...",
    "/email/segments" : "search segments...."

};

export const NAVICONS_SECTIONS=[
    {
        title:"Overview",
        items:[
            {label:"Dashboard",Icon:LayoutDashboard,path:"/email",badge:null},
             {label:"Analytics",Icon:BarChart2,path:"/email/analytics",badge:null}
        ]
        
    },
    {
        title:"Campaigns",
        items:[
             {label:"Campaigns",Icon:Send,path:"/email/campaigns",badge:{count:3,variant:"violet"}},
              {label:"Broadcast",Icon:Mail,path:"/email/broadcast",badge:null},
               {label:"Automation",Icon:Zap,path:"/email/automation",badge:{count:4,variant:"amber"}},
                {label:"A/B Testing",Icon:FlaskConical,path:"/email/ab-testing",badge:null},
        
        ]
    },
    {
        title:"Audience",
        items:[
                 {label:"Contacts",Icon:Users,path:"/email/contacts",badge:null},
                  {label:"Subscribers",Icon:UserPlus,path:"/email/subscribers",badge:{count:48,variant:"green"}},
                   {label:"Segment",Icon:Link2,path:"/email/segment",badge:null},
        ]



    },
    {
        title:"Content",
        items:[
                {label:"Template",Icon:FileText,path:"/email/templates"}
           
        ]
    },
    {
        title:"Systems",
        items:[
                 {label:"Notifications" ,Icon:Bell,path:"/email/notification",badge:{count:"5",variant:"red"}},
                     {label:"Settings" ,Icon:Settings,path:"/email/settings",badge:null}
        ]
    }
]

export const BADGE_EMAIL={
    violet:"bg-violet-50  text-violet-600 border border-violet-200",
    amber:"bg-amber-50 text-amber-600 border border-amber-200",
    red:"bg-red-50 text-red-500 border border-red-200 ",
    green:"bg-emerald-50 text-emerald-600 border border-emerald-200"
}

export const DOT_EMAIL_STYLE={
    violet:"bg-violet-500 shadow-[0_0_5px_rgba(139,92,246,0.6)]",
    amber:"bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.6)]",
    red:"bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.6)]",
    green:"bg-emerald-500 shadow-[0_0_5px_rgba[(16,185,129,0.6)]"
}