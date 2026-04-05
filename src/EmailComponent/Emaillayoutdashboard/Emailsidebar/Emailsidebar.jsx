import { DesktopEmailsidebar } from "./Desktopsidebar";
import { MobileEmailsidebar } from "./MobileEmailsidebar";


export function SiderBarEmail({open,onClose,onCollapsedChange}){

    return (
        <>
        <DesktopEmailsidebar onCollapsedChange={onCollapsedChange}/> 
        <MobileEmailsidebar open={open} onClose={onClose}/>
        </>
    )
}