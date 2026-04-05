import {AlertTriangle,WifiOff,ServerCrash} from "lucide-react"
// validation

export const emailRe=/^[^\s@]+@[^\s@]+\.[^s@]{2,}$/;
export const pwRule=[
    {re:/.{8,}/, label:"At least 8 character"},
    {re:/[A-Z]/, label:"One uppercase letter"},
    {re:/[0-9]/, label:"One number"},
    {re:/[^A-Za-z0-9]/, label:"One special character"},

];

export const strengthMeta=[
    {label:"Weak",bar:"bg-red-500",text:"text-red-400"  },
     {label:"Fair",bar:"bg-orange-400",text:"text-orange-400"  },
      {label:"Good",bar:"bg-yellow-400",text:"text-yellow-400"  },
       {label:"Strong",bar:"bg-green-500",text:"text-green-400"  },

  
];
export const errCfg={
    conflict :{Icon:AlertTriangle,bg:"bg-red-950/50",border:"border-red-500/25" ,iconCls:"text-red-400",
        titleCls:"text-red-300" ,bodyCls:"text-red-400/80",heading:"Email already registered"},

        validation:{Icon:AlertTriangle,bg:"bg-yellow-950/50 ",border:"border-yellow-500/25" ,iconCls:"text-yellow-400",
        titleCls:"text-yellow-300" ,bodyCls:"text-yellow-400/80",heading:"validation error"},

        network :{Icon:WifiOff,bg:"bg-amber-950/50",border:"border-amber-500/25" ,iconCls:"text-amber-400",
        titleCls:"text-amber-300" ,bodyCls:"text-amber-400/80",heading:"Connection error"},

        server:{Icon:ServerCrash,bg:"bg-orange-950/50",border:"border-orange-500/25" ,iconCls:"text-orange-400",
        titleCls:"text-orange-300" ,bodyCls:"text-orange-400/80",heading:"server error"},

        unknown :{Icon:AlertTriangle,bg:"bg-red-950/50",border:"border-red-500/25" ,iconCls:"text-red-400",
        titleCls:"text-red-300" ,bodyCls:"text-red-400/80",heading:"Something went wrong"},    
}