
import {useContext,createContext, useState} from 'react'

export const ContextApi=createContext(null)

export const ContextApiProvider=({children})=>{

    const [search,SetSearch]=useState("")
    const [isOpen,SetisOpen]=useState(false)
    const [searchOpen,SetSearchOpen]=useState(false)
     
    const [collapsed,SetCollapsed]=
    useState(false)



    const ContextValue={

        search,
        SetSearch,
        isOpen,
        SetisOpen,
         collapsed,
       
        SetCollapsed,
        searchOpen,SetSearchOpen



    }

            return (
                <ContextApi.Provider value={ContextValue}>
                    {children}


                </ContextApi.Provider>

            )




}
