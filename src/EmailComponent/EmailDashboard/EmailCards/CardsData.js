import {Send,MailOpen,MousePointerClick,Users} from "lucide-react"

// -cards data

export const CARDS_EMAIL=[
    {

        key: "sent",
        label:"Email sent",
        value: "124,830",
        change:"+12.4%",
        trend:"up",
        sub:"vs last month",
        Icon:Send,
        accent:"violet",
        bg:"bg-violet-50",
        iconBg:"bg-violet-100",
        iconColor:"text-violet-600",
        border:"border-violet-100",
        changeColor:"text-emerald-600",
        changeBg:"bg-emerald-50"
    },
    {
           key: "open",
        label:"Open Rate",
        value: "42.6%",
        change:"+3.1%",
        trend:"up",
        sub:"industry avg 21%",
        Icon:MailOpen,
        accent:"sky",
        bg:"bg-sky-50",
        iconBg:"bg-sky-100",
        iconColor:"text-sky-600",
        border:"border-sky-100",
        changeColor:"text-emerald-600",
        changeBg:"bg-emerald-50"

    },
    {
           key: "click",
        label:"Click Rate",
        value: "18.3%",
        change:"-.8%",
        trend:"down",
        sub:"industry avg 2.6%",
        Icon:MousePointerClick,
        accent:"amber",
        bg:"bg-amber-50",
        iconBg:"bg-amber-100",
        iconColor:"text-amber-600",
        border:"border-amber-100",
        changeColor:"text-red-500",
        changeBg:"bg-red-50"


    },
    {
           key: "subscribers",
        label:"Subscribers",
        value: "38,294",
        change:"+48 today",
        trend:"up",
        sub:"2.1% unsubscribe rate",
        Icon:Users,
        accent:"emerald",
        bg:"bg-emerald-50",
        iconBg:"bg-emerald-100",
        iconColor:"text-emerald-600",
        border:"border-emerald-100",
        changeColor:"text-emerald-600",
        changeBg:"bg-emerald-50"
    }
]